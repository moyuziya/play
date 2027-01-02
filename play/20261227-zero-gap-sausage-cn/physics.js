/* Zero-Gap Sausage (20261227-zero-gap-sausage) - 120Hz XPBD Soft-Body Physics Engine
 * Pure ES5 classic script (Chrome 61+ / iOS Safari 12+ safe).
 * Attaches to window.ZGPhysics (and module.exports when running under Node).
 */
(function (root) {
  'use strict';

  var WORLD_W = 480;
  var WORLD_H = 540;
  var FIXED_DT = 1 / 120;
  var MAX_ACCUM = 0.05;
  var MAX_SUBSTEPS = 6;
  var GRAVITY = 960;
  var SOLVER_ITERS = 8;
  var MAX_NODES = 16;
  var HISTORY_CAP = 128;
  var MAX_GREASE = 24;
  var PAN_THICK = 5.5;

  var DEFAULT_PAN = {
    x: 78,
    y: 318,
    length: 128,
    bowlStart: 14,
    bowlFlatEnd: 112,
    bowlEnd: 128,
    lipRise: 12
  };

  var DROP_OFFSET = {
    x: 64,
    y: -118
  };

  var HEAT_THRESHOLDS = {
    tenderMax: 0.28,
    goldenMax: 0.65,
    crispyWarn: 0.80,
    crispyMax: 0.92,
    burntAt: 1.0
  };

  var ITEM_PROFILES = {
    sausage: {
      id: 'sausage',
      nodes: 7,
      length: 94,
      radius: 12.5,
      bendStiffness: 0.42,
      friction: 0.56,
      restitution: 0.24,
      gravityScale: 1.0,
      windLift: 1.0,
      heatSensitivity: 1.0,
      restCurve: 0.055,
      glideLift: 0.0,
      massProfile: null,
      restAngles: null
    },
    bacon: {
      id: 'bacon',
      nodes: 9,
      length: 104,
      radius: 7.5,
      bendStiffness: 0.11,
      friction: 0.82,
      restitution: 0.12,
      gravityScale: 0.96,
      windLift: 1.28,
      heatSensitivity: 1.25,
      restCurve: 0.0,
      glideLift: 0.05,
      massProfile: null,
      restAngles: [0.10, -0.14, 0.14, -0.14, 0.14, -0.14, 0.10]
    },
    mochi: {
      id: 'mochi',
      nodes: 7,
      length: 86,
      radius: 14.0,
      bendStiffness: 0.26,
      friction: 0.96,
      restitution: 0.08,
      gravityScale: 1.02,
      windLift: 0.92,
      heatSensitivity: 0.90,
      restCurve: 0.02,
      glideLift: 0.0,
      stickyBonus: 0.18,
      massProfile: null,
      restAngles: null
    },
    beefball: {
      id: 'beefball',
      nodes: 7,
      length: 92,
      radius: 13.5,
      bendStiffness: 0.68,
      friction: 0.34,
      restitution: 0.68,
      gravityScale: 1.04,
      windLift: 0.85,
      heatSensitivity: 0.85,
      restCurve: 0.015,
      glideLift: 0.0,
      massProfile: null,
      restAngles: null
    },
    latiao: {
      id: 'latiao',
      nodes: 11,
      length: 148,
      radius: 8.5,
      bendStiffness: 0.28,
      friction: 0.72,
      restitution: 0.16,
      gravityScale: 0.95,
      windLift: 1.18,
      heatSensitivity: 1.08,
      restCurve: 0.0,
      glideLift: 0.0,
      massProfile: null,
      restAngles: null
    },
    boss_pie: {
      id: 'boss_pie',
      nodes: 7,
      length: 116,
      radius: 10.0,
      bendStiffness: 0.56,
      friction: 0.52,
      restitution: 0.20,
      gravityScale: 0.58,
      windLift: 2.20,
      heatSensitivity: 0.95,
      restCurve: 0.02,
      glideLift: 0.42,
      massProfile: null,
      restAngles: null
    },
    salted_fish: {
      id: 'salted_fish',
      nodes: 8,
      length: 106,
      radius: 12.0,
      bendStiffness: 0.50,
      friction: 0.48,
      restitution: 0.32,
      gravityScale: 1.02,
      windLift: 1.05,
      heatSensitivity: 0.82,
      restCurve: 0.03,
      glideLift: 0.0,
      massProfile: [2.4, 2.0, 1.45, 1.0, 0.76, 0.56, 0.42, 0.35],
      restAngles: null
    },
    flipflop: {
      id: 'flipflop',
      nodes: 8,
      length: 102,
      radius: 11.5,
      bendStiffness: 0.82,
      friction: 0.76,
      restitution: 0.36,
      gravityScale: 1.04,
      windLift: 0.90,
      heatSensitivity: 0.45,
      restCurve: 0.0,
      glideLift: 0.0,
      massProfile: [1.1, 1.0, 1.0, 1.05, 1.1, 1.15, 1.15, 1.1],
      restAngles: [0.34, 0.22, 0.04, 0.0, 0.0, 0.0]
    }
  };

  var PAN_PROFILES = {
    iron: {
      id: 'iron',
      heatRate: 1.00,
      launchBoost: 1.00,
      friction: 0.34,
      restitution: 0.16,
      goldenExpand: 1.00,
      juggleWindow: 1.00,
      gentleCentering: false
    },
    copper: {
      id: 'copper',
      heatRate: 0.90,
      launchBoost: 1.02,
      friction: 0.32,
      restitution: 0.16,
      goldenExpand: 1.35,
      juggleWindow: 1.00,
      gentleCentering: false
    },
    wok: {
      id: 'wok',
      heatRate: 1.12,
      launchBoost: 1.05,
      friction: 0.30,
      restitution: 0.20,
      goldenExpand: 1.00,
      juggleWindow: 1.50,
      gentleCentering: false
    },
    maglev: {
      id: 'maglev',
      heatRate: 0.85,
      launchBoost: 1.04,
      friction: 0.16,
      restitution: 0.14,
      goldenExpand: 1.15,
      juggleWindow: 1.25,
      gentleCentering: true
    }
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function createRng(seed) {
    var a = (seed === undefined || seed === null) ? 0x9e3779b9 : (seed >>> 0);
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function computeGoldenThresholds(goldenExpand) {
    var exp = (goldenExpand !== undefined && goldenExpand !== null && isFinite(+goldenExpand) && +goldenExpand > 0)
      ? clamp(+goldenExpand, 0.5, 2.0)
      : 1.0;
    var extra = (HEAT_THRESHOLDS.goldenMax - HEAT_THRESHOLDS.tenderMax) * (exp - 1.0);
    return {
      tenderMax: clamp(HEAT_THRESHOLDS.tenderMax - extra * 0.45, 0.16, 0.40),
      goldenMax: clamp(HEAT_THRESHOLDS.goldenMax + extra * 0.55, 0.52, 0.78)
    };
  }

  function computeHeatState(heat, goldenExpand) {
    if (heat >= HEAT_THRESHOLDS.burntAt) return 'burnt';
    if (goldenExpand !== undefined && goldenExpand !== null && +goldenExpand !== 1.0) {
      var gt = computeGoldenThresholds(goldenExpand);
      if (heat >= gt.goldenMax) return 'crispy';
      if (heat >= gt.tenderMax) return 'golden';
      return 'tender';
    }
    if (heat >= HEAT_THRESHOLDS.goldenMax) return 'crispy';
    if (heat >= HEAT_THRESHOLDS.tenderMax) return 'golden';
    return 'tender';
  }

  function computeLaunchVelocity(charge, panId, itemId, levelDef) {
    var ch = clamp(+charge || 0, 0, 1);
    var holdTime = ch * 0.68;
    var isGentle = holdTime < 0.14;
    var pProfile = PAN_PROFILES[panId] || PAN_PROFILES.iron;
    var iProfile = ITEM_PROFILES[itemId] || ITEM_PROFILES.sausage;
    var lvGrav = (levelDef && levelDef.gravityScale !== undefined && isFinite(+levelDef.gravityScale))
      ? +levelDef.gravityScale
      : 1.0;
    var effGravScale = lvGrav * iProfile.gravityScale;
    var windX = 0;
    if (levelDef && levelDef.zones && levelDef.zones.length) {
      var zi, z;
      for (zi = 0; zi < levelDef.zones.length; zi++) {
        z = levelDef.zones[zi];
        if (z && z.type === 'wind' && z.fx) {
          var dutyScale = (z.pulsePeriod && z.pulsePeriod > 0.001)
            ? (z.duty !== undefined ? +z.duty : 0.45)
            : 1.0;
          windX += (+z.fx) * iProfile.windLift * dutyScale;
        }
      }
      if (levelDef.windScale !== undefined && isFinite(+levelDef.windScale)) {
        windX *= +levelDef.windScale;
      }
    }
    if (isGentle) {
      return {
        isGentle: true,
        vx: 0,
        vy: 0,
        gravityScale: effGravScale,
        windX: windX
      };
    }
    var pNorm = clamp((ch - 0.18) / 0.82, 0.0, 1.0);
    var boost = pProfile.launchBoost;
    return {
      isGentle: false,
      vx: (115 + 200 * pNorm) * boost,
      vy: -(275 + 275 * pNorm) * boost,
      gravityScale: effGravScale,
      windX: windX
    };
  }

  function getPanSurfaceHeight(s, bowlFlatEnd, bowlEnd, lipRise) {
    if (s <= bowlFlatEnd) return 0;
    if (s >= bowlEnd) return lipRise;
    var span = bowlEnd - bowlFlatEnd;
    if (span <= 0.001) return 0;
    var u = (s - bowlFlatEnd) / span;
    return lipRise * u * u;
  }

  function getPanSurfaceSlope(s, bowlFlatEnd, bowlEnd, lipRise) {
    if (s <= bowlFlatEnd || s >= bowlEnd) return 0;
    var span = bowlEnd - bowlFlatEnd;
    if (span <= 0.001) return 0;
    var u = (s - bowlFlatEnd) / span;
    return (2 * lipRise * u) / span;
  }

  /* Reusable scratch object for closest-point queries (zero GC) */
  var _hit = {
    collided: false,
    nx: 0,
    ny: -1,
    pen: 0,
    cx: 0,
    cy: 0,
    inPocket: false,
    slotSill: false,
    dist: 9999
  };

  function resetHit() {
    _hit.collided = false;
    _hit.nx = 0;
    _hit.ny = -1;
    _hit.pen = 0;
    _hit.cx = 0;
    _hit.cy = 0;
    _hit.inPocket = false;
    _hit.slotSill = false;
    _hit.dist = 9999;
  }

  function testCircleBox(px, py, pr, bx, by, bw, bh, cosA, sinA) {
    var dx = px - bx;
    var dy = py - by;
    var lx = dx * cosA + dy * sinA;
    var ly = -dx * sinA + dy * cosA;
    var hw = bw * 0.5;
    var hh = bh * 0.5;
    var clx = clamp(lx, -hw, hw);
    var cly = clamp(ly, -hh, hh);
    var rx = lx - clx;
    var ry = ly - cly;
    var d2 = rx * rx + ry * ry;

    if (d2 > 1e-10) {
      var d = Math.sqrt(d2);
      var lnx = rx / d;
      var lny = ry / d;
      _hit.dist = d - pr;
      if (d < pr) {
        _hit.collided = true;
        _hit.pen = pr - d;
        _hit.nx = lnx * cosA - lny * sinA;
        _hit.ny = lnx * sinA + lny * cosA;
        _hit.cx = bx + clx * cosA - cly * sinA;
        _hit.cy = by + clx * sinA + cly * cosA;
      } else {
        _hit.collided = false;
        _hit.cx = bx + clx * cosA - cly * sinA;
        _hit.cy = by + clx * sinA + cly * cosA;
      }
      return;
    }

    /* Node center inside box: push along minimum penetration axis */
    var penX = hw - Math.abs(lx);
    var penY = hh - Math.abs(ly);
    var inx = 0;
    var iny = 0;
    var pen = 0;
    if (penX < penY) {
      inx = lx >= 0 ? 1 : -1;
      clx = inx * hw;
      pen = penX + pr;
    } else {
      iny = ly >= 0 ? 1 : -1;
      cly = iny * hh;
      pen = penY + pr;
    }
    _hit.collided = true;
    _hit.pen = pen;
    _hit.dist = -pen;
    _hit.nx = inx * cosA - iny * sinA;
    _hit.ny = inx * sinA + iny * cosA;
    _hit.cx = bx + clx * cosA - cly * sinA;
    _hit.cy = by + clx * sinA + cly * cosA;
  }

  function testCircleCircle(px, py, pr, cx, cy, cr) {
    var dx = px - cx;
    var dy = py - cy;
    var d2 = dx * dx + dy * dy;
    var rSum = pr + cr;
    var d = Math.sqrt(d2);
    _hit.dist = d - rSum;
    if (d < rSum) {
      var nx = d > 1e-6 ? dx / d : 0;
      var ny = d > 1e-6 ? dy / d : -1;
      _hit.collided = true;
      _hit.pen = rSum - d;
      _hit.nx = nx;
      _hit.ny = ny;
      _hit.cx = cx + nx * cr;
      _hit.cy = cy + ny * cr;
    } else {
      _hit.collided = false;
      var inv = d > 1e-6 ? (cr / d) : 0;
      _hit.cx = cx + dx * inv;
      _hit.cy = cy + dy * inv;
    }
  }

  function testCircleSegment(px, py, pr, x1, y1, x2, y2, sr) {
    var abx = x2 - x1;
    var aby = y2 - y1;
    var ab2 = abx * abx + aby * aby;
    var t = 0;
    if (ab2 > 1e-8) {
      t = clamp(((px - x1) * abx + (py - y1) * aby) / ab2, 0, 1);
    }
    var qx = x1 + abx * t;
    var qy = y1 + aby * t;
    var dx = px - qx;
    var dy = py - qy;
    var d = Math.sqrt(dx * dx + dy * dy);
    var rSum = pr + sr;
    _hit.dist = d - rSum;
    if (d < rSum) {
      var nx, ny;
      if (d > 1e-6) {
        nx = dx / d;
        ny = dy / d;
      } else {
        var len = Math.sqrt(ab2) || 1;
        nx = -aby / len;
        ny = abx / len;
        if (ny > 0) {
          nx = -nx;
          ny = -ny;
        }
      }
      _hit.collided = true;
      _hit.pen = rSum - d;
      _hit.nx = nx;
      _hit.ny = ny;
      _hit.cx = qx + nx * sr;
      _hit.cy = qy + ny * sr;
    } else {
      _hit.collided = false;
      _hit.cx = qx;
      _hit.cy = qy;
    }
  }

  function buildArcLocalPoints(col) {
    var segCount = 8;
    var ptsX = new Float32Array(segCount + 1);
    var ptsY = new Float32Array(segCount + 1);
    var i, u, a;
    if (col.startAngle !== null && col.endAngle !== null && col.r > 0) {
      for (i = 0; i <= segCount; i++) {
        u = i / segCount;
        a = col.startAngle + (col.endAngle - col.startAngle) * u;
        ptsX[i] = Math.cos(a) * col.r;
        ptsY[i] = Math.sin(a) * col.r;
      }
    } else {
      var hw = col.w * 0.5;
      var depth = col.h;
      for (i = 0; i <= segCount; i++) {
        u = -1 + (2 * i) / segCount;
        ptsX[i] = u * hw;
        ptsY[i] = depth * 0.5 - depth * u * u;
      }
    }
    col.arcLocalX = ptsX;
    col.arcLocalY = ptsY;
    col.arcSegCount = segCount;
    col.arcWorldX = new Float32Array(segCount + 1);
    col.arcWorldY = new Float32Array(segCount + 1);
  }

  function normalizeCollider(raw, idx) {
    var type = raw.type || 'box';
    var role = raw.role || 'obstacle';
    var x = raw.x !== undefined ? +raw.x : 340;
    var y = raw.y !== undefined ? +raw.y : 340;
    var angle = raw.angle !== undefined ? +raw.angle : 0;
    var w = raw.w !== undefined ? +raw.w : (raw.r !== undefined ? raw.r * 2 : 96);
    var h = raw.h !== undefined ? +raw.h : (type === 'arc_bowl' ? (raw.r !== undefined ? Math.min(raw.r * 0.5, 28) : 24) : (type === 'slope' ? 12 : 24));
    var r = raw.r !== undefined ? +raw.r : (type === 'circle' ? w * 0.5 : (type === 'arc_bowl' ? (raw.thickness || 5.5) : 7));
    var hasEndpoints = (raw.x2 !== undefined && raw.y2 !== undefined);
    var x2 = hasEndpoints ? +raw.x2 : (x + w * 0.5 * Math.cos(angle));
    var y2 = hasEndpoints ? +raw.y2 : (y + w * 0.5 * Math.sin(angle));
    var x1Base = hasEndpoints ? x : (x - w * 0.5 * Math.cos(angle));
    var y1Base = hasEndpoints ? y : (y - w * 0.5 * Math.sin(angle));

    /* Resolve brick_gap localGapY whether authored in world Y or local offset */
    var gapH = raw.gapH !== undefined ? +raw.gapH : 34;
    var localGapY = 0;
    if (type === 'brick_gap') {
      if (raw.h === undefined) h = 210;
      if (raw.w === undefined) w = 92;
      if (raw.gapY !== undefined) {
        var gy = +raw.gapY;
        if (Math.abs(gy - y) <= h * 0.65) {
          localGapY = gy - y;
        } else if (Math.abs(gy) <= h * 0.55) {
          localGapY = gy;
        } else {
          localGapY = clamp(gy - y, -h * 0.35, h * 0.35);
        }
      }
      localGapY = clamp(localGapY, -h * 0.5 + gapH * 0.5 + 10, h * 0.5 - gapH * 0.5 - 10);
    }

    var col = {
      id: raw.id !== undefined ? raw.id : ('col_' + idx),
      index: idx,
      type: type,
      role: role,
      artType: raw.artType || '',
      label: raw.label || '',
      baseX: x,
      baseY: y,
      baseAngle: angle,
      x: x,
      y: y,
      prevX: x,
      prevY: y,
      angle: angle,
      prevAngle: angle,
      cosA: Math.cos(angle),
      sinA: Math.sin(angle),
      vx: 0,
      vy: 0,
      omega: 0,
      w: w,
      h: h,
      r: r,
      thickness: raw.thickness !== undefined ? +raw.thickness : (type === 'arc_bowl' ? 5.5 : r),
      hasEndpoints: hasEndpoints,
      baseX1: x1Base,
      baseY1: y1Base,
      baseX2: x2,
      baseY2: y2,
      x1: x1Base,
      y1: y1Base,
      x2: x2,
      y2: y2,
      localGapY: localGapY,
      gapY: y + localGapY,
      gapH: gapH,
      backstop: !!raw.backstop,
      startAngle: raw.startAngle !== undefined ? +raw.startAngle : null,
      endAngle: raw.endAngle !== undefined ? +raw.endAngle : null,
      friction: raw.friction !== undefined ? +raw.friction : (type === 'brick_gap' ? 0.68 : (role === 'target' ? 0.66 : 0.45)),
      restitution: raw.restitution !== undefined ? +raw.restitution : (role === 'target' ? 0.14 : 0.30),
      motion: raw.motion || null,
      /* Dynamic seesaw state */
      dynAngle: angle,
      dynOmega: 0,
      seesawTorque: 0,
      /* Visual feedback timers */
      bonkTimer: 0,
      /* Arc polyline caches */
      arcLocalX: null,
      arcLocalY: null,
      arcWorldX: null,
      arcWorldY: null,
      arcSegCount: 0,
      snapSegments: []
    };

    if (type === 'arc_bowl') {
      buildArcLocalPoints(col);
      var k;
      for (k = 0; k < col.arcSegCount; k++) {
        col.snapSegments.push({ x1: 0, y1: 0, x2: 0, y2: 0, r: col.thickness });
      }
    }
    return col;
  }

  function normalizeZone(raw, idx) {
    var type = raw.type || 'wind';
    var x = raw.x !== undefined ? +raw.x : 240;
    var y = raw.y !== undefined ? +raw.y : 240;
    var w = raw.w !== undefined ? +raw.w : 140;
    var h = raw.h !== undefined ? +raw.h : 120;
    var r = raw.r !== undefined ? +raw.r : 0;
    var isTopLeft = (raw.anchor === 'topleft') || (x === 0 && y === 0 && w >= 200);
    return {
      id: raw.id !== undefined ? raw.id : ('zone_' + idx),
      index: idx,
      type: type,
      x: isTopLeft ? (x + w * 0.5) : x,
      y: isTopLeft ? (y + h * 0.5) : y,
      w: w,
      h: h,
      r: r > 0 ? r : (type === 'gravity_well' ? 120 : 0),
      fx: raw.fx !== undefined ? +raw.fx : 0,
      fy: raw.fy !== undefined ? +raw.fy : (type === 'wind' ? -420 : 0),
      angle: raw.angle !== undefined ? +raw.angle : 0,
      power: raw.power !== undefined ? +raw.power : (type === 'trampoline' ? 620 : 520),
      pulsePeriod: raw.pulsePeriod !== undefined ? +raw.pulsePeriod : 0,
      phase: raw.phase !== undefined ? +raw.phase : 0,
      duty: raw.duty !== undefined ? +raw.duty : 0.45,
      activeFactor: 1.0
    };
  }

  function createWorld(levelDef, options) {
    levelDef = levelDef || {};
    options = options || {};

    var seed = options.seed !== undefined ? options.seed : (levelDef.seed !== undefined ? levelDef.seed : 20261227);
    var rng = createRng(seed);
    var onEvent = typeof options.onEvent === 'function' ? options.onEvent : null;

    var itemId = options.itemId || levelDef.defaultItem || 'sausage';
    if (!ITEM_PROFILES[itemId]) itemId = 'sausage';
    var panId = options.panId || levelDef.defaultPan || 'iron';
    if (!PAN_PROFILES[panId]) panId = 'iron';

    var itemProfile = ITEM_PROFILES[itemId];
    var panProfile = PAN_PROFILES[panId];

    var levelPan = levelDef.pan || {};
    var panBaseX = levelPan.x !== undefined ? +levelPan.x : DEFAULT_PAN.x;
    var panBaseY = levelPan.y !== undefined ? +levelPan.y : DEFAULT_PAN.y;
    var panLength = levelPan.length !== undefined ? +levelPan.length : DEFAULT_PAN.length;
    var panBowlStart = levelPan.bowlStart !== undefined ? +levelPan.bowlStart : DEFAULT_PAN.bowlStart;
    var panBowlEnd = panLength;
    var panBowlFlatEnd = Math.max(panBowlStart + 20, panLength - 16);
    var panLipRise = levelPan.lipRise !== undefined ? +levelPan.lipRise : DEFAULT_PAN.lipRise;

    var dropBaseX = (levelDef.dropPos && levelDef.dropPos.x !== undefined) ? +levelDef.dropPos.x : (panBaseX + DROP_OFFSET.x);
    var dropBaseY = (levelDef.dropPos && levelDef.dropPos.y !== undefined) ? +levelDef.dropPos.y : (panBaseY + DROP_OFFSET.y);

    var levelGravityScale = levelDef.gravityScale !== undefined ? +levelDef.gravityScale : 1.0;
    var levelIdNum = (levelDef.id !== undefined && levelDef.id !== null) ? (+levelDef.id) : 0;
    var nearMissThresh = (levelIdNum >= 1 && levelIdNum <= 5) ? 12.5 : 10.5;

    /* Colliders & Zones */
    var rawCols = levelDef.colliders || [];
    var colliders = [];
    var i;
    for (i = 0; i < rawCols.length; i++) {
      colliders.push(normalizeCollider(rawCols[i], i));
    }
    var rawZones = levelDef.zones || [];
    var zones = [];
    for (i = 0; i < rawZones.length; i++) {
      zones.push(normalizeZone(rawZones[i], i));
    }

    /* Zero-GC Float32Array Soft-Body Spine Buffers */
    var nx = new Float32Array(MAX_NODES);
    var ny = new Float32Array(MAX_NODES);
    var px = new Float32Array(MAX_NODES);
    var py = new Float32Array(MAX_NODES);
    var vx = new Float32Array(MAX_NODES);
    var vy = new Float32Array(MAX_NODES);
    var rad = new Float32Array(MAX_NODES);
    var invMass = new Float32Array(MAX_NODES);
    var squash = new Float32Array(MAX_NODES);
    var squashVel = new Float32Array(MAX_NODES);
    var restAngle = new Float32Array(MAX_NODES);
    var wasAbovePan = new Uint8Array(MAX_NODES);
    var panMask = new Uint8Array(MAX_NODES);
    var targetMask = new Uint8Array(MAX_NODES);
    var pocketMask = new Uint8Array(MAX_NODES);
    var colIndexHit = new Int16Array(MAX_NODES);
    var cNormX = new Float32Array(MAX_NODES);
    var cNormY = new Float32Array(MAX_NODES);
    var cVelX = new Float32Array(MAX_NODES);
    var cVelY = new Float32Array(MAX_NODES);
    var cFric = new Float32Array(MAX_NODES);
    var cRest = new Float32Array(MAX_NODES);
    var cVnPre = new Float32Array(MAX_NODES);
    var cIsPan = new Uint8Array(MAX_NODES);
    var cIsTarget = new Uint8Array(MAX_NODES);
    var cIsPocket = new Uint8Array(MAX_NODES);
    var trampCooldown = new Float32Array(MAX_NODES);

    /* Settlement centroid history ring buffer (local to primary target) */
    var histX = new Float32Array(HISTORY_CAP);
    var histY = new Float32Array(HISTORY_CAP);
    var histT = new Float32Array(HISTORY_CAP);
    var histHead = 0;
    var histCount = 0;
    var histTargetIdx = -1;

    /* Preallocated snapshot node array & grease marks */
    var snapNodes = [];
    for (i = 0; i < MAX_NODES; i++) {
      snapNodes.push({ x: 0, y: 0, r: 10, squash: 1, onPan: false, onTarget: false });
    }
    var greaseMarks = [];
    var eventQueue = [];

    /* World State */
    var nodeCount = 7;
    var segLen = 15;
    var simTime = 0;
    var accum = 0;
    var totalSubsteps = 0;
    var state = 'dropping';
    var attempt = 0;
    var flips = 0;
    var airJuggles = 0;
    var wasAirborneSincePan = false;
    var hasLaunched = false;

    /* Heat & Sizzle State */
    var heat = 0;
    var heatState = 'tender';
    var sizzleIntensity = 0;
    var sizzleEventTimer = 0;
    var firstFlipSafeCap = false;
    var pendingHazardPop = false;
    var perkMods = {
      frictionAdd: 0,
      goldenExpand: 1.0,
      windScale: 1.0
    };

    function getEffectiveGoldenExpand() {
      return (panProfile.goldenExpand || 1.0) * (perkMods.goldenExpand || 1.0);
    }

    /* Settlement & Outcome State */
    var settleTimer = 0;
    var settleProgress = 0;
    var lastEmittedSettle = -1;
    var targetContactNodes = 0;
    var pocketContactNodes = 0;
    var panContactNodes = 0;
    var primaryTargetIdx = -1;
    var respawnTimer = 0;
    var chopsticksOpen = 0;
    var dropTimer = 0;

    /* Near-Miss & Event Throttle State */
    var minTargetDist = 9999;
    var nearX = 0;
    var nearY = 0;
    var nearTargetId = null;
    var touchedTargetFlight = false;
    var nearMissEmitted = false;
    var nearMissCooldown = 0;
    var bonkCooldown = 0;
    var impactCooldown = 0;
    var greaseCooldown = 0;
    var targetProximity = 0;

    /* Diagnostics */
    var panTunnelCount = 0;
    var maxPanPenetration = 0;

    /* Pan Spring-Hinge State */
    var pan = {
      x: panBaseX,
      y: panBaseY,
      prevX: panBaseX,
      prevY: panBaseY,
      angle: 0,
      prevAngle: 0,
      omega: 0,
      vx: 0,
      vy: 0,
      inputDown: false,
      holdTime: 0,
      charge: 0,
      state: 'idle', /* idle | charging | whipping | tilting | recovering */
      phaseTime: 0,
      whipDuration: 0.095,
      whipStartAngle: 0,
      whipPeakAngle: 0.5,
      whipStartX: panBaseX,
      whipStartY: panBaseY,
      whipPower: 0,
      whipImpulseApplied: false,
      tiltDuration: 0.16,
      tiltHold: 0.44,
      tiltPeakAngle: 0.52,
      segments: [
        { x1: 0, y1: 0, x2: 0, y2: 0, r: PAN_THICK },
        { x1: 0, y1: 0, x2: 0, y2: 0, r: PAN_THICK }
      ]
    };

    function emitEvent(evt) {
      evt.t = +simTime.toFixed(4);
      eventQueue.push(evt);
      if (onEvent) {
        onEvent(evt);
      }
    }

    function updatePanSegments() {
      var ca = Math.cos(pan.angle);
      var sa = Math.sin(pan.angle);
      var nxP = -sa;
      var nyP = -ca;
      var s0 = panBowlStart;
      var s1 = panBowlFlatEnd;
      var s2 = panBowlEnd;
      pan.segments[0].x1 = pan.x + s0 * ca;
      pan.segments[0].y1 = pan.y - s0 * sa;
      pan.segments[0].x2 = pan.x + s1 * ca;
      pan.segments[0].y2 = pan.y - s1 * sa;
      pan.segments[1].x1 = pan.segments[0].x2;
      pan.segments[1].y1 = pan.segments[0].y2;
      pan.segments[1].x2 = pan.x + s2 * ca + panLipRise * nxP;
      pan.segments[1].y2 = pan.y - s2 * sa + panLipRise * nyP;
    }

    function updateColliders(dt) {
      var idx, col, m, kind, t, period, wFreq, phase, dx, dy, targetX, targetY, targetA;
      var ax, ay, rx, ry, cx, cy, theta, pxP, pyP, relX, relY, dA, openFrac, k;
      for (idx = 0; idx < colliders.length; idx++) {
        col = colliders[idx];
        col.prevX = col.x;
        col.prevY = col.y;
        col.prevAngle = col.angle;
        if (col.bonkTimer > 0) {
          col.bonkTimer = Math.max(0, col.bonkTimer - dt);
        }

        m = col.motion;
        if (m && m.kind) {
          kind = m.kind;
          t = simTime;
          phase = m.phase !== undefined ? +m.phase : 0;
          period = m.period !== undefined ? +m.period : 0;
          wFreq = period > 0.001 ? ((Math.PI * 2) / period) : (m.speed !== undefined ? +m.speed : 1.8);

          if (kind === 'linear' || kind === 'oscillate') {
            ax = m.ampX !== undefined ? +m.ampX : (m.dx !== undefined ? +m.dx : 0);
            ay = m.ampY !== undefined ? +m.ampY : (m.dy !== undefined ? +m.dy : 0);
            dA = m.ampAngle !== undefined ? +m.ampAngle : 0;
            var sVal = Math.sin(wFreq * t + phase);
            if (dA !== 0 && m.pivotX !== undefined && m.pivotY !== undefined) {
              pxP = +m.pivotX;
              pyP = +m.pivotY;
              relX = col.baseX - pxP;
              relY = col.baseY - pyP;
              var rotA = dA * sVal;
              var cr = Math.cos(rotA);
              var sr = Math.sin(rotA);
              targetX = pxP + relX * cr - relY * sr;
              targetY = pyP + relX * sr + relY * cr;
              targetA = col.baseAngle + rotA;
            } else {
              targetX = col.baseX + ax * sVal;
              targetY = col.baseY + ay * sVal;
              targetA = col.baseAngle + dA * sVal;
            }
            col.x = targetX;
            col.y = targetY;
            col.angle = targetA;
          } else if (kind === 'orbit') {
            cx = m.centerX !== undefined ? +m.centerX : col.baseX;
            cy = m.centerY !== undefined ? +m.centerY : col.baseY;
            rx = m.rx !== undefined ? +m.rx : (m.radius !== undefined ? +m.radius : (m.ampX !== undefined ? +m.ampX : 42));
            ry = m.ry !== undefined ? +m.ry : (m.radius !== undefined ? +m.radius : (m.ampY !== undefined ? +m.ampY : rx));
            theta = wFreq * t + phase;
            col.x = cx + rx * Math.cos(theta);
            col.y = cy + ry * Math.sin(theta);
            col.angle = m.orientToOrbit ? (theta + Math.PI * 0.5) : col.baseAngle;
          } else if (kind === 'rotate') {
            var rotSpeed = m.omega !== undefined ? +m.omega : (m.speed !== undefined ? +m.speed : (period > 0.001 ? ((Math.PI * 2) / period) : 1.6));
            var rAng = rotSpeed * t + phase;
            if (m.pivotX !== undefined && m.pivotY !== undefined) {
              pxP = +m.pivotX;
              pyP = +m.pivotY;
              relX = col.baseX - pxP;
              relY = col.baseY - pyP;
              var crr = Math.cos(rAng);
              var srr = Math.sin(rAng);
              col.x = pxP + relX * crr - relY * srr;
              col.y = pyP + relX * srr + relY * crr;
            }
            col.angle = col.baseAngle + rAng;
          } else if (kind === 'seesaw') {
            var kSpring = m.stiffness !== undefined ? +m.stiffness : 14.0;
            var kDamp = m.damping !== undefined ? +m.damping : 4.2;
            var maxA = m.maxAngle !== undefined ? +m.maxAngle : 0.45;
            var accA = col.seesawTorque - kSpring * (col.dynAngle - col.baseAngle) - kDamp * col.dynOmega;
            col.dynOmega += accA * dt;
            col.dynAngle += col.dynOmega * dt;
            if (col.dynAngle > col.baseAngle + maxA) {
              col.dynAngle = col.baseAngle + maxA;
              if (col.dynOmega > 0) col.dynOmega = -col.dynOmega * 0.25;
            } else if (col.dynAngle < col.baseAngle - maxA) {
              col.dynAngle = col.baseAngle - maxA;
              if (col.dynOmega < 0) col.dynOmega = -col.dynOmega * 0.25;
            }
            col.seesawTorque = 0;
            col.angle = col.dynAngle;
          } else if (kind === 'jaw') {
            var jPeriod = period > 0.001 ? period : 3.2;
            var cyc = ((t + phase) % jPeriod + jPeriod) % jPeriod / jPeriod;
            /* Smooth chew/yawn curve: open 0.15..0.55, closed 0.65..1.0 */
            if (cyc < 0.15) {
              openFrac = 0.5 - 0.5 * Math.cos((cyc / 0.15) * Math.PI);
            } else if (cyc < 0.52) {
              openFrac = 1.0;
            } else if (cyc < 0.68) {
              openFrac = 0.5 + 0.5 * Math.cos(((cyc - 0.52) / 0.16) * Math.PI);
            } else {
              openFrac = 0.0;
            }
            var jAngle = m.openAngle !== undefined ? +m.openAngle : 0.42;
            var jDy = m.openY !== undefined ? +m.openY : (m.ampY !== undefined ? +m.ampY : 14);
            var jDx = m.openX !== undefined ? +m.openX : (m.ampX !== undefined ? +m.ampX : 0);
            if (m.pivotX !== undefined && m.pivotY !== undefined) {
              pxP = +m.pivotX;
              pyP = +m.pivotY;
              relX = col.baseX - pxP;
              relY = col.baseY - pyP;
              var ja = jAngle * openFrac;
              var cj = Math.cos(ja);
              var sj = Math.sin(ja);
              col.x = pxP + relX * cj - relY * sj;
              col.y = pyP + relX * sj + relY * cj;
              col.angle = col.baseAngle + ja;
            } else {
              col.x = col.baseX + jDx * openFrac;
              col.y = col.baseY + jDy * openFrac;
              col.angle = col.baseAngle + jAngle * openFrac;
            }
          }
        }

        if (dt > 0) {
          col.vx = (col.x - col.prevX) / dt;
          col.vy = (col.y - col.prevY) / dt;
          col.omega = (col.angle - col.prevAngle) / dt;
        } else {
          col.vx = 0;
          col.vy = 0;
          col.omega = 0;
        }
        col.cosA = Math.cos(col.angle);
        col.sinA = Math.sin(col.angle);

        if (col.type === 'capsule' || (col.type === 'slope' && col.hasEndpoints)) {
          dx = col.x - col.baseX;
          dy = col.y - col.baseY;
          if (col.angle !== col.baseAngle) {
            var da2 = col.angle - col.baseAngle;
            var c2 = Math.cos(da2);
            var s2 = Math.sin(da2);
            if (col.motion && col.motion.pivotX !== undefined && col.motion.pivotY !== undefined) {
              var epPx = +col.motion.pivotX;
              var epPy = +col.motion.pivotY;
              var e1x = col.baseX1 - epPx;
              var e1y = col.baseY1 - epPy;
              var e2x = col.baseX2 - epPx;
              var e2y = col.baseY2 - epPy;
              col.x1 = epPx + e1x * c2 - e1y * s2;
              col.y1 = epPy + e1x * s2 + e1y * c2;
              col.x2 = epPx + e2x * c2 - e2y * s2;
              col.y2 = epPy + e2x * s2 + e2y * c2;
            } else {
              var mx = (col.baseX1 + col.baseX2) * 0.5;
              var my = (col.baseY1 + col.baseY2) * 0.5;
              var r1x = col.baseX1 - mx;
              var r1y = col.baseY1 - my;
              var r2x = col.baseX2 - mx;
              var r2y = col.baseY2 - my;
              col.x1 = mx + dx + r1x * c2 - r1y * s2;
              col.y1 = my + dy + r1x * s2 + r1y * c2;
              col.x2 = mx + dx + r2x * c2 - r2y * s2;
              col.y2 = my + dy + r2x * s2 + r2y * c2;
            }
          } else {
            col.x1 = col.baseX1 + dx;
            col.y1 = col.baseY1 + dy;
            col.x2 = col.baseX2 + dx;
            col.y2 = col.baseY2 + dy;
          }
        } else if (col.type === 'arc_bowl') {
          for (k = 0; k <= col.arcSegCount; k++) {
            var lx = col.arcLocalX[k];
            var ly = col.arcLocalY[k];
            col.arcWorldX[k] = col.x + lx * col.cosA - ly * col.sinA;
            col.arcWorldY[k] = col.y + lx * col.sinA + ly * col.cosA;
          }
          for (k = 0; k < col.arcSegCount; k++) {
            col.snapSegments[k].x1 = col.arcWorldX[k];
            col.snapSegments[k].y1 = col.arcWorldY[k];
            col.snapSegments[k].x2 = col.arcWorldX[k + 1];
            col.snapSegments[k].y2 = col.arcWorldY[k + 1];
          }
        } else if (col.type === 'brick_gap') {
          col.gapY = col.y + col.localGapY;
        }
      }
    }

    function updateZones() {
      var idx, z, cyc;
      for (idx = 0; idx < zones.length; idx++) {
        z = zones[idx];
        if (z.pulsePeriod > 0.001) {
          cyc = ((simTime + z.phase) % z.pulsePeriod + z.pulsePeriod) % z.pulsePeriod / z.pulsePeriod;
          if (cyc < z.duty) {
            z.activeFactor = Math.sin((cyc / z.duty) * Math.PI);
          } else {
            z.activeFactor = 0;
          }
        } else {
          z.activeFactor = 1.0;
        }
      }
    }

    function resetPanState() {
      pan.x = panBaseX;
      pan.y = panBaseY;
      pan.prevX = panBaseX;
      pan.prevY = panBaseY;
      pan.angle = 0;
      pan.prevAngle = 0;
      pan.omega = 0;
      pan.vx = 0;
      pan.vy = 0;
      pan.inputDown = false;
      pan.holdTime = 0;
      pan.charge = 0;
      pan.state = 'idle';
      pan.phaseTime = 0;
      pan.whipPower = 0;
      pan.whipImpulseApplied = false;
      updatePanSegments();
    }

    function spawnItem(opts) {
      opts = opts || {};
      var isManual = !!(opts && opts.reason === 'manual');
      if (!opts.keepAttempt) {
        attempt += 1;
      }
      if (isManual) {
        accum = 0;
        greaseMarks.length = 0;
        var cIdx;
        for (cIdx = 0; cIdx < colliders.length; cIdx++) {
          colliders[cIdx].dynAngle = colliders[cIdx].baseAngle;
          colliders[cIdx].dynOmega = 0;
          colliders[cIdx].seesawTorque = 0;
          colliders[cIdx].bonkTimer = 0;
        }
      }
      pendingHazardPop = false;
      itemProfile = ITEM_PROFILES[itemId] || ITEM_PROFILES.sausage;
      panProfile = PAN_PROFILES[panId] || PAN_PROFILES.iron;

      nodeCount = itemProfile.nodes;
      segLen = itemProfile.length / (nodeCount - 1);

      var halfLen = itemProfile.length * 0.5;
      var k, mVal, angleAcc, prevX, prevY;

      /* Precompute rest angles & symmetric spawn arch */
      var totalRestA = 0;
      for (k = 0; k < nodeCount; k++) {
        if (k > 0 && k < nodeCount - 1) {
          if (itemProfile.restAngles && itemProfile.restAngles[k - 1] !== undefined) {
            restAngle[k] = itemProfile.restAngles[k - 1];
          } else {
            restAngle[k] = itemProfile.restCurve || 0;
          }
          totalRestA += restAngle[k];
        } else {
          restAngle[k] = 0;
        }
      }

      /* Spawn symmetrically arched horizontally above pan bowl at chopsticks */
      angleAcc = -totalRestA * 0.25;
      prevX = dropBaseX - halfLen;
      prevY = dropBaseY;
      for (k = 0; k < nodeCount; k++) {
        rad[k] = itemProfile.radius;
        mVal = (itemProfile.massProfile && itemProfile.massProfile[k] !== undefined) ? itemProfile.massProfile[k] : 1.0;
        invMass[k] = 1.0 / mVal;
        squash[k] = 1.0;
        squashVel[k] = 0.0;
        wasAbovePan[k] = 1;
        panMask[k] = 0;
        targetMask[k] = 0;
        pocketMask[k] = 0;
        trampCooldown[k] = 0;

        if (k === 0) {
          nx[k] = prevX;
          ny[k] = prevY;
        } else {
          nx[k] = prevX + Math.cos(angleAcc) * segLen;
          ny[k] = prevY + Math.sin(angleAcc) * segLen;
          prevX = nx[k];
          prevY = ny[k];
        }
        px[k] = nx[k];
        py[k] = ny[k];
        vx[k] = 0;
        vy[k] = 0;

        if (k > 0 && k < nodeCount - 1) {
          angleAcc += restAngle[k] * 0.5;
        }
      }

      /* Re-center spine horizontally on dropBaseX */
      var sumX = 0;
      var sumY = 0;
      for (k = 0; k < nodeCount; k++) {
        sumX += nx[k];
        sumY += ny[k];
      }
      var shiftX = dropBaseX - (sumX / nodeCount);
      var shiftY = dropBaseY - (sumY / nodeCount);
      for (k = 0; k < nodeCount; k++) {
        nx[k] += shiftX;
        ny[k] += shiftY;
        px[k] = nx[k];
        py[k] = ny[k];
      }

      state = 'dropping';
      flips = 0;
      airJuggles = 0;
      wasAirborneSincePan = false;
      hasLaunched = false;
      heat = 0;
      heatState = 'tender';
      sizzleIntensity = 0;
      sizzleEventTimer = 0;
      settleTimer = 0;
      settleProgress = 0;
      lastEmittedSettle = -1;
      targetContactNodes = 0;
      pocketContactNodes = 0;
      panContactNodes = 0;
      primaryTargetIdx = -1;
      histHead = 0;
      histCount = 0;
      histTargetIdx = -1;
      respawnTimer = 0;
      chopsticksOpen = 0;
      dropTimer = 0;

      minTargetDist = 9999;
      nearX = 0;
      nearY = 0;
      nearTargetId = null;
      touchedTargetFlight = false;
      nearMissEmitted = false;
      nearMissCooldown = 0;
      bonkCooldown = 0;
      impactCooldown = 0;
      greaseCooldown = 0;
      targetProximity = 0;

      resetPanState();
      if (!opts.silent) {
        emitEvent({
          type: 'respawn',
          x: dropBaseX,
          y: dropBaseY,
          attempt: attempt,
          manual: isManual
        });
      }
    }

    function launchWhip(power, isGentle) {
      flips += 1;
      hasLaunched = true;
      minTargetDist = 9999;
      touchedTargetFlight = false;
      nearMissEmitted = false;

      if (isGentle) {
        pan.state = 'tilting';
        pan.phaseTime = 0;
        pan.whipStartAngle = pan.angle;
        pan.whipStartX = pan.x;
        pan.whipStartY = pan.y;
        pan.tiltDuration = 0.22;
        pan.tiltHold = 1.35;
        pan.tiltPeakAngle = 0.30;
        pan.whipPower = clamp(power, 0.05, 0.2);
        emitEvent({
          type: 'pan_whip',
          power: +pan.whipPower.toFixed(3),
          isGentleTap: true,
          peakAngle: +pan.tiltPeakAngle.toFixed(3),
          x: pan.x + panLength * 0.5,
          y: pan.y
        });
      } else {
        var u = clamp((power - 0.18) / 0.82, 0.0, 1.0);
        pan.state = 'whipping';
        pan.phaseTime = 0;
        pan.whipStartAngle = pan.angle;
        pan.whipStartX = pan.x;
        pan.whipStartY = pan.y;
        pan.whipPeakAngle = 0.20 + 0.62 * u;
        pan.whipPower = clamp(power, 0.18, 1.0);
        pan.whipDuration = 0.24 - 0.02 * u;
        pan.whipImpulseApplied = false;
        emitEvent({
          type: 'pan_whip',
          power: +pan.whipPower.toFixed(3),
          isGentleTap: false,
          peakAngle: +pan.whipPeakAngle.toFixed(3),
          x: pan.x + panLength * 0.5,
          y: pan.y
        });
      }
    }

    function setInput(isDown) {
      var down = !!isDown;
      if (state === 'victory' || state === 'burnt' || state === 'hazard' || state === 'falling') {
        pan.inputDown = false;
        return;
      }
      if (down && !pan.inputDown) {
        pan.inputDown = true;
        pan.holdTime = 0;
        pan.charge = 0;
        pan.state = 'charging';
      } else if (!down && pan.inputDown) {
        pan.inputDown = false;
        var ht = pan.holdTime;
        var ch = pan.charge;
        pan.holdTime = 0;
        pan.charge = 0;
        if (ht < 0.14) {
          launchWhip(ch, true);
        } else {
          launchWhip(ch, false);
        }
      }
    }

    function cancelCharge() {
      pan.inputDown = false;
      pan.holdTime = 0;
      pan.charge = 0;
      if (pan.state === 'charging') {
        if (Math.abs(pan.angle) < 0.004 && Math.abs(pan.x - panBaseX) < 0.25 && Math.abs(pan.y - panBaseY) < 0.25) {
          pan.angle = 0;
          pan.x = panBaseX;
          pan.y = panBaseY;
          pan.state = 'idle';
        } else {
          pan.state = 'recovering';
          pan.phaseTime = 0;
        }
      }
      return getSnapshot();
    }

    function triggerInstantFlip(power) {
      if (state === 'victory' || state === 'burnt' || state === 'hazard' || state === 'falling') {
        return;
      }
      var p = (power === undefined || power === null) ? 0.52 : clamp(+power, 0.05, 1.0);
      pan.inputDown = false;
      pan.holdTime = 0;
      pan.charge = 0;
      if (p < 0.18) {
        launchWhip(p, true);
      } else {
        /* Briefly cock pan visually to -0.18*p before whipping up */
        pan.angle = -0.18 * p;
        pan.prevAngle = pan.angle;
        launchWhip(p, false);
      }
    }

    function stepPan(dt) {
      pan.prevX = pan.x;
      pan.prevY = pan.y;
      pan.prevAngle = pan.angle;

      if (pan.state === 'charging' && pan.inputDown) {
        pan.holdTime += dt;
        pan.charge = clamp(pan.holdTime / 0.68, 0, 1);
        var targetA = -0.18 * pan.charge;
        var targetX = panBaseX - 9 * pan.charge;
        var targetY = panBaseY + 6 * pan.charge;
        var lerp = 1 - Math.exp(-18 * dt);
        pan.angle += (targetA - pan.angle) * lerp;
        pan.x += (targetX - pan.x) * lerp;
        pan.y += (targetY - pan.y) * lerp;
      } else if (pan.state === 'whipping') {
        pan.phaseTime += dt;
        var u = clamp(pan.phaseTime / pan.whipDuration, 0, 1);
        /* Real chef J-curve wrist whip: angle follows through upward while wrist stays retracted until recovery lowers the pan */
        var angleEase = u * u * (3 - 2 * u);
        pan.angle = pan.whipStartAngle + (pan.whipPeakAngle - pan.whipStartAngle) * angleEase;
        var retract = Math.sin(u * Math.PI * 0.5);
        var wristX = panBaseX - (26 + 12 * pan.whipPower) * retract;
        var wristY = panBaseY + (16 + 8 * pan.whipPower) * retract;
        pan.x = pan.whipStartX + (wristX - pan.whipStartX) * retract;
        pan.y = pan.whipStartY + (wristY - pan.whipStartY) * retract;
        if (u >= 1) {
          pan.state = 'recovering';
          pan.phaseTime = 0;
        }
      } else if (pan.state === 'tilting') {
        pan.phaseTime += dt;
        var tRise = pan.tiltDuration;
        var tHold = pan.tiltHold;
        if (pan.phaseTime <= tRise) {
          var tu = pan.phaseTime / tRise;
          var te = tu * tu * (3 - 2 * tu);
          pan.angle = pan.whipStartAngle + (pan.tiltPeakAngle - pan.whipStartAngle) * te;
          pan.x = panBaseX - 4 * te;
          pan.y = panBaseY + 2 * te;
        } else if (pan.phaseTime <= tRise + tHold) {
          pan.angle = pan.tiltPeakAngle;
          pan.x = panBaseX - 4;
          pan.y = panBaseY + 2;
        } else {
          pan.state = 'recovering';
          pan.phaseTime = 0;
        }
      } else if (pan.state === 'recovering') {
        pan.phaseTime += dt;
        var rLerp = 1 - Math.exp(-8.5 * dt);
        pan.angle += (0 - pan.angle) * rLerp;
        pan.x += (panBaseX - pan.x) * rLerp;
        pan.y += (panBaseY - pan.y) * rLerp;
        if (Math.abs(pan.angle) < 0.004 && Math.abs(pan.x - panBaseX) < 0.25 && Math.abs(pan.y - panBaseY) < 0.25) {
          pan.angle = 0;
          pan.x = panBaseX;
          pan.y = panBaseY;
          pan.state = 'idle';
        }
      } else {
        pan.angle *= Math.exp(-12 * dt);
        pan.x += (panBaseX - pan.x) * (1 - Math.exp(-12 * dt));
        pan.y += (panBaseY - pan.y) * (1 - Math.exp(-12 * dt));
      }

      pan.vx = (pan.x - pan.prevX) / dt;
      pan.vy = (pan.y - pan.prevY) / dt;
      pan.omega = (pan.angle - pan.prevAngle) / dt;
      updatePanSegments();
    }

    function solveDistanceConstraints() {
      var k, dx, dy, d, diff, w0, w1, wSum, corr;
      var minSkip = segLen * 1.15;
      for (k = 0; k < nodeCount - 1; k++) {
        dx = nx[k + 1] - nx[k];
        dy = ny[k + 1] - ny[k];
        d = Math.sqrt(dx * dx + dy * dy);
        if (d < 1e-6) continue;
        diff = (d - segLen) / d;
        w0 = invMass[k];
        w1 = invMass[k + 1];
        wSum = w0 + w1;
        if (wSum <= 0) continue;
        corr = diff / wSum;
        nx[k] += dx * corr * w0;
        ny[k] += dy * corr * w0;
        nx[k + 1] -= dx * corr * w1;
        ny[k + 1] -= dy * corr * w1;
      }
      /* Prevent 180-degree self-folding with 2-hop minimum chord */
      for (k = 0; k < nodeCount - 2; k++) {
        dx = nx[k + 2] - nx[k];
        dy = ny[k + 2] - ny[k];
        d = Math.sqrt(dx * dx + dy * dy);
        if (d < minSkip && d > 1e-5) {
          diff = (d - minSkip) / d;
          w0 = invMass[k];
          w1 = invMass[k + 2];
          wSum = w0 + w1;
          corr = (diff * 0.45) / wSum;
          nx[k] += dx * corr * w0;
          ny[k] += dy * corr * w0;
          nx[k + 2] -= dx * corr * w1;
          ny[k + 2] -= dy * corr * w1;
        }
      }
    }

    function solveBendingConstraints(effBend) {
      var k, v1x, v1y, v2x, v2y, l1, l2, cross, dot, theta, targetA, C;
      var n1x, n1y, n2x, n2y, g0x, g0y, g2x, g2y, g1x, g1y;
      var w0, w1, w2, denom, alpha, lam;
      /* Map stiffness [0.05..2.5] into true XPBD compliance calibrated to 1/segLen^2 (~0.016..0.035) */
      var stiff = clamp(effBend, 0.04, 3.0);
      alpha = (heatState === 'crispy' ? 0.00075 : 0.0105) / (stiff * stiff);
      var straightFactor = heatState === 'crispy' ? 0.04 : (pocketContactNodes >= 1 ? 0.15 : 1.0);

      for (k = 1; k < nodeCount - 1; k++) {
        v1x = nx[k] - nx[k - 1];
        v1y = ny[k] - ny[k - 1];
        v2x = nx[k + 1] - nx[k];
        v2y = ny[k + 1] - ny[k];
        l1 = Math.sqrt(v1x * v1x + v1y * v1y);
        l2 = Math.sqrt(v2x * v2x + v2y * v2y);
        if (l1 < 1e-4 || l2 < 1e-4) continue;

        cross = v1x * v2y - v1y * v2x;
        dot = v1x * v2x + v1y * v2y;
        theta = Math.atan2(cross, dot);
        targetA = restAngle[k] * straightFactor;
        C = theta - targetA;
        if (Math.abs(C) < 1e-5) continue;

        n1x = -v1y / l1;
        n1y = v1x / l1;
        n2x = -v2y / l2;
        n2y = v2x / l2;

        g0x = n1x / l1;
        g0y = n1y / l1;
        g2x = n2x / l2;
        g2y = n2y / l2;
        g1x = -(g0x + g2x);
        g1y = -(g0y + g2y);

        w0 = invMass[k - 1];
        w1 = invMass[k];
        w2 = invMass[k + 1];

        denom = w0 * (g0x * g0x + g0y * g0y) +
                w1 * (g1x * g1x + g1y * g1y) +
                w2 * (g2x * g2x + g2y * g2y) + alpha;
        if (denom < 1e-9) continue;

        lam = -C / denom;
        nx[k - 1] += w0 * lam * g0x;
        ny[k - 1] += w0 * lam * g0y;
        nx[k]     += w1 * lam * g1x;
        ny[k]     += w1 * lam * g1y;
        nx[k + 1] += w2 * lam * g2x;
        ny[k + 1] += w2 * lam * g2y;
      }
    }

    function solvePanCollision(recordContact) {
      var ca = Math.cos(pan.angle);
      var sa = Math.sin(pan.angle);
      var tx = ca;
      var ty = -sa;
      var pnx = -sa;
      var pny = -ca;

      var pca = Math.cos(pan.prevAngle);
      var psa = Math.sin(pan.prevAngle);
      var ptx = pca;
      var pty = -psa;
      var ppnx = -psa;
      var ppny = -pca;

      var k, rN, dx, dy, sCurr, hCurrRaw, surfH, hCurr;
      var pdx, pdy, sPrev, hPrevRaw, surfHPrev, hPrev;
      var slope, invLen, snx, sny, pen, surfVx, surfVy;

      for (k = 0; k < nodeCount; k++) {
        rN = rad[k] + PAN_THICK;
        dx = nx[k] - pan.x;
        dy = ny[k] - pan.y;
        sCurr = dx * tx + dy * ty;
        hCurrRaw = dx * pnx + dy * pny;

        pdx = px[k] - pan.prevX;
        pdy = py[k] - pan.prevY;
        sPrev = pdx * ptx + pdy * pty;
        hPrevRaw = pdx * ppnx + pdy * ppny;

        /* Span check: bowl starts at panBowlStart (heel) and ends at panBowlEnd (front lip) */
        if (sCurr >= panBowlStart - 4 && sCurr <= panBowlEnd + 6) {
          var sClamped = clamp(sCurr, panBowlStart, panBowlEnd);
          surfH = getPanSurfaceHeight(sClamped, panBowlFlatEnd, panBowlEnd, panLipRise);
          hCurr = hCurrRaw - surfH - rN;

          var sPrevClamped = clamp(sPrev, panBowlStart, panBowlEnd);
          surfHPrev = getPanSurfaceHeight(sPrevClamped, panBowlFlatEnd, panBowlEnd, panLipRise);
          hPrev = hPrevRaw - surfHPrev - rN;

          /* Swept anti-tunneling: if node was above or on pan, NEVER allow crossing underneath */
          if ((wasAbovePan[k] === 1 || hPrev >= -8) && hCurr < 0) {
            slope = getPanSurfaceSlope(sClamped, panBowlFlatEnd, panBowlEnd, panLipRise);
            /* Local surface normal in world space: (pn - slope * t) normalized */
            snx = pnx - slope * tx;
            sny = pny - slope * ty;
            invLen = 1 / Math.sqrt(snx * snx + sny * sny);
            snx *= invLen;
            sny *= invLen;

            pen = -hCurr;
            if (pen > maxPanPenetration) maxPanPenetration = pen;

            /* Push strictly along pan upward normal onto top surface */
            if (pan.state === 'whipping' && pan.whipImpulseApplied && pan.phaseTime > 0.025) {
              /* During follow-through after launch impulse, keep strictly vertical clearance so rising lip never swats launched item backward into -x */
              ny[k] -= pen / Math.max(0.45, ca);
            } else {
              nx[k] += pnx * pen;
              ny[k] += pny * pen;
            }

            /* Soft front lip inward containment when resting or charging */
            if (pan.state !== 'whipping' && sCurr > panBowlFlatEnd && slope > 0.05) {
              var lipPush = Math.min(pen * slope * 0.45, 3.0);
              nx[k] -= tx * lipPush;
              ny[k] -= ty * lipPush;
            }

            if (recordContact) {
              panMask[k] = 1;
              cIsPan[k] = 1;
              cNormX[k] = snx;
              cNormY[k] = sny;
              /* Surface velocity at contact point sClamped */
              surfVx = pan.vx + sClamped * pan.omega * pnx;
              surfVy = pan.vy + sClamped * pan.omega * pny;
              cVelX[k] = surfVx;
              cVelY[k] = surfVy;
              cFric[k] = panProfile.friction;
              cRest[k] = panProfile.restitution;
              cVnPre[k] = (vx[k] - surfVx) * snx + (vy[k] - surfVy) * sny;
            }
          } else if (wasAbovePan[k] === 0 && hCurr < 0 && hCurrRaw > -rN - 4) {
            /* Node genuinely underneath pan bowl hitting bottom */
            var botPen = (hCurrRaw + rN);
            if (botPen > 0) {
              nx[k] -= pnx * botPen;
              ny[k] -= pny * botPen;
              if (recordContact) {
                cIsPan[k] = 1;
                cNormX[k] = -pnx;
                cNormY[k] = -pny;
                cVelX[k] = pan.vx;
                cVelY[k] = pan.vy;
                cFric[k] = panProfile.friction;
                cRest[k] = 0.25;
                cVnPre[k] = (vx[k] - pan.vx) * (-pnx) + (vy[k] - pan.vy) * (-pny);
              }
            }
          }
        } else {
          /* Rounded front tip and back heel end-caps */
          var capX, capY;
          if (sCurr < panBowlStart - 4 && sCurr > panBowlStart - rN - 6) {
            capX = pan.segments[0].x1;
            capY = pan.segments[0].y1;
            testCircleCircle(nx[k], ny[k], rad[k], capX, capY, PAN_THICK);
            if (_hit.collided) {
              nx[k] += _hit.nx * _hit.pen;
              ny[k] += _hit.ny * _hit.pen;
              if (recordContact && _hit.ny < 0.2) {
                panMask[k] = 1;
                cIsPan[k] = 1;
                cNormX[k] = _hit.nx;
                cNormY[k] = _hit.ny;
                cVelX[k] = pan.vx;
                cVelY[k] = pan.vy;
                cFric[k] = panProfile.friction * 0.65;
                cRest[k] = 0.08;
                cVnPre[k] = (vx[k] - pan.vx) * _hit.nx + (vy[k] - pan.vy) * _hit.ny;
              }
            }
          } else if (sCurr > panBowlEnd + 6 && sCurr < panBowlEnd + rN + 8) {
            capX = pan.segments[1].x2;
            capY = pan.segments[1].y2;
            testCircleCircle(nx[k], ny[k], rad[k], capX, capY, PAN_THICK);
            if (_hit.collided) {
              nx[k] += _hit.nx * _hit.pen;
              ny[k] += _hit.ny * _hit.pen;
              if (recordContact) {
                panMask[k] = 1;
                cIsPan[k] = 1;
                cNormX[k] = _hit.nx;
                cNormY[k] = _hit.ny;
                cVelX[k] = pan.vx + panBowlEnd * pan.omega * pnx;
                cVelY[k] = pan.vy + panBowlEnd * pan.omega * pny;
                cFric[k] = panProfile.friction;
                cRest[k] = panProfile.restitution;
                cVnPre[k] = (vx[k] - cVelX[k]) * _hit.nx + (vy[k] - cVelY[k]) * _hit.ny;
              }
            }
          }
        }
      }
    }

    function testColliderForNode(col, x, y, r) {
      resetHit();
      var type = col.type;
      var k;

      if (type === 'box') {
        testCircleBox(x, y, r, col.x, col.y, col.w, col.h, col.cosA, col.sinA);
        return;
      }

      if (type === 'circle') {
        testCircleCircle(x, y, r, col.x, col.y, col.r);
        return;
      }

      if (type === 'capsule' || (type === 'slope' && col.hasEndpoints)) {
        testCircleSegment(x, y, r, col.x1, col.y1, col.x2, col.y2, col.r);
        return;
      }

      if (type === 'slope') {
        testCircleBox(x, y, r, col.x, col.y, col.w, col.h, col.cosA, col.sinA);
        return;
      }

      if (type === 'arc_bowl') {
        var bestPen = -1;
        var minDist = 9999;
        var bNx = 0, bNy = -1, bCx = col.x, bCy = col.y;
        var anyHit = false;
        var sumNx = 0, sumNy = 0, sumPen = 0, hitCnt = 0;

        for (k = 0; k < col.arcSegCount; k++) {
          testCircleSegment(
            x, y, r,
            col.arcWorldX[k], col.arcWorldY[k],
            col.arcWorldX[k + 1], col.arcWorldY[k + 1],
            col.thickness
          );
          if (_hit.dist < minDist) {
            minDist = _hit.dist;
            if (!anyHit) {
              bCx = _hit.cx;
              bCy = _hit.cy;
            }
          }
          if (_hit.collided) {
            anyHit = true;
            sumNx += _hit.nx * _hit.pen;
            sumNy += _hit.ny * _hit.pen;
            sumPen += _hit.pen;
            hitCnt += 1;
            if (_hit.pen > bestPen) {
              bestPen = _hit.pen;
              bNx = _hit.nx;
              bNy = _hit.ny;
              bCx = _hit.cx;
              bCy = _hit.cy;
            }
          }
        }

        /* Check if node sits inside or cradled across the concave bowl pocket */
        var dx = x - col.x;
        var dy = y - col.y;
        var lx = dx * col.cosA + dy * col.sinA;
        var ly = -dx * col.sinA + dy * col.cosA;
        var hw = col.w * 0.5;
        var insidePocket = (Math.abs(lx) <= hw + r * 0.55 && ly >= -col.h * 0.65 - r - col.thickness - 8 && ly <= col.h * 0.65 + col.thickness + 4);

        if (anyHit) {
          var nLen = Math.sqrt(sumNx * sumNx + sumNy * sumNy);
          if (hitCnt > 1 && nLen > 1e-5) {
            _hit.nx = sumNx / nLen;
            _hit.ny = sumNy / nLen;
            _hit.pen = bestPen;
          } else {
            _hit.nx = bNx;
            _hit.ny = bNy;
            _hit.pen = bestPen;
          }
          _hit.collided = true;
          _hit.cx = bCx;
          _hit.cy = bCy;
          _hit.dist = -bestPen;
          _hit.inPocket = insidePocket;
        } else {
          _hit.collided = false;
          _hit.dist = minDist;
          _hit.cx = bCx;
          _hit.cy = bCy;
          _hit.inPocket = insidePocket && minDist < 12;
        }
        return;
      }

      if (type === 'brick_gap') {
        /* Top brick block & bottom brick block around slot [localGapY - gapH/2, localGapY + gapH/2] */
        var halfH = col.h * 0.5;
        var slotTop = col.localGapY - col.gapH * 0.5;
        var slotBot = col.localGapY + col.gapH * 0.5;
        var topH = slotTop - (-halfH);
        var botH = halfH - slotBot;
        var topCenterLy = -halfH + topH * 0.5;
        var botCenterLy = slotBot + botH * 0.5;

        var topWx = col.x - topCenterLy * col.sinA;
        var topWy = col.y + topCenterLy * col.cosA;
        var botWx = col.x - botCenterLy * col.sinA;
        var botWy = col.y + botCenterLy * col.cosA;

        var ldx = x - col.x;
        var ldy = y - col.y;
        var localX = ldx * col.cosA + ldy * col.sinA;
        var localY = -ldx * col.sinA + ldy * col.cosA;
        var inSlotHoriz = (Math.abs(localX) <= col.w * 0.5 + r * 0.25);
        var inSlotVert = (localY >= slotTop - r * 0.35 && localY <= slotBot + r * 0.35);
        var inSlot = inSlotHoriz && inSlotVert;

        var bestHit = false;
        var bestP = -1;
        var hNx = 0, hNy = -1, hCx = col.x, hCy = col.y;
        var hitBot = false;

        if (topH > 1) {
          testCircleBox(x, y, r, topWx, topWy, col.w, topH, col.cosA, col.sinA);
          if (_hit.collided && _hit.pen > bestP) {
            /* Realistic beveled brick corner at slot entrance prevents discrete-sphere bead snagging */
            if (localX < -col.w * 0.5 + 6 && localY > slotTop - 13 && localY <= slotTop + r) {
              var clnxT = -0.16;
              var clnyT = 0.987;
              _hit.nx = clnxT * col.cosA - clnyT * col.sinA;
              _hit.ny = clnxT * col.sinA + clnyT * col.cosA;
              _hit.pen = Math.min(_hit.pen, Math.max(0.5, (slotTop + r) - localY));
            }
            bestHit = true;
            bestP = _hit.pen;
            hNx = _hit.nx;
            hNy = _hit.ny;
            hCx = _hit.cx;
            hCy = _hit.cy;
          }
        }
        if (botH > 1) {
          testCircleBox(x, y, r, botWx, botWy, col.w, botH, col.cosA, col.sinA);
          if (_hit.collided && _hit.pen > bestP) {
            /* Realistic beveled brick sill corner at slot entrance */
            if (localX < -col.w * 0.5 + 6 && localY < slotBot + 13 && localY >= slotBot - r) {
              var clnxB = -0.16;
              var clnyB = -0.987;
              _hit.nx = clnxB * col.cosA - clnyB * col.sinA;
              _hit.ny = clnxB * col.sinA + clnyB * col.cosA;
              _hit.pen = Math.min(_hit.pen, Math.max(0.5, localY - (slotBot - r)));
            }
            bestHit = true;
            bestP = _hit.pen;
            hNx = _hit.nx;
            hNy = _hit.ny;
            hCx = _hit.cx;
            hCy = _hit.cy;
            hitBot = true;
          }
        }
        if (col.backstop) {
          var bsLx = col.w * 0.5 - 4;
          var bsWx = col.x + bsLx * col.cosA - col.localGapY * col.sinA;
          var bsWy = col.y + bsLx * col.sinA + col.localGapY * col.cosA;
          testCircleBox(x, y, r, bsWx, bsWy, 8, col.gapH + 8, col.cosA, col.sinA);
          if (_hit.collided && _hit.pen > bestP) {
            bestHit = true;
            bestP = _hit.pen;
            hNx = _hit.nx;
            hNy = _hit.ny;
            hCx = _hit.cx;
            hCy = _hit.cy;
          }
        }

        /* Distance to the TARGET slot center line (for near-miss detector) */
        var clampSlotX = clamp(localX, -col.w * 0.5, col.w * 0.5);
        var slotDx = localX - clampSlotX;
        var slotDy = localY - col.localGapY;
        var slotDist = Math.max(0, Math.sqrt(slotDx * slotDx + slotDy * slotDy) - Math.max(2, col.gapH * 0.5 - r));

        _hit.collided = bestHit;
        _hit.pen = bestHit ? bestP : 0;
        _hit.nx = hNx;
        _hit.ny = hNy;
        _hit.cx = bestHit ? hCx : (col.x + clampSlotX * col.cosA - col.localGapY * col.sinA);
        _hit.cy = bestHit ? hCy : (col.y + clampSlotX * col.sinA + col.localGapY * col.cosA);
        _hit.dist = inSlot ? 0 : slotDist;
        _hit.inPocket = inSlot;
        /* Only bottom sill inside the slot counts as target contact (not top roof of wall!) */
        _hit.slotSill = inSlot && (hitBot || localY >= col.localGapY - col.gapH * 0.25);
        return;
      }
    }

    function solveWorldColliders(recordContact) {
      var k, idx, col, r, relX, relY, svx, svy, vn;
      var hazardHit = -1;
      var hazardX = 0;
      var hazardY = 0;

      for (k = 0; k < nodeCount; k++) {
        r = rad[k];
        for (idx = 0; idx < colliders.length; idx++) {
          col = colliders[idx];
          testColliderForNode(col, nx[k], ny[k], r);
          if (_hit.collided) {
            nx[k] += _hit.nx * _hit.pen;
            ny[k] += _hit.ny * _hit.pen;

            if (col.motion && col.motion.kind === 'seesaw') {
              /* Apply physical lever torque from spine node weight */
              var sdx = _hit.cx - col.x;
              var sdy = _hit.cy - col.y;
              var arm = sdx * col.cosA + sdy * col.sinA;
              var pushMag = Math.max(0, -_hit.ny) * (0.045 / Math.max(0.3, invMass[k]));
              col.seesawTorque += arm * pushMag;
            }

            if (recordContact) {
              if (col.role === 'hazard' && hazardHit < 0) {
                hazardHit = idx;
                hazardX = _hit.cx;
                hazardY = _hit.cy;
              }

              relX = _hit.cx - col.x;
              relY = _hit.cy - col.y;
              svx = col.vx - col.omega * relY;
              svy = col.vy + col.omega * relX;
              vn = (vx[k] - svx) * _hit.nx + (vy[k] - svy) * _hit.ny;

              var isTargetContact = false;
              if (col.role === 'target') {
                if (col.type === 'brick_gap') {
                  isTargetContact = _hit.slotSill || _hit.inPocket;
                } else {
                  isTargetContact = true;
                }
              }

              /* Keep the most significant contact per node (prefer target contacts) */
              if (colIndexHit[k] < 0 || (isTargetContact && cIsTarget[k] === 0)) {
                colIndexHit[k] = idx;
                cNormX[k] = _hit.nx;
                cNormY[k] = _hit.ny;
                cVelX[k] = svx;
                cVelY[k] = svy;
                cFric[k] = col.friction;
                cRest[k] = col.restitution;
                cVnPre[k] = vn;
                cIsTarget[k] = isTargetContact ? 1 : 0;
                cIsPocket[k] = (_hit.inPocket && col.role === 'target') ? 1 : 0;
              }
              if (isTargetContact) {
                targetMask[k] = 1;
                if (_hit.inPocket) {
                  pocketMask[k] = 1;
                }
              }
            }
          } else if (recordContact && col.role === 'target' && _hit.inPocket && col.type === 'brick_gap') {
            /* Node suspended neatly inside tight brick gap counts toward pocket awareness */
            pocketMask[k] = 1;
          }
        }
      }

      if (hazardHit >= 0 && state !== 'hazard' && state !== 'victory') {
        state = 'hazard';
        respawnTimer = 0.42;
        pan.inputDown = false;
        pan.holdTime = 0;
        pan.charge = 0;
        pendingHazardPop = true;
        emitEvent({
          type: 'hazard_pop',
          x: hazardX,
          y: hazardY,
          colliderId: colliders[hazardHit].id
        });
      }
    }

    function applyPanWhipVelocities() {
      if (pan.state !== 'whipping') return;
      var u = clamp(pan.phaseTime / pan.whipDuration, 0, 1);
      /* Apply forward-upward scoop impulse right as the pan engages upward stroke */
      if (u < 0.05 || pan.whipImpulseApplied) return;

      var ca = Math.cos(pan.angle);
      var sa = Math.sin(pan.angle);
      var tx = ca;
      var ty = -sa;
      var pnx = -sa;
      var pny = -ca;

      /* Expand mid-air catch/juggle envelope by pan juggleWindow (wok=1.50, maglev=1.25, iron=1.00) */
      var jw = wasAirborneSincePan ? (panProfile.juggleWindow || 1.0) : 1.0;
      var sPad = (jw - 1.0) * 14.0;
      var hEligMax = 26 * jw;
      var hEligMin = -18 * (1.0 + (jw - 1.0) * 0.5);
      var hApplyMax = 36 * jw;
      var hApplyMin = -22 * (1.0 + (jw - 1.0) * 0.5);

      /* Check how many nodes are on or immediately inside pan launch envelope */
      var eligible = 0;
      var avgY = 0;
      var inBowlCnt = 0;
      var k, dx, dy, s, h;
      for (k = 0; k < nodeCount; k++) {
        dx = nx[k] - pan.x;
        dy = ny[k] - pan.y;
        s = dx * tx + dy * ty;
        h = dx * pnx + dy * pny - getPanSurfaceHeight(clamp(s, panBowlStart, panBowlEnd), panBowlFlatEnd, panBowlEnd, panLipRise) - rad[k] - PAN_THICK;
        if (s >= panBowlStart - 12 - sPad && s <= panBowlEnd + 16 + sPad && h <= hEligMax && h >= hEligMin) {
          eligible += 1;
          if (panMask[k] === 1 || (s >= panBowlStart - 6 && s <= panBowlEnd + 8 && h <= 16 && h >= -16)) {
            avgY += ny[k];
            inBowlCnt += 1;
          }
        }
      }
      if (eligible === 0) return;

      pan.whipImpulseApplied = true;
      var pNorm = clamp((pan.whipPower - 0.18) / 0.82, 0.0, 1.0);
      var boost = panProfile.launchBoost;
      /* Tuned parabolic launch vector keeping 0..100% charge cleanly inside 480x540 viewport */
      var baseVx = (115 + 200 * pNorm) * boost;
      var baseVy = -(275 + 275 * pNorm) * boost;

      /* Rigid ('crispy') items launch flat & straight like a dart; soft ('tender') items whip-curl softly without vertical pole-vaulting */
      var flopSpin = (heatState === 'crispy') ? 0.008 : (heatState === 'tender' ? 0.30 : 0.14);
      var midS = (panBowlStart + panBowlEnd) * 0.5;
      var halfSpan = (panBowlEnd - panBowlStart) * 0.5;

      /* Only average nodes actually contacting inside the pan bowl so overhanging tips are never teleported */
      if (inBowlCnt > 0) {
        avgY /= inBowlCnt;
      }

      for (k = 0; k < nodeCount; k++) {
        dx = nx[k] - pan.x;
        dy = ny[k] - pan.y;
        s = dx * tx + dy * ty;
        h = dx * pnx + dy * pny - getPanSurfaceHeight(clamp(s, panBowlStart, panBowlEnd), panBowlFlatEnd, panBowlEnd, panLipRise) - rad[k] - PAN_THICK;
        if (s >= panBowlStart - 18 - sPad && s <= panBowlEnd + 24 + sPad && h <= hApplyMax && h >= hApplyMin) {
          var lever = clamp((s - midS) / halfSpan, -1, 1);
          /* Asymmetric mass (salted_fish) naturally adds lively whip torque */
          var massSpin = (invMass[k] - 1.0) * 0.22;
          var nodeVx = baseVx * (1.0 - lever * flopSpin * 0.22 + massSpin * 0.35);
          var nodeVy = baseVy * (1.0 + lever * flopSpin + massSpin);
          var inBowlNode = (panMask[k] === 1 || (s >= panBowlStart - 6 && s <= panBowlEnd + 8 && h <= 16 && h >= -16));
          /* Clean vertical liftoff clearance above pan surface without stretching overhanging nodes */
          if (heatState === 'crispy' && !wasAirborneSincePan && inBowlCnt > 0 && inBowlNode) {
            ny[k] = avgY - 8.0;
          } else {
            ny[k] -= 8.0;
          }
          px[k] = nx[k];
          py[k] = ny[k];
          if (wasAirborneSincePan) {
            vx[k] = vx[k] * 0.18 + nodeVx * 0.94;
            vy[k] = Math.min(vy[k] * 0.12 + nodeVy * 0.96, nodeVy * 0.85);
          } else {
            vx[k] = nodeVx;
            vy[k] = nodeVy;
          }
          squash[k] = Math.min(1.26, squash[k] + 0.16);
        }
      }

      if (wasAirborneSincePan) {
        airJuggles += 1;
        wasAirborneSincePan = false;
      }
      state = 'flying';
    }

    function applyZonesAndForces(dt) {
      var gBase = GRAVITY * levelGravityScale * itemProfile.gravityScale;
      var k, zi, z, inZone, dx, dy, d, fx, fy;
      var airborne = (panContactNodes === 0 && targetContactNodes === 0);

      for (k = 0; k < nodeCount; k++) {
        if (trampCooldown[k] > 0) trampCooldown[k] = Math.max(0, trampCooldown[k] - dt);
        fx = 0;
        fy = gBase;

        /* Aerodynamic glide lift for boss_pie / light items */
        if (airborne && itemProfile.glideLift > 0) {
          var hSpeed = Math.abs(vx[k]);
          if (hSpeed > 45) {
            fy -= Math.min(gBase * 0.55, hSpeed * itemProfile.glideLift * 0.85);
          }
          if (vy[k] > 30) {
            fy -= vy[k] * itemProfile.glideLift * 1.4;
          }
        }

        for (zi = 0; zi < zones.length; zi++) {
          z = zones[zi];
          if (z.activeFactor <= 0.01) continue;

          if (z.type === 'wind') {
            inZone = false;
            if (z.r > 0) {
              dx = nx[k] - z.x;
              dy = ny[k] - z.y;
              inZone = (dx * dx + dy * dy <= z.r * z.r);
            } else {
              inZone = (Math.abs(nx[k] - z.x) <= z.w * 0.5 && Math.abs(ny[k] - z.y) <= z.h * 0.5);
            }
            if (inZone) {
              var wMul = itemProfile.windLift * z.activeFactor * perkMods.windScale;
              fx += z.fx * wMul;
              fy += z.fy * wMul;
            }
          } else if (z.type === 'gravity_well') {
            dx = z.x - nx[k];
            dy = z.y - ny[k];
            d = Math.sqrt(dx * dx + dy * dy);
            if (d < z.r && d > 4) {
              var pull = (1 - d / z.r) * z.power * z.activeFactor;
              fx += (dx / d) * pull;
              fy += (dy / d) * pull;
            }
          } else if (z.type === 'trampoline' && trampCooldown[k] <= 0) {
            var ca = Math.cos(z.angle);
            var sa = Math.sin(z.angle);
            dx = nx[k] - z.x;
            dy = ny[k] - z.y;
            var lx = dx * ca + dy * sa;
            var ly = -dx * sa + dy * ca;
            var hitTramp = z.r > 0
              ? (dx * dx + dy * dy <= (z.r + rad[k]) * (z.r + rad[k]))
              : (Math.abs(lx) <= z.w * 0.5 + rad[k] && Math.abs(ly) <= z.h * 0.5 + rad[k]);
            if (hitTramp) {
              var tnx = -sa;
              var tny = -ca;
              var vInto = vx[k] * tnx + vy[k] * tny;
              if (vInto < 80) {
                var launchSpd = z.power;
                vx[k] = vx[k] * 0.88 + tnx * (launchSpd - vInto);
                vy[k] = vy[k] * 0.25 + tny * launchSpd;
                trampCooldown[k] = 0.16;
                squash[k] = 1.28;
                if (impactCooldown <= 0) {
                  impactCooldown = 0.08;
                  emitEvent({
                    type: 'impact',
                    x: nx[k],
                    y: ny[k],
                    speed: +Math.abs(vInto).toFixed(1),
                    impulse: +launchSpd.toFixed(1),
                    role: 'zone',
                    colliderId: z.id,
                    surface: 'trampoline'
                  });
                }
              }
            }
          }
        }

        /* Integrate velocity & position */
        vx[k] += fx * dt;
        vy[k] += fy * dt;

        /* Subtle air drag for realism */
        var airDrag = airborne ? 0.9992 : 0.9985;
        vx[k] *= airDrag;
        vy[k] *= airDrag;

        /* Clamp extreme speeds for numerical stability */
        var spd2 = vx[k] * vx[k] + vy[k] * vy[k];
        if (spd2 > 1600 * 1600) {
          var invS = 1600 / Math.sqrt(spd2);
          vx[k] *= invS;
          vy[k] *= invS;
        }

        nx[k] += vx[k] * dt;
        ny[k] += vy[k] * dt;
      }
    }

    function applyPostSolveVelocities(dt) {
      var k, rvx, rvy, vn, vtx, vty, vt, mu, rest, impN, newVn, fricScale;
      var heatFricAdd = (heatState === 'golden') ? 0.24 : (heatState === 'crispy' ? 0.06 : 0.0);
      var itemFric = clamp(itemProfile.friction + heatFricAdd, 0.05, 0.99);
      var itemRest = itemProfile.restitution;
      var strongestImpact = 0;
      var impactX = 0, impactY = 0, impactColIdx = -1, impactIsPan = false;
      var bonkSpeed = 0, bonkX = 0, bonkY = 0, bonkColIdx = -1;

      for (k = 0; k < nodeCount; k++) {
        /* Derive post-XPBD velocity */
        var postVx = (nx[k] - px[k]) / dt;
        var postVy = (ny[k] - py[k]) / dt;
        if (pan.state === 'whipping' && pan.whipImpulseApplied) {
          /* Keep clean parabolic velocity while pan completes visual follow-through swing */
          if (cIsPan[k] === 1) {
            /* Do not overwrite clean launch velocity with lip-clearance jump */
            if (vy[k] > -120) vy[k] = -120;
            continue;
          }
          /* Only accept small constraint deltas on non-contacting nodes */
          vx[k] = vx[k] * 0.85 + postVx * 0.15;
          vy[k] = vy[k] * 0.85 + postVy * 0.15;
          continue;
        } else {
          vx[k] = postVx;
          vy[k] = postVy;
        }
        /* Gentle heel rollover speed control so sliding off pan heel drops cleanly into under-pan ladle (x~62) */
        if ((pan.state === 'tilting' || pan.state === 'recovering') && nx[k] < pan.x + panBowlStart + 52 && ny[k] < pan.y + 42 && vx[k] < -26) {
          vx[k] = -26 + (vx[k] + 26) * 0.62;
        }

        /* Spring-back squash visual factor */
        var sqAcc = (1.0 - squash[k]) * 180 - squashVel[k] * 14;
        squashVel[k] += sqAcc * dt;
        squash[k] = clamp(squash[k] + squashVel[k] * dt, 0.76, 1.32);

        if (cIsPan[k] === 0 && colIndexHit[k] < 0) continue;

        var cnx = cNormX[k];
        var cny = cNormY[k];
        var cvx = cVelX[k];
        var cvy = cVelY[k];

        rvx = vx[k] - cvx;
        rvy = vy[k] - cvy;
        vn = rvx * cnx + rvy * cny;
        vtx = rvx - vn * cnx;
        vty = rvy - vn * cny;
        vt = Math.sqrt(vtx * vtx + vty * vty);

        /* Combine material friction & restitution */
        if (cIsPan[k] === 1) {
          /* On pan, respect pan friction (crucial for maglev low-friction reverse slide!) */
          mu = clamp((panProfile.friction + perkMods.frictionAdd) * (0.65 + itemProfile.friction * 0.45), 0.04, 0.99);
          if (pan.state === 'tilting') {
            /* Hot oil-film sliding during gentle reverse tilt so starter iron pan achieves crisp 1-tap reverse-ladle drops (while maglev stays even slicker) */
            mu = clamp((panProfile.friction + perkMods.frictionAdd) * 0.20, 0.02, 0.45);
          }
          rest = Math.min(itemRest, panProfile.restitution);
        } else {
          mu = clamp(Math.sqrt(itemFric * cFric[k]) + (itemProfile.stickyBonus || 0) + perkMods.frictionAdd, 0.05, 0.995);
          if (itemRest >= 0.55 || cRest[k] >= 0.75) {
            /* High-bounce pinball items (beefball) or bouncy asteroids preserve lively rebound */
            rest = Math.max(itemRest * 0.92, cRest[k]);
          } else {
            /* Soft/sticky foods absorb energy realistically (mochi splats cleanly instead of bouncing!) */
            rest = itemRest * (0.45 + 0.55 * cRest[k]);
          }
          if (cIsTarget[k] === 1 && itemRest < 0.55) {
            rest *= 0.60;
          }
          if (cIsPocket[k] === 1) {
            rest *= 0.35;
          }
        }

        /* Restitution only for genuine non-resting impacts */
        var vnPre = cVnPre[k];
        if (vnPre < -38 && pan.state !== 'whipping') {
          newVn = -vnPre * rest;
          if (newVn > vn) {
            vx[k] += cnx * (newVn - vn);
            vy[k] += cny * (newVn - vn);
            vn = newVn;
          }
          var hitSpd = -vnPre;
          if (hitSpd > 75) {
            squash[k] = clamp(squash[k] + Math.min(0.26, hitSpd * 0.00055), 0.8, 1.32);
          }
          if (hitSpd > strongestImpact) {
            strongestImpact = hitSpd;
            impactX = nx[k];
            impactY = ny[k];
            impactColIdx = colIndexHit[k];
            impactIsPan = (cIsPan[k] === 1);
          }
          if (cIsTarget[k] === 1 && hitSpd > 65 && hitSpd > bonkSpeed) {
            bonkSpeed = hitSpd;
            bonkX = nx[k];
            bonkY = ny[k];
            bonkColIdx = colIndexHit[k];
          }
        } else if (vn < 0) {
          /* Remove residual inward velocity */
          vx[k] -= cnx * vn;
          vy[k] -= cny * vn;
        }

        /* Coulomb + progressive viscous contact friction */
        var colObj = colIndexHit[k] >= 0 ? colliders[colIndexHit[k]] : null;
        if (colObj && colObj.type === 'brick_gap' && cIsPocket[k] === 1 && pocketContactNodes < 4 && rvx > 20) {
          mu *= 0.22;
        }
        if (vt > 1e-4) {
          impN = Math.max(Math.abs(vnPre), GRAVITY * levelGravityScale * dt * 1.45);
          var maxDeltaVt = mu * impN * 1.45;
          /* Sticky foods (mochi, bacon, golden sear) and wet-slap tender landings on non-slippery targets grip cleanly */
          if (cIsPan[k] === 0 && mu > 0.68 && cny < -0.30) {
            var slapGrip = (mu - 0.58) * 1.65;
            maxDeltaVt += vt * Math.min(0.65, slapGrip);
          } else if (cIsPan[k] === 0 && cIsTarget[k] === 1 && heatState === 'tender' && cFric[k] >= 0.42 && cny < -0.35) {
            maxDeltaVt += vt * 0.26;
          }
          if (maxDeltaVt >= vt) {
            vx[k] -= vtx;
            vy[k] -= vty;
          } else {
            fricScale = maxDeltaVt / vt;
            vx[k] -= vtx * fricScale;
            vy[k] -= vty * fricScale;
          }
        }

        /* Concave / target micro-damping to eliminate spoon/bowl ping-pong jitter */
        if (cIsTarget[k] === 1) {
          rvx = vx[k] - cvx;
          rvy = vy[k] - cvy;
          var relSpd = Math.sqrt(rvx * rvx + rvy * rvy);
          var hitCol = colObj;
          if (cIsPocket[k] === 1) {
            if (hitCol && hitCol.type === 'brick_gap' && pocketContactNodes < 4 && relSpd > 28) {
              /* Let a straight crispy sausage glide cleanly into the brick slot while damping vertical chatter */
              var vnSlot = rvx * cnx + rvy * cny;
              var vtSlotX = rvx - vnSlot * cnx;
              var vtSlotY = rvy - vnSlot * cny;
              vx[k] = cvx + vtSlotX * 0.992 + cnx * vnSlot * 0.55;
              vy[k] = cvy + vtSlotY * 0.992 + cny * vnSlot * 0.55;
            } else {
              /* Strong progressive damping inside concave bowl (prevents half-pipe splash-out) or once seated inside brick gap */
              var isBowl = hitCol && hitCol.type === 'arc_bowl';
              var pDamp = isBowl
                ? (relSpd < 45 ? 0.66 : (relSpd < 180 ? 0.74 : 0.80))
                : (relSpd < 45 ? 0.68 : (relSpd < 150 ? 0.85 : 0.94));
              vx[k] = cvx + rvx * pDamp;
              vy[k] = cvy + rvy * pDamp;
              if (relSpd < 9.0) {
                vx[k] = cvx;
                vy[k] = cvy;
              }
            }
          } else if (relSpd < 75 && cny < -0.25) {
            /* Gentle sleep micro-damping on top-supporting targets */
            var tDamp = relSpd < 20 ? 0.82 : 0.93;
            vx[k] = cvx + rvx * tDamp;
            vy[k] = cvy + rvy * tDamp;
            if (relSpd < 4.5 && itemFric > 0.45) {
              vx[k] = cvx;
              vy[k] = cvy;
            }
          }
        }
      }

      if (pan.state === 'idle' && (panProfile.gentleCentering || itemProfile.length > (panBowlEnd - panBowlStart) * 0.95) && Math.abs(pan.angle) < 0.04) {
        var panNodes = 0;
        var sumS = 0;
        var sumVxPan = 0;
        var pCa = Math.cos(pan.angle);
        var pSa = Math.sin(pan.angle);
        for (k = 0; k < nodeCount; k++) {
          if (cIsPan[k] === 1) {
            panNodes += 1;
          }
          sumS += (nx[k] - pan.x) * pCa + (ny[k] - pan.y) * (-pSa);
          sumVxPan += vx[k];
        }
        var avgVxPan = sumVxPan / nodeCount;
        /* Only gently center when item is idle/resting (never fight an active post-tap reverse-ladle slide!) */
        if (panNodes >= 2 && (!hasLaunched || avgVxPan > -18)) {
          var sCenter = (panBowlStart + panBowlFlatEnd) * 0.5;
          var sOffset = (sumS / nodeCount) - sCenter;
          var dampPan = Math.exp(-6.0 * dt);
          var kPull = panProfile.gentleCentering ? 24.0 : 18.0;
          var pullAcc = clamp(-sOffset * kPull, -260, 260);
          var posPull = clamp(-sOffset * 0.025, -0.35, 0.35);
          for (k = 0; k < nodeCount; k++) {
            vx[k] = vx[k] * dampPan + pCa * pullAcc * dt;
            if (Math.abs(sOffset) > 1.5) {
              nx[k] += pCa * posPull;
            }
            if (Math.abs(sOffset) < 2.5 && Math.abs(vx[k]) < 10.0) {
              vx[k] *= 0.65;
            }
          }
        }
      }

      /* Emit impact, target_bonk, and persistent grease_mark events */
      if (strongestImpact > 95 && impactCooldown <= 0) {
        impactCooldown = 0.085;
        var colRef = impactColIdx >= 0 ? colliders[impactColIdx] : null;
        emitEvent({
          type: 'impact',
          x: +impactX.toFixed(1),
          y: +impactY.toFixed(1),
          speed: +strongestImpact.toFixed(1),
          impulse: +(strongestImpact * 0.4).toFixed(1),
          role: impactIsPan ? 'pan' : (colRef ? colRef.role : 'obstacle'),
          colliderId: impactIsPan ? 'pan' : (colRef ? colRef.id : ''),
          surface: impactIsPan ? panId : (colRef ? colRef.type : 'solid')
        });
      }

      if (bonkSpeed > 75 && bonkCooldown <= 0 && bonkColIdx >= 0) {
        bonkCooldown = 0.22;
        var bCol = colliders[bonkColIdx];
        bCol.bonkTimer = 0.42;
        touchedTargetFlight = true;
        emitEvent({
          type: 'target_bonk',
          x: +bonkX.toFixed(1),
          y: +bonkY.toFixed(1),
          speed: +bonkSpeed.toFixed(1),
          colliderId: bCol.id,
          artType: bCol.artType || bCol.type
        });
      }

      if (strongestImpact > 125 && !impactIsPan && impactColIdx >= 0 && greaseCooldown <= 0) {
        greaseCooldown = 0.16;
        var gCol = colliders[impactColIdx];
        var gdx = impactX - gCol.x;
        var gdy = impactY - gCol.y;
        var glx = gdx * gCol.cosA + gdy * gCol.sinA;
        var gly = -gdx * gCol.sinA + gdy * gCol.cosA;
        var gRad = clamp(5 + strongestImpact * 0.014, 5, 13);
        if (greaseMarks.length >= MAX_GREASE) {
          greaseMarks.shift();
        }
        greaseMarks.push({
          x: +impactX.toFixed(1),
          y: +impactY.toFixed(1),
          colliderIndex: impactColIdx,
          colliderId: gCol.id,
          localX: +glx.toFixed(1),
          localY: +gly.toFixed(1),
          r: +gRad.toFixed(1),
          alpha: 0.42
        });
        emitEvent({
          type: 'grease_mark',
          x: +impactX.toFixed(1),
          y: +impactY.toFixed(1),
          nx: 0,
          ny: -1,
          colliderId: gCol.id,
          radius: +gRad.toFixed(1),
          heat: +heat.toFixed(3)
        });
      }
    }

    function updateHeatAndSizzle(dt, cx, cy) {
      if (state === 'victory' || state === 'burnt' || state === 'hazard' || state === 'falling') {
        sizzleIntensity = 0;
        return;
      }
      if (panContactNodes >= 2) {
        var rate = (1.0 / 6.0) * panProfile.heatRate * itemProfile.heatSensitivity;
        heat = Math.min(1.0, heat + rate * dt);
        if (firstFlipSafeCap && flips === 0 && heat > 0.62) {
          heat = 0.62;
        }
        heatState = computeHeatState(heat, getEffectiveGoldenExpand());
        sizzleIntensity = clamp(0.35 + heat * 0.65, 0.35, 1.0);

        sizzleEventTimer += dt;
        if (sizzleEventTimer >= 0.14) {
          sizzleEventTimer = 0;
          emitEvent({
            type: 'sizzle',
            heat: +heat.toFixed(3),
            heatState: heatState,
            intensity: +sizzleIntensity.toFixed(2),
            x: +cx.toFixed(1),
            y: +cy.toFixed(1)
          });
        }

        if (heat >= HEAT_THRESHOLDS.burntAt) {
          heat = 1.0;
          heatState = 'burnt';
          state = 'burnt';
          respawnTimer = 0.45;
          pan.inputDown = false;
          emitEvent({
            type: 'burnt_pop',
            x: +cx.toFixed(1),
            y: +cy.toFixed(1),
            heat: 1.0
          });
          var k;
          for (k = 0; k < nodeCount; k++) {
            vx[k] = (rng() - 0.5) * 240;
            vy[k] = -200 - rng() * 160;
          }
        }
      } else {
        sizzleIntensity = Math.max(0, sizzleIntensity - dt * 3.5);
      }
    }

    function updateSettlementAndNearMiss(dt, cx, cy, avgVx, avgVy) {
      if (state === 'victory' || state === 'burnt' || state === 'hazard' || state === 'falling') {
        return;
      }

      /* Identify primary target collider contacted by most spine nodes */
      var bestIdx = -1;
      var bestCount = 0;
      var idx, k, cnt;
      for (idx = 0; idx < colliders.length; idx++) {
        if (colliders[idx].role !== 'target') continue;
        cnt = 0;
        for (k = 0; k < nodeCount; k++) {
          if (colIndexHit[k] === idx && targetMask[k] === 1) cnt += 1;
        }
        if (cnt > bestCount) {
          bestCount = cnt;
          bestIdx = idx;
        }
      }
      if (bestIdx < 0 && pocketContactNodes > 0) {
        /* Fallback to pocket target collider */
        for (idx = 0; idx < colliders.length; idx++) {
          if (colliders[idx].role === 'target' && (colliders[idx].type === 'brick_gap' || colliders[idx].type === 'arc_bowl')) {
            bestIdx = idx;
            break;
          }
        }
      }
      primaryTargetIdx = bestIdx;

      /* Also measure minimum distance to any target for anticipation & near-miss */
      var curMinDist = 9999;
      var curNearX = cx;
      var curNearY = cy;
      var curNearId = null;
      for (idx = 0; idx < colliders.length; idx++) {
        if (colliders[idx].role !== 'target') continue;
        for (k = 0; k < nodeCount; k++) {
          testColliderForNode(colliders[idx], nx[k], ny[k], rad[k]);
          var dVal = Math.max(0, _hit.dist);
          if (dVal < curMinDist) {
            curMinDist = dVal;
            curNearX = _hit.cx;
            curNearY = _hit.cy;
            curNearId = colliders[idx].id;
          }
        }
      }
      targetProximity = clamp(1 - curMinDist / 160, 0, 1);

      if (hasLaunched && panContactNodes === 0) {
        if (curMinDist < minTargetDist) {
          minTargetDist = curMinDist;
          nearX = curNearX;
          nearY = curNearY;
          nearTargetId = curNearId;
        }
        if (targetContactNodes > 0 || pocketContactNodes > 0) {
          touchedTargetFlight = true;
        }
        /* Emit millimeter near-miss only when item truly passed without touching any target and missed away */
        if (!nearMissEmitted && !touchedTargetFlight && nearMissCooldown <= 0 && settleProgress < 0.35) {
          if (minTargetDist > 0.05 && minTargetDist <= nearMissThresh && curMinDist > minTargetDist + 10.0 && targetContactNodes === 0) {
            var gapMm = +Math.max(0.1, Math.min(1.8, minTargetDist * 0.14)).toFixed(1);
            nearMissEmitted = true;
            nearMissCooldown = 0.85;
            emitEvent({
              type: 'near_miss',
              x: +nearX.toFixed(1),
              y: +nearY.toFixed(1),
              gapMm: gapMm,
              distPx: +minTargetDist.toFixed(2),
              targetId: nearTargetId
            });
          }
        }
      }

      /* Zero-Jitter Concave Settlement Solver */
      var qualifies = (panContactNodes === 0) &&
                      (targetContactNodes >= 2 || pocketContactNodes >= 1) &&
                      primaryTargetIdx >= 0;

      if (qualifies) {
        var tCol = colliders[primaryTargetIdx];
        var dx = cx - tCol.x;
        var dy = cy - tCol.y;
        /* Centroid in target's local frame so moving/oscillating platforms settle cleanly! */
        var localCx = dx * tCol.cosA + dy * tCol.sinA;
        var localCy = -dx * tCol.sinA + dy * tCol.cosA;

        if (histTargetIdx !== primaryTargetIdx) {
          histHead = 0;
          histCount = 0;
          histTargetIdx = primaryTargetIdx;
          settleTimer = 0;
        }

        /* Push sample into fixed-size ring buffer */
        histX[histHead] = localCx;
        histY[histHead] = localCy;
        histT[histHead] = simTime;
        histHead = (histHead + 1) % HISTORY_CAP;
        if (histCount < HISTORY_CAP) histCount += 1;

        /* Evaluate max centroid movement over trailing 0.85s window */
        var maxDrift = 0;
        var oldestT = simTime;
        var sIdx, j, sdx, sdy, dist;
        for (j = 0; j < histCount; j++) {
          sIdx = (histHead - 1 - j + HISTORY_CAP) % HISTORY_CAP;
          if (simTime - histT[sIdx] > 0.85) break;
          oldestT = histT[sIdx];
          sdx = localCx - histX[sIdx];
          sdy = localCy - histY[sIdx];
          dist = Math.sqrt(sdx * sdx + sdy * sdy);
          if (dist > maxDrift) maxDrift = dist;
        }

        /* Relative centroid velocity against target collider (including angular velocity lever arm) */
        var relVx = avgVx - (tCol.vx - tCol.omega * dy);
        var relVy = avgVy - (tCol.vy + tCol.omega * dx);
        var relSpeed = Math.sqrt(relVx * relVx + relVy * relVy);

        /* Progressive spine-wide settle damping when cradled stably on target */
        var supportedCount = 0;
        for (k = 0; k < nodeCount; k++) {
          if (cIsTarget[k] === 1 && (cIsPocket[k] === 1 || cNormY[k] < -0.35)) {
            supportedCount += 1;
          }
        }
        if (relSpeed < 50 && (pocketContactNodes >= 1 || supportedCount >= 2)) {
          var spineDamp = relSpeed < 16 ? 0.78 : (relSpeed < 30 ? 0.86 : 0.93);
          for (k = 0; k < nodeCount; k++) {
            var ndx = nx[k] - tCol.x;
            var ndy = ny[k] - tCol.y;
            var svx = tCol.vx - tCol.omega * ndy;
            var svy = tCol.vy + tCol.omega * ndx;
            var nrvx = vx[k] - svx;
            var nrvy = vy[k] - svy;
            if (maxDrift < 2.8 && relSpeed < 6.0) {
              /* Kill tiny residual micro-creep once already seated within stability threshold */
              vx[k] = svx + nrvx * 0.35;
              vy[k] = svy + nrvy * 0.35;
            } else if (pocketContactNodes >= 1 && tCol.type === 'arc_bowl') {
              /* Damp horizontal rim ping-pong promptly without turning vertical seating into molasses */
              vx[k] = svx + nrvx * 0.65;
              vy[k] = svy + nrvy * 0.82;
            } else {
              vx[k] = svx + nrvx * spineDamp;
              vy[k] = svy + nrvy * spineDamp;
            }
          }
        }

        if (maxDrift < 2.8 && relSpeed < 24) {
          state = 'settling';
          settleTimer += dt;
          settleProgress = clamp(settleTimer / 1.0, 0, 1);

          if (Math.abs(settleProgress - lastEmittedSettle) >= 0.05 || settleProgress >= 1.0) {
            lastEmittedSettle = settleProgress;
            emitEvent({
              type: 'settle_progress',
              progress: +settleProgress.toFixed(2),
              x: +cx.toFixed(1),
              y: +cy.toFixed(1),
              targetId: tCol.id,
              heatState: heatState
            });
          }

          var windowSpan = simTime - oldestT;
          if (settleTimer >= 1.0 && windowSpan >= 0.84) {
            state = 'victory';
            settleProgress = 1.0;
            pan.inputDown = false;
            emitEvent({
              type: 'victory',
              x: +cx.toFixed(1),
              y: +cy.toFixed(1),
              heat: +heat.toFixed(3),
              heatState: heatState,
              flips: flips,
              attempt: attempt,
              targetId: tCol.id,
              targetArtType: tCol.artType || tCol.type,
              airJuggles: airJuggles,
              isOneShot: (flips <= 1 && attempt <= 1)
            });
          }
        } else {
          if (maxDrift > 6.5) {
            histHead = 0;
            histCount = 0;
          }
          settleTimer = Math.max(0, settleTimer - dt * 2.2);
          settleProgress = clamp(settleTimer / 1.0, 0, 1);
          if (settleTimer <= 0.001 && state === 'settling') {
            state = 'flying';
          }
        }
      } else {
        histHead = 0;
        histCount = 0;
        histTargetIdx = -1;
        if (settleTimer > 0) {
          settleTimer = Math.max(0, settleTimer - dt * 3.0);
          settleProgress = clamp(settleTimer / 1.0, 0, 1);
          if (settleTimer <= 0.001 && state === 'settling') {
            state = panContactNodes > 0 ? 'ready' : 'flying';
          }
        }
      }
    }

    function updateOutOfBounds(cx, cy) {
      if (state === 'victory' || state === 'burnt' || state === 'hazard' || state === 'falling') {
        return;
      }
      var outBottom = cy > WORLD_H + 120;
      var outLeft = cx < -140;
      var outRight = cx > WORLD_W + 140;
      if (outBottom || outLeft || outRight) {
        /* Last chance near-miss check only when item truly grazed without touching any target */
        if (!nearMissEmitted && !touchedTargetFlight && minTargetDist > 0.05 && minTargetDist <= nearMissThresh && nearMissCooldown <= 0) {
          nearMissEmitted = true;
          emitEvent({
            type: 'near_miss',
            x: +nearX.toFixed(1),
            y: +nearY.toFixed(1),
            gapMm: +Math.max(0.1, Math.min(1.8, minTargetDist * 0.14)).toFixed(1),
            distPx: +minTargetDist.toFixed(2),
            targetId: nearTargetId
          });
        }
        state = 'falling';
        respawnTimer = 0.35;
        pan.inputDown = false;
        emitEvent({
          type: 'fall_out',
          x: +cx.toFixed(1),
          y: +cy.toFixed(1),
          reason: outBottom ? 'bottom' : (outLeft ? 'left' : 'right')
        });
      }
    }

    function updateAbovePanFlags() {
      var ca = Math.cos(pan.angle);
      var sa = Math.sin(pan.angle);
      var tx = ca;
      var ty = -sa;
      var pnx = -sa;
      var pny = -ca;
      var k, dx, dy, s, hRaw, surfH, h;
      for (k = 0; k < nodeCount; k++) {
        dx = nx[k] - pan.x;
        dy = ny[k] - pan.y;
        s = dx * tx + dy * ty;
        hRaw = dx * pnx + dy * pny;
        surfH = getPanSurfaceHeight(clamp(s, panBowlStart, panBowlEnd), panBowlFlatEnd, panBowlEnd, panLipRise);
        h = hRaw - surfH - (rad[k] + PAN_THICK);
        if (s >= panBowlStart - 4 && s <= panBowlEnd + 4) {
          if (wasAbovePan[k] === 1 && h < -rad[k] * 1.4) {
            /* Should never happen thanks to swept solver; record diagnostic if ever seen */
            panTunnelCount += 1;
          }
          wasAbovePan[k] = h >= -6 ? 1 : 0;
        } else {
          wasAbovePan[k] = h >= -12 ? 1 : 0;
        }
      }
    }

    function stepFixed() {
      var dt = FIXED_DT;
      var k, it;
      simTime += dt;
      totalSubsteps += 1;

      if (nearMissCooldown > 0) nearMissCooldown = Math.max(0, nearMissCooldown - dt);
      if (bonkCooldown > 0) bonkCooldown = Math.max(0, bonkCooldown - dt);
      if (impactCooldown > 0) impactCooldown = Math.max(0, impactCooldown - dt);
      if (greaseCooldown > 0) greaseCooldown = Math.max(0, greaseCooldown - dt);

      /* Chopsticks opening animation right after spawn */
      dropTimer += dt;
      chopsticksOpen = clamp(dropTimer / 0.24, 0, 1);

      /* Handle respawn countdown */
      if (state === 'burnt' || state === 'hazard' || state === 'falling') {
        respawnTimer -= dt;
        updateColliders(dt);
        updateZones();
        stepPan(dt);
        /* Let charred/popped bits continue falling visually until respawn */
        for (k = 0; k < nodeCount; k++) {
          vy[k] += GRAVITY * levelGravityScale * dt;
          nx[k] += vx[k] * dt;
          ny[k] += vy[k] * dt;
        }
        if (respawnTimer <= 0) {
          spawnItem({});
        }
        return;
      }

      /* Freeze item gracefully on victory while still gently animating environment */
      if (state === 'victory') {
        updateColliders(dt);
        updateZones();
        stepPan(dt);
        if (primaryTargetIdx >= 0) {
          var vCol = colliders[primaryTargetIdx];
          var dVx = vCol.x - vCol.prevX;
          var dVy = vCol.y - vCol.prevY;
          var dVa = vCol.angle - vCol.prevAngle;
          var cVa = Math.cos(dVa);
          var sVa = Math.sin(dVa);
          for (k = 0; k < nodeCount; k++) {
            var rx = nx[k] - vCol.prevX;
            var ry = ny[k] - vCol.prevY;
            nx[k] = vCol.x + rx * cVa - ry * sVa;
            ny[k] = vCol.y + rx * sVa + ry * cVa;
            px[k] = nx[k];
            py[k] = ny[k];
            vx[k] = dVx / dt;
            vy[k] = dVy / dt;
          }
        }
        return;
      }

      /* 1. Save previous positions & clear per-substep contact buffers */
      for (k = 0; k < nodeCount; k++) {
        px[k] = nx[k];
        py[k] = ny[k];
        panMask[k] = 0;
        targetMask[k] = 0;
        pocketMask[k] = 0;
        colIndexHit[k] = -1;
        cIsPan[k] = 0;
        cIsTarget[k] = 0;
        cIsPocket[k] = 0;
      }

      /* 2. Step kinematic environment & frying pan */
      updateColliders(dt);
      updateZones();
      stepPan(dt);

      /* 3. Integrate external forces into predicted positions */
      applyZonesAndForces(dt);

      /* 4. Effective bending stiffness from real heat state machine */
      var bendMult = 1.0;
      if (heatState === 'tender') {
        bendMult = 0.55;
      } else if (heatState === 'golden') {
        bendMult = 1.05;
      } else if (heatState === 'crispy') {
        bendMult = 2.4;
      }
      var effBend = itemProfile.bendStiffness * bendMult;

      /* 5. 8-iteration XPBD position solver (record contacts on EVERY iteration so post-solve friction/restitution never miss first-iter contacts!) */
      for (it = 0; it < SOLVER_ITERS; it++) {
        solveDistanceConstraints();
        solveBendingConstraints(effBend);
        solvePanCollision(true);
        solveWorldColliders(true);
      }

      /* 6. Velocity derivation, friction, restitution & concave micro-damping */
      applyPostSolveVelocities(dt);

      /* 6b. Apply comic hazard recoil AFTER post-solve velocity derivation so it is never overwritten */
      if (pendingHazardPop) {
        pendingHazardPop = false;
        for (k = 0; k < nodeCount; k++) {
          vx[k] = (rng() - 0.5) * 260;
          vy[k] = -180 - rng() * 140;
        }
      }

      /* 7. Apply forward pan whip envelope cleanly on active upward stroke */
      if (state !== 'hazard') {
        applyPanWhipVelocities();
      }

      /* 8. Update swept pan side flags & contact counts */
      updateAbovePanFlags();

      var cx = 0, cy = 0, avx = 0, avy = 0;
      panContactNodes = 0;
      targetContactNodes = 0;
      pocketContactNodes = 0;
      for (k = 0; k < nodeCount; k++) {
        cx += nx[k];
        cy += ny[k];
        avx += vx[k];
        avy += vy[k];
        if (panMask[k] === 1) panContactNodes += 1;
        if (targetMask[k] === 1) targetContactNodes += 1;
        if (pocketMask[k] === 1) pocketContactNodes += 1;
      }
      cx /= nodeCount;
      cy /= nodeCount;
      avx /= nodeCount;
      avy /= nodeCount;

      if (panContactNodes >= 2 && state === 'dropping') {
        state = 'ready';
      }
      if (panContactNodes === 0 && hasLaunched) {
        wasAirborneSincePan = true;
        if (state === 'ready') state = 'flying';
      } else if (panContactNodes >= 2 && state === 'flying' && pan.state === 'idle') {
        state = 'ready';
      }

      /* 9. Heat-to-physics sizzle state machine */
      updateHeatAndSizzle(dt, cx, cy);

      /* 10. Concave zero-jitter settlement solver & near-miss detector */
      updateSettlementAndNearMiss(dt, cx, cy, avx, avy);

      /* 11. Out-of-bounds respawn check */
      updateOutOfBounds(cx, cy);
    }

    function getSnapshot() {
      var cx = 0, cy = 0, avx = 0, avy = 0, k;
      var activeNodes = [];
      for (k = 0; k < nodeCount; k++) {
        cx += nx[k];
        cy += ny[k];
        avx += vx[k];
        avy += vy[k];
        snapNodes[k].x = nx[k];
        snapNodes[k].y = ny[k];
        snapNodes[k].r = rad[k];
        snapNodes[k].squash = squash[k];
        snapNodes[k].onPan = panMask[k] === 1;
        snapNodes[k].onTarget = targetMask[k] === 1;
        activeNodes.push(snapNodes[k]);
      }
      cx /= nodeCount;
      cy /= nodeCount;
      avx /= nodeCount;
      avy /= nodeCount;
      var spineAngle = Math.atan2(ny[nodeCount - 1] - ny[0], nx[nodeCount - 1] - nx[0]);

      var snapCols = [];
      var idx, c;
      for (idx = 0; idx < colliders.length; idx++) {
        c = colliders[idx];
        snapCols.push({
          id: c.id,
          index: c.index,
          type: c.type,
          role: c.role,
          artType: c.artType,
          x: c.x,
          y: c.y,
          w: c.w,
          h: c.h,
          r: c.r,
          x1: c.x1,
          y1: c.y1,
          x2: c.x2,
          y2: c.y2,
          angle: c.angle,
          gapY: c.gapY,
          gapH: c.gapH,
          vx: c.vx,
          vy: c.vy,
          omega: c.omega,
          bonkTimer: c.bonkTimer,
          segments: c.type === 'arc_bowl' ? c.snapSegments : null
        });
      }

      var snapZones = [];
      var z;
      for (idx = 0; idx < zones.length; idx++) {
        z = zones[idx];
        snapZones.push({
          id: z.id,
          index: z.index,
          type: z.type,
          x: z.x,
          y: z.y,
          w: z.w,
          h: z.h,
          r: z.r,
          fx: z.fx,
          fy: z.fy,
          angle: z.angle,
          power: z.power,
          activeFactor: z.activeFactor
        });
      }

      /* Update dynamic world positions of persistent grease marks attached to moving colliders */
      var gIdx, gm, gc;
      for (gIdx = 0; gIdx < greaseMarks.length; gIdx++) {
        gm = greaseMarks[gIdx];
        gc = colliders[gm.colliderIndex];
        if (gc) {
          gm.x = +(gc.x + gm.localX * gc.cosA - gm.localY * gc.sinA).toFixed(1);
          gm.y = +(gc.y + gm.localX * gc.sinA + gm.localY * gc.cosA).toFixed(1);
        }
      }

      return {
        worldW: WORLD_W,
        worldH: WORLD_H,
        time: simTime,
        state: state,
        attempt: attempt,
        flips: flips,
        airJuggles: airJuggles,
        itemId: itemId,
        panId: panId,
        heat: heat,
        heatState: heatState,
        burnWarning: heat >= HEAT_THRESHOLDS.crispyWarn && heat < HEAT_THRESHOLDS.burntAt,
        sizzleIntensity: sizzleIntensity,
        settleProgress: settleProgress,
        targetContactNodes: targetContactNodes,
        pocketContactNodes: pocketContactNodes,
        panContactNodes: panContactNodes,
        targetProximity: targetProximity,
        chopsticks: {
          x: dropBaseX,
          y: dropBaseY,
          open: chopsticksOpen,
          visible: dropTimer < 0.72
        },
        pan: {
          x: pan.x,
          y: pan.y,
          baseX: panBaseX,
          baseY: panBaseY,
          length: panLength,
          bowlStart: panBowlStart,
          bowlEnd: panBowlEnd,
          angle: pan.angle,
          omega: pan.omega,
          charge: pan.charge,
          isCharging: pan.inputDown && pan.state === 'charging',
          state: pan.state,
          profile: panProfile,
          segments: pan.segments
        },
        item: {
          id: itemId,
          profile: itemProfile,
          nodeCount: nodeCount,
          centroidX: cx,
          centroidY: cy,
          vx: avx,
          vy: avy,
          angle: spineAngle,
          heat: heat,
          heatState: heatState,
          nodes: activeNodes
        },
        colliders: snapCols,
        zones: snapZones,
        greaseMarks: greaseMarks
      };
    }

    function step(dt) {
      if (typeof dt !== 'number' || !(dt >= 0)) dt = 0;
      accum += dt;
      if (accum > MAX_ACCUM) {
        accum = MAX_ACCUM;
      }
      var steps = 0;
      while (accum + 1e-9 >= FIXED_DT && steps < MAX_SUBSTEPS) {
        accum -= FIXED_DT;
        if (accum < 0) accum = 0;
        stepFixed();
        steps += 1;
      }
      return getSnapshot();
    }

    function drainEvents() {
      if (eventQueue.length === 0) return [];
      var out = eventQueue.slice();
      eventQueue.length = 0;
      return out;
    }

    function resetAttempt(opts) {
      spawnItem(opts || {});
      return getSnapshot();
    }

    function setItem(newItemId) {
      if (ITEM_PROFILES[newItemId]) {
        itemId = newItemId;
        itemProfile = ITEM_PROFILES[itemId];
        spawnItem({ keepAttempt: true, silent: true });
      }
      return getSnapshot();
    }

    function setPan(newPanId) {
      if (PAN_PROFILES[newPanId]) {
        panId = newPanId;
        panProfile = PAN_PROFILES[panId];
        heatState = computeHeatState(heat, getEffectiveGoldenExpand());
      }
      return getSnapshot();
    }

    function setHeat(val) {
      heat = clamp(+val || 0, 0, 0.999);
      heatState = computeHeatState(heat, getEffectiveGoldenExpand());
      return heatState;
    }

    function setFirstFlipSafeCap(enabled) {
      firstFlipSafeCap = !!enabled;
      if (firstFlipSafeCap && flips === 0 && heat > 0.62) {
        heat = 0.62;
        heatState = computeHeatState(heat, getEffectiveGoldenExpand());
      }
    }

    function setEndlessPerkMods(mods) {
      if (!mods || typeof mods !== 'object') {
        perkMods.frictionAdd = 0;
        perkMods.goldenExpand = 1.0;
        perkMods.windScale = 1.0;
      } else {
        perkMods.frictionAdd = (mods.frictionAdd !== undefined && isFinite(+mods.frictionAdd)) ? +mods.frictionAdd : 0;
        perkMods.goldenExpand = (mods.goldenExpand !== undefined && isFinite(+mods.goldenExpand) && +mods.goldenExpand > 0) ? +mods.goldenExpand : 1.0;
        perkMods.windScale = (mods.windScale !== undefined && isFinite(+mods.windScale) && +mods.windScale >= 0) ? +mods.windScale : 1.0;
      }
      heatState = computeHeatState(heat, getEffectiveGoldenExpand());
    }

    function getStats() {
      return {
        substeps: totalSubsteps,
        simTime: simTime,
        attempts: attempt,
        flips: flips,
        airJuggles: airJuggles,
        panTunnelCount: panTunnelCount,
        maxPanPenetration: maxPanPenetration
      };
    }

    /* Initial collider & pan setup + spawn */
    updateColliders(0);
    updateZones();
    spawnItem({ silent: true });

    return {
      setInput: setInput,
      cancelCharge: cancelCharge,
      triggerInstantFlip: triggerInstantFlip,
      resetAttempt: resetAttempt,
      setItem: setItem,
      setPan: setPan,
      setHeat: setHeat,
      setFirstFlipSafeCap: setFirstFlipSafeCap,
      setEndlessPerkMods: setEndlessPerkMods,
      step: step,
      stepFixed: stepFixed,
      getSnapshot: getSnapshot,
      drainEvents: drainEvents,
      getStats: getStats
    };
  }

  var ZGPhysics = {
    WORLD_W: WORLD_W,
    WORLD_H: WORLD_H,
    FIXED_DT: FIXED_DT,
    MAX_ACCUM: MAX_ACCUM,
    MAX_SUBSTEPS: MAX_SUBSTEPS,
    GRAVITY: GRAVITY,
    DEFAULT_PAN: DEFAULT_PAN,
    DROP_OFFSET: DROP_OFFSET,
    HEAT_THRESHOLDS: HEAT_THRESHOLDS,
    ITEM_PROFILES: ITEM_PROFILES,
    PAN_PROFILES: PAN_PROFILES,
    createRng: createRng,
    computeHeatState: computeHeatState,
    computeLaunchVelocity: computeLaunchVelocity,
    createWorld: createWorld
  };

  if (typeof root !== 'undefined' && root) {
    root.ZGPhysics = ZGPhysics;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ZGPhysics;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
