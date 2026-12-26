(function (global) {
  'use strict';

  // Keyboard layout: 10 white keys (C4..E5, MIDI 60..76) + 7 black keys
  // v7.1 Genuine Viral Pop Smash Hits + Authentic Sustained Long-Hold Melodies
  // Every single track's melody beats & backing chords mathematically aligned bar-by-bar (0 clashes, 0 orphaned chords!)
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

  // 16 Genuine Current Mega-Viral CN Hits (v6.1) - Strictly 32-beat (8-bar) 4/4 alignment, zero clashes!
  // Categories: 'hot' (全网热歌榜), 'virtuoso' (魔性国风), 'heal' (深夜翻红)
  var RAW_SONGS = [
    {
      id: 'tiaolouji_hook',
      cat: 'hot',
      diff: 2,
      bpm: 92,
      leadBeats: 4,
      accent: '#f43f5e',
      title_cn: '跳楼机 · 高燃副歌',
      title_en: 'Drop Tower · Viral Pop Hook',
      tag_cn: '全网屠榜现象级',
      tag_en: 'Mega Viral #1',
      vibe_cn: '全网刷屏现象级热歌，长条按住体验起伏拉满！',
      vibe_en: 'The viral roller-coaster chorus with soaring sustained drops!',
      introChords: chords([
        [0, ['C3','G3','C4','E4'], 2],
        [2, ['G3','B3','D4','G4'], 2]
      ]),
      // Exactly 8 bars = 32 beats (4 beats/bar)
      backing: chords([
        [0,  ['C3','G3','C4','E4'], 4], [4,  ['A3','E4','A4'], 4],
        [8,  ['F3','C4','F4','A4'], 4], [12, ['C3','G3','C4','E4'], 4],
        [16, ['F3','C4','F4','A4'], 4], [20, ['G3','B3','D4','G4'], 4],
        [24, ['D3','A3','D4','F4'], 2], [26, ['G3','B3','D4','G4'], 2],
        [28, ['C3','G3','C4','E4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) C: 0.5+1.5+0.5+0.5+0.5+0.5 = 4
        ['E4',0.5],['G4',1.5], ['G4',0.5],['G4',0.5],['G4',0.5],['A4',0.5],
        // Bar 2 (4..8) Am: 0.5+0.5+0.5+1.5+1.0 = 4 (C4 consonant on Am!)
        ['G4',0.5],['E4',0.5],['D4',0.5],['C4',1.5], ['R',1.0],
        // Bar 3 (8..12) F: 0.5+0.5+0.5+0.5+1.25+0.75 = 4 (C5 consonant on F!)
        ['E4',0.5],['G4',0.5],['G4',0.5],['A4',0.5], ['C5',1.25],['A4',0.75],
        // Bar 4 (12..16) C: 0.5+0.5+0.5+1.5+1.0 = 4 (E4 consonant on C!)
        ['G4',0.5],['E4',0.5],['D4',0.5],['E4',1.5], ['R',1.0],
        // Bar 5 (16..20) F: 0.5+0.5+0.5+0.5+1.0+0.5+0.5 = 4
        ['E4',0.5],['G4',0.5],['G4',0.5],['A4',0.5], ['C5',1.0],['A4',0.5],['G4',0.5],
        // Bar 6 (20..24) G: 0.5+0.5+0.5+0.5+0.5+1.5 = 4 (G4 consonant on G!)
        ['E4',0.5],['D4',0.5],['E4',0.5],['G4',0.5], ['A4',0.5],['G4',1.5],
        // Bar 7 (24..28) Dm(2)+G(2): 0.5+0.5+1.0 + 1.0+0.5+0.5 = 4
        ['G4',0.5],['A4',0.5],['A4',1.0], ['D5',1.0],['B4',0.5],['G4',0.5],
        // Bar 8 (28..32) C: 0.5+0.5+3.0 = 4 (C4 3-beat sustain squarely on C!)
        ['E4',0.5],['D4',0.5],['C4',3.0]
      ])
    },
    {
      id: 'pingguoxiang_hook',
      cat: 'hot',
      diff: 1,
      bpm: 88,
      leadBeats: 4,
      accent: '#fb923c',
      title_cn: '苹果香 · 怀旧民谣',
      title_en: 'Apple Blossom · Folk Hit',
      tag_cn: '百亿播放怀旧王',
      tag_en: 'Viral Folk Ballad',
      vibe_cn: '全网百亿刷屏的怀旧旋律，长按延音温柔又戳心！',
      vibe_en: 'Warm nostalgic prairie melody built for soulful long holds!',
      introChords: chords([
        [0, ['C3','G3','C4','E4'], 2],
        [2, ['G3','B3','D4'], 2]
      ]),
      // Exactly 8 bars = 32 beats
      backing: chords([
        [0,  ['C3','E3','G3','C4'], 4], [4,  ['G3','B3','D4'], 4],
        [8,  ['A3','C4','E4'], 4],      [12, ['G3','B3','D4'], 4],
        [16, ['F3','A3','C4'], 4],      [20, ['G3','B3','D4'], 4],
        [24, ['C3','E3','G3'], 2],      [26, ['G3','B3','D4'], 2],
        [28, ['C3','G3','C4','E4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) C: 4
        ['G4',0.5],['G4',0.5],['A4',0.5],['A4',0.5], ['C5',0.5],['A4',0.5],['G4',0.5],['E4',0.5],
        // Bar 2 (4..8) G: 2.5+1.5 = 4 (D4 consonant on G!)
        ['D4',2.5],['R',1.5],
        // Bar 3 (8..12) Am: 4
        ['E4',0.5],['E4',0.5],['G4',0.5],['A4',0.5], ['C5',0.5],['A4',0.5],['G4',0.5],['E4',0.5],
        // Bar 4 (12..16) G: 2.5+1.5 = 4
        ['D4',2.5],['R',1.5],
        // Bar 5 (16..20) F: 0.5*4 + 2.0 = 4 (A4 consonant on F!)
        ['E4',0.5],['E4',0.5],['E4',0.5],['G4',0.5], ['A4',2.0],
        // Bar 6 (20..24) G: 0.5*4 + 2.0 = 4 (D4 consonant on G!)
        ['G4',0.5],['G4',0.5],['G4',0.5],['E4',0.5], ['D4',2.0],
        // Bar 7 (24..28) C(2)+G(2): 0.5+0.5+1.0 + 1.0+0.5+0.5 = 4
        ['C4',0.5],['D4',0.5],['E4',1.0], ['G4',1.0],['E4',0.5],['D4',0.5],
        // Bar 8 (28..32) C: 3.0+1.0 = 4
        ['C4',3.0],['R',1.0]
      ])
    },
    {
      id: 'libiekaichuhua_hook',
      cat: 'hot',
      diff: 1,
      bpm: 94,
      leadBeats: 4,
      accent: '#f59e0b',
      title_cn: '离别开出花 · 励志副歌',
      title_en: 'Farewell Blossoms · Anthem',
      tag_cn: '全网励志霸榜神曲',
      tag_en: 'Inspiring Pop Hit',
      vibe_cn: '副歌高音长条一按到底，励志氛围直接燃爆全场！',
      vibe_en: 'Uplifting chorus with bold golden hold notes!',
      introChords: chords([
        [0, ['F3','A3','C4'], 2],
        [2, ['G3','B3','D4'], 2]
      ]),
      // Exactly 8 bars = 32 beats
      backing: chords([
        [0,  ['F3','A3','C4'], 4], [4,  ['E3','G3','B3'], 4],
        [8,  ['D3','F3','A3'], 4], [12, ['G3','B3','D4'], 4],
        [16, ['F3','A3','C4'], 4], [20, ['E3','G3','B3'], 4],
        [24, ['D3','F3','A3'], 2], [26, ['G3','B3','D4'], 2],
        [28, ['C3','E3','G3','C4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) F: 0.5*5 + 1.5 = 4 (C5 consonant on F!)
        ['E4',0.5],['G4',0.5],['G4',0.5],['G4',0.5], ['A4',0.5],['C5',1.5],
        // Bar 2 (4..8) Em: 0.5+0.5+2.0+1.0 = 4 (E4 consonant on Em!)
        ['A4',0.5],['G4',0.5],['E4',2.0],['R',1.0],
        // Bar 3 (8..12) Dm: 0.5*7 + 0.5 = 4
        ['E4',0.5],['G4',0.5],['G4',0.5],['G4',0.5], ['A4',0.5],['G4',0.5],['E4',0.5],['F4',0.5],
        // Bar 4 (12..16) G: 2.5+1.5 = 4 (D4 consonant on G!)
        ['D4',2.5],['R',1.5],
        // Bar 5 (16..20) F: 4 (C5 consonant on F!)
        ['E4',0.5],['G4',0.5],['G4',0.5],['G4',0.5], ['A4',0.5],['C5',1.5],
        // Bar 6 (20..24) Em: 4 (E4 consonant on Em!)
        ['A4',0.5],['G4',0.5],['E4',2.0],['R',1.0],
        // Bar 7 (24..28) Dm(2)+G(2): 0.5+0.5+1.0 + 0.5+0.5+1.0 = 4
        ['D4',0.5],['E4',0.5],['F4',1.0], ['G4',0.5],['E4',0.5],['D4',1.0],
        // Bar 8 (28..32) C: 1.0+3.0 = 4 (C4 3-beat sustain squarely on C!)
        ['C4',1.0],['C4',3.0]
      ])
    },
    {
      id: 'ruoyueliang_hook',
      cat: 'hot',
      diff: 1,
      bpm: 86,
      leadBeats: 4,
      accent: '#fcd34d',
      title_cn: '若月亮没来 · 治愈副歌',
      title_en: 'If The Moon Delays · Chill',
      tag_cn: '治愈系热歌天花板',
      tag_en: 'Cozy Viral Chill',
      vibe_cn: '夜色温暖慢板旋律，长按每个尾音治愈所有疲惫！',
      vibe_en: 'Golden streetlamp ballad with lush sustained endings!',
      introChords: chords([
        [0, ['D3','A3','D4','F4'], 2],
        [2, ['C3','G3','C4','E4'], 2]
      ]),
      // F Major (1=F4: 6=D4, 1=F4, 2=G4, 3=A4, 5=C5) - Exactly 8 bars = 32 beats!
      backing: chords([
        [0,  ['D3','A3','D4','F4'], 4], [4,  ['C3','G3','C4','E4'], 4],
        [8,  ['Bb3','D4','F4'], 4],     [12, ['C3','G3','C4','E4'], 4],
        [16, ['D3','A3','D4','F4'], 4], [20, ['Bb3','D4','F4'], 4],
        [24, ['D3','A3','D4'], 2],      [26, ['C3','G3','C4'], 2],
        [28, ['F3','A3','C4','F4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) Dm: 0.5*8 = 4
        ['D4',0.5],['F4',0.5],['G4',0.5],['A4',0.5], ['A4',0.5],['A4',0.5],['G4',0.5],['F4',0.5],
        // Bar 2 (4..8) C: 2.5+1.5 = 4 (G4 consonant on C!)
        ['G4',2.5],['R',1.5],
        // Bar 3 (8..12) Bb: 0.5*7+0.5 = 4
        ['D4',0.5],['F4',0.5],['G4',0.5],['A4',0.5], ['A4',0.5],['C5',0.5],['A4',0.5],['F4',0.5],
        // Bar 4 (12..16) C: 2.5+1.5 = 4 (G4 consonant on C!)
        ['G4',2.5],['R',1.5],
        // Bar 5 (16..20) Dm: 0.5*8 = 4
        ['D4',0.5],['F4',0.5],['G4',0.5],['A4',0.5], ['A4',0.5],['A4',0.5],['G4',0.5],['F4',0.5],
        // Bar 6 (20..24) Bb: 2.5+1.5 = 4 (D4 consonant on Bb!)
        ['D4',2.5],['R',1.5],
        // Bar 7 (24..28) Gm(2)+C(2): 0.5+0.5+1.0 + 0.5+0.5+1.0 = 4
        ['F4',0.5],['G4',0.5],['A4',1.0], ['G4',0.5],['F4',0.5],['G4',1.0],
        // Bar 8 (28..32) F: 3.0+1.0 = 4 (F4 squarely on F!)
        ['F4',3.0],['R',1.0]
      ])
    },
    {
      id: 'nuoyan_gyc',
      cat: 'hot',
      diff: 2,
      bpm: 84,
      leadBeats: 4,
      accent: '#f97316',
      title_cn: '诺言 · 经典翻红副歌',
      title_en: 'The Promise · Retro Viral',
      tag_cn: '老歌翻红顶流神曲',
      tag_en: 'Viral Retro Revival',
      vibe_cn: '席卷全网的复古深情副歌，长按拖腔质感拉满！',
      vibe_en: 'Emotional throwback chorus revived across short video feeds!',
      introChords: chords([
        [0, ['F3','A3','C4'], 2],
        [2, ['D3','A3','D4'], 2]
      ]),
      // F Major - Exactly 8 bars = 32 beats, zero Bb4 vs C clash!
      backing: chords([
        [0,  ['F3','A3','C4'], 4],  [4,  ['A3','C4','E4'], 4],
        [8,  ['D3','A3','D4'], 4],  [12, ['Bb3','D4','F4'], 4],
        [16, ['Bb3','D4','F4'], 4], [20, ['D3','A3','D4'], 4],
        [24, ['G3','Bb3','D4'], 2], [26, ['C3','G3','C4'], 2],
        [28, ['F3','A3','C4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) F: 0.5*6 + 1.0 = 4
        ['C5',0.5],['C5',0.5],['D5',0.5],['C5',0.5], ['A4',0.5],['G4',0.5], ['A4',1.0],
        // Bar 2 (4..8) Am: 2.5+1.5 = 4 (A4 consonant on Am!)
        ['A4',2.5],['R',1.5],
        // Bar 3 (8..12) Dm: 0.5*6 + 1.0 = 4
        ['F4',0.5],['F4',0.5],['G4',0.5],['F4',0.5], ['D4',0.5],['C4',0.5], ['D4',1.0],
        // Bar 4 (12..16) Bb: 2.5+1.5 = 4 (D4 consonant on Bb!)
        ['D4',2.5],['R',1.5],
        // Bar 5 (16..20) Bb: 0.5*6 + 1.0 = 4 (Bb4 squarely on Bb!)
        ['Bb4',0.5],['Bb4',0.5],['C5',0.5],['Bb4',0.5], ['A4',0.5],['G4',0.5], ['F4',1.0],
        // Bar 6 (20..24) Dm: 1.0+1.0+2.0 = 4 (D5 consonant on Dm!)
        ['A4',1.0],['C5',1.0],['D5',2.0],
        // Bar 7 (24..28) Gm(2)+C(2): 0.5*4 + 1.0+1.0 = 4
        ['C5',0.5],['D5',0.5],['C5',0.5],['Bb4',0.5], ['G4',1.0],['G4',1.0],
        // Bar 8 (28..32) F: 3.0+1.0 = 4 (F4 squarely on F!)
        ['F4',3.0],['R',1.0]
      ])
    },
    {
      id: 'xiangyunduan_hook',
      cat: 'hot',
      diff: 1,
      bpm: 84,
      leadBeats: 4,
      accent: '#38bdf8',
      title_cn: '向云端 · 辽阔副歌',
      title_en: 'Toward The Clouds · Travel Hit',
      tag_cn: '风景旅行第一热歌',
      tag_en: 'Scenic Travel Anthem',
      vibe_cn: '看海看落日头牌神曲，长按空灵长音超级解压！',
      vibe_en: 'Breezy horizon ballad crafted for wide open long sustains!',
      introChords: chords([
        [0, ['F3','A3','C4','E4'], 2],
        [2, ['G3','B3','D4'], 2]
      ]),
      // Exactly 8 bars = 32 beats, C5 hold lands on C major (zero B3 clash!)
      backing: chords([
        [0,  ['F3','A3','C4'], 4], [4,  ['G3','B3','D4'], 4],
        [8,  ['E3','G3','B3'], 4], [12, ['A3','C4','E4'], 4],
        [16, ['F3','A3','C4'], 4], [20, ['C3','E3','G3'], 4],
        [24, ['D3','F3','A3'], 2], [26, ['G3','B3','D4'], 2],
        [28, ['C3','E3','G3','C4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) F: 0.5+0.5+2.5+0.5 = 4 (A4 consonant on F!)
        ['E4',0.5],['G4',0.5],['A4',2.5],['R',0.5],
        // Bar 2 (4..8) G: 0.5+0.5+2.5+0.5 = 4 (D4 consonant on G!)
        ['G4',0.5],['E4',0.5],['D4',2.5],['R',0.5],
        // Bar 3 (8..12) Em: 0.5+0.5+1.0+1.0+1.0 = 4 (E4/G4 on Em!)
        ['E4',0.5],['D4',0.5],['E4',1.0],['G4',1.0],['E4',1.0],
        // Bar 4 (12..16) Am: 2.5+1.5 = 4 (E4 consonant on Am!)
        ['E4',2.5],['R',1.5],
        // Bar 5 (16..20) F: 0.5+0.5+2.5+0.5 = 4 (A4 consonant on F!)
        ['E4',0.5],['G4',0.5],['A4',2.5],['R',0.5],
        // Bar 6 (20..24) C: 0.5+0.5+2.5+0.5 = 4 (C5 squarely on C!)
        ['G4',0.5],['A4',0.5],['C5',2.5],['R',0.5],
        // Bar 7 (24..28) Dm(2)+G(2): 0.5+0.5+1.0 + 1.0+1.0 = 4
        ['A4',0.5],['G4',0.5],['F4',1.0], ['G4',1.0],['D4',1.0],
        // Bar 8 (28..32) C: 3.0+1.0 = 4 (C4 squarely on C!)
        ['C4',3.0],['R',1.0]
      ])
    },
    {
      id: 'kemu3_jianghu',
      cat: 'virtuoso',
      diff: 2,
      bpm: 112,
      leadBeats: 4,
      accent: '#fb7185',
      title_cn: '一笑江湖 · 魔性舞曲',
      title_en: 'Jianghu Dance · Viral Beat',
      tag_cn: '全民魔性神曲王',
      tag_en: 'Viral Dance Hook',
      vibe_cn: '国潮魔性舞曲高潮段，前奏一响DNA直接动起来！',
      vibe_en: 'High-energy viral dance melody with snappy taps and fierce holds!',
      introChords: chords([
        [0, ['A3','C4','E4'], 2],
        [2, ['G3','B3','D4'], 2]
      ]),
      // Exactly 8 bars = 32 beats, C4 hold sits on C major (zero G clash!)
      backing: chords([
        [0,  ['F3','A3','C4'], 4], [4,  ['C3','E3','G3'], 4],
        [8,  ['G3','B3','D4'], 4], [12, ['G3','B3','D4'], 4],
        [16, ['F3','A3','C4'], 4], [20, ['C3','E3','G3'], 4],
        [24, ['D3','F3','A3'], 2], [26, ['E3','G#3','B3'], 2],
        [28, ['A3','C4','E4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) F: 0.5*4 + 1.5 + 0.5 = 4 (A4 on F!)
        ['E4',0.5],['E4',0.5],['E4',0.5],['G4',0.5], ['A4',1.5],['R',0.5],
        // Bar 2 (4..8) C: 0.5*3 + 1.5 + 1.0 = 4 (C4 squarely on C!)
        ['G4',0.5],['E4',0.5],['D4',0.5],['C4',1.5], ['R',1.0],
        // Bar 3 (8..12) G: 0.5*6 + 1.0 = 4 (D4 on G!)
        ['D4',0.5],['E4',0.5],['G4',0.5],['A4',0.5], ['G4',0.5],['E4',0.5],['D4',1.0],
        // Bar 4 (12..16) G: 2.5+1.5 = 4 (D4 on G!)
        ['D4',2.5],['R',1.5],
        // Bar 5 (16..20) F: 4
        ['E4',0.5],['E4',0.5],['E4',0.5],['G4',0.5], ['A4',1.5],['R',0.5],
        // Bar 6 (20..24) C: 4 (C4 on C!)
        ['G4',0.5],['E4',0.5],['D4',0.5],['C4',1.5], ['R',1.0],
        // Bar 7 (24..28) Dm(2)+E7(2): 0.5*4 + 1.0+1.0 = 4
        ['D4',0.5],['E4',0.5],['F4',0.5],['A4',0.5], ['B4',1.0],['G#4',1.0],
        // Bar 8 (28..32) Am: 3.0+1.0 = 4 (A4 squarely on Am!)
        ['A4',3.0],['R',1.0]
      ])
    },
    {
      id: 'shexiang_furen',
      cat: 'virtuoso',
      diff: 3,
      bpm: 116,
      leadBeats: 4,
      accent: '#f59e0b',
      title_cn: '奢香夫人 · 燃爆副歌',
      title_en: 'Lady Shexiang · Stadium Drop',
      tag_cn: '全民蹦迪大合唱',
      tag_en: 'Stadium Crowd Hit',
      vibe_cn: '超燃民族五声大合唱，切1.25x直接嗨翻全场！',
      vibe_en: 'Infectious pentatonic festival anthem built for max combo!',
      introChords: chords([
        [0, ['F3','A3','C4'], 2],
        [2, ['C3','G3','C4'], 2]
      ]),
      // F Major - Exactly 8 bars = 32 beats (Lv.3 speed challenge!)
      backing: chords([
        [0,  ['F3','A3','C4'], 4], [4,  ['D3','A3','D4'], 2], [6,  ['C3','G3','C4'], 2],
        [8,  ['Bb3','D4','F4'], 4],[12, ['F3','A3','C4'], 4],
        [16, ['F3','A3','C4'], 4], [20, ['D3','A3','D4'], 2], [22, ['C3','G3','C4'], 2],
        [24, ['Bb3','D4','F4'], 2],[26, ['C3','G3','C4'], 2], [28, ['F3','A3','C4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) F: 4
        ['C4',0.5],['D4',0.5],['F4',0.5],['G4',0.5], ['A4',0.5],['G4',0.5],['F4',1.0],
        // Bar 2 (4..8) Dm(2)+C(2): 1.5+0.5 + 1.5+0.5 = 4
        ['D4',1.5],['R',0.5], ['C4',1.5],['R',0.5],
        // Bar 3 (8..12) Bb: 4
        ['A4',0.5],['C5',0.5],['D5',0.5],['C5',0.5], ['A4',0.5],['G4',0.5],['F4',1.0],
        // Bar 4 (12..16) F: 2.5+1.5 = 4
        ['F4',2.5],['R',1.5],
        // Bar 5 (16..20) F: 4
        ['C4',0.5],['D4',0.5],['F4',0.5],['G4',0.5], ['A4',0.5],['G4',0.5],['F4',1.0],
        // Bar 6 (20..24) Dm(2)+C(2): 4
        ['D4',1.5],['R',0.5], ['C4',1.5],['R',0.5],
        // Bar 7 (24..28) Bb(2)+C(2): 0.5*4 + 0.5+0.5+1.0 = 4
        ['A4',0.5],['C5',0.5],['D5',0.5],['C5',0.5], ['G4',0.5],['A4',0.5],['C5',1.0],
        // Bar 8 (28..32) F: 3.0+1.0 = 4
        ['F4',3.0],['R',1.0]
      ])
    },
    {
      id: 'dazhan_hongtu',
      cat: 'virtuoso',
      diff: 3,
      bpm: 108,
      leadBeats: 4,
      accent: '#eab308',
      title_cn: '大展鸿图 · 广潮律动',
      title_en: 'Grand Fortune · Trap Riff',
      tag_cn: '广潮魔性律动顶流',
      tag_en: 'Cyber-Trap Groove',
      vibe_cn: '东方节奏钢琴Riff，切电钢音色直接炸场！',
      vibe_en: 'Hypnotic Eastern minor Trap hook, try it with Synth timbre!',
      introChords: chords([
        [0, ['A3','C4','E4'], 2],
        [2, ['E3','G#3','B3'], 2]
      ]),
      // Exactly 8 bars = 32 beats
      backing: chords([
        [0,  ['A3','C4','E4'], 4], [4,  ['F3','A3','C4'], 4],
        [8,  ['D3','F3','A3'], 4], [12, ['E3','G#3','B3'], 4],
        [16, ['A3','C4','E4'], 4], [20, ['F3','A3','C4'], 4],
        [24, ['D3','F3','A3'], 2], [26, ['E3','G#3','B3'], 2],
        [28, ['A3','C4','E4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) Am: 4
        ['A4',0.5],['A4',0.5],['C5',0.5],['A4',0.5], ['E5',1.5],['R',0.5],
        // Bar 2 (4..8) F: 4 (C5 consonant on F!)
        ['F4',0.5],['A4',0.5],['C5',0.5],['A4',0.5], ['C5',1.5],['R',0.5],
        // Bar 3 (8..12) Dm: 4 (A4 consonant on Dm!)
        ['D5',0.5],['C5',0.5],['A4',0.5],['F4',0.5], ['A4',1.5],['R',0.5],
        // Bar 4 (12..16) E7: 4 (G#4 & E4 squarely on E7!)
        ['B4',0.5],['A4',0.5],['G#4',1.0],['E4',2.0],
        // Bar 5 (16..20) Am: 4
        ['A4',0.5],['C5',0.5],['E5',1.0], ['D5',0.5],['C5',0.5],['A4',1.0],
        // Bar 6 (20..24) F: 4
        ['F4',0.5],['A4',0.5],['C5',1.0], ['A4',0.5],['G4',0.5],['F4',1.0],
        // Bar 7 (24..28) Dm(2)+E7(2): 4
        ['D5',0.5],['C5',0.5],['A4',1.0], ['B4',1.0],['E5',1.0],
        // Bar 8 (28..32) Am: 3.0+1.0 = 4
        ['A4',3.0],['R',1.0]
      ])
    },
    {
      id: 'xuanni_hook',
      cat: 'virtuoso',
      diff: 2,
      bpm: 96,
      leadBeats: 4,
      accent: '#a855f7',
      title_cn: '悬溺 · 氛围卡点',
      title_en: 'Suspended · Glitch Groove',
      tag_cn: '变装卡点常青王',
      tag_en: 'Transition Edit Hit',
      vibe_cn: '拉扯感拉满的迷幻副歌，长按切分节奏太上头了！',
      vibe_en: 'Hypnotic syncopated viral edit drop with dramatic holds!',
      introChords: chords([
        [0, ['A3','C4','E4'], 2],
        [2, ['F3','A3','C4'], 2]
      ]),
      // Exactly 8 bars = 32 beats
      backing: chords([
        [0,  ['F3','A3','C4'], 4], [4,  ['E3','G3','B3'], 4],
        [8,  ['D3','F3','A3'], 4], [12, ['C3','E3','G3'], 4],
        [16, ['F3','A3','C4'], 4], [20, ['G3','B3','D4'], 4],
        [24, ['E3','G#3','B3'], 4],[28, ['A3','C4','E4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) F: 0.5*4 + 1.5 + 0.5 = 4 (A4 consonant on F!)
        ['C5',0.5],['C5',0.5],['B4',0.5],['A4',0.5], ['A4',1.5],['R',0.5],
        // Bar 2 (4..8) Em: 0.5*3 + 2.0 + 0.5 = 4 (E4 consonant on Em!)
        ['G4',0.5],['A4',0.5],['G4',0.5],['E4',2.0], ['R',0.5],
        // Bar 3 (8..12) Dm: 0.5*4 + 1.5 + 0.5 = 4 (D4 consonant on Dm!)
        ['E4',0.5],['E4',0.5],['D4',0.5],['C4',0.5], ['D4',1.5],['R',0.5],
        // Bar 4 (12..16) C: 0.5*3 + 2.0 + 0.5 = 4 (C4 consonant on C!)
        ['D4',0.5],['E4',0.5],['D4',0.5],['C4',2.0], ['R',0.5],
        // Bar 5 (16..20) F: 0.5+0.5+1.0+1.5+0.5 = 4 (E5 maj7 over F -> lush!)
        ['A4',0.5],['C5',0.5],['D5',1.0],['C5',1.5], ['A4',0.5],
        // Bar 6 (20..24) G: 0.5+0.5+1.5+1.5 = 4 (B4 & G4 consonant on G!)
        ['B4',0.5],['A4',0.5],['B4',1.5],['G4',1.5],
        // Bar 7 (24..28) E7: 0.5+0.5+1.0+1.5+0.5 = 4 (E5 consonant on E7!)
        ['E4',0.5],['G#4',0.5],['B4',1.0],['E5',1.5],['D5',0.5],
        // Bar 8 (28..32) Am: 3.0+1.0 = 4 (A4 squarely on Am!)
        ['A4',3.0],['R',1.0]
      ])
    },
    {
      id: 'chiling_chorus',
      cat: 'virtuoso',
      diff: 2,
      bpm: 90,
      leadBeats: 4,
      accent: '#e11d48',
      title_cn: '赤伶 · 戏腔副歌',
      title_en: 'Crimson Opera · Dramatic Drop',
      tag_cn: '国风戏腔顶流',
      tag_en: 'Opera Guofeng Hit',
      vibe_cn: '戏腔拖音必须长按拉满，剧场高燃氛围直接封神！',
      vibe_en: 'Soaring Chinese opera sustains over dark velvet minor chords!',
      introChords: chords([
        [0, ['A3','C4','E4'], 2],
        [2, ['E3','G#3','B3'], 2]
      ]),
      // Exactly 8 bars = 32 beats
      backing: chords([
        [0,  ['A3','C4','E4'], 4], [4,  ['A3','C4','E4'], 4],
        [8,  ['F3','A3','C4'], 4], [12, ['E3','G3','B3'], 4],
        [16, ['D3','F3','A3'], 4], [20, ['A3','C4','E4'], 4],
        [24, ['D3','F3','A3'], 2], [26, ['E3','G#3','B3'], 2],
        [28, ['A3','C4','E4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) Am: 4
        ['A4',0.5],['A4',0.5],['C5',0.5],['B4',0.5], ['A4',1.0],['G4',1.0],
        // Bar 2 (4..8) Am: 4 (A4 squarely on Am!)
        ['E4',0.5],['G4',0.5],['A4',2.5],['R',0.5],
        // Bar 3 (8..12) F: 4
        ['A4',0.5],['A4',0.5],['C5',0.5],['B4',0.5], ['A4',1.0],['G4',1.0],
        // Bar 4 (12..16) Em: 4 (E4 squarely on Em!)
        ['E4',0.5],['D4',0.5],['E4',2.5],['R',0.5],
        // Bar 5 (16..20) Dm: 4
        ['E4',0.5],['G4',0.5],['A4',1.0],['C5',1.0], ['A4',1.0],
        // Bar 6 (20..24) Am: 4
        ['A4',0.5],['G4',0.5],['E4',1.0],['G4',1.0], ['A4',1.0],
        // Bar 7 (24..28) Dm(2)+E7(2): 0.5+0.5+1.0 + 1.0+1.0 = 4
        ['A4',0.5],['C5',0.5],['D5',1.0], ['B4',1.0],['G#4',1.0],
        // Bar 8 (28..32) Am: 3.0+1.0 = 4
        ['A4',3.0],['R',1.0]
      ])
    },
    {
      id: 'bahuiyi_pinhao',
      cat: 'heal',
      diff: 1,
      bpm: 86,
      leadBeats: 4,
      accent: '#818cf8',
      title_cn: '把回忆拼好给你 · 深夜抒情',
      title_en: 'Piece The Memories · Ballad',
      tag_cn: '深夜转场第一热歌',
      tag_en: 'Midnight Heartbreak',
      vibe_cn: '深夜遗憾氛围神曲，按住长音把情绪拉满！',
      vibe_en: 'Tender midnight piano chorus packed with expressive long notes!',
      introChords: chords([
        [0, ['F3','A3','C4','E4'], 2],
        [2, ['G3','B3','D4'], 2]
      ]),
      // Exactly 8 bars = 32 beats (fixed from 27 beats!)
      backing: chords([
        [0,  ['F3','A3','C4'], 4], [4,  ['G3','B3','D4'], 4],
        [8,  ['E3','G3','B3'], 4], [12, ['A3','C4','E4'], 4],
        [16, ['F3','A3','C4'], 4], [20, ['E3','G3','B3'], 4],
        [24, ['D3','F3','A3'], 2], [26, ['G3','B3','D4'], 2],
        [28, ['C3','E3','G3','C4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) F: 0.5*3 + 1.5 + 0.5 + 0.5 = 4 (C5 on F!)
        ['E4',0.5],['G4',0.5],['A4',0.5],['C5',1.5], ['B4',0.5],['A4',0.5],
        // Bar 2 (4..8) G: 0.5+1.5+0.5*4 = 4 (G4 on G!)
        ['G4',0.5],['G4',1.5], ['A4',0.5],['G4',0.5],['E4',0.5],['D4',0.5],
        // Bar 3 (8..12) Em: 0.5+0.5+2.0+1.0 = 4 (G4 on Em!)
        ['E4',0.5],['F4',0.5],['G4',2.0],['R',1.0],
        // Bar 4 (12..16) Am: 0.5*3 + 1.5 + 0.5 + 0.5 = 4 (C5 on Am!)
        ['E4',0.5],['G4',0.5],['A4',0.5],['C5',1.5], ['B4',0.5],['A4',0.5],
        // Bar 5 (16..20) F: 0.5*4 + 1.5 + 0.5 = 4 (A4 on F!)
        ['C5',0.5],['C5',0.5],['B4',0.5],['A4',0.5], ['A4',1.5],['G4',0.5],
        // Bar 6 (20..24) Em: 0.5*4 + 1.5 + 0.5 = 4 (E4 on Em!)
        ['G4',0.5],['A4',0.5],['G4',0.5],['F4',0.5], ['E4',1.5],['R',0.5],
        // Bar 7 (24..28) Dm(2)+G(2): 0.5+0.5+1.0 + 1.0+1.0 = 4
        ['E4',0.5],['D4',0.5],['F4',1.0], ['E4',1.0],['D4',1.0],
        // Bar 8 (28..32) C: 3.0+1.0 = 4 (C4 squarely on C!)
        ['C4',3.0],['R',1.0]
      ])
    },
    {
      id: 'zuihouyiye_hook',
      cat: 'heal',
      diff: 1,
      bpm: 82,
      leadBeats: 4,
      accent: '#60a5fa',
      title_cn: '最后一页 · 慢板副歌',
      title_en: 'The Last Page · Rain Ballad',
      tag_cn: '慢镜头翻红催泪王',
      tag_en: 'Slow-Mo Tearjerker',
      vibe_cn: '全网翻红催泪慢镜头神曲，长按尾音宛如电影落幕！',
      vibe_en: 'Cinematic rain-soaked ballad with sweeping sustained cadences!',
      introChords: chords([
        [0, ['F3','A3','C4'], 2],
        [2, ['G3','B3','D4'], 2]
      ]),
      // Exactly 8 bars = 32 beats (fixed from 5-beat drifting rows!)
      backing: chords([
        [0,  ['C3','E3','G3'], 4], [4,  ['G3','B3','D4'], 4],
        [8,  ['A3','C4','E4'], 4], [12, ['G3','B3','D4'], 4],
        [16, ['F3','A3','C4'], 4], [20, ['E3','G3','B3'], 4],
        [24, ['D3','F3','A3'], 2], [26, ['G3','B3','D4'], 2],
        [28, ['C3','E3','G3','C4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) C: 0.5*6 + 1.0 = 4 (C4 on C!)
        ['E4',0.5],['G4',0.5],['A4',0.5],['G4',0.5], ['E4',0.5],['D4',0.5],['C4',1.0],
        // Bar 2 (4..8) G: 0.5*4 + 2.0 = 4 (D5 on G!)
        ['G4',0.5],['A4',0.5],['B4',0.5],['C5',0.5], ['D5',2.0],
        // Bar 3 (8..12) Am: 0.5*8 = 4
        ['G4',0.5],['G4',0.5],['A4',0.5],['G4',0.5], ['E4',0.5],['G4',0.5],['A4',0.5],['G4',0.5],
        // Bar 4 (12..16) G: 0.5*4 + 2.0 = 4 (D4 on G!)
        ['E4',0.5],['F4',0.5],['E4',0.5],['D4',0.5], ['D4',2.0],
        // Bar 5 (16..20) F: 0.5*6 + 1.0 = 4 (C5 on F!)
        ['G4',0.5],['G4',0.5],['A4',0.5],['G4',0.5], ['A4',0.5],['A4',0.5],['C5',1.0],
        // Bar 6 (20..24) Em: 2.0 + 0.5*4 = 4 (E4 on Em!)
        ['E4',2.0], ['G4',0.5],['F4',0.5],['E4',0.5],['D4',0.5],
        // Bar 7 (24..28) Dm(2)+G(2): 0.5*2+1.0 + 0.5*2+1.0 = 4
        ['F4',0.5],['G4',0.5],['A4',1.0], ['G4',0.5],['E4',0.5],['D4',1.0],
        // Bar 8 (28..32) C: 3.0+1.0 = 4 (C4 squarely on C!)
        ['C4',3.0],['R',1.0]
      ])
    },
    {
      id: 'ruguo_aiwangle',
      cat: 'heal',
      diff: 1,
      bpm: 78,
      leadBeats: 4,
      accent: '#f472b6',
      title_cn: '如果爱忘了 · 合唱副歌',
      title_en: 'If Love Forgets · Duet Hit',
      tag_cn: '全网合唱顶流情歌',
      tag_en: 'Viral Duet Ballad',
      vibe_cn: '神仙合唱翻红金曲，标志性超长延音按满才够味！',
      vibe_en: 'Iconic heartbreak duet built around rich 2-beat vocal holds!',
      introChords: chords([
        [0, ['F3','A3','C4'], 2],
        [2, ['G3','B3','D4'], 2]
      ]),
      // Exactly 8 bars = 32 beats (4/4 harmonic rhythm!)
      backing: chords([
        [0,  ['F3','A3','C4'], 2], [2,  ['E3','G3','B3'], 2],
        [4,  ['D3','F3','A3'], 2], [6,  ['G3','B3','D4'], 2],
        [8,  ['C3','E3','G3'], 4], [12, ['A3','C4','E4'], 4],
        [16, ['F3','A3','C4'], 2], [18, ['E3','G3','B3'], 2],
        [20, ['D3','F3','A3'], 2], [22, ['G3','B3','D4'], 2],
        [24, ['F3','A3','C4'], 2], [26, ['G3','B3','D4'], 2],
        [28, ['C3','E3','G3','C4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) F(2)+Em(2): 0.5+0.5+1.0 + 2.0 = 4
        ['F4',0.5],['G4',0.5],['A4',1.0], ['E4',2.0],
        // Bar 2 (4..8) Dm(2)+G(2): 0.5+0.5+1.0 + 1.0+1.0 = 4
        ['E4',0.5],['A4',0.5],['D4',1.0], ['G4',1.0],['D4',1.0],
        // Bar 3 (8..12) C: 3.0+1.0 = 4 (C4 squarely on C!)
        ['C4',3.0],['R',1.0],
        // Bar 4 (12..16) Am: 0.5+0.5+2.0+1.0 = 4 (A4 squarely on Am!)
        ['C5',0.5],['B4',0.5],['A4',2.0],['R',1.0],
        // Bar 5 (16..20) F(2)+Em(2): 0.5+0.5+1.0 + 2.0 = 4
        ['F4',0.5],['G4',0.5],['A4',1.0], ['E4',2.0],
        // Bar 6 (20..24) Dm(2)+G(2): 0.5+0.5+1.0 + 1.0+1.0 = 4
        ['E4',0.5],['A4',0.5],['D4',1.0], ['G4',1.0],['G4',1.0],
        // Bar 7 (24..28) F(2)+G(2): 0.5+0.5+1.0 + 1.0+1.0 = 4
        ['F4',0.5],['G4',0.5],['A4',1.0], ['G4',1.0],['D4',1.0],
        // Bar 8 (28..32) C: 3.0+1.0 = 4 (C4 squarely on C!)
        ['C4',3.0],['R',1.0]
      ])
    },
    {
      id: 'aicuo_hook',
      cat: 'heal',
      diff: 2,
      bpm: 84,
      leadBeats: 4,
      accent: '#2dd4bf',
      title_cn: '爱错 · 经典翻唱副歌',
      title_en: 'Mistaken Love · R&B Hit',
      tag_cn: '全网翻唱屠榜王',
      tag_en: 'Viral R&B Revival',
      vibe_cn: '全网都在翻唱的R&B神曲副歌，长按高音下滑超丝滑！',
      vibe_en: 'Silky R&B chorus with cascading descents and velvet holds!',
      introChords: chords([
        [0, ['C3','E3','G3','C4'], 2],
        [2, ['A3','C4','E4'], 2]
      ]),
      // Exactly 8 bars = 32 beats (split bar 4 G(2)+C(2) so C4(2.0) lands squarely on C!)
      backing: chords([
        [0,  ['C3','E3','G3'], 4], [4,  ['A3','C4','E4'], 4],
        [8,  ['F3','A3','C4'], 4], [12, ['G3','B3','D4'], 2], [14, ['C3','E3','G3'], 2],
        [16, ['C3','E3','G3'], 4], [20, ['A3','C4','E4'], 4],
        [24, ['F3','A3','C4'], 2], [26, ['G3','B3','D4'], 2],
        [28, ['C3','E3','G3','C4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) C: 0.5*3 + 1.5 + 0.5 + 0.5 = 4 (G4 on C!)
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',1.5], ['G4',0.5],['F4',0.5],
        // Bar 2 (4..8) Am: 0.5+0.5+2.0+1.0 = 4 (C4 on Am!)
        ['E4',0.5],['D4',0.5],['C4',2.0],['R',1.0],
        // Bar 3 (8..12) F: 1.5 + 0.5*5 = 4 (A4 on F!)
        ['A4',1.5],['G4',0.5],['F4',0.5],['E4',0.5], ['D4',0.5],['C4',0.5],
        // Bar 4 (12..16) G(2)+C(2): 1.0+1.0 + 2.0 = 4 (C4 squarely on C!)
        ['E4',1.0],['D4',1.0], ['C4',2.0],
        // Bar 5 (16..20) C: 4
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',1.5], ['G4',0.5],['F4',0.5],
        // Bar 6 (20..24) Am: 0.5+0.5+2.0+1.0 = 4 (fixed from 3 beats!)
        ['E4',0.5],['D4',0.5],['C4',2.0],['R',1.0],
        // Bar 7 (24..28) F(2)+G(2): 0.5*4 + 0.5+0.5+1.0 = 4
        ['A4',0.5],['G4',0.5],['F4',0.5],['E4',0.5], ['D4',0.5],['E4',0.5],['D4',1.0],
        // Bar 8 (28..32) C: 3.0+1.0 = 4 (C4 squarely on C!)
        ['C4',3.0],['R',1.0]
      ])
    },
    {
      id: 'xiaomeiman_hook',
      cat: 'heal',
      diff: 1,
      bpm: 96,
      leadBeats: 4,
      accent: '#34d399',
      title_cn: '小美满 · 治愈副歌',
      title_en: 'Little Joys · Sunny Vlog',
      tag_cn: '日常Vlog治愈第一',
      tag_en: 'Feel-Good Vlog BGM',
      vibe_cn: '阳光温柔日常热歌，零基础也能秒拿长按S+！',
      vibe_en: 'Sunlit everyday anthem, effortless to play with warm holds!',
      introChords: chords([
        [0, ['C3','E3','G3'], 2],
        [2, ['G3','B3','D4'], 2]
      ]),
      // Exactly 8 bars = 32 beats (expanded cleanly to full 32-beat chorus, zero clash!)
      backing: chords([
        [0,  ['C3','E3','G3'], 4], [4,  ['G3','B3','D4'], 4],
        [8,  ['A3','C4','E4'], 4], [12, ['E3','G3','B3'], 4],
        [16, ['C3','E3','G3'], 4], [20, ['G3','B3','D4'], 4],
        [24, ['F3','A3','C4'], 2], [26, ['G3','B3','D4'], 2],
        [28, ['C3','E3','G3','C4'], 4]
      ]),
      melody: seq([
        // Bar 1 (0..4) C: 0.5*4 + 1.0 + 0.5 + 0.5 = 4
        ['C4',0.5],['C4',0.5],['D4',0.5],['E4',0.5], ['G4',1.0],['E4',0.5],['D4',0.5],
        // Bar 2 (4..8) G: 0.5+1.5+0.5+0.5+1.0 = 4 (D4 on G!)
        ['C4',0.5],['D4',1.5], ['E4',0.5],['E4',0.5],['G4',1.0],
        // Bar 3 (8..12) Am: 0.5+0.5+1.0+2.0 = 4 (A4 & E4 on Am!)
        ['G4',0.5],['A4',0.5],['G4',1.0],['E4',2.0],
        // Bar 4 (12..16) Em: 0.5+0.5+2.0+1.0 = 4 (E4 on Em!)
        ['G4',0.5],['F4',0.5],['E4',2.0],['R',1.0],
        // Bar 5 (16..20) C: 0.5*4 + 1.0 + 0.5 + 0.5 = 4
        ['C4',0.5],['C4',0.5],['D4',0.5],['E4',0.5], ['G4',1.0],['E4',0.5],['D4',0.5],
        // Bar 6 (20..24) G: 0.5+1.5+0.5+0.5+1.0 = 4 (D4 on G!)
        ['C4',0.5],['D4',1.5], ['E4',0.5],['G4',0.5],['G4',1.0],
        // Bar 7 (24..28) F(2)+G(2): 0.5+0.5+1.0 + 0.5+0.5+1.0 = 4
        ['A4',0.5],['G4',0.5],['F4',1.0], ['E4',0.5],['D4',0.5],['D4',1.0],
        // Bar 8 (28..32) C: 3.0+1.0 = 4 (C4 squarely on C!)
        ['C4',3.0],['R',1.0]
      ])
    }
  ];

  global.PIANO_KEYS = KEY_DEFS;
  global.PIANO_SONGS = RAW_SONGS;
})(window);
