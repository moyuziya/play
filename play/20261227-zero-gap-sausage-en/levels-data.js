/* Sausage Zero Tolerance (20261227-zero-gap-sausage) - EN Master Content Pack
 * Pure ES5 classic script setting window.ZGData + module.exports.
 * 72 Levels (5 Chapters + Bonus Hell Chapter Omega), 8 Items, 4 Pans, 36 Achievements, 5-Act Story, 6 Iceberg Secrets.
 */
(function (global) {
  'use strict';

  var DATA = {
  "META": {
    "slug": "20261227-zero-gap-sausage",
    "version": "1.0.0",
    "lang": "en",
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
      "name": "Midnight Alley Stove",
      "subtitle": "12 viral alley trials · Duck Debut, Brick Slot & Back Ladle",
      "badge": "Alley Heat"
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
      "name": "Cubicle Chaos",
      "subtitle": "12 office hazards · Glossy Boss Dome & Shredder Ledge",
      "badge": "Desk Flip"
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
      "name": "Absurd Menagerie",
      "subtitle": "12 living targets · Bouncy Tabby Belly & Hurricane Sneeze",
      "badge": "Wild Crowd"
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
      "name": "Rogue Louvre Wing",
      "subtitle": "12 gallery stunts · Mona Frame & Golden Centerpiece",
      "badge": "Fine Art"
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
      "name": "Zero-G Space Kitchen",
      "subtitle": "12 low-G orbital shots · Slingshots & Star Gate Finale",
      "badge": "Orbit Chef"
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
      "name": "Zero-Tolerance Hell",
      "subtitle": "12 cursed master blueprints · Millimeter-only torture",
      "badge": "Omega Hell"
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
      "name": "Deadpan Mallard Debut",
      "shortName": "Duck Debut",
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
      "trickHint": "Hold to build charge, release to flip, and crown this unbothered duck!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Opening Night: Duck Reaches Nirvana",
      "chefNote": "Chef A-Qiang: Straight to the legend. Give our calmest regular a sizzling crown.",
      "targetQuotes": {
        "idle": "Quack. Stage one already?",
        "bonk": "Quack! Watch the bill, pal.",
        "crowned": "This is my hat now. Game on."
      }
    },
    {
      "id": 2,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 2,
      "code": "1-2",
      "name": "Good Boy Golden",
      "shortName": "Good Boy",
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
      "trickHint": "Catch his happy yawn, or balance it right across his fuzzy snout!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Monument to Self-Control (Canine & Pork)",
      "chefNote": "Stage 2 star! Biscuit clocks in every night at 11 sharp. Zero thoughts, pure devotion.",
      "targetQuotes": {
        "idle": "For me? Asking for a friend.",
        "bonk": "Oof! Right in the snoot!",
        "crowned": "Pure statue. Treats now."
      }
    },
    {
      "id": 3,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 3,
      "code": "1-3",
      "name": "The One-Brick Slot",
      "shortName": "Brick Slot",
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
      "trickHint": "Fry it CRISPY straight in the pan first so it spears right into the brick gap!",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "Masonry Miracle: Zero-Millimeter Fit",
      "chefNote": "One missing red brick in an alley wall. A floppy sausage folds at the door; crispy enters like a dart.",
      "targetQuotes": {
        "idle": "One brick wide. Good luck.",
        "bonk": "Splat. Pure brickwork.",
        "crowned": "Zero gap! Architects weeping."
      }
    },
    {
      "id": 4,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 4,
      "code": "1-4",
      "name": "Under-Pan Reverse Ladle",
      "shortName": "Back Ladle",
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
      "trickHint": "Stop flinging right! Look UNDER the pan handle and gently slide backward into the ladle!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Plot Twist Beneath the Skillet",
      "chefNote": "Nine out of ten chefs yeet straight right before realizing the wooden spoon is hiding by their shoes.",
      "targetQuotes": {
        "idle": "Psst. Look down here!",
        "bonk": "Caught clean under the pan!",
        "crowned": "Big-brain backslide! Respect."
      }
    },
    {
      "id": 5,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 5,
      "code": "1-5",
      "name": "Ninety-Degree Oak Stairs",
      "shortName": "Oak Stairs",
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
      "trickHint": "Keep it soft and tender so it hugs a tread instead of slinky-bouncing all the way down!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Triumph Over Four Stair Treads",
      "chefNote": "Steep walk-up stairs. Too much juice turns dinner into a staircase tumble montage.",
      "targetQuotes": {
        "idle": "Any step. Just stop bouncing.",
        "bonk": "Thump, thump, thump... gone.",
        "crowned": "Parked on oak! Smooth brake."
      }
    },
    {
      "id": 6,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 6,
      "code": "1-6",
      "name": "Diner Plate Warm-Up",
      "shortName": "Diner Plate",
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
      "trickHint": "Short hold, clean snap. Stick it in one flip for the bonus star!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Classic Diner Plate (Encore Study)",
      "chefNote": "After those viral stunts, enjoy a classic porcelain plate to catch your breath.",
      "targetQuotes": {
        "idle": "Plate is warm. Send it.",
        "bonk": "Rimshot! Watch the porcelain.",
        "crowned": "Porcelain glow. Night shift!"
      }
    },
    {
      "id": 7,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 7,
      "code": "1-7",
      "name": "Domed Aluminum Lid",
      "shortName": "Alum. Lid",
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
      "trickHint": "That dome is slick. Sear to golden brown for extra cling!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Gravity Negotiated on Brushed Tin",
      "chefNote": "Heirloom lid from 1998. Slippery enough to humble an overconfident flip.",
      "targetQuotes": {
        "idle": "Top knob is prime real estate.",
        "bonk": "Whoa, straight down the dome!",
        "crowned": "Locked down the lid!"
      }
    },
    {
      "id": 8,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 8,
      "code": "1-8",
      "name": "Waffle Iron Grid",
      "shortName": "Waffle Grid",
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
      "trickHint": "Drop cleanly inside the ribbed grid pockets without clipping the high edges!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Cartesian Comfort in Cast Waffle",
      "chefNote": "Crispy pockets built for syrup, now hosting one determined savory intruder.",
      "targetQuotes": {
        "idle": "Pick a square and commit.",
        "bonk": "Clipped the waffle wall!",
        "crowned": "Grid-aligned brunch perfection"
      }
    },
    {
      "id": 9,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 9,
      "code": "1-9",
      "name": "Alley Ceiling Fan",
      "shortName": "Ceiling Fan",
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
      "trickHint": "Ride the fan updraft to the hub. 3-star: Pan-juggle once mid-air, then score!",
      "trickRule": {
        "kind": "air_juggle",
        "value": 1
      },
      "museumTitle": "Still Life Above Three Thousand RPM",
      "chefNote": "Wobbly green diner fan from 1989. Cools the soup, punts reckless sausages.",
      "targetQuotes": {
        "idle": "High speed engaged. Try me.",
        "bonk": "Slapped into next Tuesday!",
        "crowned": "Dead center on the hub!"
      }
    },
    {
      "id": 10,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 10,
      "code": "1-10",
      "name": "Boba Cup & Slanted Straw",
      "shortName": "Boba Straw",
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
      "trickHint": "Arc gently over the left side so the chunky boba straw acts as a backstop!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Half-Sweet Boba with Savory Crown",
      "chefNote": "Late-night comfort pairing. Watch that giant diagonal straw or it will clothesline your shot.",
      "targetQuotes": {
        "idle": "Less ice, sausage on top.",
        "bonk": "Clotheslined by the straw!",
        "crowned": "Peak midnight snack tower."
      }
    },
    {
      "id": 11,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 11,
      "code": "1-11",
      "name": "Razor-Edge Wax Envelope",
      "shortName": "Wax Envelope",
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
      "trickHint": "It is paper-thin! Keep it tender and drape the sausage over the top spine like laundry!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Tightrope Over a Crimson Wax Seal",
      "chefNote": "A formal dismissal letter standing straight on edge. Drape dinner across its razor spine.",
      "targetQuotes": {
        "idle": "Paper-thin edge. Bold choice.",
        "bonk": "Slid right off the wax edge!",
        "crowned": "Balanced on a knife-edge!"
      }
    },
    {
      "id": 12,
      "chapter": 1,
      "chapterId": "ch1",
      "chapterIndex": 0,
      "orderInChapter": 12,
      "code": "1-12",
      "name": "Triple Skillet Pagoda",
      "shortName": "Pan Pagoda",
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
      "trickHint": "Full charge straight to the top skillet, or bounce your way up the stack!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Ascent of the Three Cast-Iron Tiers",
      "chefNote": "Chapter 1 finale! Crown the highest pan and take this alley operation uptown.",
      "targetQuotes": {
        "idle": "Penthouse pan awaits.",
        "bonk": "Stuck on floor two!",
        "crowned": "Summit claimed! Alley legend!"
      }
    },
    {
      "id": 13,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 1,
      "code": "2-1",
      "name": "Tilted Cold-Brew Mug",
      "shortName": "Tilted Mug",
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
      "trickHint": "The mug leans toward you like a catcher mitt. Drop a clean lob right inside!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Espresso Meets Emergency Protein",
      "chefNote": "Every office desk has one lukewarm mug holding the whole department together.",
      "targetQuotes": {
        "idle": "Drop something warm in here.",
        "bonk": "Clanged off the handle!",
        "crowned": "Coffee + link. Unstoppable."
      }
    },
    {
      "id": 14,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 2,
      "code": "2-2",
      "name": "Glossy Executive Scalp",
      "shortName": "Boss Scalp",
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
      "trickHint": "Mirror-waxed low friction! Sear to golden grip or equip Cheese Mochi to cling on!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Corporate Crown on Frictionless Chrome",
      "chefNote": "Polished under fluorescent boardroom lights to Olympic curling-ice smoothness.",
      "targetQuotes": {
        "idle": "Let us circle back on synergy.",
        "bonk": "HR! Pork on my shiny crown!",
        "crowned": "Honestly? Great scalp styling."
      }
    },
    {
      "id": 15,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 3,
      "code": "2-3",
      "name": "Clicky Mechanical Enter Key",
      "shortName": "Enter Key",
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
      "trickHint": "Heavy blue-switch rebound! Drop low and soft or it launches you right back!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Deployed to Prod on Friday at 5:59",
      "chefNote": "This giant Enter key has shipped three hundred panicked hotfixes. Springs like a trampoline.",
      "targetQuotes": {
        "idle": "Hit me to push live.",
        "bonk": "CLACK! Failed code review.",
        "crowned": "Merged cleanly! Weekend time."
      }
    },
    {
      "id": 16,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 4,
      "code": "2-4",
      "name": "Desk Cactus & Safe Rim",
      "shortName": "Desk Cactus",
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
      "trickHint": "Spiky green body pops you on contact! Clear the needles and park on the flat clay rim!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Peace Treaty Beside Forty Needles",
      "chefNote": "Bought to absorb monitor radiation; mostly just skewers reckless snacks.",
      "targetQuotes": {
        "idle": "Hit the clay. Do not hug me.",
        "bonk": "Instant kabob!",
        "crowned": "Zero spikes! Terracotta king."
      }
    },
    {
      "id": 17,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 5,
      "code": "2-5",
      "name": "Time-Card Punch Slot",
      "shortName": "Punch Slot",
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
      "trickHint": "8:59 AM! Fry it crisp and straight so it punches right into the clock slot!",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "Clocked In at 08:59:59 (Crispy)",
      "chefNote": "Attendance bonus hangs by a thread. Turn a rigid sausage into your badge.",
      "targetQuotes": {
        "idle": "Insert card before 9:00!",
        "bonk": "Card jammed! Try again.",
        "crowned": "DING! Punctual legend!"
      }
    },
    {
      "id": 18,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 6,
      "code": "2-6",
      "name": "Swinging Ceiling Projector",
      "shortName": "Projector",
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
      "trickHint": "Lead the sway and lob high onto the projector hood to hijack the slide deck!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Giant Sausage Silhouette Over Q4 Forecast",
      "chefNote": "The exhaust vent runs at 180 degrees. Great for keeping snacks warm, terrible for meetings.",
      "targetQuotes": {
        "idle": "Slide 88 of 140 loading...",
        "bonk": "Knocked the focus ring!",
        "crowned": "Huge link! Meeting adjourned!"
      }
    },
    {
      "id": 19,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 7,
      "code": "2-7",
      "name": "Leaning Expense Tower",
      "shortName": "Receipt Pile",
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
      "trickHint": "The top ream tilts right. Land on the high left corner so you do not slide off!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Approved with One Grease Stamp",
      "chefNote": "Six months of receipts stacked like Pisa. Accounting probably will not notice one oil mark.",
      "targetQuotes": {
        "idle": "Pending finance sign-off.",
        "bonk": "Receipts everywhere!",
        "crowned": "Grease-stamped and approved!"
      }
    },
    {
      "id": 20,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 8,
      "code": "2-8",
      "name": "Rocking Ergonomic Chair",
      "shortName": "Ergo Chair",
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
      "trickHint": "Catch the tilting headrest at the flat point of its rock for a cozy soft landing!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Lumbar Support for One Grilled Link",
      "chefNote": "A thousand-dollar mesh throne finally serving its highest possible purpose.",
      "targetQuotes": {
        "idle": "Recline unlocked. Hop on.",
        "bonk": "Swiveled right past it!",
        "crowned": "Napping in executive comfort."
      }
    },
    {
      "id": 21,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 9,
      "code": "2-9",
      "name": "Paper Shredder Ledge",
      "shortName": "Shredder",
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
      "trickHint": "Spinning teeth on the right are lethal! Stick strictly to the safe left housing shelf!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Three Centimeters from Pulled Pork",
      "chefNote": "Cross-cut heavy-duty shredder. Great for old NDAs, tragic for gourmet links.",
      "targetQuotes": {
        "idle": "Stay left! Right side bites!",
        "bonk": "ZZZT! Instant confetti!",
        "crowned": "Unshredded and undefeated."
      }
    },
    {
      "id": 22,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 10,
      "code": "2-10",
      "name": "Whiteboard Marker Tray",
      "shortName": "Marker Tray",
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
      "trickHint": "Sear golden for grip and bank softly off the glass board into the aluminum tray!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Undercover Dry-Erase Marker",
      "chefNote": "Every marker in this conference room is dry anyway. At least a sausage leaves bold lines.",
      "targetQuotes": {
        "idle": "Act like a brown marker.",
        "bonk": "Bounced onto the carpet!",
        "crowned": "Stealth 100. Best red marker."
      }
    },
    {
      "id": 23,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 11,
      "code": "2-11",
      "name": "Hollow Annual Trophy",
      "shortName": "Empty Cup",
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
      "trickHint": "High pedestal, snug cup! Paint a tall rainbow arc right into the golden bowl!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Employee of the Month: Edible Edition",
      "chefNote": "Hollow plastic gold from the town hall. Adding one sizzling sausage doubles its real value.",
      "targetQuotes": {
        "idle": "Fill this hollow glory!",
        "bonk": "CLANG! Rim out!",
        "crowned": "Swish! Straight to the case."
      }
    },
    {
      "id": 24,
      "chapter": 2,
      "chapterId": "ch2",
      "chapterIndex": 1,
      "orderInChapter": 12,
      "code": "2-12",
      "name": "Paper-Thin Bonus Envelope",
      "shortName": "Bonus Mail",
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
      "trickHint": "It even slides left and right to dodge you! Time the drift and drape it soft!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Catching the Elusive Year-End Letter",
      "chefNote": "Chapter 2 boss! The entire floor is watching. Pin that sliding paper edge and clock out.",
      "targetQuotes": {
        "idle": "Thin envelope, fast feet!",
        "bonk": "Better luck next fiscal year!",
        "crowned": "Pinned it! OOO forever."
      }
    },
    {
      "id": 25,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 1,
      "code": "3-1",
      "name": "Bouncy Tabby Belly",
      "shortName": "Tabby Belly",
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
      "trickHint": "Chubby orange belly has serious trampoline bounce! Drop feather-light so it settles!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Nap Interrupted by Elastic Meat",
      "chefNote": "Park bench landlord Sir Marmalade. Breathing softly, rebounding violently.",
      "targetQuotes": {
        "idle": "Purr… leave snacks, leave me.",
        "bonk": "MROW! Watch the belly!",
        "crowned": "Purr… dreaming of deli meat."
      }
    },
    {
      "id": 26,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 2,
      "code": "3-2",
      "name": "Midnight Cup Noodle Lid",
      "shortName": "Cup Noodle",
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
      "trickHint": "Loft it high so it drops soft. Slamming that foil lid bounces you off!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Three-Minute Counterweight Study",
      "chefNote": "Park picnic cup noodles need a weighted lid. Drop softly or watch the foil fly.",
      "targetQuotes": {
        "idle": "Hurry, the steam is escaping!",
        "bonk": "You flipped the foil!",
        "crowned": "Sealed tight! Dinner in 3 min."
      }
    },
    {
      "id": 27,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 3,
      "code": "3-3",
      "name": "Sneezing Park Grandpa",
      "shortName": "Grandpa Hat",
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
      "trickHint": "Every 3.4 seconds he unleashes a hurricane sneeze! Flip right in the calm window!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Two Seconds of Peace Between Sneezes",
      "chefNote": "Pollen season hits hard. One mega-achoo blows mid-air sausages straight back to the stove.",
      "targetQuotes": {
        "idle": "Tickly nose… here it comes!",
        "bonk": "Hey! Watch the glasses!",
        "crowned": "My sun hat smells delicious."
      }
    },
    {
      "id": 28,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 4,
      "code": "3-4",
      "name": "Yawning Hippo Cave",
      "shortName": "Hippo Yawn",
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
      "trickHint": "Wait for the giant yawn to hinge wide open, then land neatly on his lower jaw!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Express Delivery Into a Two-Ton Yawn",
      "chefNote": "Barnaby the hippo opens like a garage door every three seconds. Mind the molars.",
      "targetQuotes": {
        "idle": "Yaaaaawn... afternoon slump.",
        "bonk": "Bonked right off my nose!",
        "crowned": "Wait, did someone tip a snack?"
      }
    },
    {
      "id": 29,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 5,
      "code": "3-5",
      "name": "Hanging Sloth Hammock",
      "shortName": "Sloth Sling",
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
      "trickHint": "Duck UNDER the overhead tree branch and drop cleanly into his swaying belly hammock!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Zero-Point-Five Speed Hammock Delivery",
      "chefNote": "Moves at tectonic speed. If you miss, he will react sometime next Thursday.",
      "targetQuotes": {
        "idle": "No... rush... buddy...",
        "bonk": "Ow... processing impact...",
        "crowned": "Warm... belly... pillow..."
      }
    },
    {
      "id": 30,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 6,
      "code": "3-6",
      "name": "Head-Tilting Shiba Inu",
      "shortName": "Shiba Tilt",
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
      "trickHint": "He tilts side to side whenever the pan sizzles. Stick the ears when he levels out!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Much Balance. Very Sausage. Wow.",
      "chefNote": "Neighborhood meme celebrity doing maximum judgmental head-tilts.",
      "targetQuotes": {
        "idle": "Heh. Bet you miss.",
        "bonk": "Bonk! Still judging you.",
        "crowned": "Okay fine. Respectable form."
      }
    },
    {
      "id": 31,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 7,
      "code": "3-7",
      "name": "Festival Balloon Bumper",
      "shortName": "Balloons",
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
      "trickHint": "Clear or bank off balloons into the hoop. 3-star: Pan-juggle once mid-air, then score!",
      "trickRule": {
        "kind": "air_juggle",
        "value": 1
      },
      "museumTitle": "Helium Pinball to the Upper Basket",
      "chefNote": "A wandering balloon vendor just turned your landing approach into a bouncy castle.",
      "targetQuotes": {
        "idle": "Boing hazard ahead!",
        "bonk": "BOING! Return to sender!",
        "crowned": "Threaded the helium maze!"
      }
    },
    {
      "id": 32,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 8,
      "code": "3-8",
      "name": "Wobbly Ice-Cap Penguin",
      "shortName": "Ice Penguin",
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
      "trickHint": "Slippery ice hat rocking side to side! Golden sear grip or Cheese Mochi works wonders!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Zero-Traction Polar Hat Trick",
      "chefNote": "Waddles in 4/4 time with an ice cap polished smoother than a hockey rink.",
      "targetQuotes": {
        "idle": "Waddle left, waddle right!",
        "bonk": "Slid right into the pond!",
        "crowned": "Polar traction mastered!"
      }
    },
    {
      "id": 33,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 9,
      "code": "3-9",
      "name": "Turbo Hamster Wheel",
      "shortName": "Hamster Run",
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
      "trickHint": "Time the spinning crossbar gap and drop cleanly into the lower curved cradle!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Zen Stillness Inside a Cardio Wheel",
      "chefNote": "Nugget the hamster is logging 10K steps an hour. Dodge the axle spoke on entry.",
      "targetQuotes": {
        "idle": "Keep running! Time the spoke!",
        "bonk": "Whacked by the crossbar!",
        "crowned": "Tucked cozy inside the wheel!"
      }
    },
    {
      "id": 34,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 10,
      "code": "3-10",
      "name": "Giraffe Ossicone Goalposts",
      "shortName": "Giraffe Rim",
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
      "trickHint": "Sky-high target! Max out the pan charge and drop a majestic lob between both horns!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Three-Pointer From Street Level",
      "chefNote": "Tallest snack shelf in the zoo. Clear the left horn and let the right horn catch you.",
      "targetQuotes": {
        "idle": "Thin air up here. Reach me.",
        "bonk": "Doinked off the goalpost!",
        "crowned": "Field goal is GOOD!"
      }
    },
    {
      "id": 35,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 11,
      "code": "3-11",
      "name": "Beckoning Lucky Cat Paw",
      "shortName": "Lucky Paw",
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
      "trickHint": "That waving golden paw plays elite shot-blocker! Lob right as the paw dips down!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Posterized Past the Golden Block",
      "chefNote": "Countertop legend waving since 2012, now moonlighting as an all-star goalie.",
      "targetQuotes": {
        "idle": "Come on, shoot. I dare you.",
        "bonk": "REJECTED! Not in my shop!",
        "crowned": "Clean over the paw! Pure luck."
      }
    },
    {
      "id": 36,
      "chapter": 3,
      "chapterId": "ch3",
      "chapterIndex": 2,
      "orderInChapter": 12,
      "code": "3-12",
      "name": "Park Seesaw Fulcrum",
      "shortName": "Seesaw",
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
      "trickHint": "Aim dead-center on the pivot with a tender drape so you ride the tilt instead of sliding off!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Archimedes Proud of This Lunch",
      "chefNote": "Chapter 3 finale! Nail the fulcrum balance and pack your skillet for Paris.",
      "targetQuotes": {
        "idle": "Hit the pivot or slide off.",
        "bonk": "Weeeee! Off the plank!",
        "crowned": "Center nailed! Paris awaits."
      }
    },
    {
      "id": 37,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 1,
      "code": "4-1",
      "name": "Venus Marble Shoulder",
      "shortName": "Venus Rim",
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
      "trickHint": "Polished Greek marble has low grip! Golden sear keeps your sausage perched like an epaulette!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Classical Epaulette in Smoked Pork",
      "chefNote": "The curator asked for warmth against cold marble. A-Qiang brought a hot cast-iron pan.",
      "targetQuotes": {
        "idle": "Two millennia without snacks.",
        "bonk": "Too polished! Slid right off.",
        "crowned": "Haute couture shoulder piece."
      }
    },
    {
      "id": 38,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 2,
      "code": "4-2",
      "name": "The Thinker Brow",
      "shortName": "Thinker Brow",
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
      "trickHint": "Clear his bronze knee and settle cleanly on that deep philosophical forehead!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Pondering Dinner Since 1904",
      "chefNote": "A century of brooding silence, solved by one well-placed tube of sizzling pork.",
      "targetQuotes": {
        "idle": "Deep thought. No distractions.",
        "bonk": "Hey! Broke my whole thesis!",
        "crowned": "Eureka! Midnight hot dogs!"
      }
    },
    {
      "id": 39,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 3,
      "code": "4-3",
      "name": "Mona Gilded Frame Top",
      "shortName": "Mona Frame",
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
      "trickHint": "Soft high arc onto the skinny razor-thin gold molding. Watch her eyes follow you!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "The Enigmatic Smile Explained",
      "chefNote": "Art historians debated that smirk for 500 years. Turns out she was just hungry.",
      "targetQuotes": {
        "idle": "Smiling as I watch you miss.",
        "bonk": "Security! Grease on the glass!",
        "crowned": "Now that is a genuine smile."
      }
    },
    {
      "id": 40,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 4,
      "code": "4-4",
      "name": "Roman Pillar Slot",
      "shortName": "Pillar Gap",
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
      "trickHint": "Tighter than the alley brick! Fry crispy straight and spear cleanly between the marble shafts!",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "Corinthian Joinery (Pork & Marble)",
      "chefNote": "Roman masons built these columns to last ages. Now they hold a millimeter-fitted snack.",
      "targetQuotes": {
        "idle": "Rigid form required.",
        "bonk": "Bonked straight into history!",
        "crowned": "Structural integrity: 100%."
      }
    },
    {
      "id": 41,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 5,
      "code": "4-5",
      "name": "Swinging Crystal Chandelier",
      "shortName": "Chandelier",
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
      "trickHint": "Strike right at the slow apex of the pendulum swing so it cradles your landing!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Gilded Chandelier With Savory Accent",
      "chefNote": "Four hundred crystals chiming overhead. One reckless lob and museum insurance cancels.",
      "targetQuotes": {
        "idle": "Catch me at the apex!",
        "bonk": "Careful! That crystal costs!",
        "crowned": "Brightest star in the hall."
      }
    },
    {
      "id": 42,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 6,
      "code": "4-6",
      "name": "Antique Brass Scale",
      "shortName": "Brass Scale",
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
      "trickHint": "Clear the left decoy pan and rocking beam to drop cleanly into the right golden scale!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Weighed and Found Delicious",
      "chefNote": "Left pan holds museum prestige; right pan waits for hot street food to balance history.",
      "targetQuotes": {
        "idle": "Right golden pan only!",
        "bonk": "Wrong pan! Recalibrating.",
        "crowned": "Exact weight: one fine snack."
      }
    },
    {
      "id": 43,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 7,
      "code": "4-7",
      "name": "Carved Cello Scroll",
      "shortName": "Cello Scroll",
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
      "trickHint": "Small curved mahogany scroll at top! Keep it tender so it wraps neatly over the pegbox!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Sausage Suite No. 1 in G Major",
      "chefNote": "Hand-varnished antique spruce, suddenly performing an improvised savory solo.",
      "targetQuotes": {
        "idle": "Tuned to concert pitch. Go.",
        "bonk": "TWANG! Low C string!",
        "crowned": "Bravo! Symphony on its feet!"
      }
    },
    {
      "id": 44,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 8,
      "code": "4-8",
      "name": "Velvet Royal Crown",
      "shortName": "Royal Crown",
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
      "trickHint": "Plush velvet lining absorbs bounce almost completely. Arc high and claim the throne!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Coronation of the Cast-Iron Sovereign",
      "chefNote": "Zero rebound crimson cushion inside a jeweled crown. Fit for one sizzling monarch.",
      "targetQuotes": {
        "idle": "The royal velvet awaits.",
        "bonk": "Clipped a ruby spike!",
        "crowned": "Hail the Sizzling Sovereign!"
      }
    },
    {
      "id": 45,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 9,
      "code": "4-9",
      "name": "Tempered Glass Rim",
      "shortName": "Glass Edge",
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
      "trickHint": "Clear the front glass wall and drape softly onto the razor-thin back edge!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "A Hair's Breadth of Nerve",
      "chefNote": "An empty display case waiting for its masterpiece. Balance on the back rim to complete it.",
      "targetQuotes": {
        "idle": "Back glass rim only!",
        "bonk": "BONK! Right on the front pane.",
        "crowned": "Perched on pure glass! Bravo!"
      }
    },
    {
      "id": 46,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 10,
      "code": "4-10",
      "name": "Giant Hourglass Waist",
      "shortName": "Hourglass",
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
      "trickHint": "The upper glass funnel guides you straight toward the narrow center waist. Stick the choke point!",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "Time Halted by One Sizzling Plug",
      "chefNote": "Sand stops flowing the second your sausage wedges across the hourglass throat.",
      "targetQuotes": {
        "idle": "Tick-tock. Aim for the waist!",
        "bonk": "Slid down the lower cone!",
        "crowned": "Time frozen! Masterpiece!"
      }
    },
    {
      "id": 47,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 11,
      "code": "4-11",
      "name": "Brass Gramophone Horn",
      "shortName": "Gramophone",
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
      "trickHint": "That tilted brass bell faces straight toward your pan. Swish a clean shot down the funnel!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Vinyl Crackle Meets Skillet Sizzle",
      "chefNote": "An antique brass horn built for opera, now amplifying pure crispy acoustics.",
      "targetQuotes": {
        "idle": "Brass bell open. Shoot clean.",
        "bonk": "CLANG! Bricked off the rim!",
        "crowned": "Nothing but brass! Encore!"
      }
    },
    {
      "id": 48,
      "chapter": 4,
      "chapterId": "ch4",
      "chapterIndex": 3,
      "orderInChapter": 12,
      "code": "4-12",
      "name": "Louvre Golden Centerpiece",
      "shortName": "Gold Plate",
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
      "trickHint": "Twin orbiting brass security blocks guard the golden plate! Thread the rhythm and claim history!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Permanent Collection: Golden Skillet Plating",
      "chefNote": "Chapter 4 climax! Your old Michelin boss is sitting in row one. Silence the whole room.",
      "targetQuotes": {
        "idle": "Twin shields up. Stay sharp.",
        "bonk": "ALARM! Clipped the guard orb!",
        "crowned": "Permanent exhibit! Encore!"
      }
    },
    {
      "id": 49,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 1,
      "code": "5-1",
      "name": "Station Grab Handrail",
      "shortName": "Grab Rail",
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
      "trickHint": "Welcome to low Earth orbit! Half gravity means a tiny flick floats a mile!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "First Orbital Flip (0.58G)",
      "chefNote": "Easy on the wrist up here. A gentle tap turns dinner into a graceful spacewalk.",
      "targetQuotes": {
        "idle": "Microgravity live. Easy touch.",
        "bonk": "Overshot into the cupola!",
        "crowned": "Docked! Houston goes wild!"
      }
    },
    {
      "id": 50,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 2,
      "code": "5-2",
      "name": "Lunar Crater Bowl",
      "shortName": "Moon Crater",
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
      "trickHint": "Low-G bounces float forever! Drift a gentle arc straight down into the dusty crater!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "One Small Flip for Chef, One Giant Sizzle",
      "chefNote": "Tranquility Base has never smelled this aggressively like garlic and black pepper.",
      "targetQuotes": {
        "idle": "Crater LZ cleared for landing.",
        "bonk": "Bounced into lunar orbit!",
        "crowned": "The Sausage has landed!"
      }
    },
    {
      "id": 51,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 3,
      "code": "5-3",
      "name": "Rotating Airlock Hatch",
      "shortName": "Airlock",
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
      "trickHint": "Airlock rotates steadily! Time a golden Flip-Flop slip right onto the cabin tray!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Zero-G Delivery Past Blast Door 4",
      "chefNote": "No late-delivery penalty in orbit, just mild embarrassment when a hatch swats dinner.",
      "targetQuotes": {
        "idle": "Airlock cycling. Watch it!",
        "bonk": "Swatted by titanium!",
        "crowned": "Inside airlock! Seal locked."
      }
    },
    {
      "id": 52,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 4,
      "code": "5-4",
      "name": "Curious Alien Antennae",
      "shortName": "Alien Head",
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
      "trickHint": "Alien drifts softly! Lob a tender Salted Fish heavy-head-first between its antennas!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "First Contact via Street Food",
      "chefNote": "Crossed four galaxies just to ask A-Qiang if the sauce comes extra spicy.",
      "targetQuotes": {
        "idle": "Beep! Tasty Earth signal?",
        "bonk": "Bzzzt! Bent my receiver!",
        "crowned": "Signal crisp! Tasty contact!"
      }
    },
    {
      "id": 53,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 5,
      "code": "5-5",
      "name": "Solar Array Micro-Slot",
      "shortName": "Solar Slot",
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
      "trickHint": "Zero-G edition of the brick gap! Crisp it rigid and glide softly straight into the array slot!",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "Photovoltaic Precision Docking",
      "chefNote": "Half gravity changes every arc. Feather the pan and spear the gold wings cleanly.",
      "targetQuotes": {
        "idle": "Solar wings out. Tight slot.",
        "bonk": "Scuffed a photovoltaic cell!",
        "crowned": "Full power! Millimeter lock!"
      }
    },
    {
      "id": 54,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 6,
      "code": "5-6",
      "name": "Bouncy Asteroid Pad",
      "shortName": "Space Rock",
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
      "trickHint": "Bounce off the asteroid to the probe. 3-star: Pan-juggle once mid-air, then score!",
      "trickRule": {
        "kind": "air_juggle",
        "value": 1
      },
      "museumTitle": "Orbital Bank-Shot via Space Rock",
      "chefNote": "Strange rubbery meteorite. Use its bounce instead of forcing a full-power throw.",
      "targetQuotes": {
        "idle": "Use the space rock boost!",
        "bonk": "Launched past Jupiter!",
        "crowned": "Textbook space bank-shot!"
      }
    },
    {
      "id": 55,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 7,
      "code": "5-7",
      "name": "Gravity Slingshot Curve",
      "shortName": "Slingshot",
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
      "trickHint": "Aim above the mini-planet and let its gravity well bend your arc down onto the far pad!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Keplerian Banana-Ball Trajectory",
      "chefNote": "Real orbital mechanics, absurd culinary payload. Curve right around the blue dwarf.",
      "targetQuotes": {
        "idle": "Slingshot over the pole!",
        "bonk": "Trapped in eternal orbit!",
        "crowned": "Textbooks will teach that arc!"
      }
    },
    {
      "id": 56,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 8,
      "code": "5-8",
      "name": "Saturn Ring Gap",
      "shortName": "Saturn Ring",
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
      "trickHint": "An icy moonlet orbits the ring platform. Slip through the clean window in low-G!",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "Cassini Division Hot-Dog Stand",
      "chefNote": "Billions of ice chunks circling Saturn, and now one piping-hot link joins the ring.",
      "targetQuotes": {
        "idle": "Watch the orbiting ice rock!",
        "bonk": "Glanced off an icy moon!",
        "crowned": "Officially part of the rings!"
      }
    },
    {
      "id": 57,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 9,
      "code": "5-9",
      "name": "Mars Rover Camera Mast",
      "shortName": "Rover Mast",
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
      "trickHint": "Drop a soft orbital lob onto the rover's tall camera head without tipping past!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Breaking News: Savory Life Found on Mars",
      "chefNote": "Mission control stared at the selfie for five minutes, then ordered street food.",
      "targetQuotes": {
        "idle": "Scanning horizon for life...",
        "bonk": "Dust on the lens!",
        "crowned": "Confirmed: grilled life found!"
      }
    },
    {
      "id": 58,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 10,
      "code": "5-10",
      "name": "Rocket Stabilizer Fin",
      "shortName": "Rocket Fin",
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
      "trickHint": "Thruster flame below is instant char! Land gently on the angled upper fin against the hull!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "T-Minus Three Seconds on Titanium Fin",
      "chefNote": "Liquid oxygen thrusters cook a sausage from raw to carbon in 0.02 seconds. Stay high.",
      "targetQuotes": {
        "idle": "Avoid the plume! Use the fin!",
        "bonk": "Flash-incinerated!",
        "crowned": "Heat tile gripped! Liftoff!"
      }
    },
    {
      "id": 59,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 11,
      "code": "5-11",
      "name": "Orbital Astronaut Helmet",
      "shortName": "Helmet Visor",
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
      "trickHint": "Slick round visor floating in a slow orbit. Match the top of its loop and drape soft!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Smelling Street Food Through Gold Visor",
      "chefNote": "He cannot eat it outside the airlock, yet his eyes have never shown purer joy.",
      "targetQuotes": {
        "idle": "Drifting by. Mind the visor!",
        "bonk": "BONK! Echoed inside the suit!",
        "crowned": "Peak spacewalk hood ornament."
      }
    },
    {
      "id": 60,
      "chapter": 5,
      "chapterId": "ch5",
      "chapterIndex": 4,
      "orderInChapter": 12,
      "code": "5-12",
      "name": "Galaxy Zero-Gap Star Gate",
      "shortName": "Star Gate",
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
      "trickHint": "Finale! Sear golden, curve past the star core, and glide cleanly through the Star Gate!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Homecoming: Three Stars for Midnight Self",
      "chefNote": "From a rainy alley pan to orbit, A-Qiang finally knows: zero-tolerance love is the finest cuisine.",
      "targetQuotes": {
        "idle": "Star Gate aligned. Final flip.",
        "bonk": "So close! Tune orbital wrist!",
        "crowned": "ZERO-GAP! Welcome home, Chef!"
      }
    },
    {
      "id": 61,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 1,
      "code": "Ω-1",
      "name": "Double Brick Needle",
      "shortName": "2x Brick Gap",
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
      "trickHint": "Thread the front masonry window AND spear the snug rear brick slot! Crispy mandatory!",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "Caliper Nightmare Study Vol. 1",
      "chefNote": "Welcome to the forbidden archive. Deep breath. Loosen your grip on the phone.",
      "targetQuotes": {
        "idle": "Two walls. One thin mercy.",
        "bonk": "Stopped at customs!",
        "crowned": "Double-walled surgical spear!"
      }
    },
    {
      "id": 62,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 2,
      "code": "Ω-2",
      "name": "Gale-Force Headwind Stairs",
      "shortName": "Wind Stairs",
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
      "trickHint": "Constant howling headwind pushing back! Charge heavier and drape tender on any narrow step!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "Climbing Oak Against Force Ten Wind",
      "chefNote": "Narrower steps plus an industrial wind tunnel aimed straight at your skillet.",
      "targetQuotes": {
        "idle": "Headwind roaring. Push harder.",
        "bonk": "Blown back to square one!",
        "crowned": "Anchored against the gale!"
      }
    },
    {
      "id": 63,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 3,
      "code": "Ω-3",
      "name": "Double-Bank Reverse Ladle",
      "shortName": "2x Ladle",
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
      "trickHint": "Backslide off the pan heel, glide down the lower baffle, and nestle in the deep bottom-left ladle!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Parallel Parking in Reverse Gear",
      "chefNote": "An angled shelf guards the under-pan spoon. Use gentle heel finesse, zero ego.",
      "targetQuotes": {
        "idle": "Down left, under the baffle!",
        "bonk": "Missed the backslide chute!",
        "crowned": "Backwards bank-shot wizard!"
      }
    },
    {
      "id": 64,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 4,
      "code": "Ω-4",
      "name": "Drifting Razor Envelope",
      "shortName": "Drift Mail",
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
      "trickHint": "Razor-thin and skating horizontally! Catch the turnaround pause with a tender drape!",
      "trickRule": {
        "kind": "heat_tender",
        "value": 1
      },
      "museumTitle": "The Most Evasive Piece of Mail Alive",
      "chefNote": "This trial pushed A-Qiang to attempt 4.9999. Wait for the turnaround slowdown.",
      "targetQuotes": {
        "idle": "Razor-thin and on the move!",
        "bonk": "Missed by a paper cut!",
        "crowned": "Read the drift like a psychic!"
      }
    },
    {
      "id": 65,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 5,
      "code": "Ω-5",
      "name": "Trampoline Wall-Hop",
      "shortName": "Wall Hop",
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
      "trickHint": "Vault the center wall via trampolines. 3-star: Pan-juggle once mid-air, then score!",
      "trickRule": {
        "kind": "air_juggle",
        "value": 1
      },
      "museumTitle": "Trick-Shot Billiards With Hot Meat",
      "chefNote": "Swap in Bouncy Beefballs for maximum pinball drama over the center wall.",
      "targetQuotes": {
        "idle": "Wall blocked. Use the pads!",
        "bonk": "Straight into the concrete!",
        "crowned": "Three-cushion trick-shot win!"
      }
    },
    {
      "id": 66,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 6,
      "code": "Ω-6",
      "name": "Cactus Needle Canyon",
      "shortName": "Spike Gap",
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
      "trickHint": "Twin spiky cacti frame a narrow drop! Parachute a golden Flip-Flop dead center!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Parachute Drop Between Twin Needles",
      "chefNote": "Left is kebab. Right is kebab. Dead center is glory.",
      "targetQuotes": {
        "idle": "Spikes flank it. Drop center.",
        "bonk": "Skewered on entry!",
        "crowned": "Surgical drop! Not a scratch!"
      }
    },
    {
      "id": 67,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 7,
      "code": "Ω-7",
      "name": "Twin-Turbine Exhaust Duct",
      "shortName": "Dual Fans",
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
      "trickHint": "Ride the lift between dual fan blades. 3-star: Pan-juggle once mid-air, then score!",
      "trickRule": {
        "kind": "air_juggle",
        "value": 1
      },
      "museumTitle": "Gliding Past Dual Industrial Blades",
      "chefNote": "Pro tip: Boss Empty Pie glides like a paper plane on this updraft.",
      "targetQuotes": {
        "idle": "Dual blades hot! Ride lift!",
        "bonk": "Double-slapped mid-air!",
        "crowned": "Aerodynamic chef legend!"
      }
    },
    {
      "id": 68,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 8,
      "code": "Ω-8",
      "name": "Nano-Waxed Executive Dome",
      "shortName": "Waxed Dome",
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
      "trickHint": "Friction 0.08 AND pacing horizontally! Regular links skate off; bring Cheese Mochi!",
      "trickRule": {
        "kind": "item_use",
        "value": "mochi"
      },
      "museumTitle": "Adhesion Impossible on Moving Chrome",
      "chefNote": "He just got ceramic nano-coating at the spa. Even dust slides off this dome.",
      "targetQuotes": {
        "idle": "Mirror-waxed dome. Good luck.",
        "bonk": "Skated right off the edge!",
        "crowned": "Impossible cling! Respect!"
      }
    },
    {
      "id": 69,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 9,
      "code": "Ω-9",
      "name": "Orbiting Shredder Ring",
      "shortName": "Blade Ring",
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
      "trickHint": "Twin saws orbit the tiny plinth! Thread a golden Salted Fish into the calm eye!",
      "trickRule": {
        "kind": "one_shot",
        "value": 1
      },
      "museumTitle": "Calm Center Inside Spinning Blades",
      "chefNote": "Pure ice-water nerves. Wait till the blades sit top-and-bottom, then spear left-to-center.",
      "targetQuotes": {
        "idle": "Twin blades orbit. Wait now.",
        "bonk": "Instantly julienned!",
        "crowned": "Calm right in the blade eye!"
      }
    },
    {
      "id": 70,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 10,
      "code": "Ω-10",
      "name": "Zero-G Eye of the Needle",
      "shortName": "Zero-G Slot",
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
      "trickHint": "Gravity well pulls low! Crisp a Flip-Flop (Copper pan helps) straight into the slot!",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "Threading a Hairline Orbital Needle",
      "chefNote": "Barely wider than the sausage itself. Clear this and apply to NASA.",
      "targetQuotes": {
        "idle": "Whisker-thin gap. Breathe.",
        "bonk": "Pulled one millimeter low!",
        "crowned": "Orbital needle threaded! Wild."
      }
    },
    {
      "id": 71,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 11,
      "code": "Ω-11",
      "name": "Seesaw Mallard Encore",
      "shortName": "Seesaw Duck",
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
      "trickHint": "Our duck rides a fast seesaw! Drop a golden Salted Fish heavy-head-first to stick!",
      "trickRule": {
        "kind": "heat_golden",
        "value": 1
      },
      "museumTitle": "Stoic Duck Atop Chaotic Timber",
      "chefNote": "The plank tilts, the duck sways, chaos reigns, and his expression never moves an inch.",
      "targetQuotes": {
        "idle": "Quack. Upgraded to hard mode.",
        "bonk": "Quack! Watch the balance!",
        "crowned": "Double-axis duck crown! Quack."
      }
    },
    {
      "id": 72,
      "chapter": 6,
      "chapterId": "ch6_hell",
      "chapterIndex": 5,
      "orderInChapter": 12,
      "code": "Ω-12",
      "name": "Sanctum of Zero Tolerance",
      "shortName": "Final Sanctum",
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
      "trickHint": "Pulsing headwind, sliding gate, and a hairline razor slot! Fry crispy and thread the ultimate needle!",
      "trickRule": {
        "kind": "heat_crispy",
        "value": 1
      },
      "museumTitle": "Grand Sanctum: Top 0.01% Precision",
      "chefNote": "Stage 72, the final peak. Stick this shot and wear the Zero-Tolerance Crown forever.",
      "targetQuotes": {
        "idle": "Final Slot. Prove your wrist.",
        "bonk": "One breath away! Run it back!",
        "crowned": "ALL 72! Zero-Gap Legend!"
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
      "name": "Taiwanese Crispy Link",
      "shortName": "Classic Link",
      "badge": "Balanced",
      "unlockDesc": "Unlocked from start",
      "physicsTag": "Balanced bounce · Masters all 3 heat stages",
      "lore": "Night-market royalty. Floppy when tender, dart-straight when crispy. The wrist gold standard."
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
      "name": "Thick-Cut Smoked Bacon",
      "shortName": "Smoked Bacon",
      "badge": "Ultra Drape",
      "unlockDesc": "Unlock at 8 Stars",
      "physicsTag": "Max flex · Zero bounce · Hugs razor edges",
      "lore": "So gloriously floppy it drapes over a razor-thin envelope like a warm blanket."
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
      "name": "Molten Cheese Mochi",
      "shortName": "Cheese Mochi",
      "badge": "Super Grip",
      "unlockDesc": "Unlock at 18 Stars",
      "physicsTag": "0.96 sticky grip · Laughs at glossy bald domes",
      "lore": "Oozes natural cheddar velcro. Laughs in the face of polished marble and waxed scalps."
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
      "name": "Bouncy Beefball Skewer",
      "shortName": "Beefballs",
      "badge": "Pinball",
      "unlockDesc": "Unlock at 30 Stars",
      "physicsTag": "0.68 restitution · Built for bank-shot stunts",
      "lore": "Hand-pounded until it legally qualifies as a rubber superball. Pinball chaos unlocked."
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
      "name": "Extra-Long Chili Strip",
      "shortName": "Chili Strip",
      "badge": "Long Reach",
      "unlockDesc": "Unlock at 36 Stars",
      "physicsTag": "Extra-long span · Bridges wide gaps easily",
      "lore": "Glistening chili-oil ribbon that stretches across twin horns and narrow ledges with ease."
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
      "name": "Boss Empty Promise Pie",
      "shortName": "Empty Pie",
      "badge": "Air Glider",
      "unlockDesc": "Unlock at 44 Stars",
      "physicsTag": "0.58 low gravity · Catches every wind updraft",
      "lore": "Looks huge in Q4 slides, weighs literally nothing. Glides across wind tunnels like a kite."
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
      "name": "Ambition Salted Fish",
      "shortName": "Salted Fish",
      "badge": "Heavy Head",
      "unlockDesc": "Unlock at 74 Stars",
      "physicsTag": "Asymmetric weight · Chaotic front-heavy spin",
      "lore": "Silver-scaled dreamer with a heavy noggin and wildly unpredictable stunt rotations."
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
      "name": "Kung-Fu Flip-Flop",
      "shortName": "Flip-Flop",
      "badge": "Hooked Nose",
      "unlockDesc": "Unlock at 96 Stars",
      "physicsTag": "Stiff rubber sole · Curved toe hooks high rims",
      "lore": "Nobody remembers putting a sandal in the pan, yet its rubber grip is freakishly effective."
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
      "name": "Heirloom Cast-Iron Pan",
      "shortName": "Cast Iron",
      "unlockDesc": "Unlocked from start",
      "perkTag": "Balanced heat · Classic snap & grip",
      "lore": "Seasoned through a thousand midnight shifts. Predictable wrist feel with zero gimmicks.",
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
      "name": "Artisan Copper Skillet",
      "shortName": "Copper Pan",
      "unlockDesc": "Unlock at 20 Stars",
      "perkTag": "Golden zone +35% wider · Forgiving sear",
      "lore": "Even copper warmth stretches the golden sweet spot by 35% for calm, unhurried flips.",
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
      "name": "Street-Wok Cannon",
      "shortName": "Turbo Wok",
      "unlockDesc": "Unlock at 48 Stars",
      "perkTag": "Launch +5% · Air-juggle window +50%",
      "lore": "Roaring alley wok with punchy lift and a 50% wider mid-air pan-juggle catch window.",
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
      "name": "Zero-Friction Maglev Pan",
      "shortName": "Maglev Pan",
      "unlockDesc": "Unlock at 80 Stars",
      "perkTag": "Silky backslide · Gentle idle centering",
      "lore": "Ultra-slick 0.16 glide for effortless backslides, with gentle idle centering so long strips stay put.",
      "goldenExpand": 1.15,
      "juggleWindow": 1.25
    }
  ],
  "ACHIEVEMENTS": [
    {
      "id": "ach_first_clear",
      "name": "First Sizzle",
      "desc": "Clear Stage 1 Deadpan Mallard Debut",
      "badgeIcon": "star",
      "conditionType": "levels_cleared",
      "targetVal": 1,
      "roastTitle": "Alley Rookie"
    },
    {
      "id": "ach_ch1_clear",
      "name": "Alley Legend",
      "desc": "Clear all 12 levels in Chapter 1",
      "badgeIcon": "stove",
      "conditionType": "chapter_cleared",
      "targetVal": 1,
      "roastTitle": "Midnight Fry Boss"
    },
    {
      "id": "ach_ch2_clear",
      "name": "Cubicle Hero",
      "desc": "Clear all 12 levels in Chapter 2",
      "badgeIcon": "briefcase",
      "conditionType": "chapter_cleared",
      "targetVal": 2,
      "roastTitle": "Lunch Break MVP"
    },
    {
      "id": "ach_ch3_clear",
      "name": "Beast Whisperer",
      "desc": "Clear all 12 levels in Chapter 3",
      "badgeIcon": "duck",
      "conditionType": "chapter_cleared",
      "targetVal": 3,
      "roastTitle": "Duck Royalty"
    },
    {
      "id": "ach_ch4_clear",
      "name": "Rogue Curator",
      "desc": "Clear all 12 levels in Chapter 4",
      "badgeIcon": "frame",
      "conditionType": "chapter_cleared",
      "targetVal": 4,
      "roastTitle": "Gallery Legend"
    },
    {
      "id": "ach_ch5_clear",
      "name": "Orbital Grand Chef",
      "desc": "Clear Chapter 5 Galaxy Star Gate",
      "badgeIcon": "rocket",
      "conditionType": "chapter_cleared",
      "targetVal": 5,
      "roastTitle": "Three-Star Astronaut"
    },
    {
      "id": "ach_hell_first",
      "name": "Hello, Pain",
      "desc": "Clear your first Omega Hell trial",
      "badgeIcon": "skull",
      "conditionType": "hell_cleared",
      "targetVal": 1,
      "roastTitle": "Stubborn Genius"
    },
    {
      "id": "ach_hell_all",
      "name": "Zero-Tolerance God",
      "desc": "Clear all 12 Omega Hell trials",
      "badgeIcon": "crown",
      "conditionType": "hell_cleared",
      "targetVal": 12,
      "roastTitle": "Human Caliper"
    },
    {
      "id": "ach_one_shot_1",
      "name": "One-Flip Wonder",
      "desc": "Clear any level on the very first flip",
      "badgeIcon": "bolt",
      "conditionType": "one_shot_total",
      "targetVal": 1,
      "roastTitle": "Pure Instinct"
    },
    {
      "id": "ach_one_shot_15",
      "name": "Surgical Wrist",
      "desc": "Earn 15 single-flip clears",
      "badgeIcon": "bolt",
      "conditionType": "one_shot_total",
      "targetVal": 15,
      "roastTitle": "Guided Trajectory"
    },
    {
      "id": "ach_one_shot_40",
      "name": "Ballistic Savant",
      "desc": "Earn 40 single-flip clears",
      "badgeIcon": "bolt",
      "conditionType": "one_shot_total",
      "targetVal": 40,
      "roastTitle": "Living Protractor"
    },
    {
      "id": "ach_brick_master",
      "name": "Master Mason",
      "desc": "Thread the Stage 3 One-Brick Slot",
      "badgeIcon": "brick",
      "conditionType": "level_clear_id",
      "targetVal": 3,
      "roastTitle": "Brick Whisperer"
    },
    {
      "id": "ach_reverse_genius",
      "name": "Plot Twist Chef",
      "desc": "Conquer the Stage 4 Under-Pan Ladle",
      "badgeIcon": "spoon",
      "conditionType": "level_clear_id",
      "targetVal": 4,
      "roastTitle": "Reverse Genius"
    },
    {
      "id": "ach_stairs_brake",
      "name": "Stairway Brakes",
      "desc": "Stop cleanly on Stage 5 Oak Stairs",
      "badgeIcon": "stairs",
      "conditionType": "level_clear_id",
      "targetVal": 5,
      "roastTitle": "Anti-Lock Wrist"
    },
    {
      "id": "ach_envelope_edge",
      "name": "Paper Tightrope",
      "desc": "Balance on Stage 11 Razor Envelope",
      "badgeIcon": "mail",
      "conditionType": "level_clear_id",
      "targetVal": 11,
      "roastTitle": "Acrobat of Grease"
    },
    {
      "id": "ach_duck_crowned",
      "name": "Crowned the Duck",
      "desc": "Land squarely on Stage 1 Mallard Duck",
      "badgeIcon": "duck",
      "conditionType": "level_clear_id",
      "targetVal": 1,
      "roastTitle": "Viral Photographer"
    },
    {
      "id": "ach_crispy_10",
      "name": "Crispy Dart Pro",
      "desc": "Clear 10 levels in Crispy heat state",
      "badgeIcon": "flame",
      "conditionType": "crispy_clears",
      "targetVal": 10,
      "roastTitle": "Sear Specialist"
    },
    {
      "id": "ach_tender_10",
      "name": "Tender Drape Artist",
      "desc": "Clear 10 levels in Tender heat state",
      "badgeIcon": "heart",
      "conditionType": "tender_clears",
      "targetVal": 10,
      "roastTitle": "Soft Landing Pro"
    },
    {
      "id": "ach_golden_10",
      "name": "Maillard Devotee",
      "desc": "Clear 10 levels in Golden heat state",
      "badgeIcon": "sparkle",
      "conditionType": "golden_clears",
      "targetVal": 10,
      "roastTitle": "Golden Perfection"
    },
    {
      "id": "ach_burn_1",
      "name": "Charcoal Debut",
      "desc": "Burn an item to crisp embers in the pan",
      "badgeIcon": "smoke",
      "conditionType": "burnt_total",
      "targetVal": 1,
      "roastTitle": "Smoke Alarm Fan"
    },
    {
      "id": "ach_burn_20",
      "name": "Charcoal Baron",
      "desc": "Incinerate 20 items in the skillet",
      "badgeIcon": "smoke",
      "conditionType": "burnt_total",
      "targetVal": 20,
      "roastTitle": "Master of Ash"
    },
    {
      "id": "ach_near_miss_1",
      "name": "Millimeter Pain",
      "desc": "Trigger your first slow-mo near-miss caliper",
      "badgeIcon": "ruler",
      "conditionType": "near_miss_total",
      "targetVal": 1,
      "roastTitle": "Almost Famous"
    },
    {
      "id": "ach_near_miss_25",
      "name": "Heartbreak Collector",
      "desc": "Trigger 25 slow-mo near-miss moments",
      "badgeIcon": "ruler",
      "conditionType": "near_miss_total",
      "targetVal": 25,
      "roastTitle": "0.1mm Philosopher"
    },
    {
      "id": "ach_meltdown_49",
      "name": "Only Four Tries",
      "desc": "Push the denial counter past 4.99 attempts",
      "badgeIcon": "clock",
      "conditionType": "max_attempts_single",
      "targetVal": 14,
      "roastTitle": "Decimal Denialist"
    },
    {
      "id": "ach_bonk_living_10",
      "name": "Serial Bonker",
      "desc": "Bonk living targets 10 times with snacks",
      "badgeIcon": "bonk",
      "conditionType": "living_bonks",
      "targetVal": 10,
      "roastTitle": "Soft-Body Menace"
    },
    {
      "id": "ach_cactus_5",
      "name": "Accidental Kebab",
      "desc": "Get popped by hazards 5 times",
      "badgeIcon": "cactus",
      "conditionType": "hazard_pops",
      "targetVal": 5,
      "roastTitle": "Skewer Enthusiast"
    },
    {
      "id": "ach_items_4",
      "name": "Pantry Explorer",
      "desc": "Unlock 4 playable ingredients",
      "badgeIcon": "box",
      "conditionType": "items_unlocked",
      "targetVal": 4,
      "roastTitle": "Fridge Raider"
    },
    {
      "id": "ach_items_all",
      "name": "Flip Anything",
      "desc": "Collect all 8 absurd playable items",
      "badgeIcon": "box",
      "conditionType": "items_unlocked",
      "targetVal": 8,
      "roastTitle": "Flip-Flop Gourmet"
    },
    {
      "id": "ach_pans_all",
      "name": "Skillet Collector",
      "desc": "Unlock all 4 signature pans",
      "badgeIcon": "pan",
      "conditionType": "pans_unlocked",
      "targetVal": 4,
      "roastTitle": "Iron Maestro"
    },
    {
      "id": "ach_stars_50",
      "name": "Fifty-Star Chef",
      "desc": "Collect 50 total stars across chapters",
      "badgeIcon": "star",
      "conditionType": "total_stars",
      "targetVal": 50,
      "roastTitle": "Neighborhood Icon"
    },
    {
      "id": "ach_stars_120",
      "name": "Starlight Kitchen",
      "desc": "Collect 120 total stars",
      "badgeIcon": "star",
      "conditionType": "total_stars",
      "targetVal": 120,
      "roastTitle": "Culinary Royalty"
    },
    {
      "id": "ach_stars_200",
      "name": "Two Hundred Stars",
      "desc": "Collect 200+ stars across the entire game",
      "badgeIcon": "crown",
      "conditionType": "total_stars",
      "targetVal": 200,
      "roastTitle": "Untouchable Master"
    },
    {
      "id": "ach_daily_1",
      "name": "Daily Challenger",
      "desc": "Complete a Daily Worldwide Sync run",
      "badgeIcon": "calendar",
      "conditionType": "daily_cleared",
      "targetVal": 1,
      "roastTitle": "Global Regular"
    },
    {
      "id": "ach_duel_1",
      "name": "Chore Dodger",
      "desc": "Win a 2P Tabletop or Online 1v1 duel",
      "badgeIcon": "swords",
      "conditionType": "duel_wins",
      "targetVal": 1,
      "roastTitle": "Dish-Duty Exempt"
    },
    {
      "id": "ach_endless_10",
      "name": "Ten-Streak Sizzle",
      "desc": "Reach a 10-clear streak in Endless mode",
      "badgeIcon": "infinity",
      "conditionType": "endless_best",
      "targetVal": 10,
      "roastTitle": "Iron Wrist"
    },
    {
      "id": "ach_iceberg_all",
      "name": "Secret Archivist",
      "desc": "Discover all 6 hidden Iceberg diary entries",
      "badgeIcon": "book",
      "conditionType": "secrets_found",
      "targetVal": 6,
      "roastTitle": "Chef Confidant"
    }
  ],
  "CHAPTER_STORIES": [
    {
      "chapterId": "ch1",
      "mood": "warm_alley",
      "actLabel": "Act I · Midnight Alley",
      "title": "Fired for Caring Too Much",
      "introLines": [
        "A-Qiang got tossed from a fancy Michelin line for spending twenty minutes aligning one garnish to zero-millimeter tolerance.",
        "At 11 PM in a rain-slicked alley, he lights a rusted cast-iron skillet to cook his last batch of sausages and discovers a bizarre gift."
      ],
      "clearLines": [
        "Half the neighborhood follows the garlic smoke, and even the garage golden retriever nails a snout balance.",
        "Before dawn, an urgent order pings from the overtime office tower downtown."
      ]
    },
    {
      "chapterId": "ch2",
      "mood": "office_glow",
      "actLabel": "Act II · Cubicle Chaos",
      "title": "2 AM Airborne Catering",
      "introLines": [
        "The elevators are dead, slide decks are on revision eighteen, and morale has flatlined across floor fourteen.",
        "A-Qiang plants his skillet in the breakroom and starts launching sizzling comfort across partitions and desk cacti."
      ],
      "clearLines": [
        "Even the glossy-headed VP cracks a smile and cancels the 8 AM stand-up.",
        "Walking home through the sunrise park, A-Qiang finds an even weirder audience waiting."
      ]
    },
    {
      "chapterId": "ch3",
      "mood": "park_sunlight",
      "actLabel": "Act III · Morning Park",
      "title": "Everyone Wants a Hat Made of Pork",
      "introLines": [
        "A midnight snap of Stage 1's sausage-crowned mallard broke the internet overnight, and everyone wants to see this skillet in person.",
        "Now the sunrise park packs a weirder crowd: a bouncy tabby belly, a grandpa with gale-force sneezes, and a hippo yawning like a garage door."
      ],
      "clearLines": [
        "Even the park regulars cheer when an impossible arc lands. Great cooking is just a warm laugh shared across the counter.",
        "By dinner, a gilded invitation from a rogue museum curator slides under A-Qiang's door."
      ]
    },
    {
      "chapterId": "ch4",
      "mood": "louvre_velvet",
      "actLabel": "Act IV · Rogue Gallery",
      "title": "Grease Meets Three Hundred Years of Marble",
      "introLines": [
        "Velvet ropes hush the room as A-Qiang plugs in a single camp burner beneath classical spotlights.",
        "Sitting dead center in row one is the ruthless chef who fired him, waiting for a disaster."
      ],
      "clearLines": [
        "When the golden sausage threads both orbiting shields onto the gilded centerpiece, his old boss stands up and applauds.",
        "Before the curtain falls, an orbital uplink pings: astronauts want real street food in zero gravity."
      ]
    },
    {
      "chapterId": "ch5",
      "mood": "space_aurora",
      "actLabel": "Act V · Zero-G Kitchen",
      "title": "A Love Letter to 11 PM",
      "introLines": [
        "Four hundred kilometers above Earth, gravity will not rescue a rushed flip. Every arc asks for calm patience.",
        "A-Qiang ties on his faded alley apron one more time: let orbit smell real street-corner warmth."
      ],
      "clearLines": [
        "As the golden link glides cleanly through the Zero-Gap Star Gate, the station erupts in cheers.",
        "Looking back at the blue Earth, A-Qiang finally forgives himself: landing hot joy on a rough night was the real three-star craft all along."
      ]
    },
    {
      "chapterId": "ch6_hell",
      "mood": "hell_obsidian",
      "actLabel": "Bonus Act · Forbidden Archive",
      "title": "Twelve Cursed Blueprints",
      "introLines": [
        "Hidden beneath the kitchen floor sit twelve unhinged blueprints scribbled during A-Qiang's most sleep-deprived week.",
        "No cozy grace margins here. Only pure millimeter pride."
      ],
      "clearLines": [
        "You actually conquered all twelve Omega Hell trials. A-Qiang bows and hands you the golden calipers."
      ]
    }
  ],
  "ICEBERG_SECRETS": [
    {
      "id": "sec_burnt_charcoal",
      "code": "LOG-01",
      "triggerType": "burn_streak_3",
      "title": "Notes on Honest Char",
      "triggerHint": "Burn 3 items to charcoal in a single stage",
      "diaryEntry": "Night 17: Fine dining calls char a mistake. The midnight street sweeper smiled and said the crispy burnt edge is the best bite.",
      "rewardTitle": "Charcoal Poet",
      "clue": "Forget to flip when smoke curls up… curiosity pays."
    },
    {
      "id": "sec_bonk_duck",
      "code": "LOG-02",
      "triggerType": "bonk_duck_5",
      "title": "The Mallard Secret",
      "triggerHint": "Bonk the Stage 1 Mallard 5 times before crowning it",
      "diaryEntry": "Night 42: That duck remembers me. The evening I got fired, he waddled over and dropped half a baguette by my shoe. Today he wears the crown.",
      "rewardTitle": "Duck Confidant",
      "clue": "The Stage 1 mallard seems oddly patient with taps."
    },
    {
      "id": "sec_reverse_genius",
      "code": "LOG-03",
      "triggerType": "clear_4_oneshot",
      "title": "The Art of Stepping Back",
      "triggerHint": "Clear Stage 4 Reverse Ladle in a single attempt",
      "diaryEntry": "Night 63: Sometimes charging forward hits a wall. Tilt back half an inch and the right wooden spoon has been waiting underneath all along.",
      "rewardTitle": "Backslide Sage",
      "clue": "Trust the wooden spoon behind your wrist in one try."
    },
    {
      "id": "sec_01mm_heartbreak",
      "code": "LOG-04",
      "triggerType": "near_miss_03mm",
      "title": "Ode to 0.3 Millimeters",
      "triggerHint": "Trigger a slow-mo near-miss of 0.3mm or closer",
      "diaryEntry": "Night 88: Missing by 0.3mm hurts like stubbing a toe. Yet without that heartbreak, the next clean landing would never feel like thunder.",
      "rewardTitle": "Caliper Romantic",
      "clue": "When the calipers gasp closest, heartbreak logs itself."
    },
    {
      "id": "sec_mochi_boss",
      "code": "LOG-05",
      "triggerType": "mochi_on_boss",
      "title": "The Stairwell Voice Note",
      "triggerHint": "Clear Stage 14 or 68 Bald Boss using Cheese Mochi",
      "diaryEntry": "Night 104: Caught the scary glossy-headed VP recording a bedtime story in the stairwell at 2 AM. That warm cheese mochi is on the house.",
      "rewardTitle": "Secret Softie",
      "clue": "Word is a mirror-shiny dome softens for warm sweets."
    },
    {
      "id": "sec_space_epilogue",
      "code": "LOG-06",
      "triggerType": "clear_60_golden_sausage",
      "title": "Note to Anyone Awake Late",
      "triggerHint": "Clear Stage 60 with Classic Link in Golden heat",
      "diaryEntry": "Final Entry: If today felt rough, make yourself something warm. Even when the world grades you to the millimeter, you still deserve the spotlight.",
      "rewardTitle": "Spotlight Keeper",
      "clue": "Bring your first link, seared warm gold, to the Gate."
    }
  ],
  "MELTDOWN_QUIPS": [
    {
      "minAttempt": 1,
      "displayText": "Try #1",
      "quip": "Warm-up wrist. Easy."
    },
    {
      "minAttempt": 2,
      "displayText": "Try #2",
      "quip": "First one was a breeze check."
    },
    {
      "minAttempt": 3,
      "displayText": "Try #3",
      "quip": "Dialing in the parabola..."
    },
    {
      "minAttempt": 4,
      "displayText": "Try #4",
      "quip": "Okay THIS is the one."
    },
    {
      "minAttempt": 5,
      "displayText": "Try #4.1",
      "quip": "Legally still attempt four."
    },
    {
      "minAttempt": 6,
      "displayText": "Try #4.2",
      "quip": "Skillet felt weird. Not my fault."
    },
    {
      "minAttempt": 7,
      "displayText": "Try #4.5",
      "quip": "Missed by half a garlic clove!"
    },
    {
      "minAttempt": 9,
      "displayText": "Try #4.8",
      "quip": "Refusing to acknowledge five."
    },
    {
      "minAttempt": 11,
      "displayText": "Try #4.9",
      "quip": "Deep breath. Unbothered."
    },
    {
      "minAttempt": 14,
      "displayText": "Try #4.99",
      "quip": "Math professors hate this counter."
    },
    {
      "minAttempt": 18,
      "displayText": "Try #4.999",
      "quip": "I swear I only tried four times!"
    },
    {
      "minAttempt": 24,
      "displayText": "Try #4.9999",
      "quip": "Asymptotically approaching five."
    }
  ],
  "MICHELIN_ROASTS": {
    "ZeroGap": [
      "Digital calipers just folded up and retired in shame.",
      "Three Michelin inspectors weeping openly beside the alley dumpster.",
      "Louvre security already ordered velvet ropes for your frying pan.",
      "That trajectory belongs behind bulletproof glass in Paris.",
      "Not even a stray oil bubble dared move after that landing.",
      "Physics professors are nervously rewriting chapter four right now.",
      "Save this clip and play it loud at Thanksgiving dinner.",
      "Dead-center silence. That was legitimately terrifying wrist control."
    ],
    "S": [
      "Your old Michelin chef just quietly left the group chat.",
      "So clean the spatula did not even break a sweat.",
      "That arc earns free extra cilantro at every night market in town.",
      "Dropped like a postcard from someone who never misses.",
      "You caught the exact split second the crust sang. Respect.",
      "Zero panic in the elbow. That looked suspiciously rehearsed.",
      "Even the snootiest food critic just loosened his collar.",
      "Hanging that clip straight on the kitchen fridge."
    ],
    "A": [
      "Tiny mid-air wobble that we will call artistic flair.",
      "Stray alley cats literally paused mid-meow to watch that drop.",
      "Half a garlic clove shy of myth. Run it back for gold.",
      "Respectable wrist work! Dinner arrived hot and unbothered.",
      "Landed sideways with enough confidence to fool the judges.",
      "You fought gravity to a standstill and won the tiebreak.",
      "Good enough to brag about before your coffee even cools.",
      "Smooth landing, honest grease, solid bragging rights."
    ],
    "B": [
      "The sausage is mildly dizzy, yet proud of the finish.",
      "That bounce gave three kitchen appliances a minor heart attack.",
      "Ugly style points still count on the final receipt.",
      "You basically bullied gravity until it let you pass.",
      "Came in hot like someone sprinting for the last subway door.",
      "A bit sideways, totally edible. Let us call it rustic.",
      "Half a second more heat and you would have owned that rim.",
      "Survived purely on stubborn luck and decent skillet reflexes."
    ],
    "C": [
      "Counter hit 4.99 tries, yet stubbornness conquered gravity!",
      "Awarded three honorary stars for refusing to close the tab.",
      "The cast iron begged for mercy, then suddenly delivered.",
      "Crop out the attempt count and nobody on earth will ever know.",
      "Gravity won twelve rounds in a row. You only needed one.",
      "Pure emotional grit masquerading as precision cooking.",
      "Your wrist earned an ice pack and a tiny paper trophy.",
      "Nobody said masterpieces have to happen on the first try."
    ]
  },
  "ITEM_ROAST_QUIPS": {
    "sausage": "Classic Link brags: Golden casing, zero regrets.",
    "bacon": "Smoked Bacon sighs: Just let me nap across this razor edge.",
    "mochi": "Cheese Mochi grins: Good luck prying me off anything ever.",
    "beefball": "Beefballs pant: One bounce away from leaving the zip code!",
    "latiao": "Chili Strip flexes: Being absurdly long solves most arguments.",
    "boss_pie": "Empty Pie whispers: Zero filling, maximum corporate aerodynamics.",
    "salted_fish": "Salted Fish smirks: Finally flipped better than last week.",
    "flipflop": "Flip-Flop stays silent: Still unclear how footwear entered this kitchen."
  },
  "CHORE_VERDICTS": [
    {
      "id": "dishes",
      "label": "Wash Dishes 3 Days",
      "stamp": "DISH DUTY x3 DAYS"
    },
    {
      "id": "massage",
      "label": "5-Min Shoulder Rub + Praise",
      "stamp": "CHEF PRAISE & RUB"
    },
    {
      "id": "praise",
      "label": "60s Sincere Compliments",
      "stamp": "60s PURE PRAISE"
    },
    {
      "id": "parcel",
      "label": "Fetch All Packages",
      "stamp": "PACKAGE RUNNER"
    },
    {
      "id": "duckwalk",
      "label": "3-Step Mallard Walk",
      "stamp": "MALLARD WALK"
    },
    {
      "id": "water",
      "label": "Refill Water 3 Days",
      "stamp": "HYDRATION BUTLER"
    },
    {
      "id": "applause",
      "label": "10s Standing Ovation",
      "stamp": "STANDING OVATION"
    },
    {
      "id": "portrait",
      "label": "Draw Chef Portrait",
      "stamp": "CHEF PORTRAIT"
    }
  ],
  "ONLINE_EMOTES": [
    {
      "id": "sizzle",
      "icon": "flame",
      "label": "Easy!"
    },
    {
      "id": "sweat",
      "icon": "sweat",
      "label": "Shaky?"
    },
    {
      "id": "duck",
      "icon": "duck",
      "label": "Quack?"
    },
    {
      "id": "caliper",
      "icon": "ruler",
      "label": "0.1mm!"
    },
    {
      "id": "clap",
      "icon": "clap",
      "label": "Clean!"
    },
    {
      "id": "charcoal",
      "icon": "wind",
      "label": "Burnt!"
    }
  ],
  "PRESET_NICKNAMES": [
    "ZeroGapChef",
    "IronSkillet",
    "DuckCrowned",
    "CaliperKing",
    "AlleyFlip",
    "CrispyLink"
  ],
  "STRINGS": {
    "appTitle": "Sausage Zero Tolerance",
    "appShort": "Zero-Gap Sausage",
    "tagline": "Hold to Charge · Release to Flip · Millimeter Precision",
    "versionLabel": "Version",
    "menu": {
      "playBtn": "Fire Up Skillet",
      "continueBtn": "Continue Stage {n}",
      "chaptersBtn": "72 Stages",
      "dailyBtn": "Daily Worldwide",
      "endlessBtn": "Endless Streak",
      "duelBtn": "2P / Online Duel",
      "kitchenBtn": "Items & Pans",
      "achievementsBtn": "36 Trophies",
      "diaryBtn": "Chef Diary",
      "settingsBtn": "Settings"
    },
    "hud": {
      "levelFmt": "Stage {code}",
      "starsFmt": "{n}★",
      "heatTender": "Tender · Soft Drape",
      "heatGolden": "Golden · High Grip",
      "heatCrispy": "Crispy · Dart Straight",
      "heatBurnt": "CHARCOAL POP!",
      "settleLabel": "HOLD IT!",
      "holdTip": "Hold to charge · Release to flip · Tap light for backslide",
      "feedTip": "Tap to whip the skillet!",
      "nearMissFmt": "{mm}mm OFF!",
      "retryBtn": "Reset",
      "backBtn": "Map",
      "switchItemBtn": "Swap",
      "hintBtn": "Chef Tip",
      "muteOn": "Audio On",
      "muteOff": "Muted",
      "parGoalFmt": "Flips≤{par}"
    },
    "victory": {
      "title": "ZERO-GAP LANDING!",
      "museumTag": "Midnight Louvre Collection · Exhibit Plaque",
      "gradeLabel": "Michelin Grade",
      "attemptsLabel": "Attempts",
      "heatLabel": "Finish Heat",
      "star1": "Clean Landing",
      "star2": "Within Par Flips",
      "star3": "Chef Trick Cleared",
      "nextBtn": "Next Stage →",
      "replayBtn": "Chase 3 Stars",
      "posterBtn": "Louvre Exhibit Card",
      "shareBtn": "Share Card",
      "commentBtn": "Post Scorecard"
    },
    "poster": {
      "brand": "Sausage Zero Tolerance · Chef Studio",
      "plaquePrefix": "Exhibit No.",
      "dailyStampFmt": "Daily Worldwide Sync · {day} (UTC+8)",
      "saveHint": "Save your framed exhibit card and dare friends to beat your wrist!",
      "saveBtn": "Save Exhibit Card",
      "closeBtn": "Close"
    },
    "modes": {
      "dailyTitle": "Daily Worldwide Sync (UTC+8)",
      "dailySub": "Same 5 stages worldwide every day. Zero passcodes needed to compare runs!",
      "dailyStartBtn": "Play Today's 5 Stages →",
      "dailyRoundFmt": "Daily Stage {i}/5",
      "endlessTitle": "Endless Zero-Gap Run",
      "endlessSub": "Random high-wire stages with 3 Chef Hearts. How long can your streak live?",
      "endlessStartBtn": "Start Endless Run →",
      "endlessStreakFmt": "Current Streak: {n}",
      "duelTitle": "2P Kitchen Duel · Fun Chore Stakes",
      "duelSub": "Best of 3! Loser takes a friendly chore dare.",
      "tabLocalFace": "Tabletop 2P",
      "tabLocalRelay": "Pass & Flip",
      "tabOnline": "Online 1v1",
      "choreLabel": "Pick Fun Chore Stake (Printed on Plaque)",
      "nickLabel": "Pick Your Chef Callsign",
      "p1Name": "Red Skillet",
      "p2Name": "Blue Skillet",
      "startDuelBtn": "Start Kitchen Duel!",
      "onlineQuickBtn": "3s Quick Match",
      "onlineCreateBtn": "Create 4-Char Room",
      "onlineJoinBtn": "Join Room Code",
      "onlineOfflineTip": "Offline sandbox active: enjoy Daily Worldwide Sync & Tabletop 2P right here!",
      "roomCodeLabel": "Room Code",
      "waitingRival": "Waiting for rival chef...",
      "rematchBtn": "Run It Back"
    },
    "collection": {
      "title": "A-Qiang's Pantry · Items & Skillets",
      "itemsTab": "8 Playable Items",
      "pansTab": "4 Signature Pans",
      "equipped": "Equipped",
      "equipBtn": "Use This",
      "lockedFmt": "Needs {n}★",
      "statFlex": "Flex",
      "statGrip": "Grip",
      "statBounce": "Bounce",
      "statLen": "Length"
    },
    "achievements": {
      "title": "Chef Trophy Wall (36)",
      "unlockedFmt": "Unlocked {done} / {total}",
      "lockedHint": "Locked · Keep flipping to uncover"
    },
    "diary": {
      "title": "Chef A-Qiang's Diary & Secrets",
      "storyTab": "5-Act Story",
      "icebergTab": "6 Secret Logs",
      "lockedDiary": "Undiscovered · Clue: {hint}"
    },
    "settings": {
      "title": "Kitchen Settings",
      "soundLabel": "Music & Sizzle Audio",
      "hapticsLabel": "Haptic Feedback",
      "reduceMotionLabel": "Reduced Camera Motion",
      "tutorialBtn": "Replay Quick Tips",
      "resetProgressBtn": "Reset Local Save",
      "resetConfirm": "Clear all stars and unlocks? Tap again to confirm",
      "versionEntry": "Version & Updates",
      "checkUpdateBtn": "Check for Updates",
      "upToDate": "You are running the latest version (Offline Ready)",
      "offlineChecked": "Managed offline build · Updates arrive automatically via host platform"
    },
    "updateDialog": {
      "title": "New Version v{ver} Ready",
      "subtitle": "Fresh polish and crisp physics tweaks are live in the kitchen!",
      "notesHeading": "What's New",
      "updateNowBtn": "Update Now",
      "laterBtn": "Later",
      "skipBtn": "Skip Version",
      "currentBadge": "Installed v{ver}"
    },
    "tutorials": [
      "Hold anywhere to charge the skillet down, then release to flip your sausage skyward!",
      "Watch the heat! Tender drapes thin edges, Golden grips slick domes, Crispy spears brick gaps!",
      "Spotted a target under the handle? Tap gently to slide backward off the pan heel!"
    ],
    "misc": {
      "unlockChapterFmt": "Earn {n}★ or clear previous chapter to unlock",
      "chapterUnlocked": "Unlocked",
      "toastBurnt": "Charcoal pop! Fresh sausage incoming",
      "toastHazard": "Skewered! Steer clear of spikes and blades",
      "toastSecretFound": "Hidden Diary Found: \"{title}\"!",
      "toastAchUnlocked": "Trophy Unlocked: {name}!",
      "close": "Close",
      "confirm": "OK",
      "cancel": "Cancel"
    }
  },
  "ENDLESS_PERKS": [
    {
      "id": "wax_grip",
      "name": "Waxed Rim Grip",
      "desc": "Adds +0.08 surface grip for slick edges",
      "badge": "GRIP+",
      "mod": {
        "frictionAdd": 0.08
      }
    },
    {
      "id": "golden_expand",
      "name": "Wide Golden Window",
      "desc": "Stretches the golden sear sweet spot by 40%",
      "badge": "GOLD+",
      "mod": {
        "goldenExpand": 1.4
      }
    },
    {
      "id": "near_miss_shield",
      "name": "Near-Miss Halo",
      "desc": "Hairline misses spare your Chef Heart",
      "badge": "SHIELD",
      "mod": {
        "shieldNearMiss": true
      }
    },
    {
      "id": "mom_soup",
      "name": "Mom's Hot Broth",
      "desc": "Restores 1 Chef Heart right on the spot",
      "badge": "+HEART",
      "mod": {
        "healHeart": 1
      }
    },
    {
      "id": "wind_baffle",
      "name": "Hood Wind Baffle",
      "desc": "Cuts all crosswind and headwind to 55%",
      "badge": "CALM",
      "mod": {
        "windScale": 0.55
      }
    },
    {
      "id": "chaos_double",
      "name": "Wild Pantry x2",
      "desc": "Random quirky item each round for 2x streak",
      "badge": "2x PTS",
      "mod": {
        "bonusMult": 2,
        "forceRandomItem": true
      }
    },
    {
      "id": "steady_rim",
      "name": "Heavy Iron Rim",
      "desc": "+0.05 grip plus a 20% wider golden window",
      "badge": "STEADY",
      "mod": {
        "frictionAdd": 0.05,
        "goldenExpand": 1.2
      }
    },
    {
      "id": "window_crack",
      "name": "Half-Shut Window",
      "desc": "Wind drops to 72% and restores 1 Chef Heart",
      "badge": "MIX",
      "mod": {
        "windScale": 0.72,
        "healHeart": 1
      }
    }
  ],
  "DAILY_MUTATORS": [
    {
      "id": "breeze_sear",
      "name": "Gentle Breeze Fry",
      "desc": "Light tailwind carries your arc a touch further",
      "gravityMul": 1,
      "windAdd": 0.25,
      "forceHeat": null
    },
    {
      "id": "space_half_g",
      "name": "Half-G Orbit Day",
      "desc": "0.78x gravity turns every stage into a long float",
      "gravityMul": 0.78,
      "windAdd": 0,
      "forceHeat": null
    },
    {
      "id": "crispy_needle",
      "name": "Crispy Needle Day",
      "desc": "Locked to crispy sear for razor-straight spears",
      "gravityMul": 1,
      "windAdd": 0,
      "forceHeat": "crispy"
    },
    {
      "id": "backhand_soft",
      "name": "Soft-Wrist Dare",
      "desc": "Tender drape physics with a faint headwind",
      "gravityMul": 0.94,
      "windAdd": -0.2,
      "forceHeat": "tender"
    },
    {
      "id": "golden_feast",
      "name": "Golden Grip Rush",
      "desc": "Locked golden grip for satisfying high-rim sticks",
      "gravityMul": 1.04,
      "windAdd": 0.15,
      "forceHeat": "golden"
    },
    {
      "id": "alley_headwind",
      "name": "Alley Headwind",
      "desc": "Cool night breeze pushes back; charge slightly more",
      "gravityMul": 1,
      "windAdd": -0.35,
      "forceHeat": null
    },
    {
      "id": "classic_iron",
      "name": "Pure Cast-Iron Day",
      "desc": "Zero modifiers. Pure wrist precision worldwide",
      "gravityMul": 1,
      "windAdd": 0,
      "forceHeat": null
    }
  ],
  "POSTER_FRAMES": [
    {
      "id": "classic_gilt",
      "starsNeeded": 0,
      "name": "Classic Gilt",
      "desc": "Signature midnight gallery warm gold frame",
      "outer": "#6B421A",
      "inner": "#E5B95C",
      "plaqueBg": "#FFF4DA",
      "textCol": "#2B1609"
    },
    {
      "id": "obsidian_noir",
      "starsNeeded": 120,
      "name": "Midnight Noir",
      "desc": "Unlock at 120 Stars · Obsidian & brushed brass",
      "outer": "#181412",
      "inner": "#D8AD58",
      "plaqueBg": "#231D18",
      "textCol": "#F7E7C4"
    },
    {
      "id": "imperial_jade",
      "starsNeeded": 150,
      "name": "Imperial Jade",
      "desc": "Unlock at 150 Stars · Carved jade gallery trim",
      "outer": "#143D32",
      "inner": "#56B894",
      "plaqueBg": "#EFFAF5",
      "textCol": "#133128"
    },
    {
      "id": "michelin_platinum",
      "starsNeeded": 216,
      "name": "Zero-Gap Platinum",
      "desc": "Unlock at 216 Stars · Grandmaster brushed steel",
      "outer": "#2D3440",
      "inner": "#DCE4EE",
      "plaqueBg": "#F6F8FB",
      "textCol": "#1E2530"
    }
  ],
  "LAB_BOUNTIES": [
    {
      "id": "lb_01",
      "name": "Low-G Flip-Flop Wire",
      "desc": "Drape a Flip-Flop on the wax envelope at 0.58G",
      "levelId": 11,
      "itemId": "flipflop",
      "panId": "iron",
      "gravity": 0.58,
      "wind": 0,
      "lockHeat": "tender"
    },
    {
      "id": "lb_02",
      "name": "Empty Pie Brick Shot",
      "desc": "Glide an Empty Pie into the Stage 3 brick slot",
      "levelId": 3,
      "itemId": "boss_pie",
      "panId": "wok",
      "gravity": 0.85,
      "wind": 0.45,
      "lockHeat": "crispy"
    },
    {
      "id": "lb_03",
      "name": "Maglev Chili Backslide",
      "desc": "Slide a Chili Strip backwards off the Maglev pan",
      "levelId": 4,
      "itemId": "latiao",
      "panId": "maglev",
      "gravity": 1,
      "wind": 0,
      "lockHeat": "tender"
    },
    {
      "id": "lb_04",
      "name": "Copper Fish Coronation",
      "desc": "Crown the Stage 1 mallard with a Salted Fish",
      "levelId": 1,
      "itemId": "salted_fish",
      "panId": "copper",
      "gravity": 1,
      "wind": 0.3,
      "lockHeat": "golden"
    },
    {
      "id": "lb_05",
      "name": "Heavy-G Mochi Crown",
      "desc": "Stick Cheese Mochi on the boss dome at 1.25G",
      "levelId": 14,
      "itemId": "mochi",
      "panId": "copper",
      "gravity": 1.25,
      "wind": -0.25,
      "lockHeat": "golden"
    },
    {
      "id": "lb_06",
      "name": "Beefball Double Needle",
      "desc": "Bank Beefballs straight through Stage 61 bricks",
      "levelId": 61,
      "itemId": "beefball",
      "panId": "wok",
      "gravity": 1,
      "wind": 0.2,
      "lockHeat": "crispy"
    },
    {
      "id": "lb_07",
      "name": "Headwind Bacon Smile",
      "desc": "Drape Smoked Bacon atop the Mona frame in wind",
      "levelId": 39,
      "itemId": "bacon",
      "panId": "copper",
      "gravity": 0.9,
      "wind": -0.45,
      "lockHeat": "tender"
    },
    {
      "id": "lb_08",
      "name": "Glider Pie Cactus Drop",
      "desc": "Float an Empty Pie safely between twin cacti",
      "levelId": 66,
      "itemId": "boss_pie",
      "panId": "iron",
      "gravity": 0.72,
      "wind": 0.15,
      "lockHeat": "golden"
    },
    {
      "id": "lb_09",
      "name": "Chili Bridge on Giraffe",
      "desc": "Span the giraffe horns with a Turbo Wok Chili",
      "levelId": 34,
      "itemId": "latiao",
      "panId": "wok",
      "gravity": 0.95,
      "wind": 0.3,
      "lockHeat": "golden"
    },
    {
      "id": "lb_10",
      "name": "Maglev Airlock Sandal",
      "desc": "Slip a Flip-Flop inside the spinning airlock",
      "levelId": 51,
      "itemId": "flipflop",
      "panId": "maglev",
      "gravity": 0.5,
      "wind": 0,
      "lockHeat": null
    },
    {
      "id": "lb_11",
      "name": "Orbital Fish Solar Slot",
      "desc": "Thread a crispy Salted Fish into Stage 53",
      "levelId": 53,
      "itemId": "salted_fish",
      "panId": "copper",
      "gravity": 0.5,
      "wind": -0.2,
      "lockHeat": "crispy"
    },
    {
      "id": "lb_12",
      "name": "Twin-Ladle Bacon Drift",
      "desc": "Reverse-park Smoked Bacon in the double ladle",
      "levelId": 63,
      "itemId": "bacon",
      "panId": "maglev",
      "gravity": 1,
      "wind": 0,
      "lockHeat": "tender"
    },
    {
      "id": "lb_13",
      "name": "Beefball Gale Stairs",
      "desc": "Climb the gale stairs against -0.5 headwind",
      "levelId": 62,
      "itemId": "beefball",
      "panId": "wok",
      "gravity": 0.95,
      "wind": -0.5,
      "lockHeat": null
    },
    {
      "id": "lb_14",
      "name": "Chrome Dome Sandal",
      "desc": "Land a Flip-Flop on the moving 0.08 wax dome",
      "levelId": 68,
      "itemId": "flipflop",
      "panId": "copper",
      "gravity": 1.05,
      "wind": 0,
      "lockHeat": "golden"
    },
    {
      "id": "lb_15",
      "name": "Purist Sanctuary Clear",
      "desc": "Clear Stage 72 on classic Cast Iron, zero wind",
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
      "name": "3-Day Hearth Stamp",
      "desc": "Clear 3 Daily Worldwide runs in a row"
    },
    {
      "days": 7,
      "id": "stamp_7",
      "name": "7-Day Skillet Stamp",
      "desc": "7 consecutive days of razor-sharp morning flips"
    },
    {
      "days": 14,
      "id": "stamp_14",
      "name": "14-Day Golden Stamp",
      "desc": "Two full weeks on the alley griddle clock"
    },
    {
      "days": 30,
      "id": "stamp_30",
      "name": "30-Day Zero-Gap Seal",
      "desc": "A full month of flawless midnight mastery"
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
