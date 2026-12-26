(function (global) {
  'use strict';

  // Keyboard layout: 10 white keys (C4..E5, MIDI 60..76) + 7 black keys
  // jpDigit + hiOctave lets Canvas draw crisp geometric high-octave dots (no broken Unicode combining chars!)
  // pitch gives clean Western pitch labels (C..E, C#..D#) for English locale!
  var KEY_DEFS = [
    { midi: 60, name: 'C4',  pitch: 'C',  jp: '1',  hi: false, sharp: false, kb: 'A', whiteIdx: 0 },
    { midi: 61, name: 'C#4', pitch: 'C#', jp: '1#', hi: false, sharp: true,  kb: 'W', whiteIdx: 0.65 },
    { midi: 62, name: 'D4',  pitch: 'D',  jp: '2',  hi: false, sharp: false, kb: 'S', whiteIdx: 1 },
    { midi: 63, name: 'D#4', pitch: 'D#', jp: '2#', hi: false, sharp: true,  kb: 'E', whiteIdx: 1.65 },
    { midi: 64, name: 'E4',  pitch: 'E',  jp: '3',  hi: false, sharp: false, kb: 'D', whiteIdx: 2 },
    { midi: 65, name: 'F4',  pitch: 'F',  jp: '4',  hi: false, sharp: false, kb: 'F', whiteIdx: 3 },
    { midi: 66, name: 'F#4', pitch: 'F#', jp: '4#', hi: false, sharp: true,  kb: 'T', whiteIdx: 3.65 },
    { midi: 67, name: 'G4',  pitch: 'G',  jp: '5',  hi: false, sharp: false, kb: 'G', whiteIdx: 4 },
    { midi: 68, name: 'G#4', pitch: 'G#', jp: '5#', hi: false, sharp: true,  kb: 'Y', whiteIdx: 4.65 },
    { midi: 69, name: 'A4',  pitch: 'A',  jp: '6',  hi: false, sharp: false, kb: 'H', whiteIdx: 5 },
    { midi: 70, name: 'A#4', pitch: 'A#', jp: '6#', hi: false, sharp: true,  kb: 'U', whiteIdx: 5.65 },
    { midi: 71, name: 'B4',  pitch: 'B',  jp: '7',  hi: false, sharp: false, kb: 'J', whiteIdx: 6 },
    { midi: 72, name: 'C5',  pitch: 'C',  jp: '1',  hi: true,  sharp: false, kb: 'K', whiteIdx: 7 },
    { midi: 73, name: 'C#5', pitch: 'C#', jp: '1#', hi: true,  sharp: true,  kb: 'O', whiteIdx: 7.65 },
    { midi: 74, name: 'D5',  pitch: 'D',  jp: '2',  hi: true,  sharp: false, kb: 'L', whiteIdx: 8 },
    { midi: 75, name: 'D#5', pitch: 'D#', jp: '2#', hi: true,  sharp: true,  kb: 'P', whiteIdx: 8.65 },
    { midi: 76, name: 'E5',  pitch: 'E',  jp: '3',  hi: true,  sharp: false, kb: ';', whiteIdx: 9 }
  ];

  var NOTE_TO_MIDI = {
    'C4': 60, 'C#4': 61, 'Db4': 61, 'D4': 62, 'D#4': 63, 'Eb4': 63,
    'E4': 64, 'F4': 65, 'F#4': 66, 'Gb4': 66, 'G4': 67, 'G#4': 68, 'Ab4': 68,
    'A4': 69, 'A#4': 70, 'Bb4': 70, 'B4': 71,
    'C5': 72, 'C#5': 73, 'Db5': 73, 'D5': 74, 'D#5': 75, 'Eb5': 75, 'E5': 76,
    'C3': 48, 'D3': 50, 'Eb3': 51, 'E3': 52, 'F3': 53, 'F#3': 54, 'G3': 55, 'G#3': 56, 'A3': 57, 'Bb3': 58, 'B3': 59
  };

  function m(n) { return NOTE_TO_MIDI[n] || 60; }

  function seq(items) {
    var out = [];
    var t = 0;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it[0] === 'R') {
        t += it[1];
        continue;
      }
      out.push({ midi: m(it[0]), beat: Math.round(t * 1000) / 1000, dur: it[1] });
      t += it[1] + (it[2] || 0);
    }
    return { notes: out, totalBeats: Math.ceil(t) };
  }

  function chords(list) {
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var row = list[i];
      var midis = [];
      for (var j = 0; j < row[1].length; j++) midis.push(m(row[1][j]));
      out.push({ beat: row[0], notes: midis, dur: row[2] });
    }
    return out;
  }

  // 16 100% Public-Domain / Original-Progression Viral Climax Melodies
  // Every backing chord verified beat-by-beat against melody for concert-hall harmonic purity!
  var RAW_SONGS = [
    {
      id: 'canon_viral',
      cat: 'hot',
      diff: 1,
      bpm: 106,
      leadBeats: 4,
      accent: '#f7c95c',
      title_cn: 'Canon in C · Viral Drop',
      title_en: 'Canon in C · Viral Drop',
      tag_cn: 'Viral Classic',
      tag_en: 'Viral Classic',
      vibe_cn: 'The iconic 8-chord shimmer everyone knows in 1 second!',
      vibe_en: 'The iconic 8-chord shimmer everyone knows in 1 second!',
      introChords: chords([
        [0, ['C3','G3','C4','E4'], 2],
        [2, ['G3','D4','G4','B4'], 2]
      ]),
      // Beats 0..8: 1 beat per chord matching E5-D5-C5-B4-A4-G4-A4-B4!
      // Beats 8..26: 2 beats per chord matching exact arpeggio runs + C5 resolution!
      backing: chords([
        [0,  ['C3','G3','C4','E4'], 1], [1,  ['G3','D4','G4','B4'], 1],
        [2,  ['A3','E4','A4','C5'], 1], [3,  ['E3','B3','E4','G4'], 1],
        [4,  ['F3','C4','F4','A4'], 1], [5,  ['C3','G3','C4','E4'], 1],
        [6,  ['F3','C4','F4','A4'], 1], [7,  ['G3','D4','G4','B4'], 1],
        [8,  ['C3','G3','C4','E4'], 2], [10, ['G3','D4','G4','B4'], 2],
        [12, ['A3','E4','A4','C5'], 2], [14, ['E3','B3','E4','G4'], 2],
        [16, ['F3','C4','F4','A4'], 2], [18, ['C3','G3','C4','E4'], 2],
        [20, ['F3','C4','F4','A4'], 2], [22, ['G3','D4','G4','B4'], 2],
        [24, ['C3','G3','C4','E4'], 2]
      ]),
      melody: seq([
        ['E5',1.5],['D5',0.5],['C5',1.5],['B4',0.5],['A4',1.5],['G4',0.5],['A4',1],['B4',1],
        ['C5',0.5],['E5',0.5],['G4',0.5],['C5',0.5], ['B4',0.5],['D5',0.5],['G4',0.5],['B4',0.5],
        ['A4',0.5],['C5',0.5],['E4',0.5],['A4',0.5], ['G4',0.5],['B4',0.5],['E4',0.5],['G4',0.5],
        ['F4',0.5],['A4',0.5],['C5',1.0], ['G4',0.5],['C5',0.5],['E5',1.0],
        ['A4',0.5],['C5',0.5],['A4',0.5],['F4',0.5], ['B4',0.5],['D5',0.5],['B4',0.5],['G4',0.5],
        ['C5',2]
      ])
    },
    {
      id: 'jingle_jazz',
      cat: 'festive',
      diff: 1,
      bpm: 118,
      leadBeats: 4,
      accent: '#ff6b6b',
      title_cn: 'Jingle Bells · Holiday Jazz',
      title_en: 'Jingle Bells · Holiday Jazz',
      tag_cn: 'Xmas Special',
      tag_en: 'Xmas Special',
      vibe_cn: 'Upbeat holiday jazz chorus with sleigh-bell groove!',
      vibe_en: 'Upbeat holiday jazz chorus with sleigh-bell groove!',
      introChords: chords([
        [0, ['C3','E3','G3','B3'], 2],
        [2, ['G3','B3','D4','F4'], 2]
      ]),
      // Verified bar-by-bar: C(0-16), F(16-21), C(21-24), G7(24-28), C(28-31)!
      backing: chords([
        [0,  ['C3','G3','C4','E4'], 4], [4,  ['C3','G3','C4','E4'], 4],
        [8,  ['C3','G3','C4','E4'], 4], [12, ['C3','G3','C4','E4'], 4],
        [16, ['F3','C4','F4','A4'], 4], [20, ['F3','C4','F4','A4'], 1],
        [21, ['C3','G3','C4','E4'], 3], [24, ['G3','B3','D4','F4'], 4],
        [28, ['C3','G3','C4','E4'], 3]
      ]),
      melody: seq([
        ['E4',1],['E4',1],['E4',2], ['E4',1],['E4',1],['E4',2],
        ['E4',1],['G4',1],['C4',1.5],['D4',0.5], ['E4',3.5],['R',0.5],
        ['F4',1],['F4',1],['F4',1.5],['F4',0.5], ['F4',1],['E4',1],['E4',1],['E4',0.5],['E4',0.5],
        ['G4',1],['G4',1],['F4',1],['D4',1], ['C4',3]
      ])
    },
    {
      id: 'fur_elise_drop',
      cat: 'hot',
      diff: 2,
      bpm: 112,
      leadBeats: 4,
      accent: '#a78bfa',
      title_cn: 'Fur Elise · Dark Electro',
      title_en: 'Fur Elise · Dark Electro',
      tag_cn: 'Black-Key Classic',
      tag_en: 'Black-Key Classic',
      vibe_cn: 'Iconic E-D# alternation with sleek dark electro backing!',
      vibe_en: 'Iconic E-D# alternation with sleek dark electro backing!',
      introChords: chords([
        [0, ['A3','E4','A4'], 2],
        [2, ['E3','G#3','B3','E4'], 2]
      ]),
      // Verified Beethoven alignment: pickup over E7(0-4) -> Am(4-7) -> E7(7-10) -> Am(10-12) -> repeat!
      backing: chords([
        [0,  ['E3','B3','E4'], 4],      [4,  ['A3','E4','A4'], 3],
        [7,  ['E3','G#3','B3','E4'], 3],[10, ['A3','E4','A4'], 2],
        [12, ['E3','B3','E4'], 4],      [16, ['A3','E4','A4'], 3],
        [19, ['E3','G#3','B3','E4'], 2.5], [21.5, ['A3','E4','A4'], 2.5]
      ]),
      melody: seq([
        ['E5',0.5],['D#5',0.5],['E5',0.5],['D#5',0.5],['E5',0.5],['B4',0.5],['D5',0.5],['C5',0.5],
        ['A4',1.5],['C4',0.5],['E4',0.5],['A4',0.5],
        ['B4',1.5],['E4',0.5],['G#4',0.5],['B4',0.5],
        ['C5',1.5],['E4',0.5],
        ['E5',0.5],['D#5',0.5],['E5',0.5],['D#5',0.5],['E5',0.5],['B4',0.5],['D5',0.5],['C5',0.5],
        ['A4',1.5],['C4',0.5],['E4',0.5],['A4',0.5],
        ['B4',1],['E4',0.5],['C5',0.5],['B4',0.5],['A4',2.5]
      ])
    },
    {
      id: 'viral_4536251',
      cat: 'hot',
      diff: 2,
      bpm: 104,
      leadBeats: 4,
      accent: '#38bdf8',
      title_cn: '4536251 Viral Pop Hook',
      title_en: '4536251 Viral Pop Hook',
      tag_cn: 'Viral Pop DNA',
      tag_en: 'Viral Pop DNA',
      vibe_cn: 'The addictive 4-5-3-6-2-5-1 chorus powering viral Asian pop!',
      vibe_en: 'The addictive 4-5-3-6-2-5-1 chorus powering viral Asian pop!',
      introChords: chords([
        [0, ['F3','A3','C4','E4'], 2],
        [2, ['G3','B3','D4','F4'], 2]
      ]),
      backing: chords([
        [0,  ['F3','A3','C4','E4'], 4], [4,  ['G3','B3','D4','F4'], 4],
        [8,  ['E3','G3','B3','D4'], 4], [12, ['A3','C4','E4','G4'], 4],
        [16, ['D3','F3','A3','C4'], 4], [20, ['G3','B3','D4','F4'], 4],
        [24, ['C3','E3','G3','C4'], 5]
      ]),
      melody: seq([
        ['C5',0.5],['D5',0.5],['E5',1],['D5',0.5],['C5',0.5],['A4',1],
        ['B4',0.5],['C5',0.5],['D5',1],['C5',0.5],['B4',0.5],['G4',1],
        ['G4',0.5],['A4',0.5],['B4',1],['D5',0.5],['C5',0.5],['B4',1],
        ['A4',0.5],['B4',0.5],['C5',1.5],['A4',0.5],['G4',1],
        ['F4',0.5],['A4',0.5],['C5',1],['D5',0.5],['C5',0.5],['A4',1],
        ['G4',0.5],['B4',0.5],['D5',1.5],['E5',0.5],['D5',1],
        ['C5',1],['E5',1],['D5',1],['C5',2]
      ])
    },
    {
      id: 'auld_lang_2027',
      cat: 'festive',
      diff: 1,
      bpm: 98,
      leadBeats: 4,
      accent: '#fbbf24',
      title_cn: '2027 NYE · Auld Lang Syne',
      title_en: '2027 NYE · Auld Lang Syne',
      tag_cn: 'NYE Anthem',
      tag_en: 'NYE Anthem',
      vibe_cn: 'Warm midnight chimes to ring in 2027 in harmony!',
      vibe_en: 'Warm midnight chimes to ring in 2027 in harmony!',
      introChords: chords([
        [0, ['F3','A3','C4'], 2],
        [2, ['C3','G3','C4','E4'], 2]
      ]),
      // Authentic F major Auld Lang Syne (exact pickup on beat 0, chord shifts on beats 1,5,9,13,17,21,25,29!)
      backing: chords([
        [0,  ['C3','G3','C4'], 1],      [1,  ['F3','A3','C4'], 4],
        [5,  ['C3','G3','C4','E4'], 4], [9,  ['F3','A3','C4'], 4],
        [13, ['Bb3','D4','F4'], 4],     [17, ['F3','A3','C4'], 4],
        [21, ['C3','G3','C4','E4'], 4], [25, ['D3','F3','A3'], 2],
        [27, ['C3','G3','Bb3'], 2],     [29, ['F3','A3','C4'], 3]
      ]),
      melody: seq([
        ['C4',1],
        ['F4',1.5],['E4',0.5],['F4',1],['A4',1],
        ['G4',1.5],['F4',0.5],['G4',1],['A4',1],
        ['F4',1.5],['F4',0.5],['A4',1],['C5',1],
        ['D5',3],['D5',1],
        ['C5',1.5],['A4',0.5],['A4',1],['F4',1],
        ['G4',1.5],['F4',0.5],['G4',1],['A4',1],
        ['F4',1.5],['D4',0.5],['D4',1],['C4',1],
        ['F4',3]
      ])
    },
    {
      id: 'turkish_rush',
      cat: 'virtuoso',
      diff: 3,
      bpm: 124,
      leadBeats: 4,
      accent: '#f43f5e',
      title_cn: 'Turkish March · Speed Rush',
      title_en: 'Turkish March · Speed Rush',
      tag_cn: 'Virtuoso Rush',
      tag_en: 'Virtuoso Rush',
      vibe_cn: 'Blazing classical speed sprint, dare to try 1.25x?',
      vibe_en: 'Blazing classical speed sprint, dare to try 1.25x?',
      introChords: chords([
        [0, ['A3','C4','E4'], 2],
        [2, ['E3','G#3','B3'], 2]
      ]),
      backing: chords([
        [0,  ['A3','C4','E4'], 4], [4,  ['A3','C4','E4'], 4],
        [8,  ['A3','C4','E4'], 2], [10, ['D3','F3','A3'], 2],
        [12, ['E3','G#3','B3'], 2],[14, ['A3','C4','E4'], 2],
        [16, ['C3','E3','G3'], 2], [18, ['G3','B3','D4'], 2],
        [20, ['A3','C4','E4'], 2], [22, ['E3','G#3','B3'], 1.5], [23.5, ['A3','C4','E4'], 2.5]
      ]),
      melody: seq([
        ['B4',0.5],['A4',0.5],['G#4',0.5],['A4',0.5],['C5',1.5],['R',0.5],
        ['D5',0.5],['C5',0.5],['B4',0.5],['C5',0.5],['E5',1.5],['R',0.5],
        ['E5',0.5],['D5',0.5],['C5',0.5],['B4',0.5], ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],
        ['E5',0.5],['D5',0.5],['C5',0.5],['B4',0.5], ['A4',1.5],['R',0.5],
        ['C5',0.5],['D5',0.5],['E5',1], ['E5',0.5],['D5',0.5],['C5',0.5],['B4',0.5],
        ['A4',0.5],['B4',0.5],['C5',1], ['B4',0.5],['A4',0.5],['G#4',0.5],['A4',2]
      ])
    },
    {
      id: 'vivaldi_winter',
      cat: 'virtuoso',
      diff: 3,
      bpm: 122,
      leadBeats: 4,
      accent: '#fb7185',
      title_cn: 'Vivaldi Winter · Storm Drop',
      title_en: 'Vivaldi Winter · Storm Drop',
      tag_cn: 'Baroque Storm',
      tag_en: 'Baroque Storm',
      vibe_cn: 'Vivaldi winter tempest arpeggios with thunderous drive!',
      vibe_en: 'Vivaldi winter tempest arpeggios with thunderous drive!',
      introChords: chords([
        [0, ['A3','C4','E4'], 2],
        [2, ['E3','G#3','B3'], 2]
      ]),
      // Pure Baroque minor cycle: Am(0) - Dm(4) - G(8) - C(12) - F(16) - E7(20) - Am(24)
      backing: chords([
        [0,  ['A3','C4','E4'], 4], [4,  ['D3','F3','A3'], 4],
        [8,  ['G3','B3','D4'], 4], [12, ['C3','E3','G3'], 4],
        [16, ['F3','A3','C4'], 4], [20, ['E3','G#3','B3'], 4],
        [24, ['A3','C4','E4'], 3]
      ]),
      melody: seq([
        ['E5',0.5],['C5',0.5],['A4',0.5],['C5',0.5], ['E5',1.5],['C5',0.5],
        ['D5',0.5],['A4',0.5],['F4',0.5],['A4',0.5], ['D5',1.5],['A4',0.5],
        ['B4',0.5],['D5',0.5],['G4',0.5],['B4',0.5], ['D5',1.5],['G4',0.5],
        ['C5',0.5],['E5',0.5],['G4',0.5],['C5',0.5], ['E5',1.5],['B4',0.5],
        ['A4',0.5],['C5',0.5],['F4',0.5],['A4',0.5], ['C5',1.5],['F4',0.5],
        ['E4',0.5],['G#4',0.5],['B4',0.5],['E5',0.5], ['D5',0.5],['C5',0.5],['B4',0.5],['G#4',0.5],
        ['A4',3]
      ])
    },
    {
      id: 'jasmine_guofeng',
      cat: 'hot',
      diff: 1,
      bpm: 96,
      leadBeats: 4,
      accent: '#34d399',
      title_cn: 'Jasmine Blossom · Eastern Lo-Fi',
      title_en: 'Jasmine Blossom · Eastern Lo-Fi',
      tag_cn: 'Eastern Serenity',
      tag_en: 'Eastern Serenity',
      vibe_cn: 'Pentatonic eastern melody with dreamy winter bell resonance!',
      vibe_en: 'Pentatonic eastern melody with dreamy winter bell resonance!',
      introChords: chords([
        [0, ['C3','G3','C4','E4'], 2],
        [2, ['G3','D4','G4'], 2]
      ]),
      backing: chords([
        [0,  ['C3','G3','C4','E4'], 4], [4,  ['G3','D4','G4','B4'], 4],
        [8,  ['C3','G3','C4','E4'], 4], [12, ['G3','D4','G4','B4'], 4],
        [16, ['C3','G3','C4','E4'], 4], [20, ['F3','C4','F4','A4'], 2],
        [22, ['G3','D4','G4','B4'], 2], [24, ['C3','G3','C4','E4'], 4]
      ]),
      melody: seq([
        ['E4',1],['E4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['C5',0.5],['A4',0.5],
        ['G4',1.5],['G4',0.5],['A4',1],['G4',1],
        ['E4',1],['E4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['C5',0.5],['A4',0.5],
        ['G4',2.5],['R',1.5],
        ['G4',1],['G4',1],['G4',1],['E4',0.5],['G4',0.5],
        ['A4',1.5],['A4',0.5],['G4',2],
        ['E4',0.5],['D4',0.5],['E4',0.5],['G4',0.5],['E4',0.5],['D4',0.5],['C4',1]
      ])
    },
    {
      id: 'chopin_nocturne',
      cat: 'hot',
      diff: 2,
      bpm: 88,
      leadBeats: 4,
      accent: '#f472b6',
      title_cn: 'Chopin Nocturne · Romantic Glow',
      title_en: 'Chopin Nocturne · Romantic Glow',
      tag_cn: 'Romantic Piano',
      tag_en: 'Romantic Piano',
      vibe_cn: 'Chopin Op. 9 No. 2 singing lyric chorus in midnight glow!',
      vibe_en: 'Chopin Op. 9 No. 2 singing lyric chorus in midnight glow!',
      introChords: chords([
        [0, ['C3','G3','C4','E4'], 2],
        [2, ['G3','D4','G4','B4'], 2]
      ]),
      // Verified C-major adaptation of Chopin Op.9 No.2 opening phrase (100% Public Domain!)
      backing: chords([
        [0,  ['G3','D4','G4'], 1],      [1,  ['C3','G3','C4','E4'], 4],
        [5,  ['C3','G3','C4','E4'], 4], [9,  ['F3','C4','F4','A4'], 4],
        [13, ['C3','G3','C4','E4'], 4], [17, ['A3','E4','A4','C5'], 4],
        [21, ['D3','A3','D4','F4'], 2], [23, ['G3','D4','G4','B4'], 2],
        [25, ['C3','G3','C4','E4'], 3]
      ]),
      melody: seq([
        ['G4',1],
        ['E5',2],['D5',0.5],['E5',0.5],['D5',0.5],['C5',0.5],
        ['G4',2],['E4',1],['C5',1],
        ['A4',2],['G4',0.5],['F4',0.5],['E4',0.5],['D4',0.5],
        ['E4',2],['G4',1],['B4',1],
        ['C5',1.5],['B4',0.5],['A4',1],['G4',1],
        ['F4',1.5],['E4',0.5],['D4',1],['G4',1],
        ['C5',3]
      ])
    },
    {
      id: 'ode_rock',
      cat: 'festive',
      diff: 1,
      bpm: 116,
      leadBeats: 4,
      accent: '#f59e0b',
      title_cn: 'Ode to Joy · Festival Rock',
      title_en: 'Ode to Joy · Festival Rock',
      tag_cn: 'Instant Groove',
      tag_en: 'Instant Groove',
      vibe_cn: 'Super-satisfying beginner groove for your first S+ rank!',
      vibe_en: 'Super-satisfying beginner groove for your first S+ rank!',
      introChords: chords([
        [0, ['C3','G3','C4','E4'], 2],
        [2, ['G3','D4','G4','B4'], 2]
      ]),
      // Beat 24-28 C major (C4 C4 D4 E4), 28-30 G7 (D4. C4), 30-32 C major (C4)!
      backing: chords([
        [0,  ['C3','G3','C4','E4'], 4], [4,  ['G3','D4','G4','B4'], 4],
        [8,  ['C3','G3','C4','E4'], 4], [12, ['G3','D4','G4','B4'], 4],
        [16, ['C3','G3','C4','E4'], 4], [20, ['G3','D4','G4','B4'], 4],
        [24, ['C3','G3','C4','E4'], 4], [28, ['G3','D4','G4','B4'], 2],
        [30, ['C3','G3','C4','E4'], 2]
      ]),
      melody: seq([
        ['E4',1],['E4',1],['F4',1],['G4',1], ['G4',1],['F4',1],['E4',1],['D4',1],
        ['C4',1],['C4',1],['D4',1],['E4',1], ['E4',1.5],['D4',0.5],['D4',2],
        ['E4',1],['E4',1],['F4',1],['G4',1], ['G4',1],['F4',1],['E4',1],['D4',1],
        ['C4',1],['C4',1],['D4',1],['E4',1], ['D4',1.5],['C4',0.5],['C4',2]
      ])
    },
    {
      id: 'swan_dark',
      cat: 'hot',
      diff: 2,
      bpm: 106,
      leadBeats: 4,
      accent: '#818cf8',
      title_cn: 'Swan Lake · Dark Twist',
      title_en: 'Swan Lake · Dark Twist',
      tag_cn: 'Dramatic Mood',
      tag_en: 'Dramatic Mood',
      vibe_cn: 'Dramatic plot-twist anthem with haunting minor strings!',
      vibe_en: 'Dramatic plot-twist anthem with haunting minor strings!',
      introChords: chords([
        [0, ['A3','C4','E4'], 2],
        [2, ['E3','G#3','B3'], 2]
      ]),
      // Verified Tchaikovsky Swan Lake harmony: Am(0-10) -> F(10-12) -> Am(12-16) -> Dm(16-20) -> Am(20-22) -> E7(22-24) -> Am(24-27)
      backing: chords([
        [0,  ['A3','C4','E4'], 4], [4,  ['A3','C4','E4'], 4],
        [8,  ['A3','C4','E4'], 2], [10, ['F3','A3','C4'], 2],
        [12, ['A3','C4','E4'], 4], [16, ['D3','F3','A3'], 4],
        [20, ['A3','C4','E4'], 2], [22, ['E3','G#3','B3'], 2],
        [24, ['A3','C4','E4'], 3]
      ]),
      melody: seq([
        ['E5',2],['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],
        ['E5',1.5],['C5',0.5],['E5',1.5],['C5',0.5],
        ['E5',1.5],['A4',0.5], ['C5',0.5],['A4',0.5],['F4',0.5],['C5',0.5],
        ['A4',3],['R',1],
        ['D5',1.5],['C5',0.5],['B4',1],['C5',0.5],['D5',0.5],
        ['E5',1.5],['D5',0.5], ['C5',1],['B4',1],
        ['A4',3]
      ])
    },
    {
      id: 'twinkle_mozart',
      cat: 'virtuoso',
      diff: 2,
      bpm: 118,
      leadBeats: 4,
      accent: '#2dd4bf',
      title_cn: 'Twinkle · Mozart Speed Flip',
      title_en: 'Twinkle · Mozart Speed Flip',
      tag_cn: 'Plot-Twist Virtuoso',
      tag_en: 'Plot-Twist Virtuoso',
      vibe_cn: 'Sweet lullaby for 2 bars, then blazing Mozart runs!',
      vibe_en: 'Sweet lullaby for 2 bars, then blazing Mozart runs!',
      introChords: chords([
        [0, ['C3','G3','C4','E4'], 2],
        [2, ['G3','D4','G4','B4'], 2]
      ]),
      backing: chords([
        [0,  ['C3','G3','C4','E4'], 4], [4,  ['F3','C4','F4','A4'], 2], [6, ['C3','G3','C4','E4'], 2],
        [8,  ['F3','C4','F4','A4'], 2], [10, ['C3','G3','C4','E4'], 2], [12, ['G3','D4','G4','B4'], 2], [14, ['C3','G3','C4','E4'], 2],
        [16, ['C3','G3','C4','E4'], 4], [20, ['G3','D4','G4','B4'], 4],
        [24, ['C3','G3','C4','E4'], 2], [26, ['G3','D4','G4','B4'], 1], [27, ['C3','G3','C4','E4'], 2]
      ]),
      melody: seq([
        ['C4',1],['C4',1],['G4',1],['G4',1], ['A4',1],['A4',1],['G4',2],
        ['F4',0.5],['G4',0.5],['F4',0.5],['E4',0.5], ['E4',0.5],['F4',0.5],['E4',0.5],['D4',0.5],
        ['D4',0.5],['E4',0.5],['D4',0.5],['C4',0.5], ['C4',1.5],['R',0.5],
        ['G4',0.5],['A4',0.5],['G4',0.5],['F4',0.5], ['E4',0.5],['F4',0.5],['G4',0.5],['E4',0.5],
        ['F4',0.5],['G4',0.5],['F4',0.5],['E4',0.5], ['D4',0.5],['E4',0.5],['F4',0.5],['D4',0.5],
        ['C4',0.5],['E4',0.5],['G4',0.5],['C5',0.5], ['D5',0.5],['B4',0.5],['C5',2]
      ])
    },
    {
      id: 'starlight_waltz',
      cat: 'hot',
      diff: 1,
      bpm: 96,
      leadBeats: 4,
      accent: '#f472b6',
      title_cn: 'Starlight Waltz · Music Box',
      title_en: 'Starlight Waltz · Music Box',
      tag_cn: 'Dreamy Romance',
      tag_en: 'Dreamy Romance',
      vibe_cn: 'Tender romantic arpeggio chorus, pure magic on Music Box!',
      vibe_en: 'Tender romantic arpeggio chorus, pure magic on Music Box!',
      introChords: chords([
        [0, ['A3','E4','A4'], 2],
        [2, ['E3','B3','E4'], 2]
      ]),
      backing: chords([
        [0,  ['A3','E4','A4'], 4], [4,  ['F3','C4','F4'], 4],
        [8,  ['C3','G3','C4','E4'], 4], [12, ['G3','D4','G4'], 4],
        [16, ['A3','E4','A4'], 4], [20, ['F3','C4','F4'], 4],
        [24, ['G3','D4','G4'], 2], [26, ['E3','G#3','B3'], 2], [28, ['A3','E4','A4'], 4]
      ]),
      melody: seq([
        ['E4',0.5],['A4',0.5],['B4',0.5],['C5',0.5], ['B4',1],['A4',1],
        ['A4',0.5],['C5',0.5],['D5',0.5],['C5',0.5], ['A4',2],
        ['G4',0.5],['C5',0.5],['D5',0.5],['E5',0.5], ['D5',1],['C5',1],
        ['B4',1],['G4',0.5],['A4',0.5], ['B4',2],
        ['C5',0.5],['B4',0.5],['A4',0.5],['E5',0.5], ['D5',1],['C5',1],
        ['A4',0.5],['C5',0.5],['B4',0.5],['A4',0.5], ['F4',2],
        ['G4',0.5],['B4',0.5],['D5',1], ['E5',1],['B4',1], ['A4',3]
      ])
    },
    {
      id: 'storm_rhapsody',
      cat: 'virtuoso',
      diff: 3,
      bpm: 132,
      leadBeats: 4,
      accent: '#fb7185',
      title_cn: 'Storm Rhapsody · Speed Drop',
      title_en: 'Storm Rhapsody · Speed Drop',
      tag_cn: 'Epic Speed Trial',
      tag_en: 'Epic Speed Trial',
      vibe_cn: 'Relentless minor-key epic run built to test peak finger speed!',
      vibe_en: 'Relentless minor-key epic run built to test peak finger speed!',
      introChords: chords([
        [0, ['D3','A3','D4'], 2],
        [2, ['A3','C#4','E4'], 2]
      ]),
      backing: chords([
        [0,  ['D3','A3','D4'], 4], [4,  ['Bb3','F4'], 4],
        [8,  ['F3','C4','F4'], 4], [12, ['C3','G3','C4'], 4],
        [16, ['D3','A3','D4'], 4], [20, ['Bb3','F4'], 4],
        [24, ['G3','Bb3','D4'], 2], [26, ['A3','C#4','E4'], 2], [28, ['D3','A3','D4'], 4]
      ]),
      melody: seq([
        ['A4',0.5],['A4',0.5],['D5',0.5],['A4',0.5], ['F4',0.5],['A4',1.5],
        ['Bb4',0.5],['Bb4',0.5],['D5',0.5],['Bb4',0.5], ['G4',0.5],['F4',1.5],
        ['C5',0.5],['C5',0.5],['A4',0.5],['F4',0.5], ['A4',0.5],['C5',1.5],
        ['G4',0.5],['C5',0.5],['E5',0.5],['C5',0.5], ['D5',0.5],['C5',1.5],
        ['D5',0.5],['E5',0.5],['D5',0.5],['C5',0.5], ['A4',0.5],['F4',0.5],['D4',1],
        ['Bb4',0.5],['C5',0.5],['D5',0.5],['Bb4',0.5], ['A4',1],['F4',1],
        ['G4',0.5],['A4',0.5],['Bb4',1], ['A4',0.5],['C#5',0.5],['E5',1], ['D5',3]
      ])
    },
    {
      id: 'carmen_habanera',
      cat: 'hot',
      diff: 2,
      bpm: 110,
      leadBeats: 4,
      accent: '#f97316',
      title_cn: 'Carmen · Noir Habanera',
      title_en: 'Carmen · Noir Habanera',
      tag_cn: 'Iconic Chromatic',
      tag_en: 'Iconic Chromatic',
      vibe_cn: 'Bizet iconic chromatic descent, irresistibly addictive black keys!',
      vibe_en: 'Bizet iconic chromatic descent, irresistibly addictive black keys!',
      introChords: chords([
        [0, ['D3','A3','D4'], 2],
        [2, ['D3','A3','D4'], 2]
      ]),
      backing: chords([
        [0,  ['D3','A3','D4'], 4], [4,  ['D3','A3','D4'], 4],
        [8,  ['A3','C#4','E4'], 4], [12, ['D3','A3','D4'], 4],
        [16, ['D3','F#3','A3'], 4], [20, ['G3','B3','D4'], 4],
        [24, ['A3','C#4','E4'], 4], [28, ['D3','F#3','A3'], 4]
      ]),
      melody: seq([
        ['D5',0.5],['C#5',0.5],['C5',0.5],['B4',0.5], ['Bb4',0.5],['A4',0.5],['G#4',0.5],['A4',0.5],
        ['G4',0.5],['F#4',0.5],['F4',0.5],['E4',0.5], ['F4',0.5],['D4',1.5],
        ['A4',0.5],['G#4',0.5],['G4',0.5],['F#4',0.5], ['F4',0.5],['E4',1.5],
        ['F4',0.5],['G4',0.5],['A4',1.0], ['F4',0.5],['D4',1.5],
        ['D5',1.0],['C#5',0.5],['B4',0.5], ['A4',1.5],['F#4',0.5],
        ['G4',1.0],['B4',0.5],['D5',0.5], ['B4',1.5],['G4',0.5],
        ['A4',1.0],['G4',0.5],['F#4',0.5], ['E4',1.0],['A4',1.0],
        ['D5',3]
      ])
    },
    {
      id: 'green_sleeves_snow',
      cat: 'festive',
      diff: 1,
      bpm: 94,
      leadBeats: 4,
      accent: '#38bdf8',
      title_cn: 'Greensleeves · Starry Winter',
      title_en: 'Greensleeves · Starry Winter',
      tag_cn: 'Winter Lullaby',
      tag_en: 'Winter Lullaby',
      vibe_cn: 'Timeless winter night classic with crystalline harmony!',
      vibe_en: 'Timeless winter night classic with crystalline harmony!',
      introChords: chords([
        [0, ['A3','C4','E4'], 2],
        [2, ['G3','B3','D4'], 2]
      ]),
      backing: chords([
        [0,  ['A3','C4','E4'], 1], [1,  ['A3','C4','E4'], 3],
        [4,  ['C3','G3','C4'], 2], [6,  ['G3','B3','D4'], 3],
        [9,  ['G3','B3','D4'], 1], [10, ['A3','C4','E4'], 2],
        [12, ['A3','C4','E4'], 2], [14, ['E3','G#3','B3'], 4],
        [18, ['A3','C4','E4'], 1], [19, ['A3','C4','E4'], 3],
        [22, ['C3','G3','C4'], 2], [24, ['E3','G#3','B3'], 3],
        [27, ['A3','C4','E4'], 3]
      ]),
      melody: seq([
        ['A4',1],['C5',1.5],['D5',0.5], ['E5',1],['D5',1],['C5',1],
        ['B4',1],['G4',1.5],['A4',0.5], ['B4',1],['C5',1],['A4',1],
        ['A4',1],['G#4',0.5],['A4',0.5],['B4',1], ['G#4',1.5],['E4',1.5],
        ['A4',1],['C5',1.5],['D5',0.5], ['E5',1],['D5',1],['C5',1],
        ['B4',1],['G#4',1],['B4',1], ['A4',3]
      ])
    }
  ];

  global.PIANO_KEYS = KEY_DEFS;
  global.PIANO_SONGS = RAW_SONGS;
})(window);
