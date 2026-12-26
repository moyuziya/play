/* Viral Piano Rush v8.0 Studio & 40-Hit Expansion (CN) - Pure ES5
 * Appends +24 Harmonically Verified Mega-Viral CN Hits (16 -> 40 Total Songs, 120 Charts / 360 Stars!)
 * Adds 5 Concert Timbres, 4 Live Stage Themes, 20 Claimable Bounties, Virtuoso Ranks & Medley Marathon!
 * Zero LLM em-dashes. Chrome 61+ / iOS 12+ safe.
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
    'C3': 48, 'D3': 50, 'Eb3': 51, 'E3': 52, 'F3': 53, 'F#3': 54, 'G3': 55, 'G#3': 56, 'A3': 57, 'Bb3': 58, 'B3': 59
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

  // Strictly 8-bar (32-beat) harmonically aligned backing progressions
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
  var PROG_PHONK_TRAP = chords([
    [0,['A3','C4','E4'],4],[4,['A3','C4','E4'],4],[8,['F3','A3','C4'],4],[12,['G3','B3','D4'],4],
    [16,['D3','F3','A3'],4],[20,['A3','C4','E4'],4],[24,['F3','A3','C4'],2],[26,['E3','G#3','B3'],2],[28,['A3','C4','E4'],4]
  ]);
  var PROG_BALLAD_6415 = chords([
    [0,['A3','C4','E4'],4],[4,['F3','A3','C4'],4],[8,['C3','E3','G3'],4],[12,['G3','B3','D4'],4],
    [16,['D3','F3','A3'],4],[20,['A3','C4','E4'],4],[24,['F3','A3','C4'],2],[26,['G3','B3','D4'],2],[28,['C3','E3','G3','C4'],4]
  ]);
  var PROG_POP_1645 = chords([
    [0,['C3','E3','G3'],4],[4,['A3','C4','E4'],4],[8,['F3','A3','C4'],4],[12,['G3','B3','D4'],4],
    [16,['E3','G3','B3'],4],[20,['A3','C4','E4'],4],[24,['D3','F3','A3'],2],[26,['G3','B3','D4'],2],[28,['C3','E3','G3','C4'],4]
  ]);
  var PROG_GUOFENG_PENT = chords([
    [0,['A3','C4','E4'],4],[4,['G3','B3','D4'],4],[8,['F3','A3','C4'],4],[12,['E3','G3','B3'],4],
    [16,['D3','F3','A3'],4],[20,['C3','E3','G3'],4],[24,['D3','F3','A3'],2],[26,['E3','G#3','B3'],2],[28,['A3','C4','E4'],4]
  ]);
  var PROG_MIDU_PENT = chords([
    [0,['A3','C4','E4'],4],[4,['G3','B3','D4'],4],[8,['F3','A3','C4'],4],[12,['E3','G3','B3'],4],
    [16,['D3','F3','A3'],4],[20,['C3','E3','G3'],4],[24,['D3','F3','A3'],2],[26,['G3','B3','D4'],2],[28,['A3','C4','E4'],4]
  ]);

  var EXTRA_SONGS = [
    {
      id: 'guyongzhe_hook', cat: 'hot', style: 'rock', diff: 2, bpm: 94, leadBeats: 4, accent: '#ef4444',
      title_cn: '孤勇者 · 燃魂副歌', title_en: 'Lonely Warrior · Anthem',
      tag_cn: '全民热血大合唱', tag_en: 'Heroic Pop Anthem',
      vibe_cn: '高燃副歌情绪拉满，高音长条按住一秒炸场！', vibe_en: 'Soaring stadium chorus built for bold sustained drops!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_BALLAD_6415,
      melody: seq([
        ['E4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['B4',0.5],
        ['A4',0.5],['G4',0.5],['F4',0.5],['G4',0.5],['A4',2.0],
        ['G4',0.5],['A4',0.5],['B4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],
        ['B4',0.5],['A4',0.5],['G4',2.0],['R',1.0],
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['E5',1.5],['D5',0.5],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['A4',2.0],
        ['F4',0.5],['G4',0.5],['A4',1.0],['B4',0.5],['C5',0.5],['D5',1.0],
        [['C5','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'qifengle_hook', cat: 'hot', style: 'pop', diff: 2, bpm: 98, leadBeats: 4, accent: '#38bdf8',
      title_cn: '起风了 · 青春高潮', title_en: 'The Wind Rises · Youth',
      tag_cn: '青春回忆热歌', tag_en: 'Nostalgic Youth Hit',
      vibe_cn: '晚风微拂的清澈连奏，搭配长按延音温柔到心坎！', vibe_en: 'Breezy golden-hour chorus with sweeping lyrical holds!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_4536,
      melody: seq([
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['C5',1.5],['A4',0.5],
        ['G4',0.5],['A4',0.5],['B4',0.5],['A4',0.5],['G4',2.0],
        ['E4',0.5],['F4',0.5],['G4',0.5],['A4',0.5],['B4',1.5],['G4',0.5],
        ['A4',0.5],['B4',0.5],['C5',2.0],['R',1.0],
        ['F4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['A4',0.5],
        ['B4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],['B4',1.0],
        ['A4',0.5],['G4',0.5],['F4',1.0],['G4',0.5],['A4',0.5],['B4',1.0],
        [['C5','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'yequ_piano', cat: 'heal', style: 'ballad', diff: 2, bpm: 86, leadBeats: 4, accent: '#818cf8',
      title_cn: '夜曲 · 枫叶钢琴', title_en: 'Autumn Nocturne · Piano',
      tag_cn: '钢琴翻弹经典', tag_en: 'Classic Piano Staple',
      vibe_cn: '深秋落叶里的忧郁琴声，切三角大钢琴直接听醉！', vibe_en: 'Melancholic autumn piano motif made for Grand Piano timbre!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['E3','G#3','B3'],2]]),
      backing: PROG_GUOFENG_PENT,
      melody: seq([
        ['E5',0.5],['D5',0.5],['C5',0.5],['B4',0.5],['C5',1.5],['A4',0.5],
        ['B4',0.5],['A4',0.5],['G4',0.5],['A4',0.5],['B4',2.0],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['A4',1.5],['C5',0.5],
        ['B4',0.5],['A4',0.5],['G4',2.0],['R',1.0],
        ['D5',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['F4',1.5],['A4',0.5],
        ['G4',0.5],['A4',0.5],['C5',1.5],['B4',0.5],['G4',1.0],
        ['A4',0.5],['G4',0.5],['F4',1.0],['A4',0.5],['B4',0.5],['G#4',1.0],
        [['A4','C5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'qingtian_hook', cat: 'heal', diff: 1, bpm: 88, leadBeats: 4, accent: '#fbbf24',
      title_cn: '晴天 · 校园白月光', title_en: 'Sunny Day · Campus Ballad',
      tag_cn: '华语青春第一金曲', tag_en: 'Timeless Campus Hit',
      vibe_cn: '午后校园木吉他般的清爽和弦，零基础上手秒进状态！', vibe_en: 'Warm acoustic nostalgia with singable long phrasing!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_C_POP,
      melody: seq([
        ['E4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['G4',0.5],
        ['F4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['G4',1.5],['D4',0.5],
        ['E4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['A4',0.5],
        ['B4',0.5],['A4',0.5],['G4',2.0],['R',1.0],
        ['A4',0.5],['B4',0.5],['C5',1.5],['B4',0.5],['A4',1.0],
        ['G4',0.5],['A4',0.5],['C5',1.5],['G4',0.5],['E4',1.0],
        ['F4',0.5],['G4',0.5],['A4',1.0],['B4',0.5],['A4',0.5],['G4',1.0],
        [['C4','E4'],3.0],['R',1.0]
      ])
    },
    {
      id: 'lantingxu_guofeng', cat: 'virtuoso', style: 'guofeng', diff: 2, bpm: 84, leadBeats: 4, accent: '#2dd4bf',
      title_cn: '兰亭序 · 戏韵水墨', title_en: 'Orchid Pavilion · Ink Tune',
      tag_cn: '国风经典必弹', tag_en: 'Guofeng Ink Classic',
      vibe_cn: '切【古风玉筝】音色配【落樱古风阁】，古韵直接拉满！', vibe_en: 'Pair with Silk Guzheng timbre for timeless Eastern grace!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['D3','F3','A3'],2]]),
      backing: PROG_GUOFENG_PENT,
      melody: seq([
        ['E4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['E4',1.0],
        ['G4',0.5],['A4',0.5],['B4',0.5],['D5',0.5],['B4',1.5],['G4',0.5],
        ['A4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],
        ['B4',0.5],['A4',0.5],['G4',2.0],['R',1.0],
        ['F4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],
        ['E5',0.5],['D5',0.5],['C5',0.5],['A4',0.5],['G4',2.0],
        ['A4',0.5],['G4',0.5],['F4',1.0],['A4',0.5],['B4',0.5],['G#4',1.0],
        [['A4','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'daoxiang_summer', cat: 'heal', style: 'pop', diff: 1, bpm: 96, leadBeats: 4, accent: '#34d399',
      title_cn: '稻香 · 夏日田野', title_en: 'Rice Fields · Summer Breeze',
      tag_cn: '夏日快乐治愈曲', tag_en: 'Feel-Good Summer Pop',
      vibe_cn: '夏日蝉鸣与轻快跳跃节拍，越弹越解压开心！', vibe_en: 'Cheerful sunlit groove that brings instant smiles!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['A3','C4','E4'],2]]),
      backing: PROG_POP_1645,
      melody: seq([
        ['G4',0.5],['A4',0.5],['G4',0.5],['E4',0.5],['G4',1.5],['C5',0.5],
        ['B4',0.5],['A4',0.5],['G4',0.5],['A4',0.5],['E4',1.5],['G4',0.5],
        ['F4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['F4',1.0],
        ['G4',0.5],['A4',0.5],['B4',1.5],['A4',0.5],['G4',1.0],
        ['G4',0.5],['A4',0.5],['B4',0.5],['C5',0.5],['B4',1.5],['G4',0.5],
        ['A4',0.5],['B4',0.5],['C5',1.5],['B4',0.5],['A4',1.0],
        ['D5',0.5],['C5',0.5],['A4',1.0],['G4',0.5],['A4',0.5],['B4',1.0],
        [['C5','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'qinghuaci_jade', cat: 'virtuoso', style: 'guofeng', diff: 2, bpm: 86, leadBeats: 4, accent: '#06b6d4',
      title_cn: '青花瓷 · 天青烟雨', title_en: 'Blue Porcelain · Rain Mist',
      tag_cn: '中国风国民金曲', tag_en: 'Celadon Pentatonic Gem',
      vibe_cn: '五声清丽长音如烟雨江南画卷，切玉筝绝配！', vibe_en: 'Crystal pentatonic phrases over gentle porcelain chords!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['C3','E3','G3'],2]]),
      backing: PROG_F_WARM,
      melody: seq([
        ['C5',0.5],['D5',0.5],['C5',0.5],['A4',0.5],['G4',0.5],['F4',0.5],['A4',1.0],
        ['G4',0.5],['A4',0.5],['G4',0.5],['F4',0.5],['E4',2.0],
        ['F4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['D5',1.5],['A4',0.5],
        ['C5',0.5],['B4',0.5],['A4',2.0],['R',1.0],
        ['D5',0.5],['C5',0.5],['Bb4',0.5],['A4',0.5],['Bb4',1.5],['A4',0.5],
        ['G4',0.5],['A4',0.5],['C5',1.5],['A4',0.5],['F4',1.0],
        ['G4',0.5],['A4',0.5],['Bb4',1.0],['A4',0.5],['G4',0.5],['E4',1.0],
        [['F4','A4'],3.0],['R',1.0]
      ])
    },
    {
      id: 'qimeidi_rock', cat: 'hot', style: 'rock', diff: 3, bpm: 114, leadBeats: 4, accent: '#f43f5e',
      title_cn: '凄美地 · 摇滚疾驰', title_en: 'Wild Horizon · Indie Rock',
      tag_cn: '全网变装摇滚爆款', tag_en: 'High-Tempo Rock Rush',
      vibe_cn: '114 BPM 疾风高燃连打，开启幽灵炫技挑战手速极限！', vibe_en: '114 BPM driving rock anthem made for Ghost Pro mastery!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['F3','A3','C4'],2]]),
      backing: PROG_PHONK_TRAP,
      melody: seq([
        ['E5',0.5],['D5',0.5],['C5',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['E5',1.0],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['A4',1.5],['C5',0.5],
        ['C5',0.5],['D5',0.5],['C5',0.5],['A4',0.5],['F4',1.5],['A4',0.5],
        ['B4',0.5],['C5',0.5],['D5',2.0],['R',1.0],
        ['D5',0.5],['E5',0.5],['D5',0.5],['C5',0.5],['A4',1.5],['C5',0.5],
        ['B4',0.5],['A4',0.5],['G4',0.5],['A4',0.5],['E4',2.0],
        ['F4',0.5],['G4',0.5],['A4',1.0],['B4',0.5],['C5',0.5],['G#4',1.0],
        [['A4','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'mohewuting_waltz', cat: 'heal', style: 'ballad', diff: 1, bpm: 90, leadBeats: 4, accent: '#c084fc',
      title_cn: '漠河舞厅 · 复古霓虹', title_en: 'Northern Ballroom · Retro',
      tag_cn: '极光复古催泪热歌', tag_en: 'Retro Aurora Ballad',
      vibe_cn: '极光霓虹下的复古慢摇旋律，深情长音直击心房！', vibe_en: 'Velvet vintage dancehall melody with tender long sustains!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['D3','F3','A3'],2]]),
      backing: PROG_BALLAD_6415,
      melody: seq([
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['E5',1.5],['C5',0.5],
        ['D5',0.5],['C5',0.5],['A4',0.5],['G4',0.5],['F4',2.0],
        ['G4',0.5],['A4',0.5],['C5',0.5],['D5',0.5],['E5',1.5],['C5',0.5],
        ['D5',0.5],['C5',0.5],['B4',2.0],['R',1.0],
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['C5',1.5],['A4',0.5],
        ['B4',0.5],['A4',0.5],['G4',0.5],['A4',0.5],['E4',2.0],
        ['F4',0.5],['G4',0.5],['A4',1.0],['B4',0.5],['A4',0.5],['G4',1.0],
        [['C5','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'tashanhe_epic', cat: 'virtuoso', style: 'guofeng', diff: 3, bpm: 112, leadBeats: 4, accent: '#f97316',
      title_cn: '踏山河 · 铁马冰河', title_en: 'March of Peaks · Epic',
      tag_cn: '国风燃向战歌', tag_en: 'Martial Guofeng Rush',
      vibe_cn: '铁马冰河刀光剑影，高能八分音连斩畅快淋漓！', vibe_en: 'Fierce martial pentatonic riffs with thunderous cadence holds!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['E3','G#3','B3'],2]]),
      backing: PROG_MIDU_PENT,
      melody: seq([
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['E5',0.5],['D5',0.5],['C5',1.0],
        ['D5',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['G4',1.5],['B4',0.5],
        ['A4',0.5],['G4',0.5],['F4',0.5],['G4',0.5],['A4',1.5],['C5',0.5],
        ['B4',0.5],['A4',0.5],['G4',0.5],['A4',0.5],['E4',2.0],
        ['D5',0.5],['E5',0.5],['D5',0.5],['C5',0.5],['A4',1.5],['C5',0.5],
        ['E5',0.5],['D5',0.5],['C5',0.5],['A4',0.5],['G4',2.0],
        ['A4',0.5],['C5',0.5],['D5',1.0],['E5',0.5],['D5',0.5],['B4',1.0],
        [['A4','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'gaobai_balloon', cat: 'hot', style: 'pop', diff: 1, bpm: 94, leadBeats: 4, accent: '#fb7185',
      title_cn: '告白气球 · 塞纳浪漫', title_en: 'Love Balloon · Paris Pop',
      tag_cn: '表白必弹甜蜜热歌', tag_en: 'Sweet Romantic Pop',
      vibe_cn: '轻盈灵动的浪漫钢琴副歌，甜美长条手感超丝滑！', vibe_en: 'Sparkling Parisian pop chorus with playful holds!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_4536,
      melody: seq([
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['A4',1.5],['C5',0.5],
        ['B4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],['B4',1.0],
        ['B4',0.5],['A4',0.5],['G4',0.5],['F4',0.5],['G4',1.5],['B4',0.5],
        ['C5',0.5],['B4',0.5],['A4',2.0],['R',1.0],
        ['F4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['A4',0.5],
        ['G4',0.5],['A4',0.5],['B4',1.5],['C5',0.5],['D5',1.0],
        ['C5',0.5],['B4',0.5],['A4',1.0],['B4',0.5],['C5',0.5],['D5',1.0],
        [['C5','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'haidi_deepsea', cat: 'heal', style: 'ballad', diff: 1, bpm: 78, leadBeats: 4, accent: '#0ea5e9',
      title_cn: '海底 · 深海月光', title_en: 'Deep Sea · Moonlight',
      tag_cn: '治愈救赎必听热歌', tag_en: 'Deep Ocean Lullaby',
      vibe_cn: '月光照进深海的空灵和弦，切水晶八音盒瞬间治愈！', vibe_en: 'Peaceful deep-sea chords shining brightly on Music Box timbre!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['C3','E3','G3'],2]]),
      backing: PROG_F_WARM,
      melody: seq([
        ['C5',0.5],['Bb4',0.5],['A4',0.5],['G4',0.5],['F4',1.5],['A4',0.5],
        ['G4',0.5],['F4',0.5],['E4',2.0],['R',1.0],
        ['F4',0.5],['G4',0.5],['A4',0.5],['G4',0.5],['F4',1.5],['D4',0.5],
        ['E4',0.5],['G4',0.5],['A4',2.0],['R',1.0],
        ['D5',0.5],['C5',0.5],['Bb4',0.5],['A4',0.5],['Bb4',1.5],['G4',0.5],
        ['A4',0.5],['G4',0.5],['F4',2.0],['R',1.0],
        ['G4',0.5],['A4',0.5],['Bb4',1.0],['A4',0.5],['G4',0.5],['E4',1.0],
        [['F4','C5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'kemu3_turbo', cat: 'virtuoso', style: 'phonk', diff: 3, bpm: 124, leadBeats: 4, accent: '#ec4899',
      title_cn: '科目三 · 极速炫技版', title_en: 'Viral Dance · 124 BPM Turbo',
      tag_cn: '手速王者终极试炼', tag_en: '124 BPM Boss Chart',
      vibe_cn: '124 BPM 全曲库高速魔王曲之一，能拿 S+ 全服封神！', vibe_en: 'High-speed 124 BPM boss chart built for Grandmaster hands!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['E3','G#3','B3'],2]]),
      backing: PROG_PHONK_TRAP,
      melody: seq([
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['E5',0.5],['D5',0.5],['C5',1.0],
        ['B4',0.5],['C5',0.5],['A4',0.5],['G4',0.5],['A4',1.5],['E4',0.5],
        ['F4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['A4',0.5],
        ['B4',0.5],['C5',0.5],['D5',0.5],['C5',0.5],['B4',1.5],['G4',0.5],
        ['D5',0.5],['E5',0.5],['D5',0.5],['C5',0.5],['A4',1.0],['D5',1.0],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['A4',1.5],['E4',0.5],
        ['F4',0.5],['G4',0.5],['A4',1.0],['B4',0.5],['C5',0.5],['G#4',1.0],
        [['A4','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'wanjiang_epic', cat: 'virtuoso', style: 'guofeng', diff: 2, bpm: 88, leadBeats: 4, accent: '#f59e0b',
      title_cn: '万疆 · 山河史诗', title_en: 'Ten Thousand Horizons · Epic',
      tag_cn: '大气磅礴国风金曲', tag_en: 'Majestic Eastern Anthem',
      vibe_cn: '庄严悠扬的山河气势长音，尾声双音三拍延音余韵无穷！', vibe_en: 'Grand sweeping anthem culminating in a golden 3-beat chord hold!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['F3','A3','C4'],2]]),
      backing: PROG_POP_1645,
      melody: seq([
        ['G4',0.5],['A4',0.5],['C5',1.5],['D5',0.5],['E5',1.0],
        ['D5',0.5],['C5',0.5],['A4',1.5],['G4',0.5],['E4',1.0],
        ['F4',0.5],['G4',0.5],['A4',1.5],['C5',0.5],['A4',1.0],
        ['G4',0.5],['A4',0.5],['B4',2.0],['R',1.0],
        ['E5',0.5],['D5',0.5],['B4',1.5],['A4',0.5],['G4',1.0],
        ['A4',0.5],['B4',0.5],['C5',1.5],['B4',0.5],['A4',1.0],
        ['D5',0.5],['C5',0.5],['A4',1.0],['G4',0.5],['A4',0.5],['D5',1.0],
        [['C5','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'bafang_laicai', cat: 'hot', style: 'phonk', diff: 2, bpm: 110, leadBeats: 4, accent: '#f59e0b',
      title_cn: '八方来财 · 跨年求财', title_en: 'Golden Fortune · 808 Drop',
      tag_cn: '全网求财洗脑热歌', tag_en: 'Viral 808 Trap Hit',
      vibe_cn: '接棒大展鸿图的洗脑求财神曲，切电钢配808律动超带感！', vibe_en: 'Infectious trap-bounce hook built for Cyber Synth & 808 groove!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['E3','G#3','B3'],2]]),
      backing: PROG_PHONK_TRAP,
      melody: seq([
        ['A4',0.5],['A4',0.5],['G4',0.5],['A4',0.5],['C5',1.0],['B4',0.5],['A4',0.5],
        ['G4',0.5],['A4',0.5],['C5',1.5],['A4',0.5],['G4',0.5],['E4',0.5],
        ['F4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['D5',1.0],['C5',0.5],['A4',0.5],
        ['B4',0.5],['A4',0.5],['G4',1.5],['A4',0.5],['B4',1.0],
        ['D5',0.5],['C5',0.5],['D5',0.5],['E5',0.5],['D5',1.0],['C5',0.5],['A4',0.5],
        ['C5',0.5],['B4',0.5],['A4',1.5],['G4',0.5],['A4',1.0],
        ['A4',0.5],['G4',0.5],['F4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['G#4',1.0],
        [['A4','C5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'jiahe_wanggang', cat: 'heal', style: 'ballad', diff: 1, bpm: 82, leadBeats: 4, accent: '#60a5fa',
      title_cn: '嘉禾望岗 · 深夜离别', title_en: 'Midnight Station · Ballad',
      tag_cn: '年度刷屏叙事热歌', tag_en: 'Viral Story Ballad',
      vibe_cn: '下一站各奔东西的温柔级进长音，按住长条听琴弦缓缓共鸣！', vibe_en: 'Heartfelt subway farewell chorus with lush sustained notes!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_BALLAD_6415,
      melody: seq([
        ['E4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['B4',0.5],
        ['A4',0.5],['G4',0.5],['F4',0.5],['G4',0.5],['A4',2.0],
        ['G4',0.5],['A4',0.5],['C5',0.5],['D5',0.5],['E5',1.5],['D5',0.5],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['B4',2.0],
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['C5',1.0],['B4',0.5],['A4',0.5],
        ['G4',0.5],['A4',0.5],['C5',1.5],['B4',0.5],['A4',1.0],
        ['F4',0.5],['G4',0.5],['A4',1.0],['B4',0.5],['C5',0.5],['D5',1.0],
        ['C5',3.0],['R',1.0]
      ])
    },
    {
      id: 'zuowei_hook', cat: 'hot', style: 'pop', diff: 2, bpm: 86, leadBeats: 4, accent: '#fb7185',
      title_cn: '座位 · 扎心副歌', title_en: 'Empty Seat · Pop Hook',
      tag_cn: '情感热歌榜屠榜曲', tag_en: 'Chart-Topping Ballad',
      vibe_cn: '层层递进的扎心副歌，句尾长条按满直接弹出电台质感！', vibe_en: 'Soaring heartbreak hook designed for rich piano sustain!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_POP_1645,
      melody: seq([
        ['G4',0.5],['A4',0.5],['G4',0.5],['E4',0.5],['G4',1.5],['C5',0.5],
        ['B4',0.5],['A4',0.5],['G4',0.5],['A4',0.5],['E4',2.0],
        ['F4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['C5',1.5],['A4',0.5],
        ['B4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],['B4',1.0],
        ['E5',0.5],['D5',0.5],['C5',0.5],['B4',0.5],['G4',1.5],['B4',0.5],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['A4',2.0],
        ['A4',0.5],['G4',0.5],['F4',0.5],['G4',0.5],['A4',0.5],['B4',0.5],['D5',1.0],
        ['C5',3.0],['R',1.0]
      ])
    },
    {
      id: 'bishangguan_opera', cat: 'virtuoso', style: 'guofeng', diff: 2, bpm: 94, leadBeats: 4, accent: '#e11d48',
      title_cn: '壁上观 · 戏腔高燃', title_en: 'Painted Mural · Opera',
      tag_cn: '国风混剪顶流热歌', tag_en: 'Eastern Opera Anthem',
      vibe_cn: '戏腔转折与堂鼓伴奏交织，切古风玉筝揉弦延音听出鸡皮疙瘩！', vibe_en: 'Dramatic pentatonic opera hook paired with Silk Guzheng vibrato!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['E3','G#3','B3'],2]]),
      backing: PROG_GUOFENG_PENT,
      melody: seq([
        ['E5',0.5],['D5',0.5],['C5',0.5],['D5',0.5],['E5',1.5],['C5',0.5],
        ['D5',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['G4',2.0],
        ['A4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],
        ['B4',0.5],['A4',0.5],['G4',0.5],['A4',0.5],['B4',2.0],
        ['D5',0.5],['E5',0.5],['D5',0.5],['C5',0.5],['A4',1.5],['G4',0.5],
        ['E4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['G4',2.0],
        ['A4',0.5],['C5',0.5],['D5',1.0],['C5',0.5],['B4',0.5],['G#4',1.0],
        [['A4','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'midu_phonk', cat: 'virtuoso', style: 'phonk', diff: 3, bpm: 126, leadBeats: 4, accent: '#a855f7',
      title_cn: '弥渡山歌 · Phonk疾风', title_en: 'Highland Phonk · 126 BPM',
      tag_cn: '手势舞卡点新魔王', tag_en: '126 BPM Phonk Boss',
      vibe_cn: '云南五声民歌碰撞126 BPM重低音Phonk，全曲库最新手速王！', vibe_en: 'Folk pentatonic riff turbocharged to 126 BPM Phonk speed!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_MIDU_PENT,
      melody: seq([
        ['A4',0.5],['C5',0.5],['D5',0.5],['E5',0.5],['D5',0.5],['C5',0.5],['A4',1.0],
        ['G4',0.5],['A4',0.5],['B4',0.5],['D5',0.5],['B4',1.5],['G4',0.5],
        ['A4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['D5',0.5],['C5',0.5],['A4',1.0],
        ['G4',0.5],['A4',0.5],['G4',0.5],['E4',0.5],['G4',1.5],['E4',0.5],
        ['D5',0.5],['E5',0.5],['D5',0.5],['C5',0.5],['D5',1.0],['A4',1.0],
        ['C5',0.5],['D5',0.5],['E5',0.5],['D5',0.5],['C5',1.5],['G4',0.5],
        ['A4',0.5],['C5',0.5],['D5',1.0],['E5',0.5],['D5',0.5],['B4',1.0],
        ['A4',3.0],['R',1.0]
      ])
    },
    {
      id: 'bushi_xue', cat: 'heal', style: 'ballad', diff: 1, bpm: 80, leadBeats: 4, accent: '#38bdf8',
      title_cn: '我期待的不是雪 · 冬夜', title_en: 'Not Just Snow · Winter',
      tag_cn: '跨年冬日治愈热歌', tag_en: 'Winter Snow Ballad',
      vibe_cn: '冬夜漫天飞雪般的慢板级进长音，切水晶八音盒瞬间沦陷！', vibe_en: 'Tender winter night melody shimmering on Crystal Music Box!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['C3','E3','G3'],2]]),
      backing: PROG_F_WARM,
      melody: seq([
        ['C5',0.5],['D5',0.5],['C5',0.5],['A4',0.5],['C5',1.5],['A4',0.5],
        ['G4',0.5],['A4',0.5],['G4',0.5],['E4',0.5],['G4',2.0],
        ['A4',0.5],['Bb4',0.5],['A4',0.5],['G4',0.5],['F4',1.5],['A4',0.5],
        ['G4',0.5],['F4',0.5],['E4',2.0],['R',1.0],
        ['D5',0.5],['C5',0.5],['Bb4',0.5],['A4',0.5],['Bb4',1.5],['D5',0.5],
        ['C5',0.5],['Bb4',0.5],['A4',0.5],['G4',0.5],['F4',2.0],
        ['G4',0.5],['A4',0.5],['Bb4',1.0],['A4',0.5],['G4',0.5],['E4',1.0],
        ['F4',3.0],['R',1.0]
      ])
    },
    {
      id: 'dayu_luoxia', cat: 'hot', style: 'pop', diff: 2, bpm: 88, leadBeats: 4, accent: '#2563eb',
      title_cn: '就让这大雨全都落下', title_en: 'Let The Rain Fall · Pop',
      tag_cn: '情绪爆发必弹金曲', tag_en: 'Rainy Anthem Drop',
      vibe_cn: '副歌高音层层拔高，按住长条感受倾盆大雨般的情绪宣泄！', vibe_en: 'Emotional rainstorm chorus peaking in bold long sustains!',
      introChords: chords([[0,['F3','A3','C4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_4536,
      melody: seq([
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['C5',1.5],['A4',0.5],
        ['B4',0.5],['C5',0.5],['D5',0.5],['E5',0.5],['D5',1.5],['B4',0.5],
        ['E5',0.5],['D5',0.5],['C5',0.5],['B4',0.5],['G4',1.5],['B4',0.5],
        ['C5',0.5],['D5',0.5],['C5',0.5],['B4',0.5],['A4',2.0],
        ['F4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['D5',1.0],['C5',1.0],
        ['B4',0.5],['A4',0.5],['G4',0.5],['A4',0.5],['D5',2.0],
        ['C5',0.5],['B4',0.5],['A4',1.0],['B4',0.5],['C5',0.5],['D5',1.0],
        [['C5','E5'],3.0],['R',1.0]
      ])
    },
    {
      id: 'jiuwanzi_ink', cat: 'virtuoso', style: 'guofeng', diff: 2, bpm: 92, leadBeats: 4, accent: '#f43f5e',
      title_cn: '九万字 · 戏韵水墨', title_en: 'Ten Thousand Words · Ink',
      tag_cn: '古风虐心翻红曲', tag_en: 'Silk Ink Guofeng',
      vibe_cn: '婉转虐心的五声古风戏韵，配落樱古风阁与玉筝揉弦绝配！', vibe_en: 'Poetic silk-opera melody tailored for Sakura Twilight stage!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['E3','G#3','B3'],2]]),
      backing: PROG_GUOFENG_PENT,
      melody: seq([
        ['A4',0.5],['C5',0.5],['D5',0.5],['C5',0.5],['E5',1.5],['D5',0.5],
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['D5',2.0],
        ['C5',0.5],['D5',0.5],['C5',0.5],['A4',0.5],['F4',1.5],['G4',0.5],
        ['A4',0.5],['G4',0.5],['E4',2.0],['R',1.0],
        ['F4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],
        ['E5',0.5],['D5',0.5],['C5',0.5],['A4',0.5],['G4',2.0],
        ['F4',0.5],['G4',0.5],['A4',1.0],['C5',0.5],['B4',0.5],['G#4',1.0],
        ['A4',3.0],['R',1.0]
      ])
    },
    {
      id: 'xixiang_xunta', cat: 'virtuoso', style: 'guofeng', diff: 2, bpm: 98, leadBeats: 4, accent: '#ec4899',
      title_cn: '西厢寻他 · 戏腔R&B', title_en: 'West Chamber · Silk R&B',
      tag_cn: '国风变装高频热歌', tag_en: 'Neo-Silk R&B Hit',
      vibe_cn: '戏腔灵动邂逅轻快R&B，副歌节奏明快又带甜美延音！', vibe_en: 'Playful Eastern R&B chorus with sweet sustained turns!',
      introChords: chords([[0,['C3','E3','G3'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_POP_1645,
      melody: seq([
        ['G4',0.5],['A4',0.5],['C5',0.5],['D5',0.5],['E5',1.5],['D5',0.5],
        ['C5',0.5],['D5',0.5],['C5',0.5],['A4',0.5],['E4',1.5],['G4',0.5],
        ['A4',0.5],['G4',0.5],['A4',0.5],['C5',0.5],['D5',1.5],['C5',0.5],
        ['D5',0.5],['E5',0.5],['D5',0.5],['B4',0.5],['G4',2.0],
        ['E5',0.5],['D5',0.5],['B4',0.5],['A4',0.5],['G4',1.5],['A4',0.5],
        ['C5',0.5],['D5',0.5],['E5',0.5],['C5',0.5],['A4',2.0],
        ['D5',0.5],['C5',0.5],['A4',1.0],['G4',0.5],['A4',0.5],['D5',1.0],
        ['C5',3.0],['R',1.0]
      ])
    },
    {
      id: 'luoshengmen_follow', cat: 'hot', style: 'phonk', diff: 2, bpm: 104, leadBeats: 4, accent: '#14b8a6',
      title_cn: '罗生门 · 氛围卡点', title_en: 'Neon Mirage · Trap Groove',
      tag_cn: '深夜情绪拉扯热歌', tag_en: 'Viral Moody Groove',
      vibe_cn: '强劲律动包裹情绪拉扯副歌，配东京霓虹夜舞台氛围拉满！', vibe_en: 'Moody trap-pop cadence made for Tokyo Neon Night stage!',
      introChords: chords([[0,['A3','C4','E4'],2],[2,['G3','B3','D4'],2]]),
      backing: PROG_BALLAD_6415,
      melody: seq([
        ['C5',0.5],['B4',0.5],['A4',0.5],['G4',0.5],['A4',1.5],['C5',0.5],
        ['D5',0.5],['C5',0.5],['A4',0.5],['G4',0.5],['F4',1.5],['A4',0.5],
        ['G4',0.5],['A4',0.5],['C5',0.5],['D5',0.5],['E5',1.5],['C5',0.5],
        ['D5',0.5],['C5',0.5],['B4',0.5],['A4',0.5],['G4',2.0],
        ['A4',0.5],['B4',0.5],['C5',0.5],['D5',0.5],['C5',1.5],['A4',0.5],
        ['B4',0.5],['A4',0.5],['G4',0.5],['E4',0.5],['A4',2.0],
        ['A4',0.5],['G4',0.5],['F4',1.0],['G4',0.5],['A4',0.5],['B4',1.0],
        ['C5',3.0],['R',1.0]
      ])
    }
  ];

  for (var i = 0; i < EXTRA_SONGS.length; i++) SONGS.push(EXTRA_SONGS[i]);

  global.PIANO_STUDIO = {
    TIMBRES: [
      { id: 'grand',    cost: 0,   name_cn: '三角大钢琴', name_en: 'Concert Grand',   desc_cn: '维也纳音乐厅纯正三角琴弦共鸣与真实毛毡制音', desc_en: 'Authentic concert grand harmonics & felt damper release.' },
      { id: 'musicbox', cost: 0,   name_cn: '水晶八音盒', name_en: 'Crystal Music Box', desc_cn: '清脆晶莹的金属音梳高泛音，治愈慢歌绝配', desc_en: 'Crystalline bell chimes ideal for midnight ballads.' },
      { id: 'synth',    cost: 0,   name_cn: '赛博电钢',   name_en: 'Cyber Synth',     desc_cn: '双振荡微失谐温暖电钢，广潮与魔性律动直接炸场', desc_en: 'Lush detuned electric synth built for trap & dance grooves.' },
      { id: 'guzheng',  cost: 180, name_cn: '古风玉筝',   name_en: 'Silk Guzheng',    desc_cn: '清越拨弦泛音与古木共鸣，兰亭序青花瓷赤伶封神必选', desc_en: 'Plucked Eastern silk-string resonance with warm wooden bloom.' },
      { id: 'organ',    cost: 360, name_cn: '爵士管风琴', name_en: 'Jazz Drawbar Organ', desc_cn: '教堂与爵士俱乐部厚重和声管风琴，长按延音绵延不绝', desc_en: 'Rich classic tonewheel drawbar harmonic stack with infinite sustain.' }
    ],
    STAGES: [
      {
        id: 'vienna', cost: 0, name_cn: '维也纳金厅', name_en: 'Vienna Gold Hall',
        desc_cn: '经典暖金绒幕音乐厅，温润金光琴键', desc_en: 'Classic warm gold velvet concert hall.',
        img: './piano-stage.webp', ambient: 'gold',
        bgA: '#0c0e20', bgB: '#1c1836', scrim: 'rgba(10, 12, 26, 0.36)', rail: '#fde047',
        beamW: 'rgba(250, 208, 102, 0.44)', beamB: 'rgba(125, 211, 252, 0.44)',
        noteCol: '#f59e0b', noteBase: '#e58e26', noteTop: '#fad066', holdRibbon: 'rgba(245, 158, 11, 0.44)', holdEdge: 'rgba(253, 224, 71, 0.86)',
        sharpBase: '#4f46e5', sharpTop: '#818cf8'
      },
      {
        id: 'cyber', cost: 220, name_cn: '东京霓虹夜', name_en: 'Tokyo Neon Night',
        desc_cn: '雨夜赛博霓虹穹顶，荧光青粉落键光束', desc_en: 'Rain-slick neon skyline hall with cyan & magenta ribbons.',
        img: './stage-cyber.webp', ambient: 'cyber',
        bgA: '#08071a', bgB: '#1c0b36', scrim: 'rgba(10, 6, 30, 0.38)', rail: '#38bdf8',
        beamW: 'rgba(56, 189, 248, 0.48)', beamB: 'rgba(232, 121, 249, 0.48)',
        noteCol: '#38bdf8', noteBase: '#0284c7', noteTop: '#38bdf8', holdRibbon: 'rgba(56, 189, 248, 0.46)', holdEdge: 'rgba(125, 211, 252, 0.90)',
        sharpBase: '#a21caf', sharpTop: '#e879f9'
      },
      {
        id: 'sakura', cost: 460, name_cn: '落樱古风阁', name_en: 'Sakura Twilight',
        desc_cn: '月夜落樱飞檐与暖灯烛光，国风名曲绝配', desc_en: 'Moonlit sakura pavilion with floating rose petals.',
        img: './stage-sakura.webp', ambient: 'sakura',
        bgA: '#1c0b16', bgB: '#361326', scrim: 'rgba(28, 8, 18, 0.36)', rail: '#fb7185',
        beamW: 'rgba(251, 113, 133, 0.46)', beamB: 'rgba(253, 224, 71, 0.44)',
        noteCol: '#fb7185', noteBase: '#e11d48', noteTop: '#fda4af', holdRibbon: 'rgba(251, 113, 133, 0.46)', holdEdge: 'rgba(254, 205, 211, 0.88)',
        sharpBase: '#b45309', sharpTop: '#fcd34d'
      },
      {
        id: 'cosmos', cost: 880, name_cn: '星海苍穹殿', name_en: 'Starlight Cathedral',
        desc_cn: '深空星云鎏金穹顶与流萤星尘，乐神满阶尊享', desc_en: 'Celestial glass-dome cathedral with emerald & gold stardust.',
        img: './stage-cosmos.webp', ambient: 'cosmos',
        bgA: '#050814', bgB: '#0c1b36', scrim: 'rgba(4, 10, 26, 0.38)', rail: '#34d399',
        beamW: 'rgba(110, 231, 183, 0.46)', beamB: 'rgba(253, 224, 71, 0.46)',
        noteCol: '#34d399', noteBase: '#059669', noteTop: '#6ee7b7', holdRibbon: 'rgba(52, 211, 153, 0.46)', holdEdge: 'rgba(167, 243, 208, 0.90)',
        sharpBase: '#ca8a04', sharpTop: '#fde047'
      }
    ],
    CHARTS: [
      { id: 'normal', speed: 1.0,  ghost: false, name_cn: '标准 1.0x', name_en: 'Beat 1.0x' },
      { id: 'turbo',  speed: 1.25, ghost: false, name_cn: '疾风 1.25x', name_en: 'Turbo 1.25x' },
      { id: 'ghost',  speed: 1.15, ghost: true,  name_cn: '幽灵炫技',   name_en: 'Ghost Pro' }
    ],
    BOUNTIES: [
      { id: 'pb_clear1',  notes: 80,  target: 1,   stat: 'songsCleared', name_cn: '首演登场', name_en: 'Opening Night',    desc_cn: '节奏模式完成任意 1 首热歌',          desc_en: 'Clear any 1 song in Beat mode' },
      { id: 'pb_clear10', notes: 160, target: 10,  stat: 'songsCleared', name_cn: '十曲通晓', name_en: 'Ten-Track Pro',    desc_cn: '累计通关 10 首不同热歌',             desc_en: 'Clear 10 different songs' },
      { id: 'pb_clear20', notes: 280, target: 20,  stat: 'songsCleared', name_cn: '曲库达人', name_en: 'Vault Explorer',   desc_cn: '累计通关 20 首不同热歌',             desc_en: 'Clear 20 different songs' },
      { id: 'pb_clear30', notes: 520, target: 30,  stat: 'songsCleared', name_cn: '三十全通', name_en: '30-Song Virtuoso', desc_cn: '累计通关 30 首不同热歌',             desc_en: 'Clear 30 different songs in the vault' },
      { id: 'pb_clear40', notes: 680, target: 40,  stat: 'songsCleared', name_cn: '四十满贯', name_en: '40-Hit Complete',  desc_cn: '通关全部 40 首热歌曲库（40/40）',    desc_en: 'Clear all 40 songs in the catalog' },
      { id: 'pb_sp3',     notes: 120, target: 3,   stat: 'spSongs',      name_cn: '三曲封神', name_en: 'Triple Virtuoso',  desc_cn: '任意 3 首热歌拿下 S+ 评级',          desc_en: 'Earn S+ rank on 3 different songs' },
      { id: 'pb_sp15',    notes: 320, target: 15,  stat: 'spSongs',      name_cn: '半壁乐圣', name_en: 'Concert Headliner',desc_cn: '15 首热歌拿下 S+ 评级',              desc_en: 'Earn S+ rank on 15 different songs' },
      { id: 'pb_sp30',    notes: 640, target: 30,  stat: 'spSongs',      name_cn: '三十 S+',  name_en: 'Grandmaster S+',   desc_cn: '累计 30 首热歌达成 S+ 封神',         desc_en: 'Earn S+ on 30 different catalog songs' },
      { id: 'pb_st15',    notes: 110, target: 15,  stat: 'totalStars',   name_cn: '星光初现', name_en: '15 Mastery Stars', desc_cn: '120套谱面累计摘得 15 颗星',          desc_en: 'Collect 15 Mastery Stars across 120 charts' },
      { id: 'pb_st60',    notes: 260, target: 60,  stat: 'totalStars',   name_cn: '繁星演奏', name_en: '60 Mastery Stars', desc_cn: '120套谱面累计摘得 60 颗星',          desc_en: 'Collect 60 Mastery Stars' },
      { id: 'pb_st150',   notes: 480, target: 150, stat: 'totalStars',   name_cn: '星河琴皇', name_en: '150 Stars Legend', desc_cn: '120套谱面累计摘得 150 颗星',         desc_en: 'Collect 150 Mastery Stars' },
      { id: 'pb_st240',   notes: 620, target: 240, stat: 'totalStars',   name_cn: '殿堂满星', name_en: '240 Stars Mythic', desc_cn: '120套谱面累计摘得 240 颗星',         desc_en: 'Collect 240 Mastery Stars across 120 charts' },
      { id: 'pb_ghost1',  notes: 140, target: 1,   stat: 'ghostClears',  name_cn: '盲弹初捷', name_en: 'Ghost Initiate',   desc_cn: '在【幽灵炫技】谱面通关 1 首',        desc_en: 'Clear 1 chart in Ghost Pro fade mode' },
      { id: 'pb_ghost10', notes: 340, target: 10,  stat: 'ghostClears',  name_cn: '听音盲弹神', name_en: 'Phantom Fingers', desc_cn: '在【幽灵炫技】谱面通关 10 首',       desc_en: 'Clear 10 different charts in Ghost Pro' },
      { id: 'pb_mar3',    notes: 150, target: 3,   stat: 'bestMarathon', name_cn: '三曲连弹', name_en: 'Medley Trio',      desc_cn: '【无尽串烧】单局连续通关 3 首',      desc_en: 'Clear 3 songs in one Medley Marathon' },
      { id: 'pb_mar8',    notes: 360, target: 8,   stat: 'bestMarathon', name_cn: '串烧之王', name_en: 'Marathon Sovereign',desc_cn: '【无尽串烧】单局连续通关 8 首',     desc_en: 'Clear 8 songs in one Medley Marathon' },
      { id: 'pb_daily1',  notes: 100, target: 1,   stat: 'dailyWins',    name_cn: '今日同曲', name_en: 'Daily Debut',      desc_cn: '完成任意 1 期【今日同曲】正式演奏',  desc_en: 'Complete any Daily Chart challenge' },
      { id: 'pb_daily3',  notes: 240, target: 3,   stat: 'dailyStreak',  name_cn: '三日琴缘', name_en: '3-Day Streak',     desc_cn: '达成连续 3 天【今日同曲】打卡',      desc_en: 'Reach a 3-day Daily Chart streak' },
      { id: 'pb_combo60', notes: 180, target: 60,  stat: 'bestCombo',    name_cn: '六十连击', name_en: '60 Note Chain',    desc_cn: '单局达成 60 连击不断（串烧可累积）', desc_en: 'Reach a 60-note unbroken combo' },
      { id: 'pb_collect4',notes: 280, target: 4,   stat: 'unlockedGear', name_cn: '殿堂收藏家', name_en: 'Studio Collector', desc_cn: '解锁全部 5 款音色或 4 套音乐厅舞台中的 4 项进阶收藏', desc_en: 'Unlock 4 premium Timbres & Concert Stages' }
    ],
    RANKS: [
      { minStars: 0,   name_cn: '琴房新秀', name_en: 'Studio Rookie' },
      { minStars: 12,  name_cn: '街头乐手', name_en: 'Street Pianist' },
      { minStars: 36,  name_cn: '独奏名家', name_en: 'Soloist' },
      { minStars: 80,  name_cn: '金色厅首席', name_en: 'Hall Principal' },
      { minStars: 160, name_cn: '跨界大师', name_en: 'Grand Virtuoso' },
      { minStars: 260, name_cn: '传奇乐神', name_en: 'Eternal Maestro' }
    ]
  };
})(window);
