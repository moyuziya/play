/* Viral Piano Rush v8.0 Studio & 40-Hit Expansion (EN) - Pure ES5, ZERO Han characters, ZERO em-dashes
 * Appends +24 Harmonically Verified Iconic Global Viral Piano Hooks (16 -> 40 Total Songs, 120 Charts / 360 Stars!)
 * Shares identical PIANO_STUDIO registry (5 Timbres, 4 Live Concert Stages, 20 Bounties, Medley Marathon)!
 */
(function (global) {
  'use strict';

  var SONGS = global.PIANO_SONGS;
  if (!SONGS) return;

  var NOTE_TO_MIDI = {
    'C4': 60, 'C#4': 61, 'Db4': 61, 'D4': 62, 'D#4': 63, 'Eb4': 63,
    'E4': 64, 'F4': 65, 'F#4': 66, 'Gb4': 66, 'G4': 67, 'G#4': 68, 'Ab4': 68,
    'A4': 69, 'A#4': 70, 'Bb4': 70, 'B4': 71,
    'C5': 72, 'C#5': 73, 'Db5': 73, 'D5': 74, 'D#5': 75, 'Eb5': 75, 'E5': 76,
    'C3': 48, 'C#3': 49, 'Db3': 49, 'D3': 50, 'Eb3': 51, 'E3': 52, 'F3': 53, 'F#3': 54, 'G3': 55, 'G#3': 56, 'A3': 57, 'Bb3': 58, 'B3': 59
  };
  function m(n) { return NOTE_TO_MIDI[n] || 60; }
  function seq(items) {
    var out = [], t = 0;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it[0] === 'R') { t += it[1]; continue; }
      var bt = Math.round(t * 1000) / 1000;
      if (Array.isArray(it[0])) {
        for (var ci = 0; ci < it[0].length; ci++) {
          out.push({ midi: m(it[0][ci]), beat: bt, dur: it[1] });
        }
      } else {
        out.push({ midi: m(it[0]), beat: bt, dur: it[1] });
      }
      t += it[1] + (it[2] || 0);
    }
    return { notes: out, totalBeats: Math.ceil(t) };
  }
  function chords(list) {
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var row = list[i], midis = [];
      for (var j = 0; j < row[1].length; j++) midis.push(m(row[1][j]));
      out.push({ beat: row[0], notes: midis, dur: row[2] });
    }
    return out;
  }

  var PROG_WALTZ_34 = chords([
    [0,['C3','E3','G3'],3],[3,['C3','E3','G3'],3],[6,['G3','B3','D4'],3],[9,['G3','B3','D4'],3],
    [12,['F3','A3','C4'],3],[15,['C3','E3','G3'],3],[18,['G3','B3','D4'],3],[21,['C3','E3','G3','C4'],3]
  ]);
  var PROG_C_POP = chords([
    [0,['C3','E3','G3'],4],[4,['G3','B3','D4'],4],[8,['A3','C4','E4'],4],[12,['E3','G3','B3'],4],
    [16,['F3','A3','C4'],4],[20,['C3','E3','G3'],4],[24,['D3','F3','A3'],2],[26,['G3','B3','D4'],2],[28,['C3','E3','G3','C4'],4]
  ]);
  var PROG_4536 = chords([
    [0,['F3','A3','C4'],4],[4,['G3','B3','D4'],4],[8,['E3','G3','B3'],4],[12,['A3','C4','E4'],4],
    [16,['F3','A3','C4'],4],[20,['G3','B3','D4'],4],[24,['D3','F3','A3'],2],[26,['G3','B3','D4'],2],[28,['C3','E3','G3','C4'],4]
  ]);
  var PROG_AM_EPIC = chords([
    [0,['A3','C4','E4'],4],[4,['F3','A3','C4'],4],[8,['C3','E3','G3'],4],[12,['G3','B3','D4'],4],
    [16,['A3','C4','E4'],4],[20,['F3','A3','C4'],4],[24,['D3','F3','A3'],2],[26,['E3','G#3','B3'],2],[28,['A3','C4','E4'],4]
  ]);
  var PROG_F_WARM = chords([
    [0,['F3','A3','C4'],4],[4,['C3','E3','G3'],4],[8,['D3','F3','A3'],4],[12,['A3','C4','E4'],4],
    [16,['Bb3','D4','F4'],4],[20,['F3','A3','C4'],4],[24,['G3','Bb3','D4'],2],[26,['C3','E3','G3'],2],[28,['F3','A3','C4','F4'],4]
  ]);
  var PROG_SYNTHWAVE = chords([
    [0,['A3','C4','E4'],4],[4,['G3','B3','D4'],4],[8,['F3','A3','C4'],4],[12,['G3','B3','D4'],4],
    [16,['A3','C4','E4'],4],[20,['E3','G3','B3'],4],[24,['F3','A3','C4'],2],[26,['G3','B3','D4'],2],[28,['A3','C4','E4'],4]
  ]);
  var PROG_NEOSOUL = chords([
    [0,['D3','F3','A3'],4],[4,['G3','B3','D4'],4],[8,['C3','E3','G3'],4],[12,['A3','C4','E4'],4],
    [16,['D3','F3','A3'],4],[20,['G3','B3','D4'],4],[24,['E3','G3','B3'],2],[26,['A3','C4','E4'],2],[28,['C3','E3','G3','C4'],4]
  ]);
  var PROG_ARENA_POP = chords([
    [0,['C3','E3','G3'],4],[4,['F3','A3','C4'],4],[8,['A3','C4','E4'],4],[12,['G3','B3','D4'],4],
    [16,['F3','A3','C4'],4],[20,['C3','E3','G3'],4],[24,['D3','F3','A3'],2],[26,['G3','B3','D4'],2],[28,['C3','E3','G3','C4'],4]
  ]);
  var PROG_CELTIC_PHONK = chords([
    [0,['A3','C4','E4'],4],[4,['C3','E3','G3'],4],[8,['G3','B3','D4'],4],[12,['D3','F3','A3'],4],
    [16,['A3','C4','E4'],4],[20,['F3','A3','C4'],4],[24,['G3','B3','D4'],2],[26,['E3','G#3','B3'],2],[28,['A3','C4','E4'],4]
  ]);

  var EXTRA_SONGS = [
    {
      id: 'moonlight_drop', cat: 'hot', style: 'ballad', diff: 2, bpm: 92, leadBeats: 4, accent: '#818cf8',
      title_cn: 'Moonlight Sonata Drop', title_en: 'Moonlight Sonata · Viral Drop',
      tag_cn: 'Midnight Classic', tag_en: 'Midnight Classic',
      vibe_cn: 'Hypnotic minor arpeggios peaking in dramatic long holds!', vibe_en: 'Hypnotic minor arpeggios peaking in dramatic long holds!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['G3','B3','D4'],2]]),
      backing: chords([
        [0,['A3','C4','E4'],4],[4,['C3','E3','G3'],4],[8,['A3','C4','E4'],4],[12,['F3','A3','C4'],4],
        [16,['E3','G#3','B3'],4],[20,['A3','C4','E4'],4],[24,['E3','G#3','B3'],4],[28,['A3','C4','E4'],4]
      ]),
      melody: seq([
        ['E4',0.5],['A4',0.5],['C5',0.5],['E4',0.5],['A4',0.5],['C5',0.5],['E4',0.5],['A4',0.5],
        ['E5',1.5],['E5',0.5],['E5',2],['E5',1.5],['E5',0.5],['E5',1.5],['D5',0.5],['C5',1.5],
        ['B4',0.5],['C5',1],['A4',1],['B4',1.5],['B4',0.5],['B4',1.5],['G#4',0.5],['A4',1.5],
        ['C5',0.5],['E5',1.5],['C5',0.5],['D5',1.5],['C5',0.5],['B4',1],['G#4',1],['A4',3],
        ['R',1]
      ])
    },
    {
      id: 'moonlit_stream', cat: 'festive', style: 'ballad', diff: 1, bpm: 86, leadBeats: 4, accent: '#38bdf8',
      title_cn: 'Moonlit Stream', title_en: 'Moonlit Stream · Rain Piano',
      tag_cn: 'Cozy Viral Ballad', tag_en: 'Cozy Viral Ballad',
      vibe_cn: 'Flowing waterfall chords made for silky sustained notes!', vibe_en: 'Flowing waterfall chords made for silky sustained notes!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_4536,
      melody: seq([
        ['A4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['C5',1.0],['A4',0.5],['G4',0.5],
        ['A4',0.5],['G4',0.5],['F4',0.5],['G4',0.5],['B4',1.5],['R',0.5],
        ['G4',0.5],['F4',0.5],['E4',0.5],['F4',0.5],['G4',1.0],['A4',0.5],['B4',0.5],
        ['C5',0.5],['B4',0.5],['A4',2.0],['R',1.0],
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['C5',1.0],['A4',1.0],
        ['B4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],['B4',1.0],
        ['A4',0.5],['G4',0.5],['F4',1.0],['G4',0.5],['A4',0.5],['B4',1.0],
        [['C5','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'gymnopedie_rain', cat: 'festive', style: 'ballad', diff: 1, bpm: 78, leadBeats: 4, accent: '#2dd4bf',
      title_cn: 'Gymnopedie Rain', title_en: 'Gymnopedie · Study Lo-Fi',
      tag_cn: 'Lo-Fi Chill', tag_en: 'Lo-Fi Chill',
      vibe_cn: 'Floating Paris dusk melody; switch to Music Box for instant calm!', vibe_en: 'Floating Paris dusk melody; try Music Box for instant calm!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['C3','E3','G3'],2]]),
      backing: chords([
        [0,['A3','C4','E4'],4],[4,['G3','Bb3','D4'],4],[8,['F3','A3','C4'],4],[12,['A3','C4','E4'],4],
        [16,['C3','E3','G3'],4],[20,['A3','C4','E4'],4],[24,['F3','Bb3','D4'],4],[28,['C3','E3','G3'],4]
      ]),
      melody: seq([
        ['A4',0.75],['C5',0.5],['Bb4',0.75],['A4',0.75],['E4',0.5],['D4',0.75],['E4',0.75],['F4',0.5],
        ['C4',0.75],['E4',0.75],['A4',0.5],['F4',1.5],['A4',1.25],['A4',1.25],['A4',2],['A4',0.75],
        ['C5',0.75],['Bb4',0.5],['A4',0.75],['E4',0.75],['D4',0.5],['E4',0.75],['F4',0.75],['C4',0.5],
        ['E4',0.75],['E4',0.75],['E4',0.5],['A4',0.75],['A4',0.75],['G4',0.5],['D4',1.5],['D4',1.25],
        ['F4',0.75],['C4',0.5],['D4',0.75],['C4',0.75],['G4',3],['R',0.25]
      ])
    },
    {
      id: 'mountain_king_rush', cat: 'virtuoso', style: 'rock', diff: 3, bpm: 122, leadBeats: 4, accent: '#f43f5e',
      title_cn: 'Mountain King Rush', title_en: 'Hall of the Mountain King · Rush',
      tag_cn: 'Speed Boss', tag_en: 'Speed Boss',
      vibe_cn: 'Grieg relentless cavern march cranked to high-voltage arcade speed!', vibe_en: 'Grieg relentless cavern march cranked to high-voltage arcade speed!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['G3','B3','D4'],2]]),
      backing: chords([
        [0,['A3','C4','E4'],4],[4,['F3','A3','C4'],4],[8,['A3','C4','E4'],4],[12,['A3','C4','E4'],4],
        [16,['C3','E3','G3'],4],[20,['F3','A3','C4'],4],[24,['D3','F3','A3'],4],[28,['A3','C4','E4'],4]
      ]),
      melody: seq([
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['E5',0.5],['C5',0.5],['E5',1],['D#5',0.5],
        ['B4',0.5],['D#5',1],['D5',0.5],['Bb4',0.5],['D5',1.5],['A4',0.5],['B4',0.5],['C5',0.5],
        ['D5',0.5],['E5',0.5],['C5',0.5],['E5',0.5],['A4',0.5],['D5',0.5],['C5',0.5],['B4',0.5],
        ['A4',0.5],['E5',2],['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['E5',0.5],['C5',0.5],
        ['E5',1],['D#5',0.5],['B4',0.5],['D#5',1],['D5',0.5],['Bb4',0.5],['D5',1],['A4',0.5],
        ['B4',0.5],['C5',0.5],['D5',0.5],['E5',0.5],['C5',0.5],['B4',0.5],['G#4',0.5],[['A4','C5'],3],
        ['R',0.5]
      ])
    },
    {
      id: 'blue_danube_waltz', cat: 'hot', style: 'waltz', diff: 2, bpm: 108, leadBeats: 3, accent: '#38bdf8',
      title_cn: 'Blue Danube Waltz', title_en: 'Blue Danube · Crystal Waltz',
      tag_cn: 'Vienna 3/4 Waltz', tag_en: 'Vienna 3/4 Waltz',
      vibe_cn: 'Authentic 3/4 Vienna ballroom sweep with buoyant glowing holds!', vibe_en: 'Authentic 3/4 Vienna ballroom sweep with buoyant glowing holds!',
      introChords: chords([[0,['C3','E3','G3'],3]]),
      backing: chords([
        [0,['C3','E3','G3'],3],[3,['A3','C4','E4'],3],[6,['C3','E3','G3'],3],[9,['G3','B3','D4'],3],
        [12,['G3','B3','D4'],3],[15,['G3','B3','D4'],3],[18,['C3','E3','G3'],3],[21,['A3','C4','E4'],3]
      ]),
      melody: seq([
        ['C4',0.5],['E4',0.5],['G4',1],['G4',1],['E5',1],['E5',0.5],['C5',1.5],['C4',0.5],
        ['E4',0.5],['G4',1],['G4',1],['D5',1],['D5',0.5],['B4',1.5],['D4',0.5],['F4',0.5],
        ['B4',1],['B4',1],['D5',1],['D5',0.5],['G4',1.5],['E4',0.5],['G4',0.5],['C5',1],
        ['D5',1],['C5',3]
      ])
    },
    {
      id: 'prelude_glow', cat: 'festive', style: 'ballad', diff: 1, bpm: 92, leadBeats: 4, accent: '#fbbf24',
      title_cn: 'Prelude in C Glow', title_en: 'Prelude in C · Sunlit Glass',
      tag_cn: 'Golden Arpeggio', tag_en: 'Golden Arpeggio',
      vibe_cn: 'Bach crystal harmony rewritten into gleaming sustained arcs!', vibe_en: 'Bach crystal harmony rewritten into gleaming sustained arcs!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['G3','B3','D4'],2]]),
      backing: chords([
        [0,['C3','E3','G3'],4],[4,['D3','F3','A3'],4],[8,['D3','F3','A3'],4],[12,['C3','E3','G3'],4],
        [16,['A3','C4','E4'],4],[20,['A3','C4','E4'],4],[24,['G3','B3','D4'],4],[28,['C3','E3','G3'],4]
      ]),
      melody: seq([
        ['C4',0.5],['E4',0.5],['G4',0.5],['C5',0.5],['E5',1],['C5',0.5],['G4',0.5],['C4',0.5],
        ['D4',0.5],['A4',0.5],['D5',0.5],['F4',1.5],['D5',0.5],['A4',0.5],['B4',0.5],['D4',0.5],
        ['G4',0.5],['D5',0.5],['F4',1],['D5',0.5],['G4',0.5],['C4',0.5],['E4',0.5],['G4',0.5],
        ['C5',0.5],['E5',2],['C4',0.5],['E4',0.5],['A4',0.5],['E5',0.5],['C5',1],['A4',0.5],
        ['E4',0.5],['D4',0.5],['F#4',0.5],['A4',0.5],['D5',0.5],['C5',1],['A4',0.5],['F#4',0.5],
        ['G4',0.5],['B4',0.5],['D5',0.5],['G4',0.5],['B4',1],['D5',1],['C5',3],['R',0.5]
      ])
    },
    {
      id: 'amber_dusk_jazz', cat: 'hot', style: 'pop', diff: 2, bpm: 96, leadBeats: 4, accent: '#f97316',
      title_cn: 'Amber Dusk Jazz', title_en: 'Amber Dusk · Lounge Jazz',
      tag_cn: 'Jazz Club Hit', tag_en: 'Jazz Club Hit',
      vibe_cn: 'Unlock the Jazz Organ timbre for late-night lounge magic!', vibe_en: 'Unlock the Jazz Organ timbre for late-night lounge magic!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_4536,
      melody: seq([
        ['E4',0.5],['F4',0.5],['G4',0.5],['A4',0.5],['C5',1.0],['B4',0.5],['A4',0.5],
        ['G4',0.5],['A4',0.5],['B4',1.5],['A4',0.5],['G4',1.0],
        ['E4',0.5],['F#4',0.5],['G4',0.5],['A4',0.5],['B4',1.0],['A4',0.5],['G4',0.5],
        ['A4',0.5],['B4',0.5],['C5',2.0],['R',1.0],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['F4',1.0],['A4',1.0],
        ['G4',0.5],['A4',0.5],['B4',0.5],['C5',0.5],['D5',1.5],['B4',0.5],
        ['A4',0.5],['G4',0.5],['F4',1.0],['G4',0.5],['A4',0.5],['B4',1.0],
        [['E4','C5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'liebestraum_glow', cat: 'festive', style: 'ballad', diff: 2, bpm: 84, leadBeats: 4, accent: '#c084fc',
      title_cn: 'Liebestraum No. 3', title_en: 'Liebestraum No. 3 · Velvet',
      tag_cn: 'Romance Classic', tag_en: 'Romance Classic',
      vibe_cn: 'Liszt luminous dream melody built for silky sustained chords!', vibe_en: 'Liszt luminous dream melody built for silky sustained chords!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['C3','E3','G3'],2]]),
      backing: chords([
        [0,['F3','A3','C4'],4],[4,['C3','E3','G3'],4],[8,['F3','Bb3','D4'],4],[12,['F3','A3','C4'],4],
        [16,['D3','F3','A3'],4],[20,['F3','A3','C4'],4],[24,['C3','E3','G3'],4],[28,['F3','A3','C4'],4]
      ]),
      melody: seq([
        ['C4',0.5],['A4',1.5],['A4',0.5],['A4',0.5],['A4',1],['G4',0.5],['F4',0.5],['G4',1.5],
        ['A4',0.5],['G4',1],['D4',0.5],['Bb4',1.5],['Bb4',0.5],['Bb4',0.5],['Bb4',1],['A4',0.5],
        ['G4',0.5],['A4',2],['R',1],['F4',0.5],['D5',1.5],['C5',0.5],['Bb4',0.5],['A4',1],
        ['G4',0.5],['A4',0.5],['C5',1.5],['A4',0.5],['F4',1],['G4',0.5],['A4',0.5],['Bb4',1],
        ['A4',0.5],['G4',0.5],['E4',1],['F4',3],['R',1]
      ])
    },
    {
      id: 'sugar_plum_bell', cat: 'hot', style: 'pop', diff: 2, bpm: 104, leadBeats: 4, accent: '#e11d48',
      title_cn: 'Sugar Plum Celesta', title_en: 'Sugar Plum Fairy · Celesta',
      tag_cn: 'Music Box Gem', tag_en: 'Music Box Gem',
      vibe_cn: 'Tchaikovsky shimmering celesta dance; pair with Music Box!', vibe_en: 'Tchaikovsky shimmering celesta dance; pair with Music Box!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['G3','B3','D4'],2]]),
      backing: chords([
        [0,['E3','G3','B3'],4],[4,['F3','A3','C4'],4],[8,['E3','G#3','B3'],4],[12,['E3','G#3','B3'],4],
        [16,['E3','G3','B3'],4],[20,['F3','A3','C4'],4],[24,['E3','G#3','B3'],4],[28,['A3','C4','E4'],4]
      ]),
      melody: seq([
        ['E5',0.5],['C5',0.5],['E5',1],['D#5',1],['B4',1],['D5',0.5],['C#5',0.5],['C5',0.5],
        ['A4',0.5],['C5',2],['G#4',0.5],['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['B4',0.5],
        ['G#4',1],['E4',0.5],['G#4',0.5],['B4',2],['R',1],['E5',0.5],['C5',0.5],['E5',1],
        ['D#5',1],['B4',1],['D5',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['C5',2],['D5',0.5],
        ['C5',0.5],['B4',0.5],['A4',0.5],['B4',1],['G#4',1],['A4',3],['R',1]
      ])
    },
    {
      id: 'vivaldi_spring_rush', cat: 'virtuoso', style: 'rock', diff: 3, bpm: 118, leadBeats: 4, accent: '#06b6d4',
      title_cn: 'Vivaldi Spring Rush', title_en: 'Vivaldi Spring · Bright Rush',
      tag_cn: 'Baroque Major Boss', tag_en: 'Baroque Major Boss',
      vibe_cn: 'Radiant C-Major baroque spring flurries built for 1.25x & Ghost Pro!', vibe_en: 'Radiant C-Major baroque spring flurries built for 1.25x & Ghost Pro!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['G3','B3','D4'],2]]),
      backing: chords([
        [0,['C3','E3','G3'],4],[4,['C3','E3','G3'],4],[8,['F3','A3','C4'],4],[12,['G3','B3','D4'],4],
        [16,['G3','B3','D4'],4],[20,['F3','A3','C4'],4],[24,['C3','E3','G3'],4],[28,['A3','C4','E4'],4]
      ]),
      melody: seq([
        ['C4',0.5],['E4',0.75],['E4',0.5],['E4',0.75],['D4',0.25],['C4',0.25],['G4',1.5],['G4',0.25],
        ['F4',0.25],['E4',0.75],['E4',0.5],['E4',0.75],['D4',0.25],['C4',0.25],['G4',1.5],['G4',0.25],
        ['F4',0.5],['E4',0.75],['F4',0.25],['G4',0.25],['F4',1],['E4',0.75],['D4',2.25],['C4',0.5],
        ['G4',0.75],['F4',0.25],['E4',0.25],['F4',0.75],['G4',0.75],['A4',0.75],['G4',1.5],['C4',0.75],
        ['G4',0.5],['F4',0.25],['E4',0.25],['F4',1],['G4',0.5],['A4',0.75],['G4',1.5],['C4',0.75],
        ['A4',0.75],['G4',1.5],['F4',0.5],['E4',2.5]
      ])
    },
    {
      id: 'maple_rag', cat: 'hot', style: 'pop', diff: 2, bpm: 108, leadBeats: 4, accent: '#eab308',
      title_cn: 'Maple Rag Swing', title_en: 'Maple Rag · Arcade Swing',
      tag_cn: 'Bouncy Ragtime', tag_en: 'Bouncy Ragtime',
      vibe_cn: 'Joyful ragtime syncopation that makes your thumbs dance!', vibe_en: 'Joyful ragtime syncopation that makes your thumbs dance!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_C_POP,
      melody: seq([
        ['E4',0.5],['F4',0.5],['G4',0.5],['A4',0.5],['C5',1.0],['B4',0.5],['C5',0.5],
        ['D5',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['G4',1.0],['A4',0.5],['B4',0.5],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['A4',1.0],['B4',0.5],['C5',0.5],
        ['B4',0.5],['A4',0.5],['G4',1.5],['F4',0.5],['E4',1.0],
        ['F4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['A4',0.5],
        ['G4',0.5],['F4',0.5],['E4',0.5],['G4',0.5],['C5',1.5],['R',0.5],
        ['D4',0.5],['E4',0.5],['F4',0.5],['A4',0.5],['G4',0.5],['B4',0.5],['D5',1.0],
        [['C5','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'clair_de_lune', cat: 'festive', style: 'ballad', diff: 1, bpm: 78, leadBeats: 4, accent: '#60a5fa',
      title_cn: 'Clair de Lune Mist', title_en: 'Clair de Lune · Starlight',
      tag_cn: 'Dreamy Ballad', tag_en: 'Dreamy Ballad',
      vibe_cn: 'Silvery moonlight sustain phrases on Starlight Cathedral stage!', vibe_en: 'Silvery moonlight sustain phrases on Starlight Cathedral stage!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['G3','B3','D4'],2]]),
      backing: chords([
        [0,['C3','E3','G3'],4],[4,['G3','B3','D4'],4],[8,['G3','B3','D4'],4],[12,['C3','E3','G3'],4],
        [16,['F3','A3','C4'],4],[20,['G3','B3','D4'],4],[24,['E3','G3','B3'],4],[28,['C3','E3','G3'],4]
      ]),
      melody: seq([
        ['E5',1.5],['C5',1.5],['D5',0.5],['C5',0.5],['B4',1.5],['C5',0.5],['B4',1.5],['A4',0.5],
        ['G4',1.5],['A4',0.5],['G4',1.5],['F4',0.5],['E4',2],['R',2],['C5',1.5],['A4',1.5],
        ['B4',0.5],['A4',0.5],['G4',1.5],['A4',0.5],['G4',1.5],['F4',0.5],['E4',1],['G4',1],
        ['B4',1],['D5',1],['C5',3],['R',1]
      ])
    },
    {
      id: 'hungarian_sprint', cat: 'virtuoso', style: 'rock', diff: 3, bpm: 124, leadBeats: 4, accent: '#ec4899',
      title_cn: 'Hungarian Dance Sprint', title_en: 'Hungarian Dance · 124 BPM',
      tag_cn: 'Virtuoso Sprint', tag_en: 'Virtuoso Sprint',
      vibe_cn: '124 BPM fiery Csardas folk sprint. Claim S+ to prove Grandmaster hands!', vibe_en: '124 BPM fiery Csardas folk sprint. Claim S+ to prove Grandmaster hands!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['G3','B3','D4'],2]]),
      backing: chords([
        [0,['A3','C4','E4'],4],[4,['E3','G#3','B3'],4],[8,['F3','A3','C4'],4],[12,['C3','E3','G3'],4],
        [16,['E3','G#3','B3'],4],[20,['D3','F3','A3'],4],[24,['E3','G#3','B3'],4],[28,['A3','C4','E4'],4]
      ]),
      melody: seq([
        ['E4',1.5],['A4',0.5],['C5',1.5],['A4',0.5],['G#4',0.5],['A4',0.5],['B4',0.5],['A4',0.5],
        ['E4',2],['F4',1.5],['A4',0.5],['G#4',0.5],['A4',0.5],['F4',0.5],['E4',0.5],['E4',2],
        ['R',2],['E5',1],['D5',0.5],['C5',0.5],['B4',1],['A4',0.5],['G#4',0.5],['A4',1],
        ['C5',0.5],['B4',0.5],['A4',2],['D5',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['B4',1],
        ['G#4',1],[['A4','C5'],3],['R',1]
      ])
    },
    {
      id: 'entertainer_swing', cat: 'hot', style: 'pop', diff: 1, bpm: 102, leadBeats: 4, accent: '#34d399',
      title_cn: 'The Entertainer Swing', title_en: 'The Entertainer · Ragtime',
      tag_cn: 'Joyful Ragtime', tag_en: 'Joyful Ragtime',
      vibe_cn: 'Scott Joplin sunny ragtime groove ending on a crisp 3-beat victory chord!', vibe_en: 'Scott Joplin sunny ragtime groove ending on a crisp 3-beat victory chord!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['G3','B3','D4'],2]]),
      backing: chords([
        [0,['C3','E3','G3'],4],[4,['A3','C4','E4'],4],[8,['C3','E3','G3'],4],[12,['A3','C4','E4'],4],
        [16,['C3','E3','G3'],4],[20,['A3','C4','E4'],4],[24,['G3','B3','D4'],4],[28,['C3','E3','G3'],4]
      ]),
      melody: seq([
        ['D4',0.5],['D#4',0.5],['E4',0.5],['C5',1],['E4',0.5],['C5',1],['E4',0.5],['C5',2],
        ['C5',0.5],['D5',0.5],['D#5',0.5],['E5',0.5],['C5',0.5],['D5',0.5],['E5',1],['B4',0.5],
        ['D5',1],['C5',2.5],['D4',0.5],['D#4',0.5],['E4',0.5],['C5',1],['E4',0.5],['C5',1],
        ['E4',0.5],['C5',1],['A4',0.5],['G4',0.5],['F#4',0.5],['A4',0.5],['C5',0.5],['E5',1],
        ['D5',0.5],['C5',0.5],['A4',0.5],['D5',1],['E5',0.5],['D5',0.5],['B4',1],['C5',3],
        ['R',1]
      ])
    },
    {
      id: 'fortune_trap_808', cat: 'hot', style: 'phonk', diff: 2, bpm: 110, leadBeats: 4, accent: '#f59e0b',
      title_cn: 'Golden Fortune Drop', title_en: 'Golden Fortune · 808 Drop',
      tag_cn: 'Viral 808 Hook', tag_en: 'Viral 808 Hook',
      vibe_cn: 'Bouncy dark-synth 808 chorus with crisp stepwise stabs and bold holds!', vibe_en: 'Bouncy dark-synth 808 chorus with crisp stepwise stabs and bold holds!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_SYNTHWAVE,
      melody: seq([
        ['E5',0.5],['E5',0.5],['D5',0.5],['C5',0.5],['B4',1.0],['C5',0.5],['A4',0.5],
        ['B4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],['B4',1.0],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['A4',1.5],['C5',0.5],
        ['D5',0.5],['E5',0.5],['D5',1.5],['B4',0.5],['G4',1.0],
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['E5',1.5],['D5',0.5],
        ['B4',0.5],['A4',0.5],['G4',1.5],['A4',0.5],['B4',1.0],
        ['C5',0.5],['B4',0.5],['A4',1.0],['B4',0.5],['C5',0.5],['D5',1.0],
        [['A4','C5'],2.5],['R',1.5]
      ])
    },
    {
      id: 'midnight_station', cat: 'festive', style: 'ballad', diff: 1, bpm: 82, leadBeats: 4, accent: '#60a5fa',
      title_cn: 'Midnight Station', title_en: 'Midnight Station · Rain Ballad',
      tag_cn: 'Neo-Classical Rain', tag_en: 'Neo-Classical Rain',
      vibe_cn: 'Wistful neon-rain piano theme built for warm concert sustain!', vibe_en: 'Wistful neon-rain piano theme built for warm concert sustain!',
      introChords: chords([[0,['D3','F3','A3'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_NEOSOUL,
      melody: seq([
        ['F4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],
        ['B4',0.5],['A4',0.5],['G4',2.0],['R',1.0],
        ['E4',0.5],['F4',0.5],['G4',0.5],['A4',0.5],['C5',1.5],['B4',0.5],
        ['A4',0.5],['G4',0.5],['E4',2.0],['R',1.0],
        ['D4',0.5],['F4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['A4',0.5],
        ['B4',0.5],['C5',0.5],['D5',2.0],['R',1.0],
        ['E5',0.5],['D5',0.5],['B4',1.0],['C5',0.5],['B4',0.5],['A4',1.0],
        ['C5',2.5],['R',1.5]
      ])
    },
    {
      id: 'empty_seat_pop', cat: 'hot', style: 'pop', diff: 2, bpm: 86, leadBeats: 4, accent: '#fb7185',
      title_cn: 'Empty Seat Hook', title_en: 'Empty Seat · Heartbreak Hook',
      tag_cn: 'Arena Piano Pop', tag_en: 'Arena Piano Pop',
      vibe_cn: 'Radio-ready climbing piano hook peaking in lingering grand holds!', vibe_en: 'Radio-ready climbing piano hook peaking in lingering grand holds!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['F3','A3','C4'],2]]),
      backing: PROG_ARENA_POP,
      melody: seq([
        ['E4',0.5],['F4',0.5],['G4',0.5],['A4',0.5],['G4',1.5],['E4',0.5],
        ['F4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['A4',0.5],
        ['C5',0.5],['D5',0.5],['E5',1.5],['D5',0.5],['C5',1.0],
        ['B4',0.5],['C5',0.5],['D5',2.0],['R',1.0],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['F4',1.5],['A4',0.5],
        ['G4',0.5],['F4',0.5],['E4',0.5],['G4',0.5],['C5',2.0],
        ['D5',0.5],['C5',0.5],['A4',1.0],['B4',0.5],['A4',0.5],['G4',1.0],
        ['C5',2.5],['R',1.5]
      ])
    },
    {
      id: 'painted_mural_east', cat: 'virtuoso', style: 'guofeng', diff: 2, bpm: 94, leadBeats: 4, accent: '#e11d48',
      title_cn: 'Painted Mural Drop', title_en: 'Painted Mural · Eastern Drop',
      tag_cn: 'Silk Concert Suite', tag_en: 'Silk Concert Suite',
      vibe_cn: 'Cinematic Eastern pentatonic concert theme built for Silk Guzheng!', vibe_en: 'Cinematic Eastern pentatonic concert theme built for Silk Guzheng!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['D3','F3','A3'],2]]),
      backing: PROG_CELTIC_PHONK,
      melody: seq([
        ['A4',0.5],['B4',0.5],['C5',0.5],['E5',0.5],['D5',1.5],['C5',0.5],
        ['G4',0.5],['A4',0.5],['C5',0.5],['D5',0.5],['E5',2.0],
        ['D5',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['G4',1.5],['B4',0.5],
        ['A4',0.5],['G4',0.5],['F4',0.5],['E4',0.5],['D4',2.0],
        ['E4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['E5',1.5],['C5',0.5],
        ['D5',0.5],['C5',0.5],['A4',0.5],['G4',0.5],['F4',2.0],
        ['G4',0.5],['A4',0.5],['B4',1.0],['C5',0.5],['B4',0.5],['G#4',1.0],
        ['A4',2.5],['R',1.5]
      ])
    },
    {
      id: 'mountain_phonk_126', cat: 'virtuoso', style: 'phonk', diff: 3, bpm: 126, leadBeats: 4, accent: '#a855f7',
      title_cn: 'Highland Phonk Boss', title_en: 'Highland Phonk · 126 BPM Boss',
      tag_cn: '126 BPM Boss', tag_en: '126 BPM Boss',
      vibe_cn: 'Blistering 126 BPM Celtic-Phonk speed sprint. Prove Grandmaster hands!', vibe_en: 'Blistering 126 BPM Celtic-Phonk speed sprint. Prove Grandmaster hands!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_CELTIC_PHONK,
      melody: seq([
        ['E5',0.5],['D5',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['B4',0.5],['C5',1.0],
        ['G4',0.5],['A4',0.5],['B4',0.5],['C5',0.5],['E5',1.5],['C5',0.5],
        ['D5',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['A4',0.5],['B4',1.0],
        ['A4',0.5],['G4',0.5],['F4',0.5],['G4',0.5],['A4',1.5],['D4',0.5],
        ['A4',0.5],['C5',0.5],['D5',0.5],['E5',0.5],['D5',1.0],['C5',1.0],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['F4',1.5],['A4',0.5],
        ['B4',0.5],['C5',0.5],['D5',1.0],['E5',0.5],['D5',0.5],['G#4',1.0],
        ['A4',2.5],['R',1.5]
      ])
    },
    {
      id: 'winter_snow_wish', cat: 'festive', style: 'ballad', diff: 1, bpm: 80, leadBeats: 4, accent: '#38bdf8',
      title_cn: 'Not Just Snow', title_en: 'Not Just Snow · Winter Glow',
      tag_cn: 'Nordic Lullaby', tag_en: 'Nordic Lullaby',
      vibe_cn: 'Glowing Nordic snowfall melody built for Crystal Music Box chimes!', vibe_en: 'Glowing Nordic snowfall melody built for Crystal Music Box chimes!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['Bb3','D4','F4'],2]]),
      backing: PROG_F_WARM,
      melody: seq([
        ['F4',0.5],['G4',0.5],['A4',1.0],['C5',1.5],['A4',0.5],
        ['G4',0.5],['F4',0.5],['E4',0.5],['F4',0.5],['G4',2.0],
        ['A4',0.5],['G4',0.5],['F4',0.5],['E4',0.5],['D4',1.5],['F4',0.5],
        ['E4',0.5],['G4',0.5],['A4',2.0],['R',1.0],
        ['Bb4',0.5],['C5',0.5],['D5',1.0],['C5',1.5],['Bb4',0.5],
        ['A4',0.5],['G4',0.5],['F4',2.0],['R',1.0],
        ['Bb4',0.5],['A4',0.5],['G4',1.0],['A4',0.5],['G4',0.5],['E4',1.0],
        ['F4',2.5],['R',1.5]
      ])
    },
    {
      id: 'pouring_rain_anthem', cat: 'hot', style: 'rock', diff: 2, bpm: 92, leadBeats: 4, accent: '#2563eb',
      title_cn: 'Let The Rain Fall', title_en: 'Let The Rain Fall · Anthem',
      tag_cn: 'Piano Rock Anthem', tag_en: 'Piano Rock Anthem',
      vibe_cn: 'Driving arena piano rock chorus with thunderous octaves & bold holds!', vibe_en: 'Driving arena piano rock chorus with thunderous octaves & bold holds!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_ARENA_POP,
      melody: seq([
        ['C5',0.5],['D5',0.5],['E5',1.0],['D5',0.5],['C5',0.5],['G4',1.0],
        ['A4',0.5],['B4',0.5],['C5',1.5],['B4',0.5],['A4',1.0],
        ['E5',0.5],['D5',0.5],['C5',0.5],['B4',0.5],['A4',1.5],['C5',0.5],
        ['D5',0.5],['C5',0.5],['B4',2.0],['R',1.0],
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['C5',1.5],['A4',0.5],
        ['G4',0.5],['A4',0.5],['C5',1.5],['D5',0.5],['E5',1.0],
        ['D5',0.5],['C5',0.5],['A4',1.0],['B4',0.5],['C5',0.5],['D5',1.0],
        [['C5','E5'],2.5],['R',1.5]
      ])
    },
    {
      id: 'crimson_ink_ballad', cat: 'virtuoso', style: 'ballad', diff: 2, bpm: 92, leadBeats: 4, accent: '#f43f5e',
      title_cn: 'Ten Thousand Words', title_en: 'Ten Thousand Words · Anime Piano',
      tag_cn: 'Anime Concert', tag_en: 'Anime Concert',
      vibe_cn: 'Soaring anime-piano lyrical climbs crafted for Sakura Twilight stage!', vibe_en: 'Soaring anime-piano lyrical climbs crafted for Sakura Twilight stage!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_4536,
      melody: seq([
        ['E4',0.5],['F4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['A4',0.5],
        ['B4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],['B4',1.0],
        ['G4',0.5],['A4',0.5],['B4',0.5],['D5',0.5],['E5',1.5],['B4',0.5],
        ['C5',0.5],['B4',0.5],['A4',2.0],['R',1.0],
        ['F4',0.5],['A4',0.5],['B4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],
        ['D5',0.5],['E5',0.5],['D5',1.5],['B4',0.5],['G4',1.0],
        ['A4',0.5],['B4',0.5],['C5',1.0],['D5',0.5],['C5',0.5],['B4',1.0],
        ['C5',2.5],['R',1.5]
      ])
    },
    {
      id: 'west_chamber_rnb', cat: 'virtuoso', style: 'pop', diff: 2, bpm: 98, leadBeats: 4, accent: '#ec4899',
      title_cn: 'West Chamber R&B', title_en: 'West Chamber · Neo-Soul R&B',
      tag_cn: 'Neo-Soul Groove', tag_en: 'Neo-Soul Groove',
      vibe_cn: 'Velvet ii-V-I neo-soul syncopation with silky jazz-organ sustain!', vibe_en: 'Velvet ii-V-I neo-soul syncopation with silky jazz-organ sustain!',
      introChords: chords([[0,['D3','F3','A3'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_NEOSOUL,
      melody: seq([
        ['A4',0.5],['G4',0.5],['F4',0.5],['A4',0.5],['C5',1.5],['A4',0.5],
        ['B4',0.5],['A4',0.5],['G4',0.5],['B4',0.5],['D5',1.5],['B4',0.5],
        ['E5',0.5],['D5',0.5],['C5',0.5],['B4',0.5],['G4',1.5],['E4',0.5],
        ['A4',0.5],['B4',0.5],['C5',2.0],['R',1.0],
        ['D5',0.5],['C5',0.5],['A4',0.5],['G4',0.5],['F4',1.5],['A4',0.5],
        ['G4',0.5],['A4',0.5],['B4',0.5],['C5',0.5],['D5',1.5],['B4',0.5],
        ['B4',0.5],['A4',0.5],['G4',1.0],['A4',0.5],['B4',0.5],['C5',1.0],
        ['C5',2.5],['R',1.5]
      ])
    },
    {
      id: 'neon_rashomon_drop', cat: 'hot', style: 'phonk', diff: 2, bpm: 104, leadBeats: 4, accent: '#14b8a6',
      title_cn: 'Neon Mirage Drop', title_en: 'Neon Mirage · Synthwave Drop',
      tag_cn: 'Tokyo Synthwave', tag_en: 'Tokyo Synthwave',
      vibe_cn: 'Sleek midnight synthwave highway hook built for Tokyo Neon stage!', vibe_en: 'Sleek midnight synthwave highway hook built for Tokyo Neon stage!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['E3','G3','B3'],2]]),
      backing: PROG_SYNTHWAVE,
      melody: seq([
        ['A4',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['E5',1.5],['C5',0.5],
        ['D5',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['G4',1.5],['B4',0.5],
        ['C5',0.5],['D5',0.5],['C5',0.5],['A4',0.5],['F4',1.5],['A4',0.5],
        ['B4',0.5],['C5',0.5],['D5',2.0],['R',1.0],
        ['E5',0.5],['D5',0.5],['C5',0.5],['B4',0.5],['A4',1.5],['C5',0.5],
        ['B4',0.5],['A4',0.5],['G4',0.5],['A4',0.5],['B4',1.5],['G4',0.5],
        ['A4',0.5],['B4',0.5],['C5',1.0],['D5',0.5],['C5',0.5],['B4',1.0],
        ['A4',2.5],['R',1.5]
      ])
    }
  ];

  for (var i = 0; i < EXTRA_SONGS.length; i++) SONGS.push(EXTRA_SONGS[i]);

  global.PIANO_STUDIO = {
    TIMBRES: [
      { id: 'grand',    cost: 0,   name_cn: 'Grand Piano',  name_en: 'Concert Grand',     desc_cn: 'Authentic concert grand harmonics.', desc_en: 'Authentic concert grand harmonics & felt damper release.' },
      { id: 'musicbox', cost: 0,   name_cn: 'Music Box',    name_en: 'Crystal Music Box', desc_cn: 'Crystalline bell chimes.',           desc_en: 'Crystalline bell chimes ideal for midnight ballads.' },
      { id: 'synth',    cost: 0,   name_cn: 'Cyber Synth',  name_en: 'Cyber Synth',       desc_cn: 'Detuned electric synth.',            desc_en: 'Lush detuned electric synth built for trap & dance grooves.' },
      { id: 'guzheng',  cost: 180, name_cn: 'Silk Guzheng', name_en: 'Silk Guzheng',      desc_cn: 'Plucked silk strings.',              desc_en: 'Plucked Eastern silk-string resonance with warm wooden bloom.' },
      { id: 'organ',    cost: 360, name_cn: 'Jazz Organ',   name_en: 'Jazz Drawbar Organ',desc_cn: 'Warm tonewheel drawbar organ.',      desc_en: 'Rich classic tonewheel drawbar harmonic stack with infinite sustain.' }
    ],
    STAGES: [
      {
        id: 'vienna', cost: 0, name_cn: 'Vienna Gold', name_en: 'Vienna Gold Hall',
        desc_cn: 'Classic warm gold hall.', desc_en: 'Classic warm gold velvet concert hall.',
        img: './piano-stage.webp', ambient: 'gold',
        bgA: '#0c0e20', bgB: '#1c1836', scrim: 'rgba(10, 12, 26, 0.36)', rail: '#fde047',
        beamW: 'rgba(250, 208, 102, 0.44)', beamB: 'rgba(125, 211, 252, 0.44)',
        noteCol: '#f59e0b', noteBase: '#e58e26', noteTop: '#fad066', holdRibbon: 'rgba(245, 158, 11, 0.44)', holdEdge: 'rgba(253, 224, 71, 0.86)',
        sharpBase: '#4f46e5', sharpTop: '#818cf8'
      },
      {
        id: 'cyber', cost: 220, name_cn: 'Tokyo Neon', name_en: 'Tokyo Neon Night',
        desc_cn: 'Cyberpunk neon hall.', desc_en: 'Rain-slick neon skyline hall with cyan & magenta ribbons.',
        img: './stage-cyber.webp', ambient: 'cyber',
        bgA: '#08071a', bgB: '#1c0b36', scrim: 'rgba(10, 6, 30, 0.38)', rail: '#38bdf8',
        beamW: 'rgba(56, 189, 248, 0.48)', beamB: 'rgba(232, 121, 249, 0.48)',
        noteCol: '#38bdf8', noteBase: '#0284c7', noteTop: '#38bdf8', holdRibbon: 'rgba(56, 189, 248, 0.46)', holdEdge: 'rgba(125, 211, 252, 0.90)',
        sharpBase: '#a21caf', sharpTop: '#e879f9'
      },
      {
        id: 'sakura', cost: 460, name_cn: 'Sakura Dusk', name_en: 'Sakura Twilight',
        desc_cn: 'Crimson dusk pavilion.', desc_en: 'Moonlit sakura pavilion with floating rose petals.',
        img: './stage-sakura.webp', ambient: 'sakura',
        bgA: '#1c0b16', bgB: '#361326', scrim: 'rgba(28, 8, 18, 0.36)', rail: '#fb7185',
        beamW: 'rgba(251, 113, 133, 0.46)', beamB: 'rgba(253, 224, 71, 0.44)',
        noteCol: '#fb7185', noteBase: '#e11d48', noteTop: '#fda4af', holdRibbon: 'rgba(251, 113, 133, 0.46)', holdEdge: 'rgba(254, 205, 211, 0.88)',
        sharpBase: '#b45309', sharpTop: '#fcd34d'
      },
      {
        id: 'cosmos', cost: 880, name_cn: 'Starlight Hall', name_en: 'Starlight Cathedral',
        desc_cn: 'Obsidian gold cosmos.', desc_en: 'Celestial glass-dome cathedral with emerald & gold stardust.',
        img: './stage-cosmos.webp', ambient: 'cosmos',
        bgA: '#050814', bgB: '#0c1b36', scrim: 'rgba(4, 10, 26, 0.38)', rail: '#34d399',
        beamW: 'rgba(110, 231, 183, 0.46)', beamB: 'rgba(253, 224, 71, 0.46)',
        noteCol: '#34d399', noteBase: '#059669', noteTop: '#6ee7b7', holdRibbon: 'rgba(52, 211, 153, 0.46)', holdEdge: 'rgba(167, 243, 208, 0.90)',
        sharpBase: '#ca8a04', sharpTop: '#fde047'
      }
    ],
    CHARTS: [
      { id: 'normal', speed: 1.0,  ghost: false, name_cn: 'Beat 1.0x',   name_en: 'Beat 1.0x' },
      { id: 'turbo',  speed: 1.25, ghost: false, name_cn: 'Turbo 1.25x', name_en: 'Turbo 1.25x' },
      { id: 'ghost',  speed: 1.15, ghost: true,  name_cn: 'Ghost Pro',   name_en: 'Ghost Pro' }
    ],
    BOUNTIES: [
      { id: 'pb_clear1',  notes: 80,  target: 1,   stat: 'songsCleared', name_cn: 'Opening Night',    name_en: 'Opening Night',     desc_cn: 'Clear 1 song.', desc_en: 'Clear any 1 song in Beat mode' },
      { id: 'pb_clear10', notes: 160, target: 10,  stat: 'songsCleared', name_cn: 'Ten-Track Pro',    name_en: 'Ten-Track Pro',     desc_cn: 'Clear 10 songs.', desc_en: 'Clear 10 different songs' },
      { id: 'pb_clear20', notes: 280, target: 20,  stat: 'songsCleared', name_cn: 'Vault Explorer',   name_en: 'Vault Explorer',    desc_cn: 'Clear 20 songs.', desc_en: 'Clear 20 different songs' },
      { id: 'pb_clear30', notes: 520, target: 30,  stat: 'songsCleared', name_cn: '30-Song Virtuoso', name_en: '30-Song Virtuoso',  desc_cn: 'Clear 30 songs.', desc_en: 'Clear 30 different songs in the vault' },
      { id: 'pb_clear40', notes: 680, target: 40,  stat: 'songsCleared', name_cn: '40-Hit Complete',  name_en: '40-Hit Complete',   desc_cn: 'Clear 40 songs.', desc_en: 'Clear all 40 songs in the catalog' },
      { id: 'pb_sp3',     notes: 120, target: 3,   stat: 'spSongs',      name_cn: 'Triple Virtuoso',  name_en: 'Triple Virtuoso',   desc_cn: '3 S+ songs.', desc_en: 'Earn S+ rank on 3 different songs' },
      { id: 'pb_sp15',    notes: 320, target: 15,  stat: 'spSongs',      name_cn: 'Concert Headliner',name_en: 'Concert Headliner', desc_cn: '15 S+ songs.', desc_en: 'Earn S+ rank on 15 different songs' },
      { id: 'pb_sp30',    notes: 640, target: 30,  stat: 'spSongs',      name_cn: 'Grandmaster S+',   name_en: 'Grandmaster S+',    desc_cn: '30 S+ songs.', desc_en: 'Earn S+ on 30 different catalog songs' },
      { id: 'pb_st15',    notes: 110, target: 15,  stat: 'totalStars',   name_cn: '15 Mastery Stars', name_en: '15 Mastery Stars',  desc_cn: '15 stars.', desc_en: 'Collect 15 Mastery Stars across 120 charts' },
      { id: 'pb_st60',    notes: 260, target: 60,  stat: 'totalStars',   name_cn: '60 Mastery Stars', name_en: '60 Mastery Stars',  desc_cn: '60 stars.', desc_en: 'Collect 60 Mastery Stars' },
      { id: 'pb_st150',   notes: 480, target: 150, stat: 'totalStars',   name_cn: '150 Stars Legend', name_en: '150 Stars Legend',  desc_cn: '150 stars.', desc_en: 'Collect 150 Mastery Stars' },
      { id: 'pb_st240',   notes: 620, target: 240, stat: 'totalStars',   name_cn: '240 Stars Mythic', name_en: '240 Stars Mythic',  desc_cn: '240 stars.', desc_en: 'Collect 240 Mastery Stars across 120 charts' },
      { id: 'pb_ghost1',  notes: 140, target: 1,   stat: 'ghostClears',  name_cn: 'Ghost Initiate',   name_en: 'Ghost Initiate',    desc_cn: '1 Ghost clear.', desc_en: 'Clear 1 chart in Ghost Pro fade mode' },
      { id: 'pb_ghost10', notes: 340, target: 10,  stat: 'ghostClears',  name_cn: 'Phantom Fingers',  name_en: 'Phantom Fingers',   desc_cn: '10 Ghost clears.', desc_en: 'Clear 10 different charts in Ghost Pro' },
      { id: 'pb_mar3',    notes: 150, target: 3,   stat: 'bestMarathon', name_cn: 'Medley Trio',      name_en: 'Medley Trio',       desc_cn: '3 medley.', desc_en: 'Clear 3 songs in one Medley Marathon' },
      { id: 'pb_mar8',    notes: 360, target: 8,   stat: 'bestMarathon', name_cn: 'Marathon Sovereign',name_en: 'Marathon Sovereign',desc_cn: '8 medley.', desc_en: 'Clear 8 songs in one Medley Marathon' },
      { id: 'pb_daily1',  notes: 100, target: 1,   stat: 'dailyWins',    name_cn: 'Daily Debut',      name_en: 'Daily Debut',       desc_cn: '1 Daily win.', desc_en: 'Complete any Daily Chart challenge' },
      { id: 'pb_daily3',  notes: 240, target: 3,   stat: 'dailyStreak',  name_cn: '3-Day Streak',     name_en: '3-Day Streak',      desc_cn: '3d streak.', desc_en: 'Reach a 3-day Daily Chart streak' },
      { id: 'pb_combo60', notes: 180, target: 60,  stat: 'bestCombo',    name_cn: '60 Note Chain',    name_en: '60 Note Chain',     desc_cn: '60 combo.', desc_en: 'Reach a 60-note unbroken combo (chains across Medley!)' },
      { id: 'pb_collect4',notes: 280, target: 4,   stat: 'unlockedGear', name_cn: 'Studio Collector', name_en: 'Studio Collector',  desc_cn: '4 gear.', desc_en: 'Unlock 4 premium Timbres & Concert Stages' }
    ],
    RANKS: [
      { minStars: 0,   name_cn: 'Studio Rookie',  name_en: 'Studio Rookie' },
      { minStars: 12,  name_cn: 'Street Pianist', name_en: 'Street Pianist' },
      { minStars: 36,  name_cn: 'Soloist',        name_en: 'Soloist' },
      { minStars: 80,  name_cn: 'Hall Principal', name_en: 'Hall Principal' },
      { minStars: 160, name_cn: 'Grand Virtuoso', name_en: 'Grand Virtuoso' },
      { minStars: 260, name_cn: 'Eternal Maestro',name_en: 'Eternal Maestro' }
    ]
  };
})(window);
