/* Sausage Zero Tolerance (20261227-zero-gap-sausage) - CN Master Content Pack
 * Pure ES5 classic script setting window.ZGData + module.exports.
 * 72 Levels (5 Chapters + Bonus Hell Chapter Omega), 8 Items, 4 Pans, 36 Achievements, 5-Act Story, 6 Iceberg Secrets.
 */
(function (global) {
  'use strict';

  var DATA = {
  "META": {
    "slug": "20261227-zero-gap-sausage",
    "version": "1.0.0",
    "lang": "cn",
    "worldW": 480,
    "worldH": 540,
    "defaultPan": {
      "x": 78,
      "y": 318
    },
    "totalLevels": 72,
    "mainLevels": 60,
    "hellLevels": 12
  },
  "CHAPTERS": [
    {
      "id": "ch1",
      "index": 0,
      "code": "CH.1",
      "theme": "kitchen",
      "gravityScale": 1,
      "unlockStars": 0,
      "levelIds": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12
      ],
      "name": "深夜城中村小灶",
      "subtitle": "12道烟火气爆款考题 · 绿头鸭开张与红砖反手勺",
      "badge": "烟火开锅"
    },
    {
      "id": "ch2",
      "index": 1,
      "code": "CH.2",
      "theme": "office",
      "gravityScale": 1,
      "unlockStars": 12,
      "levelIds": [
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24
      ],
      "name": "打工人格子间",
      "subtitle": "12道职场奇葩落点 · 防滑地中海与碎纸机禁区",
      "badge": "职场颠勺"
    },
    {
      "id": "ch3",
      "index": 2,
      "code": "CH.3",
      "theme": "menagerie",
      "gravityScale": 1,
      "unlockStars": 26,
      "levelIds": [
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        35,
        36
      ],
      "name": "迷惑生物园",
      "subtitle": "12位鲜活街坊客串 · 胖橘弹肚皮与喷嚏狂风",
      "badge": "萌物接驾"
    },
    {
      "id": "ch4",
      "index": 3,
      "code": "CH.4",
      "theme": "louvre",
      "gravityScale": 1,
      "unlockStars": 42,
      "levelIds": [
        37,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        46,
        47,
        48
      ],
      "name": "卢浮宫离谱展厅",
      "subtitle": "12件传世艺术整活 · 蒙娜丽莎画框与镇馆金盘",
      "badge": "艺术封神"
    },
    {
      "id": "ch5",
      "index": 4,
      "code": "CH.5",
      "theme": "space",
      "gravityScale": 0.5,
      "unlockStars": 60,
      "levelIds": [
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        60
      ],
      "name": "失重太空厨房",
      "subtitle": "12道微重力星轨考题 · 引力弹弓与星际终局",
      "badge": "轨道厨神"
    },
    {
      "id": "ch6_hell",
      "index": 5,
      "code": "CH.Ω",
      "theme": "hell",
      "gravityScale": 1,
      "unlockStars": 75,
      "levelIds": [
        61,
        62,
        63,
        64,
        65,
        66,
        67,
        68,
        69,
        70,
        71,
        72
      ],
      "name": "阴间零工差试炼",
      "subtitle": "12份厨神禁区魔鬼图纸 · 游标卡尺级极限微操",
      "badge": "零工差地狱"
    }
  ],
  "LEVELS": [
    {
      "id": 1,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 1,
      "code": "1-1",
      "name": "呆滞绿头鸭开张",
      "shortName": "绿头鸭开张",
      "artType": "mallard_duck",
      "signature": true,
      "pan": {
        "x": 78,
        "y": 318
      },
      "gravityScale": 1,
      "parFlips": 1,
      "difficulty": 1,
      "recommendedItem": "sausage",
      "recommendedHeat": "any",
      "facePos": {
        "x": 348,
        "y": 312,
        "r": 40
      },
      "colliders": [
        {
          "type": "box",
          "x": 348,
          "y": 286,
          "w": 108,
          "h": 18,
          "angle": 0,
          "role": "target",
          "friction": 0.76,
          "restitution": 0.1,
          "motion": {
            "kind": "oscillate",
            "ampX": 6,
            "ampY": 6,
            "ampAngle": 0.02,
            "speed": 1,
            "phase": 0
          }
        },
        {
          "type": "circle",
          "x": 348,
          "y": 320,
          "r": 38,
          "role": "obstacle",
          "friction": 0.48,
          "restitution": 0.2,
          "motion": {
            "kind": "oscillate",
            "ampX": 6,
            "ampY": 6,
            "ampAngle": 0.02,
            "speed": 1,
            "phase": 0
          }
        },
        {
          "type": "box",
          "x": 358,
          "y": 382,
          "w": 126,
          "h": 52,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.18
        }
      ],
      "zones": [],
      "trickHint": "长按蓄力再松手，把热腾腾的脆皮肠稳稳戴在绿头鸭脑门上！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《午夜开张：绿头鸭加冕瞬间》",
      "chefNote": "阿强说：第一关直接上名场面！给这位淡定街坊戴顶烤肠皇冠吧。",
      "targetQuotes": {
        "idle": "嘎。第一关就拿我开涮？",
        "bonk": "嘎！打我嘴上了兄弟",
        "crowned": "嘎…挺香，夜宵正式开张！"
      }
    },
    {
      "id": 2,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 2,
      "code": "1-2",
      "name": "傻乐大金毛接驾",
      "shortName": "金毛接驾",
      "artType": "golden_retriever",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 1,
      "recommendedItem": "sausage",
      "recommendedHeat": "tender",
      "facePos": {
        "x": 352,
        "y": 312,
        "r": 46
      },
      "colliders": [
        {
          "type": "box",
          "x": 342,
          "y": 286,
          "w": 98,
          "h": 18,
          "angle": -0.04,
          "role": "target",
          "friction": 0.76,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 308,
          "y": 336,
          "w": 74,
          "h": 16,
          "angle": 0.06,
          "role": "target",
          "friction": 0.72,
          "restitution": 0.1,
          "motion": {
            "kind": "jaw",
            "openAngle": 0.36,
            "ampY": 20,
            "period": 2.8,
            "phase": 0
          }
        },
        {
          "type": "circle",
          "x": 362,
          "y": 326,
          "r": 42,
          "role": "obstacle",
          "friction": 0.52,
          "restitution": 0.22
        }
      ],
      "zones": [],
      "trickHint": "趁它张嘴流口水时抛进去，或者直接盖在它鼻梁上！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《汪星人的高光时刻：鼻梁托肠》",
      "chefNote": "第二关登场！隔壁修车摊旺财每天十一点准时蹲点，眼神比美食评委还真诚。",
      "targetQuotes": {
        "idle": "汪！今天加蒜了吗",
        "bonk": "呜！砸我脑门啦",
        "crowned": "好耶！我不动，快拍照！"
      }
    },
    {
      "id": 3,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 3,
      "code": "1-3",
      "name": "红砖一指零工差",
      "shortName": "红砖一指缝",
      "artType": "brick_gap",
      "signature": true,
      "pan": {
        "x": 78,
        "y": 318
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 2,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "brick_gap",
          "x": 342,
          "y": 245,
          "w": 96,
          "h": 230,
          "gapY": 220,
          "gapH": 38,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.1,
          "backstop": true
        }
      ],
      "zones": [],
      "trickHint": "在锅里煎到【脆硬挺直】再甩，毫米砖缝直接丝滑穿心！",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "《建筑力学奇迹：红砖一指缝》",
      "chefNote": "城中村拆迁老墙刚好少了一块砖。软趴趴的肠进不去，煎挺了才能一箭穿缝！",
      "targetQuotes": {
        "idle": "缝宽刚好一根肠，请",
        "bonk": "啪叽！拍砖墙上了",
        "crowned": "严丝合缝！游标卡尺落泪"
      }
    },
    {
      "id": 4,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 4,
      "code": "1-4",
      "name": "反手锅底木饭勺",
      "shortName": "反手木饭勺",
      "artType": "reverse_ladle",
      "signature": true,
      "pan": {
        "x": 78,
        "y": 318
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 2,
      "recommendedItem": "sausage",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "arc_bowl",
          "x": 62,
          "y": 448,
          "w": 92,
          "h": 26,
          "r": 5.5,
          "thickness": 5.5,
          "angle": 0,
          "role": "target",
          "friction": 0.72,
          "restitution": 0.08
        },
        {
          "type": "capsule",
          "x": 108,
          "y": 456,
          "x2": 178,
          "y2": 484,
          "r": 7,
          "w": 75.4,
          "h": 14,
          "angle": 0.3805,
          "role": "obstacle",
          "friction": 0.52,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 356,
          "y": 360,
          "w": 110,
          "h": 18,
          "angle": 0.18,
          "role": "obstacle",
          "friction": 0.4,
          "restitution": 0.35
        }
      ],
      "zones": [],
      "trickHint": "别傻傻往前甩！看锅柄正下方，轻点滑进背身木勺里！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《灯下黑美学：锅底反手绝杀》",
      "chefNote": "90%的新手都在往右边猛甩，结果人家目标安安静静藏在自己脚底下。",
      "targetQuotes": {
        "idle": "喂，往下看！我在这呢",
        "bonk": "锅底老木勺接驾，稳！",
        "crowned": "脑筋急转弯满分大厨！"
      }
    },
    {
      "id": 5,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 5,
      "code": "1-5",
      "name": "九十度老木楼梯",
      "shortName": "九十度楼梯",
      "artType": "wooden_stairs",
      "signature": true,
      "pan": {
        "x": 74,
        "y": 266
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 2,
      "recommendedItem": "bacon",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 248,
          "y": 258,
          "w": 66,
          "h": 18,
          "angle": 0,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 296,
          "y": 314,
          "w": 66,
          "h": 18,
          "angle": 0,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 344,
          "y": 370,
          "w": 66,
          "h": 18,
          "angle": 0,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 392,
          "y": 426,
          "w": 66,
          "h": 18,
          "angle": 0,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 228,
          "y": 348,
          "w": 16,
          "h": 180,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.18
        }
      ],
      "zones": [],
      "trickHint": "别猛砸！嫩软状态贴台阶最稳，不然一路滚到底像跳广场舞！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《楼梯间自由落体反抗史》",
      "chefNote": "老居民楼的实木阶梯又窄又直，力道大一分就表演三级连跳。",
      "targetQuotes": {
        "idle": "哪一级能停住都算你赢",
        "bonk": "咚咚咚，滚下楼啦",
        "crowned": "稳稳卡住！刹车皮满分"
      }
    },
    {
      "id": 6,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 6,
      "code": "1-6",
      "name": "白瓷平盘开张",
      "shortName": "白瓷平盘",
      "artType": "ceramic_plate",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 318
      },
      "gravityScale": 1,
      "parFlips": 1,
      "difficulty": 1,
      "recommendedItem": "sausage",
      "recommendedHeat": "any",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 336,
          "y": 362,
          "w": 148,
          "h": 18,
          "angle": 0,
          "role": "target",
          "friction": 0.62,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 336,
          "y": 384,
          "w": 108,
          "h": 22,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.12
        }
      ],
      "zones": [],
      "trickHint": "轻按蓄力再松手，一锅端进盘里稳拿三星！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《午夜白瓷盘：经典返场》",
      "chefNote": "逛完前面五个名场面，来个复古白瓷盘喘口气，听听滋滋油声！",
      "targetQuotes": {
        "idle": "盘子热好了，来吧",
        "bonk": "哎哟砸盘边上了",
        "crowned": "白瓷配油光，街坊都馋哭了"
      }
    },
    {
      "id": 7,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 7,
      "code": "1-7",
      "name": "铝锅圆盖滑滑梯",
      "shortName": "铝锅圆盖",
      "artType": "pot_lid",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 318
      },
      "gravityScale": 1,
      "parFlips": 1,
      "difficulty": 1,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 342,
          "y": 314,
          "w": 48,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "slope",
          "x": 268,
          "y": 356,
          "x2": 340,
          "y2": 326,
          "r": 9,
          "w": 78,
          "h": 18,
          "angle": -0.3948,
          "role": "target",
          "friction": 0.46,
          "restitution": 0.16
        },
        {
          "type": "slope",
          "x": 344,
          "y": 326,
          "x2": 416,
          "y2": 356,
          "r": 9,
          "w": 78,
          "h": 18,
          "angle": 0.3948,
          "role": "target",
          "friction": 0.46,
          "restitution": 0.16
        },
        {
          "type": "box",
          "x": 342,
          "y": 378,
          "w": 152,
          "h": 26,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.15
        }
      ],
      "zones": [],
      "trickHint": "锅盖坡面有点滑，煎出微焦金黄再抛，贴得更牢！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《拱桥上的烤肠·不滑走宣言》",
      "chefNote": "这口老铝锅盖传了三代，油光锃亮，专治不爱控火的急性子。",
      "targetQuotes": {
        "idle": "盖顶提手位置管够",
        "bonk": "滑下去了哈哈",
        "crowned": "稳稳压住锅气！"
      }
    },
    {
      "id": 8,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 8,
      "code": "1-8",
      "name": "华夫格烤盘卡槽",
      "shortName": "华夫格烤盘",
      "artType": "waffle_grid",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 318
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 2,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 344,
          "y": 376,
          "w": 152,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 274,
          "y": 354,
          "w": 14,
          "h": 34,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.2
        },
        {
          "type": "box",
          "x": 344,
          "y": 358,
          "w": 14,
          "h": 24,
          "angle": 0,
          "role": "target",
          "friction": 0.64,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 414,
          "y": 354,
          "w": 14,
          "h": 34,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.2
        }
      ],
      "zones": [],
      "trickHint": "两格之间有挡条，算好弧度落进凹槽，横跨也能稳稳过关！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《网格秩序中的焦糖卧姿》",
      "chefNote": "华夫烤盘讲究方格强迫症，烤肠躺平进去刚好凑一顿豪华早午餐。",
      "targetQuotes": {
        "idle": "格子已空，请对号入座",
        "bonk": "卡到边框弹走了",
        "crowned": "方格强迫症极度舒适！"
      }
    },
    {
      "id": 9,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 9,
      "code": "1-9",
      "name": "老吊扇顺风顶帽",
      "shortName": "老吊扇顶帽",
      "artType": "ceiling_fan",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 330
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 358,
          "y": 224,
          "w": 96,
          "h": 18,
          "angle": 0,
          "role": "target",
          "friction": 0.72,
          "restitution": 0.1
        },
        {
          "type": "box",
          "x": 282,
          "y": 336,
          "w": 100,
          "h": 12,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.36,
          "motion": {
            "kind": "rotate",
            "speed": 1.85,
            "pivotX": 282,
            "pivotY": 336
          }
        }
      ],
      "zones": [
        {
          "type": "wind",
          "x": 272,
          "y": 346,
          "w": 140,
          "h": 160,
          "fx": 0,
          "fy": -230,
          "pulsePeriod": 0
        }
      ],
      "trickHint": "借上升气流瞄准顶部电机罩！三星：锅上先空中回颠1次再出手！",
      "trickRule": {
        "kind": "air_juggle",
        "value": 1
      },
      "museumTitle": "《三档强风里的空中定格》",
      "chefNote": "大排档头顶那台吱呀作响的绿吊扇，夏天吹风，今晚专吹烤肠。",
      "targetQuotes": {
        "idle": "三档风已开，敢飞吗",
        "bonk": "啪！一巴掌扇飞",
        "crowned": "居然停在电机顶上，服了"
      }
    },
    {
      "id": 10,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 10,
      "code": "1-10",
      "name": "珍珠奶茶斜吸管",
      "shortName": "奶茶斜吸管",
      "artType": "milktea_straw",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 320
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 348,
          "y": 306,
          "w": 90,
          "h": 14,
          "angle": 0,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.16
        },
        {
          "type": "capsule",
          "x": 382,
          "y": 302,
          "x2": 412,
          "y2": 224,
          "r": 7,
          "w": 84.3,
          "h": 14,
          "angle": -1.1815,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.25
        },
        {
          "type": "box",
          "x": 348,
          "y": 384,
          "w": 68,
          "h": 142,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.42,
          "restitution": 0.16
        }
      ],
      "zones": [],
      "trickHint": "吸管像一根拦路斜杆，从左上方柔和擦过，刚好停在封口膜上！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《七分糖去冰配一根油亮脆肠》",
      "chefNote": "当代年轻人续命双件套合体，可惜这根粗吸管老爱抢镜头。",
      "targetQuotes": {
        "idle": "半糖少冰，肠放盖上",
        "bonk": "撞吸管上歪啦！",
        "crowned": "奶茶配烤肠，快乐翻倍"
      }
    },
    {
      "id": 11,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 11,
      "code": "1-11",
      "name": "火漆竖立薄信封",
      "shortName": "火漆薄信封",
      "artType": "wax_envelope",
      "signature": true,
      "pan": {
        "x": 78,
        "y": 318
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "bacon",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 336,
          "y": 354,
          "w": 40,
          "h": 120,
          "angle": 0,
          "role": "target",
          "friction": 0.96,
          "restitution": 0.06
        },
        {
          "type": "box",
          "x": 336,
          "y": 426,
          "w": 84,
          "h": 24,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.14
        }
      ],
      "zones": [],
      "trickHint": "信封顶边薄如刀背！让烤肠保持嫩软，像晾衣服一样挂上去！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《刀锋上的情书：毫米平衡术》",
      "chefNote": "据说这是前任主厨寄来的绝交信，阿强决定把烤肠稳稳骑在信封脊背上。",
      "targetQuotes": {
        "idle": "我只有一张纸厚，你确定？",
        "bonk": "滑坡咯，信封太薄啦",
        "crowned": "真挂住了！杂技团来挖人了"
      }
    },
    {
      "id": 12,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 12,
      "code": "1-12",
      "name": "三层颠勺宝塔",
      "shortName": "三层锅宝塔",
      "artType": "pan_tower",
      "signature": false,
      "pan": {
        "x": 74,
        "y": 350
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 274,
          "y": 386,
          "w": 86,
          "h": 14,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.48,
          "restitution": 0.24
        },
        {
          "type": "box",
          "x": 336,
          "y": 304,
          "w": 82,
          "h": 14,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.48,
          "restitution": 0.24
        },
        {
          "type": "box",
          "x": 392,
          "y": 220,
          "w": 92,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        }
      ],
      "zones": [],
      "trickHint": "蓄满力一飞冲天直登顶层金锅，或者借中层锅弹跳上去！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《城中村叠锅登顶图》",
      "chefNote": "第一章收官战！把烤肠送上最高那口铁锅，明天咱们进军写字楼！",
      "targetQuotes": {
        "idle": "顶层VIP锅位虚位以待",
        "bonk": "半山腰卡住啦",
        "crowned": "登顶成功！小巷厨神出山"
      }
    },
    {
      "id": 13,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 1,
      "code": "2-1",
      "name": "歪斜冰美式马克杯",
      "shortName": "斜美式杯",
      "artType": "tilted_mug",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 320
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 2,
      "recommendedItem": "sausage",
      "recommendedHeat": "any",
      "facePos": null,
      "colliders": [
        {
          "type": "arc_bowl",
          "x": 352,
          "y": 336,
          "w": 98,
          "h": 28,
          "r": 5.5,
          "thickness": 5.5,
          "angle": -0.26,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.1
        },
        {
          "type": "box",
          "x": 358,
          "y": 396,
          "w": 96,
          "h": 20,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.14
        }
      ],
      "zones": [],
      "trickHint": "杯口朝左微微倾斜，顺着抛物线直直滑进杯肚最省心！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《早九续命水与碳水邂逅》",
      "chefNote": "打工人的马克杯里永远装着半杯冷美式和满格求生欲。",
      "targetQuotes": {
        "idle": "来点热乎的解解苦",
        "bonk": "撞杯把上溅一身",
        "crowned": "美式加肠，双倍清醒！"
      }
    },
    {
      "id": 14,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 2,
      "code": "2-2",
      "name": "老板反光地中海",
      "shortName": "反光地中海",
      "artType": "bald_boss",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "mochi",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 352,
        "y": 328,
        "r": 46
      },
      "colliders": [
        {
          "type": "circle",
          "x": 352,
          "y": 324,
          "r": 52,
          "role": "target",
          "friction": 0.46,
          "restitution": 0.18
        },
        {
          "type": "box",
          "x": 352,
          "y": 412,
          "w": 112,
          "h": 86,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.15
        }
      ],
      "zones": [],
      "trickHint": "头顶打过蜡一样超滑！煎至金黄增粘，或换【芝士年糕】一把粘死！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《董事长头顶的油光桂冠》",
      "chefNote": "这颗头在会议室里自带反光板效果，普通脆肠上去能直接溜冰。",
      "targetQuotes": {
        "idle": "小伙子，格局打开点",
        "bonk": "谁拿香肠砸我天灵盖！",
        "crowned": "嗯…这顶新发型挺保暖"
      }
    },
    {
      "id": 15,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 3,
      "code": "2-3",
      "name": "青轴大号回车键",
      "shortName": "青轴回车键",
      "artType": "enter_key",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 2,
      "recommendedItem": "mochi",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 356,
          "y": 356,
          "w": 84,
          "h": 22,
          "angle": 0,
          "role": "target",
          "friction": 0.52,
          "restitution": 0.58
        },
        {
          "type": "box",
          "x": 278,
          "y": 366,
          "w": 48,
          "h": 22,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.45
        },
        {
          "type": "box",
          "x": 432,
          "y": 366,
          "w": 44,
          "h": 22,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.45
        }
      ],
      "zones": [],
      "trickHint": "机械键盘回弹贼猛！低抛轻放，不然咔哒一声把你弹上天花板！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《确认发送：周五下班前最后一敲》",
      "chefNote": "这颗回车键承载了三百版修改意见，脾气暴躁，弹性惊人。",
      "targetQuotes": {
        "idle": "按下我，立刻发版！",
        "bonk": "咔哒！弹飞重改",
        "crowned": "已确认！准点下班！"
      }
    },
    {
      "id": 16,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 4,
      "code": "2-4",
      "name": "工位仙人掌花盆沿",
      "shortName": "仙人掌盆沿",
      "artType": "office_cactus",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 252,
        "y": 332,
        "r": 22
      },
      "colliders": [
        {
          "type": "box",
          "x": 252,
          "y": 344,
          "w": 28,
          "h": 62,
          "angle": 0,
          "role": "hazard",
          "friction": 0.4,
          "restitution": 0.2,
          "artType": "office_cactus"
        },
        {
          "type": "box",
          "x": 368,
          "y": 342,
          "w": 122,
          "h": 18,
          "angle": 0,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.1
        },
        {
          "type": "box",
          "x": 354,
          "y": 396,
          "w": 134,
          "h": 78,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.14
        }
      ],
      "zones": [],
      "trickHint": "绿色仙人掌浑身是刺一碰就炸！越过针刺，稳稳落在右侧红陶盆沿！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《针锋相对旁的一寸安宁》",
      "chefNote": "据说放盆仙人掌能防辐射，实测更擅长防飞过来的烤肠。",
      "targetQuotes": {
        "idle": "别扎过来，坐右边盆沿",
        "bonk": "扎成烤串啦！",
        "crowned": "零针眼安全着陆！"
      }
    },
    {
      "id": 17,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 5,
      "code": "2-5",
      "name": "考勤机准点插卡槽",
      "shortName": "考勤打卡槽",
      "artType": "punch_clock",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 318
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "brick_gap",
          "x": 348,
          "y": 246,
          "w": 96,
          "h": 226,
          "gapY": 206,
          "gapH": 48,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.1,
          "backstop": true
        }
      ],
      "zones": [],
      "trickHint": "离九点还差一秒！把烤肠煎硬当考勤卡，直接水平塞进打卡槽！",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "《08:59:59 脆皮代打卡证物》",
      "chefNote": "全勤奖近在咫尺，今天派最硬核的脆皮肠替你滴滴打卡。",
      "targetQuotes": {
        "idle": "请刷卡，还剩三秒迟到",
        "bonk": "打卡失败！请重试",
        "crowned": "滴！全勤奖保住了！"
      }
    },
    {
      "id": 18,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 6,
      "code": "2-6",
      "name": "摇晃吊装投影仪",
      "shortName": "摇晃投影仪",
      "artType": "projector_arm",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 348
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 334,
          "y": 228,
          "w": 122,
          "h": 22,
          "angle": 0,
          "role": "target",
          "friction": 0.64,
          "restitution": 0.14,
          "motion": {
            "kind": "oscillate",
            "ampX": 36,
            "ampY": 6,
            "ampAngle": 0.06,
            "speed": 1.35,
            "phase": 0
          }
        },
        {
          "type": "box",
          "x": 388,
          "y": 166,
          "w": 14,
          "h": 96,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.4,
          "restitution": 0.2,
          "motion": {
            "kind": "oscillate",
            "ampX": 36,
            "ampY": 6,
            "ampAngle": 0.06,
            "speed": 1.35,
            "phase": 0
          }
        }
      ],
      "zones": [],
      "trickHint": "算准它往回摆的提前量，高抛落上机顶，顺便把PPT挡个严实！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《Q4汇报投影上的烤肠剪影》",
      "chefNote": "散热口呼呼冒热气，刚好给烤肠持续保温，顺便替全组暂停会议。",
      "targetQuotes": {
        "idle": "正在播放第88页PPT",
        "bonk": "镜头砸偏啦！",
        "crowned": "满屏烤肠影子，散会！"
      }
    },
    {
      "id": 19,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 7,
      "code": "2-7",
      "name": "斜塔报销单高堆",
      "shortName": "斜塔报销单",
      "artType": "paper_stack",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 356,
          "y": 246,
          "w": 78,
          "h": 16,
          "angle": 0.09,
          "role": "target",
          "friction": 0.6,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 352,
          "y": 336,
          "w": 82,
          "h": 164,
          "angle": 0.06,
          "role": "obstacle",
          "friction": 0.48,
          "restitution": 0.18
        }
      ],
      "zones": [],
      "trickHint": "顶部微微向右倾斜，瞄准左高角落稳，别让它一路溜坡！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《待财务审批的油印凭证》",
      "chefNote": "攒了半年的打车票叠成比萨斜塔，上面多留一个油印财务不会介意吧？",
      "targetQuotes": {
        "idle": "财务审批中，请轻放",
        "bonk": "发票撒一地啦！",
        "crowned": "油印盖章，立刻打款！"
      }
    },
    {
      "id": 20,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 8,
      "code": "2-8",
      "name": "后仰人体工学椅",
      "shortName": "人体工学椅",
      "artType": "office_chair",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "bacon",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 346,
          "y": 266,
          "w": 78,
          "h": 18,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.14,
          "motion": {
            "kind": "oscillate",
            "ampX": 0,
            "ampY": 4,
            "ampAngle": 0.24,
            "speed": 1.55,
            "phase": 0
          }
        },
        {
          "type": "box",
          "x": 346,
          "y": 366,
          "w": 98,
          "h": 22,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.22
        }
      ],
      "zones": [],
      "trickHint": "头枕一直在来回摇摆，趁它摆平的一瞬软着陆，稳坐工位头等舱！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《午休15分钟的工学平衡》",
      "chefNote": "花三千块买的电竞工学椅，今天终于迎来了最尊贵的烤肠贵宾。",
      "targetQuotes": {
        "idle": "腰托已调好，请躺平",
        "bonk": "椅子转过去躲开了",
        "crowned": "这头枕比铁锅舒服多了"
      }
    },
    {
      "id": 21,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 9,
      "code": "2-9",
      "name": "碎纸机边缘试探",
      "shortName": "碎纸机边缘",
      "artType": "paper_shredder_slot",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 318
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 300,
          "y": 318,
          "w": 62,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.68,
          "restitution": 0.1
        },
        {
          "type": "box",
          "x": 378,
          "y": 326,
          "w": 74,
          "h": 24,
          "angle": 0,
          "role": "hazard",
          "friction": 0.4,
          "restitution": 0.1
        },
        {
          "type": "box",
          "x": 342,
          "y": 392,
          "w": 146,
          "h": 118,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.14
        }
      ],
      "zones": [],
      "trickHint": "右边滚刀是危险区！精准停在左侧安全小台面上，千万别滑进嘴里！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《距离切丝仅差三厘米的冷静》",
      "chefNote": "行政部刚换的高功率碎纸机，看那嗡嗡转的刀片，烤肠可不想变成肉松。",
      "targetQuotes": {
        "idle": "别过来，右边吃肠！",
        "bonk": "滋啦！变肉丝啦",
        "crowned": "死里逃生！完美停在安全边"
      }
    },
    {
      "id": 22,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 10,
      "code": "2-10",
      "name": "白板笔狭长浅槽",
      "shortName": "白板笔浅槽",
      "artType": "whiteboard_tray",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 318
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "latiao",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 376,
          "y": 302,
          "w": 118,
          "h": 14,
          "angle": 0,
          "role": "target",
          "friction": 0.78,
          "restitution": 0.06
        },
        {
          "type": "box",
          "x": 438,
          "y": 234,
          "w": 16,
          "h": 152,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.55,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 318,
          "y": 294,
          "w": 10,
          "h": 18,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.6,
          "restitution": 0.12
        }
      ],
      "zones": [],
      "trickHint": "煎至金黄防滑，借右侧白板玻璃轻弹落进宽笔槽，假装自己是红笔！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《混入白板笔家族的卧底》",
      "chefNote": "会议室最缺有水的白板笔，但一根冒油的烤肠勉强也能画出战略路线图。",
      "targetQuotes": {
        "idle": "请冒充一根棕色白板笔",
        "bonk": "弹过头掉地毯上了",
        "crowned": "毫无违和感！完美卧底"
      }
    },
    {
      "id": 23,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 11,
      "code": "2-11",
      "name": "年度画饼空奖杯",
      "shortName": "空塑料奖杯",
      "artType": "empty_trophy",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 344
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "beefball",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "arc_bowl",
          "x": 358,
          "y": 258,
          "w": 88,
          "h": 26,
          "r": 5.5,
          "thickness": 5.5,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.1
        },
        {
          "type": "box",
          "x": 358,
          "y": 356,
          "w": 26,
          "h": 114,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.16
        },
        {
          "type": "box",
          "x": 358,
          "y": 420,
          "w": 82,
          "h": 22,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.14
        }
      ],
      "zones": [],
      "trickHint": "奖杯站得高杯口小，高抛画一道完美彩虹直接入樽！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《年度最佳摸鱼厨艺金杯》",
      "chefNote": "公司发的塑料镀金空奖杯轻飘飘的，放进一根真材实料烤肠才算有了分量。",
      "targetQuotes": {
        "idle": "空杯等你来加冕！",
        "bonk": "敲响铜钟，可惜没进",
        "crowned": "含金量拉满！年度MVP"
      }
    },
    {
      "id": 24,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 12,
      "code": "2-12",
      "name": "年终画饼薄信封",
      "shortName": "年终薄信封",
      "artType": "year_end_envelope",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 320
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "boss_pie",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 342,
          "y": 350,
          "w": 48,
          "h": 118,
          "angle": 0,
          "role": "target",
          "friction": 0.96,
          "restitution": 0.06,
          "motion": {
            "kind": "linear",
            "ampX": 16,
            "ampY": 0,
            "speed": 0.85,
            "phase": 0
          }
        },
        {
          "type": "box",
          "x": 342,
          "y": 424,
          "w": 124,
          "h": 20,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.15
        }
      ],
      "zones": [],
      "trickHint": "它还会左右慢移逃跑！嫩软手感算准提前量，牢牢按住这张年终薄信封！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《比纸还薄的年终期待》",
      "chefNote": "第二章终极考验！写字楼打工人含泪围观，按住这封移动信封就能去公园放风！",
      "targetQuotes": {
        "idle": "薄是薄了点，别抓跑咯",
        "bonk": "溜走了！明年再努力",
        "crowned": "稳稳压住！体面收官！"
      }
    },
    {
      "id": 25,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 1,
      "code": "3-1",
      "name": "胖橘弹弹肚皮",
      "shortName": "胖橘弹肚皮",
      "artType": "orange_cat",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 320
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 2,
      "recommendedItem": "mochi",
      "recommendedHeat": "tender",
      "facePos": {
        "x": 294,
        "y": 332,
        "r": 32
      },
      "colliders": [
        {
          "type": "circle",
          "x": 356,
          "y": 344,
          "r": 54,
          "role": "target",
          "friction": 0.56,
          "restitution": 0.62,
          "motion": {
            "kind": "oscillate",
            "ampX": 0,
            "ampY": 8,
            "ampAngle": 0,
            "speed": 1.8,
            "phase": 0
          }
        },
        {
          "type": "circle",
          "x": 292,
          "y": 336,
          "r": 32,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.28
        }
      ],
      "zones": [],
      "trickHint": "十只橘猫九只胖，肚皮弹力堪比蹦床！轻落慢停，别把猫主子震醒！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《大橘为重：弹性毛绒高地》",
      "chefNote": "公园长椅霸主「咪总」，睡着时肚子一呼一吸，自带超强减震回弹。",
      "targetQuotes": {
        "idle": "呼噜呼噜…勿扰",
        "bonk": "喵！谁蹦我肚腩！",
        "crowned": "呼噜…梦里闻到肉香了"
      }
    },
    {
      "id": 26,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 2,
      "code": "3-2",
      "name": "泡面桶压盖仪式",
      "shortName": "泡面压桶盖",
      "artType": "instant_noodle",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 320
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 2,
      "recommendedItem": "sausage",
      "recommendedHeat": "any",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 350,
          "y": 294,
          "w": 96,
          "h": 14,
          "angle": 0.03,
          "role": "target",
          "friction": 0.58,
          "restitution": 0.24
        },
        {
          "type": "box",
          "x": 350,
          "y": 362,
          "w": 86,
          "h": 118,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.18
        }
      ],
      "zones": [],
      "trickHint": "高抛轻落，像盖泡面一样压在桶顶才不会弹飞！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《三分钟等待的终极配重》",
      "chefNote": "逛公园带桶泡面压烤肠是基本礼仪，可惜纸盖太弹，砸重了原地起飞。",
      "targetQuotes": {
        "idle": "快盖住，面要凉了",
        "bonk": "盖子掀翻啦！",
        "crowned": "香气锁死，三分钟开吃"
      }
    },
    {
      "id": 27,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 3,
      "code": "3-3",
      "name": "喷嚏大爷遮阳帽",
      "shortName": "喷嚏大爷帽",
      "artType": "sneezing_grandpa",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": {
        "x": 368,
        "y": 312,
        "r": 40
      },
      "colliders": [
        {
          "type": "box",
          "x": 368,
          "y": 266,
          "w": 78,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "circle",
          "x": 368,
          "y": 314,
          "r": 40,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.2
        }
      ],
      "zones": [
        {
          "type": "wind",
          "x": 280,
          "y": 290,
          "w": 168,
          "h": 160,
          "fx": -420,
          "fy": -40,
          "pulsePeriod": 3.4
        }
      ],
      "trickHint": "大爷每隔三秒打一个惊天大喷嚏！等狂风刚歇那两秒赶紧甩帽顶！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《阿嚏之后的两秒风平浪静》",
      "chefNote": "晨练大爷中气十足，一个阿嚏能把两米外的烤肠直接吹回锅里。",
      "targetQuotes": {
        "idle": "鼻子有点痒…阿嚏！",
        "bonk": "哎哟！谁掉毛毛虫啦",
        "crowned": "帽子怎么变重变香了？"
      }
    },
    {
      "id": 28,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 4,
      "code": "3-4",
      "name": "打哈欠河马大嘴",
      "shortName": "河马大哈欠",
      "artType": "yawning_hippo",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 378,
        "y": 286,
        "r": 42
      },
      "colliders": [
        {
          "type": "box",
          "x": 324,
          "y": 348,
          "w": 128,
          "h": 18,
          "angle": 0,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.08
        },
        {
          "type": "box",
          "x": 332,
          "y": 252,
          "w": 88,
          "h": 18,
          "angle": -0.12,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.2,
          "motion": {
            "kind": "jaw",
            "openAngle": -0.78,
            "ampY": -46,
            "period": 4.2,
            "phase": 0
          }
        },
        {
          "type": "circle",
          "x": 418,
          "y": 324,
          "r": 42,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.16
        }
      ],
      "zones": [],
      "trickHint": "趁河马张开120度超大哈欠时投进去，嘴巴闭上之前赶紧进洞！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《午后哈欠中的精准空投》",
      "chefNote": "动物园明星河马「大宽」，张嘴像车库门，闭嘴像防盗门，抓准节奏！",
      "targetQuotes": {
        "idle": "啊呜…困死我了",
        "bonk": "砸我大门牙上了",
        "crowned": "嗯？嘴里突然多根小零食"
      }
    },
    {
      "id": 29,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 5,
      "code": "3-5",
      "name": "倒挂树懒吊床",
      "shortName": "树懒毛吊床",
      "artType": "hanging_sloth",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 330
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "tender",
      "facePos": {
        "x": 306,
        "y": 298,
        "r": 28
      },
      "colliders": [
        {
          "type": "box",
          "x": 362,
          "y": 148,
          "w": 132,
          "h": 14,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.55,
          "restitution": 0.18
        },
        {
          "type": "arc_bowl",
          "x": 348,
          "y": 318,
          "w": 114,
          "h": 30,
          "r": 5.5,
          "thickness": 5.5,
          "angle": 0,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.1,
          "motion": {
            "kind": "oscillate",
            "ampX": 22,
            "ampY": 5,
            "ampAngle": 0.08,
            "speed": 0.9,
            "phase": 0
          }
        }
      ],
      "zones": [],
      "trickHint": "树枝在上面挡路！用低弧平射钻进树枝下面，刚好落进树懒肚皮吊床！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《0.5倍速摇曳毛绒吊床》",
      "chefNote": "它晃一下要三秒钟，掉下去一根肠它明天中午才能反应过来。",
      "targetQuotes": {
        "idle": "慢…点…扔…不…急…",
        "bonk": "哎…哟…三秒后才疼",
        "crowned": "暖…烘…烘…好…舒…服"
      }
    },
    {
      "id": 30,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 6,
      "code": "3-6",
      "name": "歪头杀柴犬大脑袋",
      "shortName": "歪头杀柴犬",
      "artType": "shiba_head",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 320
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 352,
        "y": 322,
        "r": 44
      },
      "colliders": [
        {
          "type": "box",
          "x": 352,
          "y": 276,
          "w": 66,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.62,
          "restitution": 0.14,
          "motion": {
            "kind": "oscillate",
            "ampX": 4,
            "ampY": 2,
            "ampAngle": 0.22,
            "speed": 1.65,
            "phase": 0.4
          }
        },
        {
          "type": "circle",
          "x": 352,
          "y": 326,
          "r": 44,
          "role": "obstacle",
          "friction": 0.46,
          "restitution": 0.24
        }
      ],
      "zones": [],
      "trickHint": "柴犬听见油声疯狂歪头卖萌！趁两只尖耳朵摆正时卡在头顶！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《歪头杀与烤肠的极限拉扯》",
      "chefNote": "表情包界顶流柴总亲临现场，一边憋笑一边疯狂摇晃大脑袋。",
      "targetQuotes": {
        "idle": "略略略，你抛得上吗",
        "bonk": "哼，我就知道会滑",
        "crowned": "行吧，今天给你当支架"
      }
    },
    {
      "id": 31,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 7,
      "code": "3-7",
      "name": "庆典氦气球弹球阵",
      "shortName": "氦气球弹阵",
      "artType": "balloon_bunch",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 344
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "beefball",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 378,
          "y": 224,
          "w": 78,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "circle",
          "x": 286,
          "y": 274,
          "r": 28,
          "role": "obstacle",
          "friction": 0.25,
          "restitution": 0.78,
          "motion": {
            "kind": "orbit",
            "centerX": 286,
            "centerY": 274,
            "radius": 24,
            "speed": 1.6,
            "phase": 0
          }
        },
        {
          "type": "circle",
          "x": 336,
          "y": 324,
          "r": 28,
          "role": "obstacle",
          "friction": 0.25,
          "restitution": 0.78,
          "motion": {
            "kind": "orbit",
            "centerX": 336,
            "centerY": 324,
            "radius": 22,
            "speed": -1.4,
            "phase": 1.2
          }
        }
      ],
      "zones": [],
      "trickHint": "借气球弹进顶篮或高飞越过！三星：锅上先空中回颠1次再出手！",
      "trickRule": {
        "kind": "air_juggle",
        "value": 1
      },
      "museumTitle": "《气球弹道学：天降美味》",
      "chefNote": "公园卖气球小哥路过现场，顺便客串了全游戏最离谱的空中弹板。",
      "targetQuotes": {
        "idle": "小心气球把你弹飞！",
        "bonk": "砰！弹回起点啦",
        "crowned": "丝滑穿越气球阵！"
      }
    },
    {
      "id": 32,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 8,
      "code": "3-8",
      "name": "冰面摇摆小企鹅",
      "shortName": "冰帽小企鹅",
      "artType": "wobbly_penguin",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 320
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 3,
      "recommendedItem": "mochi",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 354,
        "y": 300,
        "r": 32
      },
      "colliders": [
        {
          "type": "box",
          "x": 354,
          "y": 266,
          "w": 62,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.22,
          "restitution": 0.14,
          "motion": {
            "kind": "oscillate",
            "ampX": 6,
            "ampY": 0,
            "ampAngle": 0.22,
            "speed": 1.9,
            "phase": 0
          }
        },
        {
          "type": "circle",
          "x": 354,
          "y": 326,
          "r": 40,
          "role": "obstacle",
          "friction": 0.22,
          "restitution": 0.22
        }
      ],
      "zones": [],
      "trickHint": "它头顶的小冰帽又摇又滑！煎到金黄粘手，或者派年糕兄弟强行焊死！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《极地防滑烤肠平衡录》",
      "chefNote": "企鹅走路自带左右摇摆节拍，想在它冰帽上立住比在冰面穿拖鞋还刺激。",
      "targetQuotes": {
        "idle": "企鹅摇摇乐开始！",
        "bonk": "滑冰溜走咯",
        "crowned": "防滑鞋底附体！稳住了"
      }
    },
    {
      "id": 33,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 9,
      "code": "3-9",
      "name": "狂奔仓鼠转轮",
      "shortName": "仓鼠狂转轮",
      "artType": "hamster_wheel",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 324
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "arc_bowl",
          "x": 356,
          "y": 344,
          "w": 120,
          "h": 32,
          "r": 5.5,
          "thickness": 5.5,
          "angle": 0,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 356,
          "y": 248,
          "w": 76,
          "h": 12,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.34,
          "motion": {
            "kind": "rotate",
            "speed": 1.05,
            "pivotX": 356,
            "pivotY": 266
          }
        }
      ],
      "zones": [],
      "trickHint": "看准轮辐转开的缺口瞬间抛进下方弯槽，别被横梁抽回半空！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《永动机跑轮里的安详烤肠》",
      "chefNote": "仓鼠布丁跑出残影，转轮横梁像风车一样守着入口，考验极限时机。",
      "targetQuotes": {
        "idle": "跑轮转速拉满，抓缝进！",
        "bonk": "哐当！被轮辐抽飞了",
        "crowned": "精准钻进安全舱！"
      }
    },
    {
      "id": 34,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 10,
      "code": "3-10",
      "name": "长颈鹿双角龙门架",
      "shortName": "长颈鹿双角",
      "artType": "giraffe_horns",
      "signature": false,
      "pan": {
        "x": 74,
        "y": 338
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 4,
      "recommendedItem": "latiao",
      "recommendedHeat": "crispy",
      "facePos": {
        "x": 350,
        "y": 304,
        "r": 32
      },
      "colliders": [
        {
          "type": "box",
          "x": 350,
          "y": 282,
          "w": 136,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.78,
          "restitution": 0.08
        },
        {
          "type": "box",
          "x": 256,
          "y": 260,
          "w": 10,
          "h": 38,
          "angle": -0.22,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 444,
          "y": 260,
          "w": 10,
          "h": 38,
          "angle": 0.22,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 350,
          "y": 392,
          "w": 38,
          "h": 198,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.18
        }
      ],
      "zones": [],
      "trickHint": "目标在二楼那么高！拉满蓄力来一记天际吊射，稳稳落进两角之间！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《高空两米八的精准射门》",
      "chefNote": "长颈鹿低头看你一眼都要花三秒，把烤肠准确投进双角球门相当有牌面。",
      "targetQuotes": {
        "idle": "上面空气真好，扔得上来吗",
        "bonk": "门柱弹出！可惜",
        "crowned": "球进了！头顶双角接稳"
      }
    },
    {
      "id": 35,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 11,
      "code": "3-11",
      "name": "招财猫守门金爪",
      "shortName": "招财猫金爪",
      "artType": "lucky_cat_arm",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 366,
        "y": 322,
        "r": 42
      },
      "colliders": [
        {
          "type": "box",
          "x": 366,
          "y": 274,
          "w": 72,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.64,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 306,
          "y": 294,
          "w": 18,
          "h": 86,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.38,
          "restitution": 0.36,
          "motion": {
            "kind": "oscillate",
            "ampX": 0,
            "ampY": 0,
            "ampAngle": 0.65,
            "speed": 2.2,
            "phase": 0,
            "pivotX": 306,
            "pivotY": 332
          }
        },
        {
          "type": "circle",
          "x": 366,
          "y": 330,
          "r": 44,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.2
        }
      ],
      "zones": [],
      "trickHint": "那只不停招手的黄金爪子像守门员！等爪子落下瞬间越过它落头顶！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《招财也招肠：过爪扣顶》",
      "chefNote": "便利店门口招了十年手的招财猫，今天客串全公园最强盖帽手。",
      "targetQuotes": {
        "idle": "来呀来呀，我盖帽超准",
        "bonk": "啪！一记火锅大帽",
        "crowned": "过人成功！招来一根好肠"
      }
    },
    {
      "id": 36,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 12,
      "code": "3-12",
      "name": "公园跷跷板支点",
      "shortName": "公园跷跷板",
      "artType": "park_seesaw",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 324
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "bacon",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 342,
          "y": 334,
          "w": 152,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.68,
          "restitution": 0.12,
          "motion": {
            "kind": "seesaw",
            "maxAngle": 0.36,
            "stiffness": 12,
            "damping": 3.8
          }
        },
        {
          "type": "box",
          "x": 342,
          "y": 372,
          "w": 26,
          "h": 54,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.15
        }
      ],
      "zones": [],
      "trickHint": "瞄准正中央支点，用软嫩手感贴稳板面，就能跟着跷跷板优雅摇摆不翻车！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《杠杆原理下的美味定心丸》",
      "chefNote": "第三章收官战！搞定公园压轴设施，明天卢浮宫策展人亲自来敲门！",
      "targetQuotes": {
        "idle": "落中点，别把我压歪了",
        "bonk": "起飞！坐滑梯下去咯",
        "crowned": "重心绝杀！艺术馆门票到手"
      }
    },
    {
      "id": 37,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 1,
      "code": "4-1",
      "name": "维纳斯大理石香肩",
      "shortName": "维纳斯香肩",
      "artType": "venus_shoulder",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "mochi",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 360,
        "y": 248,
        "r": 24
      },
      "colliders": [
        {
          "type": "slope",
          "x": 298,
          "y": 294,
          "x2": 356,
          "y2": 282,
          "r": 9,
          "w": 59.2,
          "h": 18,
          "angle": -0.204,
          "role": "target",
          "friction": 0.24,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 360,
          "y": 290,
          "w": 64,
          "h": 18,
          "angle": 0.08,
          "role": "target",
          "friction": 0.26,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 356,
          "y": 368,
          "w": 78,
          "h": 138,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.16
        }
      ],
      "zones": [],
      "trickHint": "抛光大理石微斜又滑手！烤到金黄增粘再轻贴肩头，古典美学瞬间升级！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《断臂维纳斯的限定肩章》",
      "chefNote": "策展人说要给古典雕塑注入人间烟火，阿强认真点了点头。",
      "targetQuotes": {
        "idle": "两千年了，终于来点热菜",
        "bonk": "大理石太滑没站住",
        "crowned": "这枚肩章，法式优雅满分"
      }
    },
    {
      "id": 38,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 2,
      "code": "4-2",
      "name": "思想者青铜额头",
      "shortName": "思想者额头",
      "artType": "thinker_brow",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 324
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 356,
        "y": 286,
        "r": 32
      },
      "colliders": [
        {
          "type": "box",
          "x": 356,
          "y": 252,
          "w": 58,
          "h": 14,
          "angle": -0.05,
          "role": "target",
          "friction": 0.62,
          "restitution": 0.12
        },
        {
          "type": "circle",
          "x": 356,
          "y": 290,
          "r": 34,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.2
        },
        {
          "type": "box",
          "x": 346,
          "y": 376,
          "w": 98,
          "h": 128,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.18
        }
      ],
      "zones": [],
      "trickHint": "越过他支着下巴的青铜手肘，稳稳扣在沉思的脑门上！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《我在思考今晚吃烤肠还是面》",
      "chefNote": "他托腮想了一百多年终极命题，其实答案就在脑门上。",
      "targetQuotes": {
        "idle": "我在想一个很深奥的问题",
        "bonk": "嘶！打断我灵感了",
        "crowned": "悟了！夜宵就吃烤肠！"
      }
    },
    {
      "id": 39,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 3,
      "code": "4-3",
      "name": "蒙娜丽莎鎏金画框",
      "shortName": "蒙娜丽莎框",
      "artType": "mona_frame_top",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 336
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "bacon",
      "recommendedHeat": "tender",
      "facePos": {
        "x": 368,
        "y": 308,
        "r": 30
      },
      "colliders": [
        {
          "type": "box",
          "x": 368,
          "y": 224,
          "w": 96,
          "h": 12,
          "angle": 0,
          "role": "target",
          "friction": 0.68,
          "restitution": 0.1
        },
        {
          "type": "box",
          "x": 368,
          "y": 326,
          "w": 96,
          "h": 186,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.4,
          "restitution": 0.18
        }
      ],
      "zones": [],
      "trickHint": "高抛精准贴上薄如纸背的鎏金框顶，看看她那抹神秘微笑会不会破防！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《神秘微笑背后的孜然味》",
      "chefNote": "画里的人永远在用眼神跟着烤肠转，落地那一刻她居然微微挑了眉。",
      "targetQuotes": {
        "idle": "我只是礼貌微笑看着你",
        "bonk": "保安！有人往画框甩香肠",
        "crowned": "行吧，这微笑今天算真心的"
      }
    },
    {
      "id": 40,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 4,
      "code": "4-4",
      "name": "罗马柱一线天缝",
      "shortName": "罗马柱微缝",
      "artType": "roman_pillar_gap",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 320
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 4,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "brick_gap",
          "x": 348,
          "y": 244,
          "w": 100,
          "h": 236,
          "gapY": 218,
          "gapH": 36,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.1,
          "backstop": true
        }
      ],
      "zones": [],
      "trickHint": "比红砖缝更深更窄！务必煎成硬朗脆皮形态，水平穿入罗马双柱之间！",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "《科林斯柱式与脆肠榫卯》",
      "chefNote": "古罗马工匠绝对想不到，两根大理石柱中间竟能用烤肠做完美榫卯。",
      "targetQuotes": {
        "idle": "毫米石缝，非硬汉莫入",
        "bonk": "啪！贴大理石柱子上了",
        "crowned": "古典榫卯，严丝合缝！"
      }
    },
    {
      "id": 41,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 5,
      "code": "4-5",
      "name": "摇曳水晶大吊灯",
      "shortName": "水晶大吊灯",
      "artType": "swinging_chandelier",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 332
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 340,
          "y": 248,
          "w": 132,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.08,
          "motion": {
            "kind": "oscillate",
            "ampX": 28,
            "ampY": 6,
            "ampAngle": 0.06,
            "speed": 1.25,
            "phase": 0
          }
        },
        {
          "type": "box",
          "x": 408,
          "y": 186,
          "w": 10,
          "h": 108,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.4,
          "restitution": 0.18,
          "motion": {
            "kind": "oscillate",
            "ampX": 28,
            "ampY": 6,
            "ampAngle": 0.06,
            "speed": 1.25,
            "phase": 0
          }
        }
      ],
      "zones": [],
      "trickHint": "吊灯画着大钟摆晃动，抓准它荡到最高点放慢的那半秒飞跃上去！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《百盏烛火之上的脆皮灯芯》",
      "chefNote": "水晶吊灯叮当作响，烤肠一上去整座展厅瞬间飘满夜宵香。",
      "targetQuotes": {
        "idle": "叮铃铃，来追我呀",
        "bonk": "撞碎水晶灯罩要赔钱啦",
        "crowned": "全厅最闪耀的吊灯主菜！"
      }
    },
    {
      "id": 42,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 6,
      "code": "4-6",
      "name": "复古正义黄铜天平",
      "shortName": "黄铜老天平",
      "artType": "antique_scale",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 4,
      "recommendedItem": "sausage",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "arc_bowl",
          "x": 392,
          "y": 318,
          "w": 104,
          "h": 26,
          "r": 5.5,
          "thickness": 5.5,
          "angle": 0,
          "role": "target",
          "friction": 0.68,
          "restitution": 0.1,
          "motion": {
            "kind": "oscillate",
            "ampX": 0,
            "ampY": 16,
            "ampAngle": 0.04,
            "speed": 1.1,
            "phase": 0
          }
        },
        {
          "type": "arc_bowl",
          "x": 266,
          "y": 358,
          "w": 72,
          "h": 22,
          "r": 5.5,
          "thickness": 5.5,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.24,
          "motion": {
            "kind": "oscillate",
            "ampX": 0,
            "ampY": -16,
            "ampAngle": -0.04,
            "speed": 1.1,
            "phase": 0
          }
        },
        {
          "type": "box",
          "x": 329,
          "y": 186,
          "w": 132,
          "h": 12,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.4,
          "restitution": 0.2,
          "motion": {
            "kind": "oscillate",
            "ampX": 0,
            "ampY": 0,
            "ampAngle": 0.22,
            "speed": 1.1,
            "phase": 0
          }
        }
      ],
      "zones": [],
      "trickHint": "越过左盘和摇摆横梁，稳稳落进右侧高悬的鎏金托盘才算过秤！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《一根烤肠的公平重量》",
      "chefNote": "左盘放的是米其林尊严，右盘放的是深夜快乐，今天终于称平了。",
      "targetQuotes": {
        "idle": "右侧金盘才是真秤盘",
        "bonk": "掉错盘子啦，不算数",
        "crowned": "正好二两五，童叟无欺！"
      }
    },
    {
      "id": 43,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 7,
      "code": "4-7",
      "name": "大提琴雕花琴头",
      "shortName": "大提琴琴头",
      "artType": "cello_scroll",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 320
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "bacon",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "circle",
          "x": 356,
          "y": 250,
          "r": 22,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 356,
          "y": 286,
          "w": 22,
          "h": 68,
          "angle": 0,
          "role": "target",
          "friction": 0.64,
          "restitution": 0.12
        },
        {
          "type": "slope",
          "x": 318,
          "y": 396,
          "x2": 354,
          "y2": 326,
          "r": 10,
          "w": 78.7,
          "h": 20,
          "angle": -1.0958,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.22
        },
        {
          "type": "slope",
          "x": 358,
          "y": 326,
          "x2": 396,
          "y2": 396,
          "r": 10,
          "w": 79.6,
          "h": 20,
          "angle": 1.0735,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.22
        }
      ],
      "zones": [],
      "trickHint": "琴头卷花小巧圆润，嫩软状态轻轻缠挂上去，奏响肉香交响曲！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《G大调烤肠独奏曲》",
      "chefNote": "价值连城的古董红木大提琴，配上油光水滑的烤肠，视觉冲击力拉满。",
      "targetQuotes": {
        "idle": "琴弦已调准，请上琴头",
        "bonk": "嘣！拨响一根低音弦",
        "crowned": "维也纳金色大厅起立鼓掌"
      }
    },
    {
      "id": 44,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 8,
      "code": "4-8",
      "name": "宫廷丝绒宝石王冠",
      "shortName": "丝绒宝石冠",
      "artType": "royal_crown",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 338
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "arc_bowl",
          "x": 364,
          "y": 272,
          "w": 96,
          "h": 26,
          "r": 5.5,
          "thickness": 5.5,
          "angle": 0,
          "role": "target",
          "friction": 0.78,
          "restitution": 0.06
        },
        {
          "type": "box",
          "x": 364,
          "y": 366,
          "w": 86,
          "h": 114,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.14
        }
      ],
      "zones": [],
      "trickHint": "天鹅绒内衬几乎零弹力，只要飞得够高落进冠顶，立马加冕为王！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《加冕礼：御膳房失传权杖》",
      "chefNote": "王冠内里软乎乎的，烤肠躺进去的瞬间，连保安都忍不住想行屈膝礼。",
      "targetQuotes": {
        "idle": "天鹅绒王座恭候陛下",
        "bonk": "磕到宝石棱角啦",
        "crowned": "吾皇万岁！油光永存！"
      }
    },
    {
      "id": 45,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 9,
      "code": "4-9",
      "name": "钢化展柜玻璃薄边",
      "shortName": "展柜玻璃边",
      "artType": "glass_case_edge",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 320
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "bacon",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 364,
          "y": 304,
          "w": 24,
          "h": 124,
          "angle": 0,
          "role": "target",
          "friction": 0.84,
          "restitution": 0.08
        },
        {
          "type": "box",
          "x": 274,
          "y": 336,
          "w": 12,
          "h": 86,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.25
        },
        {
          "type": "box",
          "x": 319,
          "y": 378,
          "w": 102,
          "h": 18,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.16
        }
      ],
      "zones": [],
      "trickHint": "先越过前玻璃壁，再把嫩软烤肠稳稳骑在薄如纸背的后玻璃沿上！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《12毫米透明界限上的冒险》",
      "chefNote": "展柜里原本空无一物，策展人说你的烤肠骑上去的那一刻，艺术就完成了。",
      "targetQuotes": {
        "idle": "前面是挡板，后面才算赢",
        "bonk": "哐！撞玻璃壁上了",
        "crowned": "骑稳玻璃刃！全场静音鼓掌"
      }
    },
    {
      "id": 46,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 10,
      "code": "4-10",
      "name": "复古沙漏细蜂腰",
      "shortName": "沙漏细蜂腰",
      "artType": "hourglass_waist",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 356,
          "y": 326,
          "w": 98,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.1
        },
        {
          "type": "slope",
          "x": 254,
          "y": 226,
          "x2": 296,
          "y2": 286,
          "r": 8,
          "w": 73.2,
          "h": 16,
          "angle": 0.9601,
          "role": "obstacle",
          "friction": 0.34,
          "restitution": 0.18
        },
        {
          "type": "slope",
          "x": 458,
          "y": 226,
          "x2": 416,
          "y2": 286,
          "r": 8,
          "w": 73.2,
          "h": 16,
          "angle": 2.1815,
          "role": "obstacle",
          "friction": 0.34,
          "restitution": 0.18
        },
        {
          "type": "slope",
          "x": 308,
          "y": 342,
          "x2": 268,
          "y2": 406,
          "r": 8,
          "w": 75.5,
          "h": 16,
          "angle": 2.1294,
          "role": "obstacle",
          "friction": 0.38,
          "restitution": 0.2
        },
        {
          "type": "slope",
          "x": 404,
          "y": 342,
          "x2": 444,
          "y2": 406,
          "r": 8,
          "w": 75.5,
          "h": 16,
          "angle": 1.0122,
          "role": "obstacle",
          "friction": 0.38,
          "restitution": 0.2
        }
      ],
      "zones": [],
      "trickHint": "上方漏斗会把你顺势导进细腰！控制好力道从斜坡滑入正中窄台！",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "《时间凝固在细腰这一秒》",
      "chefNote": "沙子一粒粒往下漏，你的烤肠却把整座时间的咽喉稳稳卡住了。",
      "targetQuotes": {
        "idle": "时间紧迫，往细腰塞！",
        "bonk": "从侧面斜坡滑跑啦",
        "crowned": "时间暂停！全场为你定格"
      }
    },
    {
      "id": 47,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 11,
      "code": "4-11",
      "name": "留声机黄铜大喇叭",
      "shortName": "留声机喇叭",
      "artType": "gramophone_horn",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 324
      },
      "gravityScale": 1,
      "parFlips": 2,
      "difficulty": 4,
      "recommendedItem": "beefball",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "arc_bowl",
          "x": 354,
          "y": 286,
          "w": 102,
          "h": 28,
          "r": 5.5,
          "thickness": 5.5,
          "angle": -0.42,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 366,
          "y": 378,
          "w": 108,
          "h": 42,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.16
        }
      ],
      "zones": [],
      "trickHint": "喇叭口朝左上方大敞，像投篮一样打板送进金黄铜喇叭深处！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《黑胶滋滋声与油锅二重奏》",
      "chefNote": "老唱片沙沙响，油锅滋滋响，合在一起就是世界上最治愈的BGM。",
      "targetQuotes": {
        "idle": "喇叭口张好了，投篮！",
        "bonk": "哐！打铁弹出喇叭沿",
        "crowned": "空心入网！歌剧掌声响起"
      }
    },
    {
      "id": 48,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 12,
      "code": "4-12",
      "name": "卢浮镇馆鎏金餐盘",
      "shortName": "镇馆鎏金盘",
      "artType": "michelin_gold_plate",
      "signature": true,
      "pan": {
        "x": 78,
        "y": 324
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 5,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 366,
          "y": 316,
          "w": 104,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 366,
          "y": 316,
          "w": 26,
          "h": 26,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.4,
          "motion": {
            "kind": "orbit",
            "centerX": 366,
            "centerY": 316,
            "radius": 84,
            "speed": 1.9,
            "phase": 0
          }
        },
        {
          "type": "box",
          "x": 366,
          "y": 316,
          "w": 26,
          "h": 26,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.4,
          "motion": {
            "kind": "orbit",
            "centerX": 366,
            "centerY": 316,
            "radius": 84,
            "speed": 1.9,
            "phase": 3.1416
          }
        },
        {
          "type": "box",
          "x": 366,
          "y": 386,
          "w": 66,
          "h": 118,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.16
        }
      ],
      "zones": [],
      "trickHint": "两枚黄铜巡逻护盾绕盘飞旋！看准空档穿越防线，在镇馆金盘上稳稳加冕！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《镇馆之宝：零工差金盘摆盘》",
      "chefNote": "第四章大高潮！前任毒舌主厨正坐在前排看戏，用最完美的一翻让他闭嘴！",
      "targetQuotes": {
        "idle": "双盾护盘，敢闯吗？",
        "bonk": "警报拉响！撞护盾上了",
        "crowned": "三星加冕！全馆起立致敬"
      }
    },
    {
      "id": 49,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 1,
      "code": "5-1",
      "name": "空间站微重力扶手",
      "shortName": "空间站扶手",
      "artType": "station_handrail",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 328
      },
      "gravityScale": 0.58,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "any",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 352,
          "y": 276,
          "w": 118,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 296,
          "y": 294,
          "w": 12,
          "h": 28,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.16
        },
        {
          "type": "box",
          "x": 408,
          "y": 294,
          "w": 12,
          "h": 28,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.16
        }
      ],
      "zones": [],
      "trickHint": "欢迎来到近地轨道！重力减半，轻轻一点就能飘出优雅长弧线！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《轨道灶台第一颠》",
      "chefNote": "太空站里切忌使蛮力，轻轻一抖手腕，烤肠就能跳起太空华尔兹。",
      "targetQuotes": {
        "idle": "微重力模式启动，轻点甩",
        "bonk": "飞过头去撞舷窗啦",
        "crowned": "对接成功！休斯顿收到！"
      }
    },
    {
      "id": 50,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 2,
      "code": "5-2",
      "name": "月球环形山浅坑",
      "shortName": "月球环形山",
      "artType": "moon_crater_rim",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 326
      },
      "gravityScale": 0.52,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "arc_bowl",
          "x": 354,
          "y": 332,
          "w": 114,
          "h": 28,
          "r": 5.5,
          "thickness": 5.5,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 354,
          "y": 412,
          "w": 168,
          "h": 42,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.14
        }
      ],
      "zones": [],
      "trickHint": "低重力下弹跳特别飘，温柔送进月面浅坑，印下人类第一道烤肠印！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《烤肠一小步，夜宵一大步》",
      "chefNote": "月尘软绵绵的，烤肠飘着落下像慢动作科幻大片。",
      "targetQuotes": {
        "idle": "月面着陆区已清空",
        "bonk": "弹太高，奔火星去了",
        "crowned": "着陆成功！插旗吃肠！"
      }
    },
    {
      "id": 51,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 3,
      "code": "5-3",
      "name": "旋转气闸防护门",
      "shortName": "旋转气闸门",
      "artType": "rotating_airlock",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 326
      },
      "gravityScale": 0.55,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "flipflop",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 366,
          "y": 316,
          "w": 86,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 294,
          "y": 316,
          "w": 14,
          "h": 118,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.4,
          "restitution": 0.28,
          "motion": {
            "kind": "rotate",
            "speed": 1.45,
            "pivotX": 294,
            "pivotY": 316
          }
        }
      ],
      "zones": [],
      "trickHint": "气闸门匀速旋转，推荐【蓝白拖】趁横卧金黄放行瞬间飘进舱内餐台！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《气闸门缝里的星际外卖》",
      "chefNote": "太空外卖迟到不扣钱，但被气闸门拍回太空舱面子上挂不住。",
      "targetQuotes": {
        "idle": "气闸旋转中，抓准窗期",
        "bonk": "咚！被防爆门拍回来了",
        "crowned": "安全入舱！气压正常！"
      }
    },
    {
      "id": 52,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 4,
      "code": "5-4",
      "name": "外星吃货天线架",
      "shortName": "外星小天线",
      "artType": "alien_antenna",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 326
      },
      "gravityScale": 0.5,
      "parFlips": 2,
      "difficulty": 3,
      "recommendedItem": "salted_fish",
      "recommendedHeat": "tender",
      "facePos": {
        "x": 358,
        "y": 294,
        "r": 34
      },
      "colliders": [
        {
          "type": "box",
          "x": 358,
          "y": 256,
          "w": 68,
          "h": 14,
          "angle": 0,
          "role": "target",
          "friction": 0.68,
          "restitution": 0.1,
          "motion": {
            "kind": "oscillate",
            "ampX": 24,
            "ampY": 22,
            "ampAngle": 0.06,
            "speed": 1.15,
            "phase": 0
          }
        },
        {
          "type": "circle",
          "x": 358,
          "y": 298,
          "r": 36,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.22,
          "motion": {
            "kind": "oscillate",
            "ampX": 24,
            "ampY": 22,
            "ampAngle": 0.06,
            "speed": 1.15,
            "phase": 0
          }
        }
      ],
      "zones": [],
      "trickHint": "外星小绿人半空慢飘，推荐嫩软【梦想咸鱼】头重甩尾卡进双天线中间！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《银河系第一次碳水建交》",
      "chefNote": "跨越三万光年的外星来客，只问了阿强一句话：能加点辣椒面吗？",
      "targetQuotes": {
        "idle": "哔哔！这是地球能量棒吗",
        "bonk": "哔！信号天线撞歪啦",
        "crowned": "收到美味信号！银河和平！"
      }
    },
    {
      "id": 53,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 5,
      "code": "5-5",
      "name": "太阳能帆板微缝",
      "shortName": "光伏板微缝",
      "artType": "solar_panel_slot",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 324
      },
      "gravityScale": 0.54,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "brick_gap",
          "x": 350,
          "y": 224,
          "w": 100,
          "h": 232,
          "gapY": 184,
          "gapH": 48,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.1,
          "backstop": true
        }
      ],
      "zones": [],
      "trickHint": "微重力版零工差穿缝！先煎硬再轻甩，让烤肠笔直滑进光伏翼板间隙！",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "《光伏板之间的零重力插销》",
      "chefNote": "在太空煎脆的烤肠自带星际直线弹道，手感比红砖缝更飘更上头。",
      "targetQuotes": {
        "idle": "帆板已展开，缝宽4厘米",
        "bonk": "擦花一块太阳能板！",
        "crowned": "满格发电！零误差对接"
      }
    },
    {
      "id": 54,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 6,
      "code": "5-6",
      "name": "弹跳陨石跳板",
      "shortName": "弹跳小陨石",
      "artType": "bouncy_asteroids",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 352
      },
      "gravityScale": 0.48,
      "parFlips": 2,
      "difficulty": 4,
      "recommendedItem": "beefball",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 382,
          "y": 206,
          "w": 86,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 276,
          "y": 368,
          "w": 72,
          "h": 18,
          "angle": -0.25,
          "role": "obstacle",
          "friction": 0.3,
          "restitution": 0.65
        }
      ],
      "zones": [
        {
          "type": "trampoline",
          "x": 276,
          "y": 364,
          "w": 76,
          "h": 32,
          "power": 420,
          "angle": -0.25
        }
      ],
      "trickHint": "轻抛落向弹跳陨石借力上高台！三星：锅上先空中回颠1次再出手！",
      "trickRule": {
        "kind": "air_juggle",
        "value": 1
      },
      "museumTitle": "《小行星二段跳的奇迹》",
      "chefNote": "这块陨石富含神秘橡胶矿物，踩上去直接免费送你去高层空间站。",
      "targetQuotes": {
        "idle": "踩陨石蹦上去，稳！",
        "bonk": "蹦过头飞出太阳系啦",
        "crowned": "完美二段跳！探测站签收"
      }
    },
    {
      "id": 55,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 7,
      "code": "5-7",
      "name": "迷你行星引力弹弓",
      "shortName": "引力弹弓球",
      "artType": "orbit_curve",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 326
      },
      "gravityScale": 0.46,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "boss_pie",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 392,
          "y": 344,
          "w": 88,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12
        },
        {
          "type": "circle",
          "x": 292,
          "y": 266,
          "r": 34,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.25
        }
      ],
      "zones": [
        {
          "type": "gravity_well",
          "x": 292,
          "y": 266,
          "r": 138,
          "power": 240
        }
      ],
      "trickHint": "蓝色小行星自带引力场！瞄准它上方借引力拐弯，划出香蕉球直达右侧停机坪！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《牛顿点头称赞的烤肠香蕉球》",
      "chefNote": "这叫引力弹弓效应，把烤肠甩出星际弧线，牛顿看了都要给点赞。",
      "targetQuotes": {
        "idle": "借引力拐弯，别直撞！",
        "bonk": "被吸成行星卫星啦",
        "crowned": "完美引力弹弓！轨道大师"
      }
    },
    {
      "id": 56,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 8,
      "code": "5-8",
      "name": "土星冰环零工差",
      "shortName": "土星冰环缝",
      "artType": "saturn_ring_gap",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 324
      },
      "gravityScale": 0.45,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 352,
          "y": 294,
          "w": 82,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.64,
          "restitution": 0.12
        },
        {
          "type": "circle",
          "x": 352,
          "y": 294,
          "r": 22,
          "role": "obstacle",
          "friction": 0.3,
          "restitution": 0.45,
          "motion": {
            "kind": "orbit",
            "centerX": 352,
            "centerY": 294,
            "radius": 66,
            "speed": 1.75,
            "phase": 0
          }
        }
      ],
      "zones": [],
      "trickHint": "卫星冰块正绕着核心平台公转，轻抛穿进环带空隙稳稳落盘！",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "《卡西尼环缝里的热辣星尘》",
      "chefNote": "土星环全是大冰块，刚好配一根滚烫滋滋的烤肠做冰火两重天。",
      "targetQuotes": {
        "idle": "冰环公转中，注意避让",
        "bonk": "撞冰块上打滑啦",
        "crowned": "冰火交融！星环新地标"
      }
    },
    {
      "id": 57,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 9,
      "code": "5-9",
      "name": "火星车自拍桅杆",
      "shortName": "火星车桅杆",
      "artType": "rover_mast",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 344
      },
      "gravityScale": 0.56,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "latiao",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 364,
        "y": 234,
        "r": 22
      },
      "colliders": [
        {
          "type": "box",
          "x": 364,
          "y": 218,
          "w": 66,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.68,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 364,
          "y": 304,
          "w": 18,
          "h": 146,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.16
        },
        {
          "type": "box",
          "x": 364,
          "y": 390,
          "w": 118,
          "h": 34,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.5,
          "restitution": 0.18
        }
      ],
      "zones": [],
      "trickHint": "火星车正举着高高相机桅杆找生命迹象，把烤肠精准停在镜头顶上！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《火星发现炭烤生命体证据》",
      "chefNote": "地面控制中心收到高清自拍时全体沉默了三分钟，随后集体点起了外卖。",
      "targetQuotes": {
        "idle": "正在扫描火星生命迹象",
        "bonk": "镜头蒙灰啦！",
        "crowned": "重大发现！头顶确认烤肠一枚"
      }
    },
    {
      "id": 58,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 10,
      "code": "5-10",
      "name": "火箭尾翼耐热坡",
      "shortName": "火箭耐热翼",
      "artType": "rocket_fin",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 324
      },
      "gravityScale": 0.5,
      "parFlips": 3,
      "difficulty": 4,
      "recommendedItem": "mochi",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "slope",
          "x": 316,
          "y": 266,
          "x2": 392,
          "y2": 294,
          "r": 9,
          "w": 81,
          "h": 18,
          "angle": 0.353,
          "role": "target",
          "friction": 0.58,
          "restitution": 0.12
        },
        {
          "type": "box",
          "x": 358,
          "y": 366,
          "w": 86,
          "h": 26,
          "angle": 0,
          "role": "hazard",
          "friction": 0.3,
          "restitution": 0.1
        },
        {
          "type": "box",
          "x": 404,
          "y": 240,
          "w": 26,
          "h": 130,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.18
        }
      ],
      "zones": [
        {
          "type": "wind",
          "x": 358,
          "y": 348,
          "w": 88,
          "h": 72,
          "fx": 0,
          "fy": -210,
          "pulsePeriod": 2.6
        }
      ],
      "trickHint": "下方喷口尾焰一碰就烤焦！稳稳贴在上方斜尾翼上，借火箭机身当靠背！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《点火倒计时三秒的冷静贴合》",
      "chefNote": "火箭尾焰火力确实猛，就是容易一秒把烤肠送进焦炭纪元。",
      "targetQuotes": {
        "idle": "下方尾焰高危，停尾翼上！",
        "bonk": "喷成炭烤流星啦！",
        "crowned": "防热瓦级附着！准备起飞"
      }
    },
    {
      "id": 59,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 11,
      "code": "5-11",
      "name": "宇航员透明面罩",
      "shortName": "宇航透明罩",
      "artType": "astronaut_helmet",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 326
      },
      "gravityScale": 0.44,
      "parFlips": 3,
      "difficulty": 5,
      "recommendedItem": "mochi",
      "recommendedHeat": "tender",
      "facePos": {
        "x": 358,
        "y": 302,
        "r": 42
      },
      "colliders": [
        {
          "type": "circle",
          "x": 358,
          "y": 302,
          "r": 44,
          "role": "target",
          "friction": 0.24,
          "restitution": 0.16,
          "motion": {
            "kind": "orbit",
            "centerX": 358,
            "centerY": 302,
            "radius": 24,
            "speed": 1.25,
            "phase": 0
          }
        }
      ],
      "zones": [],
      "trickHint": "头盔在低重力里画圆慢飘而且表面偏滑，算准圆周顶点轻落贴稳！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《面罩外的香气：一步之遥》",
      "chefNote": "隔着镀金防晒面罩都能看见宇航员咽口水，等会儿进舱一定请他吃三根！",
      "targetQuotes": {
        "idle": "面罩外闻不到但馋哭了",
        "bonk": "咚！头盔回音好大",
        "crowned": "全银河最帅太空头饰！"
      }
    },
    {
      "id": 60,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 12,
      "code": "5-12",
      "name": "星际零工差终极星门",
      "shortName": "终极星门",
      "artType": "galaxy_zero_gap_gate",
      "signature": true,
      "pan": {
        "x": 76,
        "y": 330
      },
      "gravityScale": 0.42,
      "parFlips": 3,
      "difficulty": 5,
      "recommendedItem": "sausage",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "brick_gap",
          "x": 356,
          "y": 226,
          "w": 104,
          "h": 246,
          "gapY": 200,
          "gapH": 40,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.1,
          "backstop": true
        },
        {
          "type": "circle",
          "x": 264,
          "y": 330,
          "r": 22,
          "role": "obstacle",
          "friction": 0.4,
          "restitution": 0.28
        }
      ],
      "zones": [
        {
          "type": "gravity_well",
          "x": 264,
          "y": 330,
          "r": 115,
          "power": 120
        }
      ],
      "trickHint": "主线收官！煎至金黄稳过星核引力，把烤肠精准送入一指宽星际零工差闸门！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《星海归途：给深夜自己的三星》",
      "chefNote": "从城中村铁锅到近地轨道，阿强终于明白：最珍贵的零工差，是把滚烫的快乐送进人心。",
      "targetQuotes": {
        "idle": "星门开启，迎接终局一颠",
        "bonk": "差一点点，再调一次星轨！",
        "crowned": "零工差通关！欢迎回家，大厨阿强！"
      }
    },
    {
      "id": 61,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 1,
      "code": "Ω-1",
      "name": "双层红砖穿心缝",
      "shortName": "双层红砖缝",
      "artType": "double_brick_gap",
      "signature": false,
      "pan": {
        "x": 74,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 5,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "brick_gap",
          "x": 266,
          "y": 248,
          "w": 38,
          "h": 230,
          "gapY": 216,
          "gapH": 66,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.14,
          "backstop": false,
          "artType": "double_brick_gap"
        },
        {
          "type": "brick_gap",
          "x": 364,
          "y": 248,
          "w": 96,
          "h": 230,
          "gapY": 224,
          "gapH": 35,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.08,
          "backstop": true,
          "artType": "double_brick_gap"
        }
      ],
      "zones": [],
      "trickHint": "先穿第一道高窗，再落进后墙毫米级极限红砖缝！必须煎脆拉直线！",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "《游标卡尺崩溃实录·卷一》",
      "chefNote": "欢迎来到阴间档案室。从这关起，阿强建议你先深呼吸，顺便保护好手机壳。",
      "targetQuotes": {
        "idle": "穿过前门，再进后缝",
        "bonk": "夹心饼干失败！",
        "crowned": "双缝一箭穿心！非人类手感"
      }
    },
    {
      "id": 62,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 2,
      "code": "Ω-2",
      "name": "十级逆风魔鬼阶梯",
      "shortName": "逆风魔鬼梯",
      "artType": "headwind_stairs",
      "signature": false,
      "pan": {
        "x": 74,
        "y": 266
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 5,
      "recommendedItem": "bacon",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 262,
          "y": 266,
          "w": 46,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.64,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 312,
          "y": 326,
          "w": 46,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.64,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 362,
          "y": 386,
          "w": 46,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.64,
          "restitution": 0.14
        },
        {
          "type": "box",
          "x": 412,
          "y": 446,
          "w": 48,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.68,
          "restitution": 0.12
        }
      ],
      "zones": [
        {
          "type": "wind",
          "x": 310,
          "y": 300,
          "w": 260,
          "h": 320,
          "fx": -270,
          "fy": 0,
          "pulsePeriod": 0
        }
      ],
      "trickHint": "全程顶着狂风往上抛！加大蓄力冲破逆风，再用嫩软手感黏住窄台阶！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《逆风而上的烤肠史诗》",
      "chefNote": "不仅楼梯变窄了，对面还架了三台工业吹风机，纯纯考验手腕发力。",
      "targetQuotes": {
        "idle": "逆风十级，顶得住吗",
        "bonk": "被风吹回锅柄啦",
        "crowned": "破风而立！阶梯霸主"
      }
    },
    {
      "id": 63,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 3,
      "code": "Ω-3",
      "name": "锅底双反手木勺",
      "shortName": "双反手木勺",
      "artType": "twin_reverse_ladle",
      "signature": false,
      "pan": {
        "x": 96,
        "y": 300
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 5,
      "recommendedItem": "sausage",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "arc_bowl",
          "x": 54,
          "y": 462,
          "w": 84,
          "h": 24,
          "r": 5.5,
          "thickness": 5.5,
          "angle": 0,
          "role": "target",
          "friction": 0.72,
          "restitution": 0.08,
          "artType": "twin_reverse_ladle"
        },
        {
          "type": "box",
          "x": 112,
          "y": 412,
          "w": 66,
          "h": 14,
          "angle": -0.22,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.25
        },
        {
          "type": "box",
          "x": 366,
          "y": 340,
          "w": 96,
          "h": 16,
          "angle": 0.24,
          "role": "obstacle",
          "friction": 0.4,
          "restitution": 0.35
        }
      ],
      "zones": [],
      "trickHint": "反向滑落途中多了一块拦路斜板！轻点让烤肠顺斜板二次溜进最底左勺！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《反手倒车入库科目二满分》",
      "chefNote": "第一把就往右甩的朋友，恭喜触发经典盲人摸象名场面。",
      "targetQuotes": {
        "idle": "斜板下面最左角才是真勺",
        "bonk": "卡在挡板外面掉下去啦",
        "crowned": "秋名山倒车入库！绝了"
      }
    },
    {
      "id": 64,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 4,
      "code": "Ω-4",
      "name": "漂移刀锋薄信封",
      "shortName": "漂移薄信封",
      "artType": "moving_razor_envelope",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 320
      },
      "gravityScale": 1,
      "parFlips": 4,
      "difficulty": 5,
      "recommendedItem": "bacon",
      "recommendedHeat": "tender",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 340,
          "y": 352,
          "w": 24,
          "h": 120,
          "angle": 0,
          "role": "target",
          "friction": 0.88,
          "restitution": 0.06,
          "motion": {
            "kind": "linear",
            "ampX": 68,
            "ampY": 0,
            "speed": 1.55,
            "phase": 0
          }
        }
      ],
      "zones": [],
      "trickHint": "薄如刀片还带高速左右漂移！预判折返停顿点，嫩软挂脊背！",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "《走位最风骚的一封信》",
      "chefNote": "阿强当年在这关把计数器刷到了 4.999 把，差点现场转行卖煎饼。",
      "targetQuotes": {
        "idle": "我闪！我再闪！刀锋级哦",
        "bonk": "差 0.2 毫米擦肩而过",
        "crowned": "走位被你预判死了！膜拜"
      }
    },
    {
      "id": 65,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 5,
      "code": "Ω-5",
      "name": "连环弹床越墙术",
      "shortName": "连环弹床墙",
      "artType": "bouncy_asteroids",
      "signature": false,
      "pan": {
        "x": 74,
        "y": 352
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 5,
      "recommendedItem": "beefball",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 390,
          "y": 224,
          "w": 90,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.68,
          "restitution": 0.1,
          "artType": "michelin_gold_plate"
        },
        {
          "type": "box",
          "x": 306,
          "y": 306,
          "w": 18,
          "h": 160,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.4,
          "restitution": 0.22
        },
        {
          "type": "box",
          "x": 242,
          "y": 412,
          "w": 74,
          "h": 16,
          "angle": -0.22,
          "role": "obstacle",
          "friction": 0.3,
          "restitution": 0.72
        },
        {
          "type": "box",
          "x": 384,
          "y": 396,
          "w": 74,
          "h": 16,
          "angle": 0.26,
          "role": "obstacle",
          "friction": 0.3,
          "restitution": 0.72
        }
      ],
      "zones": [
        {
          "type": "trampoline",
          "x": 242,
          "y": 408,
          "w": 76,
          "h": 32,
          "power": 520,
          "angle": -0.22
        },
        {
          "type": "trampoline",
          "x": 384,
          "y": 392,
          "w": 76,
          "h": 32,
          "power": 490,
          "angle": 0.26
        }
      ],
      "trickHint": "先砸左下蹦床飞越高墙！三星：锅上先空中回颠1次再出手！",
      "trickRule": {
        "kind": "air_juggle",
        "value": 1
      },
      "museumTitle": "《台球一杆清台的厨艺变奏》",
      "chefNote": "把平底锅玩成斯诺克球杆，换【手打牛丸】能打出惊天连弹！",
      "targetQuotes": {
        "idle": "墙翻不过？踩蹦床飞！",
        "bonk": "咚！正面撞墙了兄弟",
        "crowned": "一杆翻袋！斯诺克大厨"
      }
    },
    {
      "id": 66,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 6,
      "code": "Ω-6",
      "name": "仙人掌针锋峡谷",
      "shortName": "仙人掌峡谷",
      "artType": "office_cactus",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 5,
      "recommendedItem": "flipflop",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 250,
        "y": 312,
        "r": 20
      },
      "colliders": [
        {
          "type": "box",
          "x": 250,
          "y": 326,
          "w": 26,
          "h": 82,
          "angle": 0,
          "role": "hazard",
          "friction": 0.4,
          "restitution": 0.2,
          "artType": "office_cactus"
        },
        {
          "type": "box",
          "x": 460,
          "y": 326,
          "w": 26,
          "h": 82,
          "angle": 0,
          "role": "hazard",
          "friction": 0.4,
          "restitution": 0.2,
          "artType": "office_cactus"
        },
        {
          "type": "box",
          "x": 356,
          "y": 344,
          "w": 118,
          "h": 18,
          "angle": 0,
          "role": "target",
          "friction": 0.76,
          "restitution": 0.08,
          "artType": "ceramic_plate"
        }
      ],
      "zones": [],
      "trickHint": "双仙人掌夹出窄峡谷！推荐【蓝白拖】煎至金黄厚底垂直空降正中安全台！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《两排尖刺间的垂直空降》",
      "chefNote": "偏左两厘米变烤串，偏右两厘米还是烤串，只有正中间是天堂。",
      "targetQuotes": {
        "idle": "左右皆刺，只认正中！",
        "bonk": "嘶！又多一根肉串",
        "crowned": "零擦伤空降！微操战神"
      }
    },
    {
      "id": 67,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 7,
      "code": "Ω-7",
      "name": "双涡轮穿堂抽油烟机",
      "shortName": "双扇油烟机",
      "artType": "ceiling_fan",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 348
      },
      "gravityScale": 1,
      "parFlips": 3,
      "difficulty": 5,
      "recommendedItem": "boss_pie",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 386,
          "y": 198,
          "w": 80,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.68,
          "restitution": 0.1,
          "artType": "station_handrail"
        },
        {
          "type": "box",
          "x": 288,
          "y": 286,
          "w": 128,
          "h": 12,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.36,
          "motion": {
            "kind": "rotate",
            "speed": 2.1,
            "pivotX": 288,
            "pivotY": 286
          },
          "artType": "ceiling_fan"
        },
        {
          "type": "box",
          "x": 386,
          "y": 314,
          "w": 118,
          "h": 12,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.36,
          "motion": {
            "kind": "rotate",
            "speed": -2,
            "pivotX": 386,
            "pivotY": 314
          },
          "artType": "ceiling_fan"
        }
      ],
      "zones": [
        {
          "type": "wind",
          "x": 330,
          "y": 300,
          "w": 200,
          "h": 200,
          "fx": 40,
          "fy": -310,
          "pulsePeriod": 2.8
        }
      ],
      "trickHint": "两台吊扇配脉冲风，避叶落顶架！三星：锅上先空中回颠1次再出手！",
      "trickRule": {
        "kind": "air_juggle",
        "value": 1
      },
      "museumTitle": "《强排油烟机上的御风飞行》",
      "chefNote": "换【老板画的饼】轻如鸿毛，乘着上升气流宛如御剑飞行。",
      "targetQuotes": {
        "idle": "双扇对转，乘风而上！",
        "bonk": "被连扇两巴掌！",
        "crowned": "御风登顶！空气动力学满级"
      }
    },
    {
      "id": 68,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 8,
      "code": "Ω-8",
      "name": "冰面打蜡移动地中海",
      "shortName": "打蜡地中海",
      "artType": "bald_boss",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 4,
      "difficulty": 5,
      "recommendedItem": "mochi",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 356,
        "y": 316,
        "r": 44
      },
      "colliders": [
        {
          "type": "circle",
          "x": 356,
          "y": 316,
          "r": 44,
          "role": "target",
          "friction": 0.08,
          "restitution": 0.16,
          "motion": {
            "kind": "oscillate",
            "ampX": 36,
            "ampY": 0,
            "ampAngle": 0,
            "speed": 1.6,
            "phase": 0
          }
        }
      ],
      "zones": [],
      "trickHint": "摩擦力低到 0.08 还会左右巡视！普通肠根本站不住，快掏出【芝士年糕】糊顶上！",
      "trickRule": {
        "kind": "item_use",
        "value": "mochi"
      },
      "museumTitle": "《0.08摩擦系数的极限粘附》",
      "chefNote": "董事长刚做完纳米级头皮镀膜，现在连苍蝇落上去都要劈叉。",
      "targetQuotes": {
        "idle": "刚镀完膜，你粘得住算我输",
        "bonk": "嗖一下直接溜冰滑走！",
        "crowned": "居然真粘住了！年度奇迹"
      }
    },
    {
      "id": 69,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 9,
      "code": "Ω-9",
      "name": "旋转碎纸刀刃星阵",
      "shortName": "碎纸刃星阵",
      "artType": "paper_shredder_slot",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 4,
      "difficulty": 5,
      "recommendedItem": "salted_fish",
      "recommendedHeat": "golden",
      "facePos": null,
      "colliders": [
        {
          "type": "box",
          "x": 350,
          "y": 306,
          "w": 92,
          "h": 16,
          "angle": 0,
          "role": "target",
          "friction": 0.68,
          "restitution": 0.1,
          "artType": "michelin_gold_plate"
        },
        {
          "type": "circle",
          "x": 350,
          "y": 306,
          "r": 14,
          "role": "hazard",
          "friction": 0.3,
          "restitution": 0.2,
          "motion": {
            "kind": "orbit",
            "centerX": 350,
            "centerY": 306,
            "radius": 94,
            "speed": 1.15,
            "phase": 0
          }
        },
        {
          "type": "circle",
          "x": 350,
          "y": 306,
          "r": 14,
          "role": "hazard",
          "friction": 0.3,
          "restitution": 0.2,
          "motion": {
            "kind": "orbit",
            "centerX": 350,
            "centerY": 306,
            "radius": 94,
            "speed": 1.15,
            "phase": 3.1416
          }
        }
      ],
      "zones": [],
      "trickHint": "双锯齿绕中央金台高速巡航！推荐金黄【梦想咸鱼】掐表钻进安全圆心！",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "《刀山火海中的中心稳坐》",
      "chefNote": "这关没有技巧全是冷静，等锯齿转到上下位时，从左侧空门长驱直入！",
      "targetQuotes": {
        "idle": "双刃护心，切莫心急",
        "bonk": "滋啦！一秒切片成功",
        "crowned": "万刃丛中稳如泰山！"
      }
    },
    {
      "id": 70,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 10,
      "code": "Ω-10",
      "name": "失重绣花针穿孔",
      "shortName": "失重绣花针",
      "artType": "solar_panel_slot",
      "signature": false,
      "pan": {
        "x": 76,
        "y": 328
      },
      "gravityScale": 0.42,
      "parFlips": 4,
      "difficulty": 5,
      "recommendedItem": "flipflop",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "brick_gap",
          "x": 360,
          "y": 216,
          "w": 102,
          "h": 238,
          "gapY": 176,
          "gapH": 44,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.08,
          "backstop": true
        }
      ],
      "zones": [
        {
          "type": "gravity_well",
          "x": 276,
          "y": 378,
          "r": 120,
          "power": 120
        }
      ],
      "trickHint": "引力井会把轨迹往下拽！推荐【蓝白拖】搭紫铜锅煎脆拉直，抬高穿进微米级窄缝！",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "《太空绣花针：头发丝级的偏执》",
      "chefNote": "不到半根竹签宽的失重细缝，过完这关可以去应聘卫星对接师。",
      "targetQuotes": {
        "idle": "缝宽头发丝级，误差清零",
        "bonk": "被下面引力拽歪了一毫米",
        "crowned": "太空穿针引线！宇宙级手稳"
      }
    },
    {
      "id": 71,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 11,
      "code": "Ω-11",
      "name": "跷跷板顶鸭叠叠乐",
      "shortName": "跷跷板顶鸭",
      "artType": "mallard_duck",
      "signature": false,
      "pan": {
        "x": 78,
        "y": 322
      },
      "gravityScale": 1,
      "parFlips": 4,
      "difficulty": 5,
      "recommendedItem": "salted_fish",
      "recommendedHeat": "golden",
      "facePos": {
        "x": 356,
        "y": 286,
        "r": 34
      },
      "colliders": [
        {
          "type": "box",
          "x": 356,
          "y": 258,
          "w": 60,
          "h": 14,
          "angle": 0,
          "role": "target",
          "friction": 0.66,
          "restitution": 0.12,
          "motion": {
            "kind": "oscillate",
            "ampX": 18,
            "ampY": 10,
            "ampAngle": 0.22,
            "speed": 1.85,
            "phase": 0
          },
          "artType": "mallard_duck"
        },
        {
          "type": "circle",
          "x": 356,
          "y": 294,
          "r": 34,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.22,
          "motion": {
            "kind": "oscillate",
            "ampX": 18,
            "ampY": 10,
            "ampAngle": 0.12,
            "speed": 1.85,
            "phase": 0
          },
          "artType": "mallard_duck"
        },
        {
          "type": "box",
          "x": 356,
          "y": 354,
          "w": 144,
          "h": 16,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.45,
          "restitution": 0.22,
          "motion": {
            "kind": "seesaw",
            "maxAngle": 0.3,
            "stiffness": 12,
            "damping": 3.5
          },
          "artType": "park_seesaw"
        }
      ],
      "zones": [],
      "trickHint": "老友绿头鸭站在高速跷跷板上！推荐金黄【梦想咸鱼】头重压稳双重摇晃！",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "《摇晃宇宙中唯一的淡定绿头鸭》",
      "chefNote": "跷跷板在晃，鸭子在晃，全世界都在晃，只有鸭子的眼神依然淡定。",
      "targetQuotes": {
        "idle": "嘎，我站跷跷板都这么稳",
        "bonk": "嘎！砸我歪脖子啦",
        "crowned": "嘎！双重平衡大师！"
      }
    },
    {
      "id": 72,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 12,
      "code": "Ω-12",
      "name": "终极零工差圣殿",
      "shortName": "零工差圣殿",
      "artType": "hell_brick_gap",
      "signature": true,
      "pan": {
        "x": 74,
        "y": 336
      },
      "gravityScale": 0.72,
      "parFlips": 4,
      "difficulty": 5,
      "recommendedItem": "sausage",
      "recommendedHeat": "crispy",
      "facePos": null,
      "colliders": [
        {
          "type": "brick_gap",
          "x": 364,
          "y": 238,
          "w": 102,
          "h": 246,
          "gapY": 226,
          "gapH": 42,
          "role": "target",
          "friction": 0.74,
          "restitution": 0.08,
          "backstop": true,
          "artType": "hell_brick_gap"
        },
        {
          "type": "box",
          "x": 274,
          "y": 244,
          "w": 14,
          "h": 52,
          "angle": 0,
          "role": "obstacle",
          "friction": 0.35,
          "restitution": 0.32,
          "motion": {
            "kind": "oscillate",
            "ampX": 0,
            "ampY": 54,
            "ampAngle": 0,
            "speed": 1.4,
            "phase": 0
          }
        },
        {
          "type": "box",
          "x": 226,
          "y": 408,
          "w": 66,
          "h": 14,
          "angle": -0.22,
          "role": "obstacle",
          "friction": 0.3,
          "restitution": 0.65
        }
      ],
      "zones": [
        {
          "type": "wind",
          "x": 280,
          "y": 240,
          "w": 140,
          "h": 160,
          "fx": -130,
          "fy": 0,
          "pulsePeriod": 3.2
        },
        {
          "type": "trampoline",
          "x": 226,
          "y": 404,
          "w": 68,
          "h": 28,
          "power": 420,
          "angle": -0.22
        }
      ],
      "trickHint": "脉冲逆风+升降闸门+头发丝级终极窄缝！煎至金脆挺直，等风停闸开一击入魂！",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "《零工差总殿堂：全服万分之零点一》",
      "chefNote": "第72关终点！能把烤肠稳稳送进这里的人，配得上宇宙第一零工差大厨称号！",
      "targetQuotes": {
        "idle": "终极圣殿，等待零误差传说",
        "bonk": "只差呼吸间的一毫米！再来！",
        "crowned": "传奇诞生！全72关零工差制霸！"
      }
    }
  ],
  "ITEMS": [
    {
      "id": "sausage",
      "unlockType": "free",
      "unlockValue": 0,
      "colorHint": "#d9532f",
      "stats": {
        "flex": 3,
        "grip": 3,
        "bounce": 3,
        "length": 3
      },
      "name": "台式爆汁脆皮肠",
      "shortName": "脆皮肠",
      "badge": "经典均衡",
      "unlockDesc": "初始自带",
      "physicsTag": "弹性均衡 · 三档火候通吃",
      "lore": "城中村夜市镇摊之宝。生时Q弹软萌，焦时笔直如标枪，懂火候就无所不能。"
    },
    {
      "id": "bacon",
      "unlockType": "stars",
      "unlockValue": 8,
      "colorHint": "#b93b32",
      "stats": {
        "flex": 5,
        "grip": 4,
        "bounce": 1,
        "length": 4
      },
      "name": "厚切烟熏五花培根",
      "shortName": "烟熏培根",
      "badge": "超柔挂边",
      "unlockDesc": "累计 8★ 解锁",
      "physicsTag": "极柔贴合 · 刀锋信封与窄台阶克星",
      "lore": "肥瘦相间软到没骨头，往薄信封和木楼梯上一铺就像盖被子，绝不乱蹦。"
    },
    {
      "id": "mochi",
      "unlockType": "stars",
      "unlockValue": 18,
      "colorHint": "#f4e8c8",
      "stats": {
        "flex": 4,
        "grip": 5,
        "bounce": 1,
        "length": 2
      },
      "name": "爆浆拉丝芝士年糕",
      "shortName": "芝士年糕",
      "badge": "强力防滑",
      "unlockDesc": "累计 18★ 解锁",
      "physicsTag": "超高摩擦 0.96 · 老板地中海与冰面专武",
      "lore": "表面自带芝士粘合剂，不管对面头顶打了多少蜡，落上去就能焊死。"
    },
    {
      "id": "beefball",
      "unlockType": "stars",
      "unlockValue": 30,
      "colorHint": "#7c4a32",
      "stats": {
        "flex": 2,
        "grip": 2,
        "bounce": 5,
        "length": 3
      },
      "name": "潮汕手打弹力牛丸串",
      "shortName": "手打牛丸",
      "badge": "台球反弹",
      "unlockDesc": "累计 30★ 解锁",
      "physicsTag": "超高弹性 0.68 · 越墙打板连弹专精",
      "lore": "传说掉地上能弹回二楼的狠角色，专攻气球阵和三连弹床花式打板。"
    },
    {
      "id": "latiao",
      "unlockType": "stars",
      "unlockValue": 36,
      "colorHint": "#c73a1a",
      "stats": {
        "flex": 4,
        "grip": 4,
        "bounce": 2,
        "length": 5
      },
      "name": "怀旧大刀红油辣条",
      "shortName": "大辣条",
      "badge": "超长搭桥",
      "unlockDesc": "累计 36★ 解锁",
      "physicsTag": "超长身段 · 跨缝搭桥容错翻倍",
      "lore": "童年小卖部社交硬通货，又长又韧红油闪亮，轻松横跨两根立柱。"
    },
    {
      "id": "boss_pie",
      "unlockType": "stars",
      "unlockValue": 44,
      "colorHint": "#e0a24b",
      "stats": {
        "flex": 2,
        "grip": 3,
        "bounce": 2,
        "length": 4
      },
      "name": "老板画的酥脆大饼",
      "shortName": "老板大饼",
      "badge": "轻盈滑翔",
      "unlockDesc": "累计 44★ 解锁",
      "physicsTag": "0.58 超低重力 · 借风飘浮滑翔机",
      "lore": "看着金黄厚实，实际轻得像空气。遇上吊扇和上升风直接化身滑翔翼。"
    },
    {
      "id": "salted_fish",
      "unlockType": "stars",
      "unlockValue": 74,
      "colorHint": "#7e8fa6",
      "stats": {
        "flex": 3,
        "grip": 3,
        "bounce": 3,
        "length": 4
      },
      "name": "翻身梦想大咸鱼",
      "shortName": "梦想咸鱼",
      "badge": "头重甩尾",
      "unlockDesc": "累计 74★ 解锁",
      "physicsTag": "非对称头重尾轻 · 奇葩翻滚钩挂神技",
      "lore": "一条坚持要翻身的银鳞咸鱼。重心偏头，甩出去自带谜之回旋绝技。"
    },
    {
      "id": "flipflop",
      "unlockType": "stars",
      "unlockValue": 96,
      "colorHint": "#2d7cc4",
      "stats": {
        "flex": 1,
        "grip": 4,
        "bounce": 3,
        "length": 4
      },
      "name": "功夫蓝白人字拖",
      "shortName": "蓝白拖",
      "badge": "鞋头勾挂",
      "unlockDesc": "累计 96★ 解锁",
      "physicsTag": "硬底防滑 + 弯翘鞋头 · 菜市场终极整活",
      "lore": "虽然没人知道它怎么进了厨房，但那只微微上翘的鞋头确实特别能勾住高台。"
    }
  ],
  "PANS": [
    {
      "id": "iron",
      "unlockType": "free",
      "unlockValue": 0,
      "heatRate": 1,
      "launchBoost": 1,
      "panFriction": 0.34,
      "name": "传家老铸铁平底锅",
      "shortName": "老铁锅",
      "unlockDesc": "初始自带",
      "perkTag": "均衡火候 · 经典手感稳出锅",
      "lore": "阿强从城中村带出来的老伙计，锅底磨得锃亮，每一丝回弹都写满肌肉记忆。",
      "goldenExpand": 1,
      "juggleWindow": 1
    },
    {
      "id": "copper",
      "unlockType": "stars",
      "unlockValue": 20,
      "heatRate": 0.9,
      "launchBoost": 1.02,
      "panFriction": 0.32,
      "name": "法式手工紫铜煎锅",
      "shortName": "紫铜锅",
      "unlockDesc": "累计 20★ 解锁",
      "perkTag": "金黄容错区加宽 35% · 慢煎更从容",
      "lore": "厚底紫铜导热匀称，金黄防滑舒适区间加宽 35%，再也不怕一眨眼煎过头！",
      "goldenExpand": 1.35,
      "juggleWindow": 1
    },
    {
      "id": "wok",
      "unlockType": "stars",
      "unlockValue": 48,
      "heatRate": 1.12,
      "launchBoost": 1.05,
      "panFriction": 0.3,
      "name": "大排档爆火大铁勺",
      "shortName": "爆火炒锅",
      "unlockDesc": "累计 48★ 解锁",
      "perkTag": "爆火高弹 +5% · 空中连颠窗口 +50%",
      "lore": "自带猛火灶魂的弯弧炒锅，出锅更有爆发力，空中回锅连颠判定宽松整整一半！",
      "goldenExpand": 1,
      "juggleWindow": 1.5
    },
    {
      "id": "maglev",
      "unlockType": "stars",
      "unlockValue": 80,
      "heatRate": 0.85,
      "launchBoost": 1.04,
      "panFriction": 0.16,
      "name": "轨道零摩擦磁浮锅",
      "shortName": "磁浮锅",
      "unlockDesc": "累计 80★ 解锁",
      "perkTag": "反手丝滑 · 静止居中稳锅不乱滑",
      "lore": "超低摩擦 0.16 打造反手滑勺天花板，不按时自动温和居中稳锅，长辣条也乖乖升温！",
      "goldenExpand": 1.15,
      "juggleWindow": 1.25
    }
  ],
  "ACHIEVEMENTS": [
    {
      "id": "ach_first_clear",
      "name": "开锅大吉",
      "desc": "完成第 1 关呆滞绿头鸭开张",
      "badgeIcon": "star",
      "conditionType": "levels_cleared",
      "targetVal": 1,
      "roastTitle": "大排档新秀"
    },
    {
      "id": "ach_ch1_clear",
      "name": "城中村灶王",
      "desc": "通关第 1 章全部 12 关",
      "badgeIcon": "stove",
      "conditionType": "chapter_cleared",
      "targetVal": 1,
      "roastTitle": "小巷颠勺王"
    },
    {
      "id": "ach_ch2_clear",
      "name": "格子间外卖侠",
      "desc": "通关第 2 章全部 12 关",
      "badgeIcon": "briefcase",
      "conditionType": "chapter_cleared",
      "targetVal": 2,
      "roastTitle": "带薪颠勺冠军"
    },
    {
      "id": "ach_ch3_clear",
      "name": "万兽亲善大使",
      "desc": "通关第 3 章全部 12 关",
      "badgeIcon": "duck",
      "conditionType": "chapter_cleared",
      "targetVal": 3,
      "roastTitle": "绿头鸭挚友"
    },
    {
      "id": "ach_ch4_clear",
      "name": "卢浮宫名誉馆长",
      "desc": "通关第 4 章全部 12 关",
      "badgeIcon": "frame",
      "conditionType": "chapter_cleared",
      "targetVal": 4,
      "roastTitle": "古典整活大师"
    },
    {
      "id": "ach_ch5_clear",
      "name": "星际烟火总厨",
      "desc": "通关主线第 5 章终极星门",
      "badgeIcon": "rocket",
      "conditionType": "chapter_cleared",
      "targetVal": 5,
      "roastTitle": "银河三星大厨"
    },
    {
      "id": "ach_hell_first",
      "name": "初探游标卡尺地狱",
      "desc": "通关任意 1 关阴间零工差试炼",
      "badgeIcon": "skull",
      "conditionType": "hell_cleared",
      "targetVal": 1,
      "roastTitle": "头铁试炼生"
    },
    {
      "id": "ach_hell_all",
      "name": "零工差终极传说",
      "desc": "通关全部 12 关阴间试炼",
      "badgeIcon": "crown",
      "conditionType": "hell_cleared",
      "targetVal": 12,
      "roastTitle": "人间游标卡尺"
    },
    {
      "id": "ach_one_shot_1",
      "name": "一发入魂",
      "desc": "单次翻锅直接一击通关",
      "badgeIcon": "bolt",
      "conditionType": "one_shot_total",
      "targetVal": 1,
      "roastTitle": "天选直觉派"
    },
    {
      "id": "ach_one_shot_15",
      "name": "十五连发稳如狗",
      "desc": "累计 15 关实现 1 把通关",
      "badgeIcon": "bolt",
      "conditionType": "one_shot_total",
      "targetVal": 15,
      "roastTitle": "精准制导手腕"
    },
    {
      "id": "ach_one_shot_40",
      "name": "四十把一发封顶",
      "desc": "累计 40 关实现 1 把通关",
      "badgeIcon": "bolt",
      "conditionType": "one_shot_total",
      "targetVal": 40,
      "roastTitle": "人肉抛物线仪"
    },
    {
      "id": "ach_brick_master",
      "name": "红砖建筑奇才",
      "desc": "在第 3 关红砖一指缝稳稳过关",
      "badgeIcon": "brick",
      "conditionType": "level_clear_id",
      "targetVal": 3,
      "roastTitle": "瓦工羡慕对象"
    },
    {
      "id": "ach_reverse_genius",
      "name": "灯下黑破局者",
      "desc": "成功识破并通关第 4 关反手木饭勺",
      "badgeIcon": "spoon",
      "conditionType": "level_clear_id",
      "targetVal": 4,
      "roastTitle": "反逻辑奇才"
    },
    {
      "id": "ach_stairs_brake",
      "name": "楼梯刹车冠军",
      "desc": "稳稳停在第 5 关九十度老木楼梯上",
      "badgeIcon": "stairs",
      "conditionType": "level_clear_id",
      "targetVal": 5,
      "roastTitle": "ABS防抱死厨师"
    },
    {
      "id": "ach_envelope_edge",
      "name": "刀锋走钢丝",
      "desc": "在第 11 关火漆薄信封顶成功站稳",
      "badgeIcon": "mail",
      "conditionType": "level_clear_id",
      "targetVal": 11,
      "roastTitle": "纸脊杂技演员"
    },
    {
      "id": "ach_duck_crowned",
      "name": "鸭顶有肠名场面",
      "desc": "给第 1 关呆滞绿头鸭完美加冕",
      "badgeIcon": "duck",
      "conditionType": "level_clear_id",
      "targetVal": 1,
      "roastTitle": "街拍爆款摄影师"
    },
    {
      "id": "ach_crispy_10",
      "name": "脆皮标枪专家",
      "desc": "使用【脆硬】火候通关 10 次",
      "badgeIcon": "flame",
      "conditionType": "crispy_clears",
      "targetVal": 10,
      "roastTitle": "炭火脆皮控"
    },
    {
      "id": "ach_tender_10",
      "name": "软萌贴贴流派",
      "desc": "使用【嫩软】火候通关 10 次",
      "badgeIcon": "heart",
      "conditionType": "tender_clears",
      "targetVal": 10,
      "roastTitle": "柔情颠勺手"
    },
    {
      "id": "ach_golden_10",
      "name": "黄金美拉德信徒",
      "desc": "使用【金黄】火候通关 10 次",
      "badgeIcon": "sparkle",
      "conditionType": "golden_clears",
      "targetVal": 10,
      "roastTitle": "美拉德反应之友"
    },
    {
      "id": "ach_burn_1",
      "name": "黑暗料理入门",
      "desc": "首次把食材在锅里忘煎成黑炭",
      "badgeIcon": "smoke",
      "conditionType": "burnt_total",
      "targetVal": 1,
      "roastTitle": "煤炭加工学徒"
    },
    {
      "id": "ach_burn_20",
      "name": "消防栓老熟人",
      "desc": "累计烤糊 20 根食材",
      "badgeIcon": "smoke",
      "conditionType": "burnt_total",
      "targetVal": 20,
      "roastTitle": "灶台纵火犯"
    },
    {
      "id": "ach_near_miss_1",
      "name": "毫米级血压飙升",
      "desc": "首次触发小于 1mm 极限擦边镜头",
      "badgeIcon": "ruler",
      "conditionType": "near_miss_total",
      "targetVal": 1,
      "roastTitle": "游标卡尺受害者"
    },
    {
      "id": "ach_near_miss_25",
      "name": "擦边球终身荣誉",
      "desc": "累计触发 25 次极限差一点点瞬间",
      "badgeIcon": "ruler",
      "conditionType": "near_miss_total",
      "targetVal": 25,
      "roastTitle": "血压稳态大师"
    },
    {
      "id": "ach_meltdown_49",
      "name": "我真的只试了4把",
      "desc": "单关把嘴硬计数器刷到 4.99 把以上",
      "badgeIcon": "clock",
      "conditionType": "max_attempts_single",
      "targetVal": 14,
      "roastTitle": "小数点发明家"
    },
    {
      "id": "ach_bonk_living_10",
      "name": "礼貌敲头十连",
      "desc": "累计用烤肠轻敲活体目标 10 次",
      "badgeIcon": "bonk",
      "conditionType": "living_bonks",
      "targetVal": 10,
      "roastTitle": "动物园黑名单"
    },
    {
      "id": "ach_cactus_5",
      "name": "手工串肉大师",
      "desc": "累计撞上仙人掌或危险物 5 次",
      "badgeIcon": "cactus",
      "conditionType": "hazard_pops",
      "targetVal": 5,
      "roastTitle": "自动穿串专家"
    },
    {
      "id": "ach_items_4",
      "name": "杂烩厨具收藏家",
      "desc": "解锁 4 种特色食材道具",
      "badgeIcon": "box",
      "conditionType": "items_unlocked",
      "targetVal": 4,
      "roastTitle": "冷柜大户"
    },
    {
      "id": "ach_items_all",
      "name": "万物皆可上锅颠",
      "desc": "集齐全部 8 种离谱可抛食材",
      "badgeIcon": "box",
      "conditionType": "items_unlocked",
      "targetVal": 8,
      "roastTitle": "蓝白拖大厨"
    },
    {
      "id": "ach_pans_all",
      "name": "四锅齐鸣收藏家",
      "desc": "集齐铸铁、紫铜、炒锅与磁浮四口名锅",
      "badgeIcon": "pan",
      "conditionType": "pans_unlocked",
      "targetVal": 4,
      "roastTitle": "铁锅交响指挥"
    },
    {
      "id": "ach_stars_50",
      "name": "五十星深夜名厨",
      "desc": "累计获得 50 颗米其林星",
      "badgeIcon": "star",
      "conditionType": "total_stars",
      "targetVal": 50,
      "roastTitle": "好评如潮摊主"
    },
    {
      "id": "ach_stars_120",
      "name": "百星闪耀大主厨",
      "desc": "累计获得 120 颗米其林星",
      "badgeIcon": "star",
      "conditionType": "total_stars",
      "targetVal": 120,
      "roastTitle": "三星评委偶像"
    },
    {
      "id": "ach_stars_200",
      "name": "两百星零误差之巅",
      "desc": "累计获得 200 颗以上米其林星",
      "badgeIcon": "crown",
      "conditionType": "total_stars",
      "targetVal": 200,
      "roastTitle": "厨界天花板"
    },
    {
      "id": "ach_daily_1",
      "name": "全服同题签到官",
      "desc": "完成 1 次今日 UTC+8 全服同题挑战",
      "badgeIcon": "calendar",
      "conditionType": "daily_cleared",
      "targetVal": 1,
      "roastTitle": "全网同锅战友"
    },
    {
      "id": "ach_duel_1",
      "name": "家务甩锅胜者",
      "desc": "在双人同屏或联机对决中赢下 1 场",
      "badgeIcon": "swords",
      "conditionType": "duel_wins",
      "targetVal": 1,
      "roastTitle": "洗碗豁免权得主"
    },
    {
      "id": "ach_endless_10",
      "name": "无尽十连不断火",
      "desc": "在无尽连翻模式中连续成功 10 关",
      "badgeIcon": "infinity",
      "conditionType": "endless_best",
      "targetVal": 10,
      "roastTitle": "铁腕永动机"
    },
    {
      "id": "ach_iceberg_all",
      "name": "阿强私房日记全解",
      "desc": "集齐全部 6 篇隐藏冰山厨师日记",
      "badgeIcon": "book",
      "conditionType": "secrets_found",
      "targetVal": 6,
      "roastTitle": "灵魂知音食客"
    }
  ],
  "CHAPTER_STORIES": [
    {
      "chapterId": "ch1",
      "mood": "warm_alley",
      "actLabel": "第一幕 · 深夜小灶",
      "title": "被退货的零工差强迫症",
      "introLines": [
        "阿强曾是三星餐厅酱汁学徒，因把每根烤肠都拿卡尺量到零毫米误差，被暴躁主厨请出了后厨。",
        "雨夜十一点，他在城中村支起旧铁锅，打算煎完最后几根脆皮肠就转行。没想到，手腕里藏着奇迹。"
      ],
      "clearLines": [
        "整条小巷都飘满了焦香，连修车摊的大金毛都学会了鼻梁顶肠。",
        "明天一早，写字楼加班群突然发来一份加急订单！"
      ]
    },
    {
      "chapterId": "ch2",
      "mood": "office_glow",
      "actLabel": "第二幕 · 格子间突围",
      "title": "凌晨两点的高空投喂",
      "introLines": [
        "写字楼电梯停电，方案改到第十八版，打工人们的魂都快飘出工位了。",
        "阿强扛着铁锅站上茶水间，决定用最精准的抛物线，把热乎烤肠送进每个人的深夜低谷。"
      ],
      "clearLines": [
        "老板看着头顶稳稳停住的芝士年糕陷入沉思，破天荒批准全员提前收工。",
        "阿强收拾铁锅路过街心公园，清晨的风带来了一群更离谱的食客。"
      ]
    },
    {
      "chapterId": "ch3",
      "mood": "park_sunlight",
      "actLabel": "第三幕 · 公园奇遇",
      "title": "万物皆可顶一根肠",
      "introLines": [
        "第一关那张「绿头鸭顶脆皮肠」被路人随手一拍冲上热搜，全网都在追问这位铁锅大师在哪。",
        "清晨的街心公园更是挤满新街坊：自带蹦床肚皮的胖橘、打喷嚏能刮台风的大爷、张嘴像车库门的河马！"
      ],
      "clearLines": [
        "胖橘和大爷都成了阿强的回头客，大家爱看的从来不是苛刻标准，而是笑出声的那一秒默契。",
        "当晚，一封带着鎏金火漆的卢浮宫特展邀请函塞进了阿强的门缝。"
      ]
    },
    {
      "chapterId": "ch4",
      "mood": "louvre_velvet",
      "actLabel": "第四幕 · 艺术殿堂",
      "title": "油烟与大理石的世纪和解",
      "introLines": [
        "古典展厅鸦雀无声，只有阿强的老铁锅在聚光灯下发出清脆的滋滋声。",
        "台下前排坐着当年炒掉他的毒舌主厨，正冷着脸等看笑话。"
      ],
      "clearLines": [
        "当那根金黄脆皮肠穿过双盾护卫稳稳落上镇馆金盘，前任主厨默默摘下高帽鼓了十秒掌。",
        "还没来得及谢幕，空间站连线大屏亮起：宇航员点名要吃地球味道！"
      ]
    },
    {
      "chapterId": "ch5",
      "mood": "space_aurora",
      "actLabel": "第五幕 · 星际厨房",
      "title": "写给深夜十一点的自己",
      "introLines": [
        "离地球四百公里的舷窗外星光璀璨，没有地心引力帮忙兜底，每一次翻锅都要温柔又坚定。",
        "阿强系紧那条洗得发白的小巷围裙：最后一程，让宇宙尝尝什么叫人间烟火！"
      ],
      "clearLines": [
        "金黄脆皮肠丝滑穿过星际零工差总门，舱内欢呼震天。阿强望着蓝色星球轻轻一笑。",
        "原来他从来不需要别人颁发三星认证。把滚烫的快乐稳稳送到别人面前，就是最伟大的零工差。"
      ]
    },
    {
      "chapterId": "ch6_hell",
      "mood": "hell_obsidian",
      "actLabel": "番外篇 · 档案馆禁区",
      "title": "游标卡尺的终极恶趣味",
      "introLines": [
        "阿强在后厨地下室翻出十二张手绘魔鬼图纸，页脚写着：本区不含温情滤镜，只有毫米级尊严之战。",
        "能全通这十二关的人，建议直接把平底锅申遗。"
      ],
      "clearLines": [
        "你竟然把十二关阴间零工差全都打穿了！阿强含泪把传家游标卡尺亲手交给你保管。"
      ]
    }
  ],
  "ICEBERG_SECRETS": [
    {
      "id": "sec_burnt_charcoal",
      "code": "LOG-01",
      "triggerType": "burn_streak_3",
      "title": "炭烤哲学手记",
      "triggerHint": "在同一关里故意烤糊 3 根食材",
      "diaryEntry": "第 17 夜：前主厨骂我把肠烤黑像块炭。可城中村的环卫阿姨说，焦一点才最香最顶饿。完美或许从来不是没有焦痕。",
      "rewardTitle": "焦糖哲学家",
      "clue": "铁锅里忘了翻面，闻到焦烟时别急着切关…"
    },
    {
      "id": "sec_bonk_duck",
      "code": "LOG-02",
      "triggerType": "bonk_duck_5",
      "title": "绿头鸭观察日记",
      "triggerHint": "在第 1 关连续轻敲绿头鸭 5 次再过关",
      "diaryEntry": "第 42 夜：那只绿头鸭其实认识我。半年前我失业坐在湖边哭，它默默把捡来的半片吐司推到我鞋边。今天换我请它戴冠。",
      "rewardTitle": "鸭界荣誉长老",
      "clue": "开局那位绿头鸭街坊似乎很耐敲，多逗逗它。"
    },
    {
      "id": "sec_reverse_genius",
      "code": "LOG-03",
      "triggerType": "clear_4_oneshot",
      "title": "反手颠勺失传心法",
      "triggerHint": "仅用 1 次操作直接通关第 4 关反手木饭勺",
      "diaryEntry": "第 63 夜：人生有时候就像那把藏在锅底的木饭勺。拼命往前猛冲未必有路，回头轻轻一滑，反而稳稳接住自己。",
      "rewardTitle": "反手宗师",
      "clue": "有些木勺藏在手腕后方，一击顺滑才算真宗师。"
    },
    {
      "id": "sec_01mm_heartbreak",
      "code": "LOG-04",
      "triggerType": "near_miss_03mm",
      "title": "0.3毫米卡尺怨念",
      "triggerHint": "触发一次误差 <= 0.3mm 的极限擦边镜头",
      "diaryEntry": "第 88 夜：游标卡尺告诉我刚才只差 0.3 毫米。但正是这 0.3 毫米，让下一把稳稳落定时的尖叫声响彻整条街。",
      "rewardTitle": "毫米心跳收藏家",
      "clue": "游标卡尺弹出来的瞬间，最接近心碎也最接近封神。"
    },
    {
      "id": "sec_mochi_boss",
      "code": "LOG-05",
      "triggerType": "mochi_on_boss",
      "title": "反光头顶防滑实验",
      "triggerHint": "用【芝士年糕】通关第 14 关或第 68 关老板地中海",
      "diaryEntry": "第 104 夜：其实那位地中海老板凌晨两点躲在楼梯间给女儿录睡前故事。这颗拉丝芝士年糕，算阿强送给打拼大叔的一份软甜。",
      "rewardTitle": "职场治愈师",
      "clue": "听说反光头顶和软糯拉丝甜点意外地合拍。"
    },
    {
      "id": "sec_space_epilogue",
      "code": "LOG-06",
      "triggerType": "clear_60_golden_sausage",
      "title": "给深夜十一点的自己",
      "triggerHint": "用经典【脆皮肠】在【金黄】火候下通关第 60 关",
      "diaryEntry": "终章手记：如果屏幕前的你今天也很累，别忘了给自己煎点热乎的。哪怕全世界都在挑你误差，你依然值得那束金色聚光灯。",
      "rewardTitle": "聚光灯主角",
      "clue": "回到最初那根肠，在最温暖的火色里穿过终门。"
    }
  ],
  "MELTDOWN_QUIPS": [
    {
      "minAttempt": 1,
      "displayText": "第 1 把",
      "quip": "热身开始，稳！"
    },
    {
      "minAttempt": 2,
      "displayText": "第 2 把",
      "quip": "刚才那把不算，风大"
    },
    {
      "minAttempt": 3,
      "displayText": "第 3 把",
      "quip": "手感正在苏醒…"
    },
    {
      "minAttempt": 4,
      "displayText": "第 4 把",
      "quip": "最后一把，肯定过！"
    },
    {
      "minAttempt": 5,
      "displayText": "第 4.1 把",
      "quip": "数学上这还算第 4 把"
    },
    {
      "minAttempt": 6,
      "displayText": "第 4.2 把",
      "quip": "锅有点滑，纯属器材问题"
    },
    {
      "minAttempt": 7,
      "displayText": "第 4.5 把",
      "quip": "真的就差一毫米！"
    },
    {
      "minAttempt": 9,
      "displayText": "第 4.8 把",
      "quip": "四舍五入还没到 5 把"
    },
    {
      "minAttempt": 11,
      "displayText": "第 4.9 把",
      "quip": "血压稳住，微笑面对"
    },
    {
      "minAttempt": 14,
      "displayText": "第 4.99 把",
      "quip": "卡尺已疯，阿强还在微笑"
    },
    {
      "minAttempt": 18,
      "displayText": "第 4.999 把",
      "quip": "我发誓我才试了 4 把！"
    },
    {
      "minAttempt": 24,
      "displayText": "第 4.9999 把",
      "quip": "无限逼近 5 的厨艺极限"
    }
  ],
  "MICHELIN_ROASTS": {
    "ZeroGap": [
      "游标卡尺集体起立鼓掌：误差直接归零！",
      "米其林暗访评委含泪把三星别在了你的铁锅上！",
      "卢浮宫馆长连夜打来电话，问这根肠卖不卖！",
      "这手腕要是去打台球，全场球桌都得提前收工。",
      "落地那一刻空气都安静了两秒，连油星都不敢溅。",
      "隔壁夜市摊主默默把炉火调小了一格，怕抢你风头。",
      "建议把这把录像存进冰箱，留到过年放给亲戚看！",
      "力学教材连夜删掉旧例题，准备印你的翻锅截图。"
    ],
    "S": [
      "手腕稳得像焊了钢板，一锅出去直奔领奖台！",
      "落点干脆利落没多余废话，阿强看了直呼内行。",
      "前任毒舌主厨看完默默递上了辞职信！",
      "这弧度放在菜市场能直接换两捆免费香菜。",
      "油烟机刚吸了一口气，你已经把三星揣兜里了。",
      "稳到让人怀疑你昨晚偷偷拿筷子练了两小时。",
      "火候刚冒金光就精准出手，老食客都忍不住鼓掌！",
      "干净得像刚擦亮的铜锅，下一位挑衅者请排队。"
    ],
    "A": [
      "稳稳站住了！刚才空中那一下小抖权当花活。",
      "路过打酱油的野猫都停下来多看了你两眼。",
      "差半口就能封神，再来一把直接三星到手！",
      "锅铲还没放下就已经收工，晚饭效率满格。",
      "稍微偏了半指宽，但气场已经把评委镇住了。",
      "火候听话得像老熟人，落地姿态相当体面。",
      "虽然没骗过卡尺，但绝对骗过了隔壁小孩的口水。",
      "这一颠够发三条朋友圈，记得把灯光打亮一点！"
    ],
    "B": [
      "过程略显惊险，但站稳了就是硬道理！",
      "烤肠表示刚才空中转体三周半差点吐了！",
      "磕磕绊绊也算顺利签收，建议下一把收着点力。",
      "全靠意志力把这根肠按在了台面上，佩服佩服。",
      "刚才擦边那一下吓得灶台火苗都缩了半厘米。",
      "虽然姿势不太端庄，但胃口可不挑摆盘角度。",
      "离卢浮宫只差多煎半秒钟，别急，手感来了！",
      "像压线赶上末班地铁，喘着粗气但确实赢了。"
    ],
    "C": [
      "虽然嘴硬计数器飙到了 4.99 把，但赢了就是赢了！",
      "凭毅力感化了地心引力，精神三星必须颁给你！",
      "建议改名【铁锅执念侠】，主打一个绝不放弃！",
      "铁锅底都磨反光了，好在最后一刻终于听话！",
      "这把纯属靠感动老天爷过关，快喝口水歇歇手腕。",
      "别人用物理通关，你用整整一晚的倔强通关！",
      "没关系，把计数器挡住，发出去依然是大神战绩！",
      "地心引力刚才差点赢了，结果被你死磕到认输。"
    ]
  },
  "ITEM_ROAST_QUIPS": {
    "sausage": "经典脆皮肠表示：今天皮脆得连风都刮不弯我。",
    "bacon": "烟熏培根慢悠悠摊平：我就喜欢贴着边边睡懒觉。",
    "mochi": "芝士年糕得意地拽着丝：想把我甩下去？门都没有。",
    "beefball": "手打牛丸嗡嗡回弹：差点我就一路蹦回潮汕老家了！",
    "latiao": "大刀辣条闪着红油：腿长就是好，两头一搭直接躺赢。",
    "boss_pie": "老板大饼轻飘飘落地：只要没馅，风吹一下都能飞。",
    "salted_fish": "梦想咸鱼骄傲眨眼：今天这身翻得比上周帅多了。",
    "flipflop": "功夫蓝白拖沉默不语：连我自己都不知道为啥进了锅。"
  },
  "CHORE_VERDICTS": [
    {
      "id": "dishes",
      "label": "承包三天洗碗",
      "stamp": "承包三天洗碗"
    },
    {
      "id": "massage",
      "label": "捶背五分钟加夸三句",
      "stamp": "捶背夸大厨"
    },
    {
      "id": "praise",
      "label": "真诚夸对手一分钟",
      "stamp": "真诚夸对手一分钟"
    },
    {
      "id": "parcel",
      "label": "下楼跑腿拿快递",
      "stamp": "下楼跑腿拿快递"
    },
    {
      "id": "duckwalk",
      "label": "模仿绿头鸭走三步",
      "stamp": "模仿绿头鸭走三步"
    },
    {
      "id": "water",
      "label": "给对手倒三天温水",
      "stamp": "给对手倒三天温水"
    },
    {
      "id": "applause",
      "label": "原地起立鼓掌十秒",
      "stamp": "原地起立鼓掌十秒"
    },
    {
      "id": "portrait",
      "label": "手绘对手米其林画像",
      "stamp": "手绘对手画像"
    }
  ],
  "ONLINE_EMOTES": [
    {
      "id": "sizzle",
      "icon": "flame",
      "label": "稳了！"
    },
    {
      "id": "sweat",
      "icon": "sweat",
      "label": "手抖了吧"
    },
    {
      "id": "duck",
      "icon": "duck",
      "label": "嘎？"
    },
    {
      "id": "caliper",
      "icon": "ruler",
      "label": "差0.1mm"
    },
    {
      "id": "clap",
      "icon": "clap",
      "label": "好颠！"
    },
    {
      "id": "charcoal",
      "icon": "wind",
      "label": "焦了焦了"
    }
  ],
  "PRESET_NICKNAMES": [
    "零工差大厨",
    "铁锅战神",
    "绿头鸭挚友",
    "卡尺终结者",
    "深夜颠勺王",
    "脆皮肠侠"
  ],
  "STRINGS": {
    "appTitle": "这根肠不对劲：零工差大厨",
    "appShort": "这根肠不对劲",
    "tagline": "按住蓄力 · 松手颠锅 · 毫米零工差封神",
    "versionLabel": "版本",
    "menu": {
      "playBtn": "立刻开锅",
      "continueBtn": "继续第 {n} 关",
      "chaptersBtn": "72关图鉴",
      "dailyBtn": "今日全服同题",
      "endlessBtn": "无尽连颠",
      "duelBtn": "双人/联机对决",
      "kitchenBtn": "食材与名锅",
      "achievementsBtn": "荣誉墙",
      "diaryBtn": "阿强私房日记",
      "settingsBtn": "设置"
    },
    "hud": {
      "levelFmt": "第 {code} 关",
      "starsFmt": "{n}★",
      "heatTender": "嫩软·易挂边",
      "heatGolden": "金黄·强防滑",
      "heatCrispy": "脆硬·直穿缝",
      "heatBurnt": "烤糊冒烟啦！",
      "settleLabel": "稳住！",
      "holdTip": "长按蓄力 · 松手起飞 · 轻点反手滑",
      "feedTip": "点一下直接颠锅！",
      "nearMissFmt": "差 {mm}mm！",
      "retryBtn": "重来",
      "backBtn": "关卡",
      "switchItemBtn": "换食材",
      "hintBtn": "大厨秘籍",
      "muteOn": "声音开",
      "muteOff": "静音中"
    },
    "victory": {
      "title": "零工差落位！",
      "museumTag": "卢浮宫深夜收藏馆 · 展品铭牌",
      "gradeLabel": "米其林评定",
      "attemptsLabel": "本关耗把",
      "heatLabel": "出锅火候",
      "star1": "成功落稳",
      "star2": "标准把数内",
      "star3": "绝活彩蛋达成",
      "nextBtn": "下一关 →",
      "replayBtn": "再刷三星",
      "posterBtn": "生成卢浮宫展卡",
      "shareBtn": "晒战绩图",
      "commentBtn": "带图去评论区盖楼"
    },
    "poster": {
      "brand": "这根肠不对劲 · 零工差大厨",
      "plaquePrefix": "藏品编号",
      "dailyStampFmt": "今日全服同题 · {day} (UTC+8)",
      "saveHint": "长按或点按钮保存高清展卡，晒给好友比谁更手稳！",
      "saveBtn": "保存高清展卡",
      "closeBtn": "关闭"
    },
    "modes": {
      "dailyTitle": "今日全服同题（UTC+8 自动同步）",
      "dailySub": "每日固定 5 道零工差考题，零口令直接和全网好友同锅比拼！",
      "dailyStartBtn": "开打今日 5 关 →",
      "dailyRoundFmt": "今日第 {i}/5 题",
      "endlessTitle": "无尽零工差连颠",
      "endlessSub": "随机抽取高能关卡，3 颗厨心挑战全服最高连胜纪录！",
      "endlessStartBtn": "挑战无尽连颠 →",
      "endlessStreakFmt": "当前连胜：{n} 关",
      "duelTitle": "双人趣味对决 · 零金钱家务裁决",
      "duelSub": "3 局 2 胜！输家按趣味约定承包家务，绝不涉钱！",
      "tabLocalFace": "同屏面对面",
      "tabLocalRelay": "递机接力赛",
      "tabOnline": "在线 1v1",
      "choreLabel": "选择趣味家务约定（写入终局展卡）",
      "nickLabel": "选择你的主厨名号",
      "p1Name": "红锅主厨",
      "p2Name": "蓝锅主厨",
      "startDuelBtn": "立刻开锅对决！",
      "onlineQuickBtn": "一键 3 秒秒匹",
      "onlineCreateBtn": "建房拿 4 位房号",
      "onlineJoinBtn": "点选房号进房",
      "onlineOfflineTip": "当前为纯离线模式，已为你切换每日全服同题与同屏双人对决！",
      "roomCodeLabel": "房间号",
      "waitingRival": "等待对手入灶…",
      "rematchBtn": "不服再来一局"
    },
    "collection": {
      "title": "阿强私房厨房 · 食材与名锅",
      "itemsTab": "8 种离谱食材",
      "pansTab": "4 口特性名锅",
      "equipped": "已装备",
      "equipBtn": "上锅使用",
      "lockedFmt": "需 {n}★ 解锁",
      "statFlex": "柔韧",
      "statGrip": "防滑",
      "statBounce": "弹力",
      "statLen": "长度"
    },
    "achievements": {
      "title": "大厨荣誉墙（36项）",
      "unlockedFmt": "已解锁 {done} / {total}",
      "lockedHint": "未解锁 · 继续颠勺探索吧"
    },
    "diary": {
      "title": "阿强私房故事 & 6大隐藏冰山日记",
      "storyTab": "五幕主线故事",
      "icebergTab": "6篇隐藏日记",
      "lockedDiary": "尚未发现 · 提示：{hint}"
    },
    "settings": {
      "title": "厨房设置",
      "soundLabel": "音效与背景音乐",
      "hapticsLabel": "触感震动反馈",
      "reduceMotionLabel": "柔和镜头（减少晃动）",
      "tutorialBtn": "重看新手秘籍",
      "resetProgressBtn": "清空本地进度",
      "resetConfirm": "确定清空全部星数与解锁吗？再点一次确认",
      "versionEntry": "当前版本与更新检查",
      "checkUpdateBtn": "检查新版本",
      "upToDate": "当前已是最新版本（离线稳定运行）",
      "offlineChecked": "当前为平台托管离线包，版本由平台自动更新"
    },
    "updateDialog": {
      "title": "发现新版本 v{ver}",
      "subtitle": "厨房迎来全新优化与更多离谱关卡！",
      "notesHeading": "本版亮点",
      "updateNowBtn": "前往更新",
      "laterBtn": "稍后再说",
      "skipBtn": "跳过此版本",
      "currentBadge": "已安装 v{ver}"
    },
    "tutorials": [
      "按住屏幕让铁锅微沉蓄力，松手瞬间向上挥锅把烤肠抛向目标！",
      "留心火候！嫩软适合挂薄边，金黄超防滑，脆硬笔直专穿红砖缝！",
      "碰到反手勺别硬往前甩，轻点锅面让烤肠顺锅柄滑到下面！"
    ],
    "misc": {
      "unlockChapterFmt": "需累计 {n}★ 或通关上一章解锁",
      "chapterUnlocked": "已解锁",
      "toastBurnt": "焦成炭啦！火速换一根新肠",
      "toastHazard": "扎穿啦！避开尖刺和危险区",
      "toastSecretFound": "发现隐藏日记：《{title}》！",
      "toastAchUnlocked": "成就解锁：{name}！",
      "close": "关闭",
      "confirm": "确认",
      "cancel": "取消"
    }
  },
  "ENDLESS_PERKS": [
    {
      "id": "wax_grip",
      "name": "铁锅涂蜡防滑",
      "desc": "台面与食材摩擦力 +0.08，薄边更好站",
      "badge": "防滑+",
      "mod": {
        "frictionAdd": 0.08
      }
    },
    {
      "id": "golden_expand",
      "name": "黄金火候拉长",
      "desc": "金黄防滑区间加宽 40%，控火稳如钟表",
      "badge": "金黄+",
      "mod": {
        "goldenExpand": 1.4
      }
    },
    {
      "id": "near_miss_shield",
      "name": "擦边免扣心护盾",
      "desc": "极限擦边失败不扣厨心，保命翻盘利器",
      "badge": "护盾",
      "mod": {
        "shieldNearMiss": true
      }
    },
    {
      "id": "mom_soup",
      "name": "老妈递热汤",
      "desc": "立刻恢复 1 颗厨心，满血继续死磕连胜",
      "badge": "回心",
      "mod": {
        "healHeart": 1
      }
    },
    {
      "id": "wind_baffle",
      "name": "油烟机挡风板",
      "desc": "全场侧风与逆风威力降至 55%",
      "badge": "削风",
      "mod": {
        "windScale": 0.55
      }
    },
    {
      "id": "chaos_double",
      "name": "奇葩食材双倍分",
      "desc": "每关随机换奇葩食材，连胜积分直接翻倍",
      "badge": "双倍",
      "mod": {
        "bonusMult": 2,
        "forceRandomItem": true
      }
    },
    {
      "id": "steady_rim",
      "name": "铸铁加厚稳边",
      "desc": "摩擦力 +0.05 且金黄区间同步加宽 20%",
      "badge": "稳边",
      "mod": {
        "frictionAdd": 0.05,
        "goldenExpand": 1.2
      }
    },
    {
      "id": "window_crack",
      "name": "后厨窗关一半",
      "desc": "风力削至 72% 并顺手回 1 颗厨心",
      "badge": "全能",
      "mod": {
        "windScale": 0.72,
        "healHeart": 1
      }
    }
  ],
  "DAILY_MUTATORS": [
    {
      "id": "breeze_sear",
      "name": "微风轻煎日",
      "desc": "全天附带轻微顺风，顺势多飞半寸",
      "gravityMul": 1,
      "windAdd": 0.25,
      "forceHeat": null
    },
    {
      "id": "space_half_g",
      "name": "太空半重力日",
      "desc": "重力降至 0.78 倍，全关飘出优雅长弧",
      "gravityMul": 0.78,
      "windAdd": 0,
      "forceHeat": null
    },
    {
      "id": "crispy_needle",
      "name": "地狱脆硬穿针日",
      "desc": "锁定脆硬火候，专享直来直往硬核穿缝",
      "gravityMul": 1,
      "windAdd": 0,
      "forceHeat": "crispy"
    },
    {
      "id": "backhand_soft",
      "name": "锅柄轻手挑战日",
      "desc": "嫩软贴边配轻柔微风，考验细腻控腕",
      "gravityMul": 0.94,
      "windAdd": -0.2,
      "forceHeat": "tender"
    },
    {
      "id": "golden_feast",
      "name": "金黄防滑狂欢日",
      "desc": "锁定黄金火候，黏住高台一发稳赢",
      "gravityMul": 1.04,
      "windAdd": 0.15,
      "forceHeat": "golden"
    },
    {
      "id": "alley_headwind",
      "name": "晚风小巷逆吹日",
      "desc": "轻柔逆风拂面，多蓄一点力道刚刚好",
      "gravityMul": 1,
      "windAdd": -0.35,
      "forceHeat": null
    },
    {
      "id": "classic_iron",
      "name": "纯享老铁锅日",
      "desc": "无额外干扰，最纯粹的毫米手稳比拼",
      "gravityMul": 1,
      "windAdd": 0,
      "forceHeat": null
    }
  ],
  "POSTER_FRAMES": [
    {
      "id": "classic_gilt",
      "starsNeeded": 0,
      "name": "经典鎏金",
      "desc": "卢浮宫深夜馆藏默认暖金雕花框",
      "outer": "#6B421A",
      "inner": "#E5B95C",
      "plaqueBg": "#FFF4DA",
      "textCol": "#2B1609"
    },
    {
      "id": "obsidian_noir",
      "starsNeeded": 120,
      "name": "午夜黑金",
      "desc": "累计 120★ 解锁 · 高定暗金画廊裱框",
      "outer": "#181412",
      "inner": "#D8AD58",
      "plaqueBg": "#231D18",
      "textCol": "#F7E7C4"
    },
    {
      "id": "imperial_jade",
      "starsNeeded": 150,
      "name": "翡翠御膳",
      "desc": "累计 150★ 解锁 · 温润青玉宫廷金边",
      "outer": "#143D32",
      "inner": "#56B894",
      "plaqueBg": "#EFFAF5",
      "textCol": "#133128"
    },
    {
      "id": "michelin_platinum",
      "starsNeeded": 216,
      "name": "铂金零工差",
      "desc": "216★ 满星传说 · 零误差宗师至高荣誉",
      "outer": "#2D3440",
      "inner": "#DCE4EE",
      "plaqueBg": "#F6F8FB",
      "textCol": "#1E2530"
    }
  ],
  "LAB_BOUNTIES": [
    {
      "id": "lb_01",
      "name": "低重蓝拖走钢丝",
      "desc": "0.58G 用蓝白拖挂上火漆薄信封",
      "levelId": 11,
      "itemId": "flipflop",
      "panId": "iron",
      "gravity": 0.58,
      "wind": 0,
      "lockHeat": "tender"
    },
    {
      "id": "lb_02",
      "name": "逆风大饼进砖缝",
      "desc": "吹着顺风用老板大饼穿第 3 关红砖",
      "levelId": 3,
      "itemId": "boss_pie",
      "panId": "wok",
      "gravity": 0.85,
      "wind": 0.45,
      "lockHeat": "crispy"
    },
    {
      "id": "lb_03",
      "name": "磁浮辣条溜木勺",
      "desc": "磁浮锅把超长大辣条反手溜进锅底勺",
      "levelId": 4,
      "itemId": "latiao",
      "panId": "maglev",
      "gravity": 1,
      "wind": 0,
      "lockHeat": "tender"
    },
    {
      "id": "lb_04",
      "name": "咸鱼扣鸭仪式感",
      "desc": "紫铜锅煎咸鱼稳扣呆滞绿头鸭脑门",
      "levelId": 1,
      "itemId": "salted_fish",
      "panId": "copper",
      "gravity": 1,
      "wind": 0.3,
      "lockHeat": "golden"
    },
    {
      "id": "lb_05",
      "name": "超重年糕贴秃顶",
      "desc": "1.25G 用芝士年糕死死粘住老板地中海",
      "levelId": 14,
      "itemId": "mochi",
      "panId": "copper",
      "gravity": 1.25,
      "wind": -0.25,
      "lockHeat": "golden"
    },
    {
      "id": "lb_06",
      "name": "牛丸三连弹砖门",
      "desc": "强弹牛丸带微风打进双层红砖穿心缝",
      "levelId": 61,
      "itemId": "beefball",
      "panId": "wok",
      "gravity": 1,
      "wind": 0.2,
      "lockHeat": "crispy"
    },
    {
      "id": "lb_07",
      "name": "逆风培根挂名画",
      "desc": "逆风吹拂下用培根贴蒙娜丽莎鎏金顶",
      "levelId": 39,
      "itemId": "bacon",
      "panId": "copper",
      "gravity": 0.9,
      "wind": -0.45,
      "lockHeat": "tender"
    },
    {
      "id": "lb_08",
      "name": "大饼飘落仙人掌",
      "desc": "借 0.72G 轻盈大饼空降针锋峡谷中心",
      "levelId": 66,
      "itemId": "boss_pie",
      "panId": "iron",
      "gravity": 0.72,
      "wind": 0.15,
      "lockHeat": "golden"
    },
    {
      "id": "lb_09",
      "name": "辣条横跨长颈鹿",
      "desc": "爆火炒锅甩辣条搭桥长颈鹿双角之间",
      "levelId": 34,
      "itemId": "latiao",
      "panId": "wok",
      "gravity": 0.95,
      "wind": 0.3,
      "lockHeat": "golden"
    },
    {
      "id": "lb_10",
      "name": "磁浮拖鞋滑气闸",
      "desc": "用磁浮锅与蓝白拖轻巧滑过旋转气闸",
      "levelId": 51,
      "itemId": "flipflop",
      "panId": "maglev",
      "gravity": 0.5,
      "wind": 0,
      "lockHeat": null
    },
    {
      "id": "lb_11",
      "name": "咸鱼太空穿针眼",
      "desc": "微重力逆风下煎脆咸鱼直穿光伏微缝",
      "levelId": 53,
      "itemId": "salted_fish",
      "panId": "copper",
      "gravity": 0.5,
      "wind": -0.2,
      "lockHeat": "crispy"
    },
    {
      "id": "lb_12",
      "name": "双勺反手大挑战",
      "desc": "用最滑培根配磁浮锅倒车进双反手勺",
      "levelId": 63,
      "itemId": "bacon",
      "panId": "maglev",
      "gravity": 1,
      "wind": 0,
      "lockHeat": "tender"
    },
    {
      "id": "lb_13",
      "name": "牛丸狂风过阶梯",
      "desc": "顶着 0.5 级逆风用牛丸弹上魔鬼阶梯",
      "levelId": 62,
      "itemId": "beefball",
      "panId": "wok",
      "gravity": 0.95,
      "wind": -0.5,
      "lockHeat": null
    },
    {
      "id": "lb_14",
      "name": "冰面拖鞋奇迹站",
      "desc": "零摩擦漂移地中海上强粘功夫蓝白拖",
      "levelId": 68,
      "itemId": "flipflop",
      "panId": "copper",
      "gravity": 1.05,
      "wind": 0,
      "lockHeat": "golden"
    },
    {
      "id": "lb_15",
      "name": "终极圣殿全明星",
      "desc": "经典铁锅与脆皮肠 1.0G 零风正面封神",
      "levelId": 72,
      "itemId": "sausage",
      "panId": "iron",
      "gravity": 1,
      "wind": 0,
      "lockHeat": "crispy"
    }
  ],
  "STREAK_STAMPS": [
    {
      "days": 3,
      "id": "stamp_3",
      "name": "三日烟火邮戳",
      "desc": "连续 3 天完成今日同题 · 热灶新手认证"
    },
    {
      "days": 7,
      "id": "stamp_7",
      "name": "七日铁锅邮戳",
      "desc": "连续 7 天完成今日同题 · 巷口常驻主厨"
    },
    {
      "days": 14,
      "id": "stamp_14",
      "name": "半月金黄邮戳",
      "desc": "连续 14 天完成今日同题 · 准点颠勺达人"
    },
    {
      "days": 30,
      "id": "stamp_30",
      "name": "满月零工差印",
      "desc": "连续 30 天完成今日同题 · 传世深夜灶神"
    }
  ]
};

  var levelMap = {};
  var chapterMap = {};
  var itemMap = {};
  var panMap = {};
  var i;
  for (i = 0; i < DATA.LEVELS.length; i++) {
    levelMap[DATA.LEVELS[i].id] = DATA.LEVELS[i];
  }
  for (i = 0; i < DATA.CHAPTERS.length; i++) {
    chapterMap[DATA.CHAPTERS[i].id] = DATA.CHAPTERS[i];
  }
  for (i = 0; i < DATA.ITEMS.length; i++) {
    itemMap[DATA.ITEMS[i].id] = DATA.ITEMS[i];
  }
  for (i = 0; i < DATA.PANS.length; i++) {
    panMap[DATA.PANS[i].id] = DATA.PANS[i];
  }
  DATA.LEVEL_MAP = levelMap;
  DATA.CHAPTER_MAP = chapterMap;
  DATA.ITEM_MAP = itemMap;
  DATA.PAN_MAP = panMap;

  DATA.getLevel = function (id) {
    return levelMap[id] || DATA.LEVELS[0];
  };
  DATA.getChapter = function (id) {
    return chapterMap[id] || DATA.CHAPTERS[0];
  };
  DATA.getMeltdownEntry = function (attempts) {
    var list = DATA.MELTDOWN_QUIPS;
    var chosen = list[0];
    var idx;
    for (idx = 0; idx < list.length; idx++) {
      if (attempts >= list[idx].minAttempt) {
        chosen = list[idx];
      }
    }
    return chosen;
  };
  DATA.getDailyLevelIds = function (dateStr) {
    var s = String(dateStr || '2026-12-27');
    var h = 2166136261;
    var k;
    for (k = 0; k < s.length; k++) {
      h ^= s.charCodeAt(k);
      h = Math.imul ? Math.imul(h, 16777619) : ((h * 16777619) | 0);
    }
    h = h >>> 0;
    var buckets = [[1,12],[13,24],[25,36],[37,48],[49,60]];
    var out = [];
    for (k = 0; k < buckets.length; k++) {
      h = (h * 1664525 + 1013904223) >>> 0;
      var span = buckets[k][1] - buckets[k][0] + 1;
      out.push(buckets[k][0] + (h % span));
    }
    return out;
  };

  if (typeof global !== 'undefined') {
    global.ZGData = DATA;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DATA;
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
