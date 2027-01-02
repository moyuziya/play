/* Defy Fate: 3 Draws to Legend v5.0 - Native US/Global English Edition (Pure ES5, ZERO Han characters, ZERO em-dashes)
 * - 36 base collectible Fate Cards (60 total with dynasty-data, zero duplicates)
 * - 6 base career & secret tracks (8 total with Symphony & Relics)
 * - 16 pivotal interactive crossroads with real stat checks & balanced exit options
 * - 180 vivid shuangwen events (20+ generic per era + track/flag arcs, 100% CN parity!)
 * - 82 punchy era & track fillers (14 generic per era + 12 track fillers, 100% CN parity!)
 * - 24 base collectible endings (44 total with expansions)
 */
(function (global) {
  'use strict';

  var UI = {
    series: 'YU MO · Defy Fate',
    title: 'Defy Fate: 3 Draws to Legend',
    sub: 'Draw 3 Fate Cards · 12 Synergies · 5 Tribulations · Rise to Legend',
    btnDaily: 'Daily Clash',
    btnFree: 'Defy & Reroll',
    btnCodex: 'Codex',
    btnMuteLabel: 'Mute',
    eraTitlePrologue: 'Defy Fate · 3 Draws',
    eraSubPrologue: '3 Fate Cards · Synergies & Ascension',
    step1Title: '1. Lock 3 Fate Cards from 10 Draws',
    step1Hint: 'Locked {n}/3 · Pair Synergies for bonus power · Gold SSRs unlock 4 Secret Paths',
    btnReroll: 'Reroll ({n})',
    btnAutoPick: 'Lock Best',
    step2Title: '2. Stake 20 Starting Stat Points',
    step2Hint: 'Points left: {n}',
    btnRandStats: 'Randomize',
    btnStartLife: 'Break Fate · Begin Century →',
    heritageHint: 'Reincarnation Legacy Locked: {name}',
    statNames: {
      charm: 'Charm',
      iq: 'Mind',
      vit: 'Health',
      wealth: 'Wealth',
      luck: 'Luck',
      mood: 'Spirit'
    },
    speedLabels: {
      manual: 'Manual',
      x1: 'Auto 1x',
      x2: 'Fast 2x',
      jump: 'Skip to Choice'
    },
    btnNextYear: 'Push Forward',
    btnToChoice: 'Jump to Fate Fork',
    choiceBadge: 'Crossroads · Age {age}',
    choicePrompt: 'One bold move now will rewrite the next century',
    btnViewEnding: 'Open Final Legend Scroll',
    endingSeries: 'YU MO · Century Legend Record',
    endingAge: 'Lived to Age {age}',
    endingScoreLabel: 'Legend Power',
    endingBeat: 'Outranked ~{pct}% of lives',
    endingCurveTitle: 'Lifetime Wealth & Spirit Trajectory',
    endingHighlightsTitle: 'Top 3 Defining Moments',
    endingTalentsTitle: 'Active Fate Cards',
    btnShare: 'Share Legend Scroll',
    btnCopied: 'Receipt ready (tap to copy)',
    btnRank: 'Board',
    btnReward: 'Tip',
    btnReincarnate: 'Reincarnate with Cards',
    btnQuickRestart: 'Fresh Life',
    inheritTitle: 'Reincarnation Gift · Carry 1 Card Forward',
    inheritSkip: 'Start Empty-Handed',
    codexTitle: 'Dynasty Hall · Card Vault',
    codexTabEndings: 'Endings ({got}/{all})',
    codexTabTalents: 'Fate Cards ({got}/{all})',
    codexLocked: 'Locked · Discover through new life choices',
    codexClose: 'Close',
    rankTitle: 'Defy Fate · Weekly Power Board',
    rankMineLoading: 'My Rank: Loading...',
    rankMineEmpty: 'Finish one life to enter this week\'s board',
    rankEmpty: 'Board is open: claim #1 this week!',
    rankRetry: 'Board unavailable right now',
    rankClose: 'Close',
    trackNames: {
      none: 'Rising Spark',
      indie: 'Indie Tech',
      mogul: 'Empire',
      artist: 'Cinema',
      hearth: 'Bistro',
      xianxia: 'Arcane',
      cosmos: 'Starship'
    },
    rarityLabels: {
      common: 'Common',
      rare: 'Rare',
      epic: 'Epic',
      ssr: 'SSR'
    }
  };

  var ERAS = [
    { id: 'childhood', minAge: 0, maxAge: 12, name: 'Golden Courtyard', sub: 'Hidden spark awakening in old lanes', img: './stage-childhood.webp', particle: 'motes' },
    { id: 'youth', minAge: 13, maxAge: 22, name: 'Twilight Rooftop', sub: 'Bold vows beneath a blazing skyline', img: './stage-youth.webp', particle: 'petals' },
    { id: 'career', minAge: 23, maxAge: 45, name: 'Neon Ambition', sub: 'Rain-lit towers & ruthless comebacks', img: './stage-career.webp', particle: 'rain' },
    { id: 'peak', minAge: 46, maxAge: 69, name: 'Cloud Summit', sub: 'Golden dawn above the conquered realm', img: './stage-peak.webp', particle: 'gold' },
    { id: 'twilight', minAge: 70, maxAge: 999, name: 'Starlight Harbor', sub: 'Immortal legend etched across the stars', img: './stage-twilight.webp', particle: 'fireflies' }
  ];

  var TALENTS = [
    { id: 'immortal_root', name: 'Arcane Lotus Core', rarity: 'ssr', desc: 'Guaranteed hidden Arcane Ascension event at age 28; lifespan 150+', fx: { vit: 2, luck: 3 }, flag: 'canXianxia' },
    { id: 'star_blood', name: 'Starborn Mind', rarity: 'ssr', desc: 'Mind +4; guaranteed Interstellar Starship invite at age 31', fx: { iq: 4, luck: 2 }, flag: 'canCosmos' },
    { id: 'golden_koi', name: 'Golden Clover Aura', rarity: 'ssr', desc: 'Luck +5; flips bad-luck crises into silver-lining wins', fx: { luck: 5, mood: 10 }, flag: 'koiLuck' },
    { id: 'time_watch', name: 'Heirloom Timepiece', rarity: 'ssr', desc: 'Rewinds one fatal early crisis automatically; all stats +1', fx: { charm: 1, iq: 1, vit: 1, wealth: 1, luck: 2 }, flag: 'hasRevive' },
    { id: 'future_mem', name: 'Decade of Hindsight', rarity: 'ssr', desc: 'Mind +3, Wealth +2; +50% bonus to all Wealth gains after age 22', fx: { iq: 3, wealth: 2 }, flag: 'futureMem' },
    { id: 'indie_soul', name: 'Auteur Game Soul', rarity: 'ssr', desc: 'Mind +3, Charm +1; huge breakout odds on Indie & Creative tracks', fx: { iq: 3, charm: 1, mood: 8 }, flag: 'indieSoul' },
    { id: 'siheyuan', name: 'Old-Money Estate', rarity: 'ssr', desc: 'Wealth +6; fearless runway from day one', fx: { wealth: 6, mood: 6 }, flag: 'richFamily' },

    { id: 'code_saint', name: 'Zero-Bug Architect', rarity: 'epic', desc: 'Mind +3, Health +1; sparks breakout tech & Starship leaps', fx: { iq: 3, vit: 1 }, flag: 'codeSaint' },
    { id: 'silver_tongue', name: 'Magnetic Charisma', rarity: 'epic', desc: 'Charm +3, Luck +1; opens doors in funding & romance', fx: { charm: 3, luck: 1 }, flag: 'socialKing' },
    { id: 'iron_body', name: 'Iron Constitution', rarity: 'epic', desc: 'Health +4; shrugs off illness and anchors Ascension checks', fx: { vit: 4 }, flag: 'ironBody' },
    { id: 'chef_blood', name: 'Three-Star Palate', rarity: 'epic', desc: 'Spirit +10; unlocks legendary culinary acclaim on Bistro track', fx: { charm: 1, vit: 1, luck: 1, mood: 10 }, flag: 'chefBlood' },
    { id: 'film_eye', name: 'Silver Screen Eye', rarity: 'epic', desc: 'Charm +2, Mind +2; boosts Festival award triumphs', fx: { charm: 2, iq: 2 }, flag: 'filmEye' },
    { id: 'cat_whisper', name: 'Feline Sovereign', rarity: 'epic', desc: 'Spirit +14, Luck +2; stray cats lift you out of every rough patch', fx: { luck: 2, mood: 14 }, flag: 'catLord' },
    { id: 'phoenix_grit', name: 'Phoenix Comeback', rarity: 'epic', desc: 'Turns setbacks into explosive rebounds after age 28', fx: { vit: 2, iq: 1, luck: 1 }, flag: 'phoenix' },
    { id: 'old_master', name: 'Hidden Mentor', rarity: 'epic', desc: 'A legendary sage mentors you in youth; Mind +2, Luck +2', fx: { iq: 2, luck: 2 }, flag: 'hasMentor' },
    { id: 'childhood_bond', name: 'Childhood Soulmate', rarity: 'epic', desc: 'Unlocks lifelong bond & golden romance callbacks', fx: { charm: 2, mood: 10 }, flag: 'childhoodLove' },

    { id: 'early_bird', name: '5 AM Runner', rarity: 'rare', desc: 'Health +2, Spirit +6; stays sharp & radiant at 40', fx: { vit: 2, mood: 6 }, flag: 'earlyBird' },
    { id: 'polyglot', name: 'Six-Language Fluency', rarity: 'rare', desc: 'Mind +2, Charm +1; thrives across continents', fx: { iq: 2, charm: 1 }, flag: 'polyglot' },
    { id: 'lucky_pen', name: 'Lucky Brass Pen', rarity: 'rare', desc: 'Mind +1, Luck +2; aces critical exams & pitches', fx: { iq: 1, luck: 2 }, flag: 'examGod' },
    { id: 'guitar_heart', name: 'Acoustic Heart', rarity: 'rare', desc: 'Charm +2, Spirit +6; sparks unforgettable youth scenes', fx: { charm: 2, mood: 6 }, flag: 'guitarist' },
    { id: 'minimalist', name: 'Quiet Compounder', rarity: 'rare', desc: 'Wealth +1, Spirit +8; builds quiet freedom fast', fx: { wealth: 1, mood: 8 }, flag: 'minimalist' },
    { id: 'marathon', name: 'Trail Marathoner', rarity: 'rare', desc: 'Health +3; outlasts every grind', fx: { vit: 3 }, flag: 'runner' },
    { id: 'bookworm', name: 'Bookshop Regular', rarity: 'rare', desc: 'Mind +2, Spirit +4; uncovers hidden Relics clues in margins', fx: { iq: 2, mood: 4 }, flag: 'bookworm' },
    { id: 'street_smart', name: 'Hype Detector', rarity: 'rare', desc: 'Luck +2, Mind +1; dodges 99% of scams & traps', fx: { luck: 2, iq: 1 }, flag: 'streetSmart' },
    { id: 'coffee_alch', name: 'Pour-Over Alchemist', rarity: 'rare', desc: 'Charm +1, Spirit +6; powers late-night breakthroughs', fx: { charm: 1, mood: 6 }, flag: 'coffeePro' },
    { id: 'slacker_zen', name: 'Zero-Burnout Zen', rarity: 'rare', desc: 'Spirit +12; automates work & unlocks secret Cozy Zen ending', fx: { mood: 12, luck: 1 }, flag: 'slackerZen' },

    { id: 'warm_smile', name: 'Disarming Smile', rarity: 'common', desc: 'Charm +2; instant warmth on first impressions', fx: { charm: 2 } },
    { id: 'math_spark', name: 'Mental Math Spark', rarity: 'common', desc: 'Mind +2, Wealth +1; sharp instinct for odds & ledgers', fx: { iq: 2, wealth: 1 } },
    { id: 'big_appetite', name: 'Joyful Foodie', rarity: 'common', desc: 'Health +2, Spirit +4; nothing a hot meal cannot fix', fx: { vit: 2, mood: 4 } },
    { id: 'piggy_bank', name: 'Piggy Bank Tactician', rarity: 'common', desc: 'Wealth +2; understands saving since age five', fx: { wealth: 2 } },
    { id: 'four_leaf', name: 'Four-Leaf Clover', rarity: 'common', desc: 'Luck +2; green lights always catch you just in time', fx: { luck: 2 } },
    { id: 'night_owl', name: '2 AM Inspiration', rarity: 'common', desc: 'Mind +2, Health -1, Luck +1; midnight ideas hit different', fx: { iq: 2, vit: -1, luck: 1 } },
    { id: 'sunny_kid', name: 'Sunny Optimist', rarity: 'common', desc: 'Spirit +10; bounces back from rainy days effortlessly', fx: { mood: 10 } },
    { id: 'neat_hand', name: 'Calligrapher Hand', rarity: 'common', desc: 'Charm +1, Mind +1; every notebook feels like art', fx: { charm: 1, iq: 1 } },
    { id: 'green_thumb', name: 'Balcony Botanist', rarity: 'common', desc: 'Health +1, Spirit +6; everything you plant blooms', fx: { vit: 1, mood: 6 } },
    { id: 'bargain_pro', name: 'Flea Market Hawk', rarity: 'common', desc: 'Wealth +1, Mind +1, Spirit +4; negotiates every deal to the bone', fx: { wealth: 1, iq: 1, mood: 4 } }
  ];

  var CHOICES = [
    {
      id: 'c_age6', age: 6,
      title: 'The Corner Shop Window at Age 6',
      prompt: 'Clutching a crisp twenty-dollar bill from months of chores, three treasures glow behind the dusty glass:',
      options: [
        { label: 'Buy the secondhand retro game cartridge', hint: 'Mind +2 · Sparks a creator dream', fx: { iq: 2, mood: 6 }, setFlag: 'playedRetro', log: 'You sprinted home hugging that cartridge. Those pixel worlds lit a lifelong fire.', kind: 'good' },
        { label: 'Pick up a tin of watercolors & sketchbook', hint: 'Charm +2 · Artistic awakening', fx: { charm: 2, mood: 6 }, setFlag: 'lovedArt', log: 'You painted sunsets all summer until a retired gallery curator stopped to praise your prodigy eye.', kind: 'good' },
        { label: 'Rescue a brass-bound antique manuscript', hint: 'Luck +2 · Opens Age 28 Arcane path', fx: { luck: 2, iq: 1 }, setFlag: 'oldScroll', log: 'A jade-and-brass bookmark slipped from the pages, humming faintly warm in your palm.', kind: 'secret' }
      ]
    },
    {
      id: 'c_age12', age: 12,
      title: 'Age 12 · Your First Unscripted Summer',
      prompt: 'Before middle school starts, you get one glorious, unstructured summer to spend however you choose:',
      options: [
        { label: 'Teach yourself to code games on an old PC', hint: 'Mind +3, Health -1 · Tech fast-track', fx: { iq: 3, vit: -1, mood: 4 }, setFlag: 'teenCoder', log: 'Your text-adventure game went viral across every computer lab in school.', kind: 'good' },
        { label: 'Apprentice beside Grandma at the stove', hint: 'Health +2, Spirit +8 · Culinary roots', fx: { vit: 2, mood: 8, charm: 1 }, setFlag: 'grandmaRecipe', log: 'Grandma handed you her flour-dusted notebook: "Master heat and patience, and the world queues at your door."', kind: 'good' },
        { label: 'Join a rugged mountain wilderness camp', hint: 'Health +3, Luck +1 · Unshakable grit', fx: { vit: 3, luck: 1 }, setFlag: 'wildSpirit', log: 'Navigating by starlight through a summer storm washed away every trace of timidity.', kind: 'good' }
      ]
    },
    {
      id: 'c_age16', age: 16,
      title: 'Age 16 · Sunset Rooftop & Cold Soda',
      prompt: 'Amber clouds wash over the city skyline as your longtime crush hands you an icy soda bottle:',
      options: [
        { label: 'Vow to attend college in the same city', hint: 'Spirit +10, Charm +1 · Youthful vow', fx: { charm: 1, mood: 10, luck: 1 }, setFlag: 'youthPromise', log: 'Two glass bottles clinked under a blazing sky, sealing a promise across the years.', kind: 'epic' },
        { label: 'Pour every spark into Olympiad finals', hint: 'Mind +3, Luck +1 · Full-ride merit', fx: { iq: 3, luck: 1, mood: -2 }, setFlag: 'olympiadStar', log: 'Countless midnight problem sets paid off with a crushing gold medal and an early Ivy invite.', kind: 'good' },
        { label: 'Play an original acoustic song live', hint: 'Charm +3, Spirit +8 · Campus legend', fx: { charm: 3, mood: 8 }, setFlag: 'campusIdol', log: 'Hundreds of phone flashlights swayed in the dusk; the live clip crossed a million views overnight.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age18', age: 18,
      title: 'Age 18 · Signing Your College Future',
      prompt: 'Ten minutes before the enrollment portal locks, where do you stake your twenties?',
      options: [
        { label: 'Computer Science & Game Design', hint: 'Enter [Indie Tech] · Mind +3', fx: { iq: 3, mood: 4 }, setTrack: 'indie', setFlag: 'csMajor', log: 'You chose to build worlds from scratch. The acceptance email felt electric.', kind: 'epic' },
        { label: 'Quantitative Finance & Capital Markets', hint: 'Enter [Empire] · Wealth +2, Mind +2', fx: { wealth: 2, iq: 2 }, setTrack: 'mogul', setFlag: 'bizMajor', log: 'You dove headfirst into markets, determined to own your freedom before thirty.', kind: 'good' },
        { label: 'Cinema Directing & Visual Storytelling', hint: 'Enter [Cinema] · Charm +3, Spirit +6', fx: { charm: 3, mood: 6 }, setTrack: 'artist', setFlag: 'artMajor', log: 'Everyone advised the "safe" degree; you slung a vintage camera over your shoulder anyway.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age22', age: 22,
      title: 'Age 22 · Graduation Night Fork',
      prompt: 'As graduation caps rain down, three life-altering messages light up your phone simultaneously:',
      options: [
        { label: 'Reject Big Tech to build an indie game', hint: 'High risk, legendary upside · Indie core', fx: { iq: 2, wealth: -1, mood: 8, luck: 2 }, setTrack: 'indie', setFlag: 'garageStartup', log: 'Three secondhand monitors, a stack of ramen, and a whiteboard covered in wild mechanics.', kind: 'epic' },
        { label: 'Take the $180k Wall Street / Big Tech job', hint: 'Wealth +3, Health -2 · Capital takeoff', fx: { wealth: 3, vit: -2, iq: 1 }, setFlag: 'bigCorp', log: '2 AM tower glass reflected fierce, glowing eyes as your savings curve went vertical.', kind: 'good' },
        { label: 'Open a midnight bistro by the harbor', hint: 'Switch to [Bistro] · Spirit +14, Health +2', fx: { mood: 14, vit: 2, charm: 1 }, setTrack: 'hearth', setFlag: 'bistroOwner', log: 'You hung a hand-painted cedar sign by the harbor. Four bowls sold night one, best sleep in years.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age26', age: 26,
      title: 'Age 26 · Midnight Breakthrough Fork',
      prompt: 'The whole industry shifts overnight, handing you a rare window that will never open twice:',
      options: [
        {
          label: 'Go all-in on next-gen AI & interactive tech!',
          hint: '[Mind 14+ Check] Win big or burn runway',
          fx: { iq: 1, luck: 1 },
          setFlag: 'betWave',
          log: 'While skeptics laughed from the sidelines, you shipped straight into the heart of the wave.',
          kind: 'epic',
          check: {
            stat: 'iq',
            min: 14,
            passFx: { wealth: 5, iq: 3, mood: 12 },
            passText: '[Mind Check PASS] Your core engine stunned the keynote; valuation soared past $100M overnight!',
            failFx: { wealth: -3, mood: -8, vit: -1 },
            failText: '[Mind Check FAIL] The hype froze before launch; you liquidated hard and walked away battle-scarred.'
          }
        },
        { label: 'Buy a ring for the one who stood by you', hint: 'Spirit +14, Charm +1 · Lifelong love', fx: { mood: 14, charm: 1, wealth: -1 }, setFlag: 'marriedTrueLove', log: 'No cameras, just harbor wind and teary laughter. Home finally had a heartbeat.', kind: 'epic' },
        { label: 'Join a global fellowship of bold misfits', hint: 'Mind +3, Luck +2 · Global circle', fx: { iq: 3, luck: 2, wealth: -1 }, setFlag: 'globalNet', log: 'Late-night debates in Tokyo, Zurich, and London permanently expanded how big you dared dream.', kind: 'good' }
      ]
    },
    {
      id: 'c_secret_xianxia', age: 28,
      bypassIfFlag: 'canXianxia',
      reqTrackNotList: ['symphony', 'archaeo'],
      reqAnyFlag: ['canXianxia', 'oldScroll'], minLuck: 7,
      title: '[SECRET] A Humming Blade in a Mountain Cavern',
      prompt: 'Sheltering from a thundercloud on a hidden ridge, you find an ancient carved jade altar where a luminous sword hovers in mid-air!',
      options: [
        { label: 'Bind the lotus blade: [Arcane Ascension]!', hint: 'Secret Arcane Track · Health +5, Luck +4', fx: { vit: 5, luck: 4, iq: 2, mood: 12 }, setTrack: 'xianxia', setFlag: 'inXianxia', log: 'A silver chime split the storm clouds! Ancient Qi surged through you as your mortal limits shattered!', kind: 'secret' },
        { label: 'Copy only the longevity breath scroll', hint: 'Health +4, Spirit +10 · Ageless vitality', fx: { vit: 4, mood: 10, luck: 2 }, setFlag: 'daoBody', log: 'You bowed to the altar and brought back a timeless wellness art, staying youthful past eighty.', kind: 'good' },
        { label: 'Film a viral documentary of the sanctuary', hint: 'Charm +2, Wealth +3 · Global acclaim', fx: { charm: 2, wealth: 3, mood: 6 }, setFlag: 'viralDoc', log: 'Your film hit 80 million views and swept documentary awards worldwide.', kind: 'epic' }
      ]
    },
    {
      id: 'c_secret_cosmos', age: 31,
      bypassIfFlag: 'canCosmos',
      reqTrackNotList: ['xianxia', 'symphony', 'archaeo'],
      reqAnyFlag: ['canCosmos', 'starGazer', 'codeSaint'],
      minIq: 22,
      title: '[SECRET] Black-Envelope Invite from Space Command',
      prompt: 'Your midnight propulsion paper stunned the World Orbital Initiative. The chief architect slides a black Mars-orbit pass across the desk:',
      options: [
        { label: 'Join Project Starlight: [Starship Track]!', hint: 'Secret Starship Track · Mind +4, Luck +4', fx: { iq: 4, luck: 4, mood: 12, wealth: 2 }, setTrack: 'cosmos', setFlag: 'inCosmos', log: 'Towering silver boosters lit the desert night. In this lifetime, you will carry humanity to the stars!', kind: 'secret' },
        { label: 'Open-source the math for an AI unicorn', hint: 'Wealth +5, Mind +2 · Keep current track', fx: { wealth: 5, iq: 2, mood: 6 }, setFlag: 'aiUnicorn', log: 'Your repo hit #1 worldwide overnight; top founders flew in by morning.', kind: 'epic' },
        { label: 'Decline secrecy and write a sci-fi fable', hint: 'Spirit +15, Charm +2 · Timeless classic', fx: { mood: 15, charm: 2, luck: 2 }, setFlag: 'sciFiAuthor', log: 'Decades later, the first Mars commander told the press your bedtime book inspired her to fly.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age34', age: 34,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 34 · The Storm & The Counterpunch',
      prompt: 'A brutal downturn hits: rivals poach talent and markets freeze. Everyone waits to see if you fold:',
      options: [
        { label: 'Go dark 6 months and forge a masterpiece', hint: 'Mind +3, Wealth +3 · Career-defining hit', fx: { iq: 3, vit: -1, wealth: 3, mood: 6 }, setFlag: 'masterpieceDone', log: 'Zero noise for 180 days. Launch night crashed three mirrors, and your name became shorthand for craft.', kind: 'epic' },
        {
          label: 'Buy prime assets at peak market panic!',
          hint: '[Wealth 14+ Check] 12x leap or margin wipe',
          fx: { luck: 1 },
          setFlag: 'bottomFisher',
          log: 'While everyone else sold in terror, you stared down the ticker and hit buy.',
          kind: 'epic',
          check: {
            stat: 'wealth',
            min: 14,
            passFx: { wealth: 7, luck: 3, mood: 14 },
            passText: '[Wealth Check PASS] Deep reserves weathered three crashes; the rebound multiplied your stake 12x!',
            failFx: { wealth: -4, mood: -10 },
            failText: '[Wealth Check FAIL] Liquidity snapped one week too soon, forcing a brutal margin exit.'
          }
        },
        { label: 'Take a year-long cross-continent roadtrip', hint: 'Health +3, Spirit +16 · Pure freedom', fx: { vit: 3, mood: 16, charm: 1 }, setFlag: 'worldRoadtrip', log: 'Under Alpine stars and Patagonian winds, you realized some horizons cannot wait for retirement.', kind: 'good' }
      ]
    },
    {
      id: 'c_age42', age: 42,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 42 · The Nine-Figure Buyout Offer',
      prompt: 'A global titan slides a $120M acquisition contract across the table: instant exit, but they rebrand your life work:',
      options: [
        {
          label: 'Refuse the buyout! Stay fiercely independent!',
          hint: '[Charm 15+ Check] Rally loyalty or fight solo',
          fx: { luck: 2, iq: 2 },
          setFlag: 'stayedIndependent',
          log: 'You slid the contract back smiling: "Some crowns are not for sale."',
          kind: 'epic',
          check: {
            stat: 'charm',
            min: 15,
            passFx: { wealth: 4, charm: 3, luck: 3, mood: 14 },
            passText: '[Charm Check PASS] Your defiant speech went viral; your core team stood unshaken behind your banner!',
            failFx: { wealth: -3, mood: -8 },
            failText: '[Charm Check FAIL] The titan choked your distribution and poached key leads, leaving a gritty solo grind.'
          }
        },
        { label: 'Take the $120M wire & buy a coastal cove', hint: 'Wealth +6, Spirit +12 · Stealth freedom', fx: { wealth: 6, mood: 12, vit: 2 }, setFlag: 'cashedOut', log: 'Next morning you deleted every work chat app and watched turquoise tide roll in with iced espresso.', kind: 'epic' },
        { label: 'Trim bloated side lines & keep your true craft', hint: 'Spirit +14, Health +2 · Track-faithful path', fx: { mood: 14, vit: 2, charm: 2 }, setFlag: 'freeSpirit', log: 'Neither corporate puppet nor mogul chaser, you kept your small crew sharp and lived strictly on your terms!', kind: 'good' }
      ]
    },
    {
      id: 'c_age52', age: 52,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 52 · What You Leave Behind',
      prompt: 'Silver touches your temples, yet your fire still burns bright. Where goes your golden chapter?',
      options: [
        {
          label: 'Mount one final push for a magnum opus!',
          hint: '[Mind 22+ Check] Crown history or burn out',
          fx: { iq: 2, luck: 2 },
          setFlag: 'finalMagnumOpus',
          log: 'Wiser than twenty and twice as bold, you closed the door to craft your grand finale.',
          kind: 'epic',
          check: {
            stat: 'iq',
            min: 22,
            passFx: { iq: 4, luck: 4, wealth: 5, mood: 16 },
            passText: '[Mind Check PASS] Lightning struck paper: your magnum opus towered over an entire generation!',
            failFx: { vit: -3, mood: -8 },
            failText: '[Mind Check FAIL] Relentless late nights took a toll on your health, leaving the work short of perfection.'
          }
        },
        { label: 'Build a sunlit coastal estate for loved ones', hint: 'Health +4, Spirit +16 · Deep longevity', fx: { vit: 4, mood: 16, charm: 2 }, setFlag: 'dreamEstate', log: 'Cedar eaves, olive trees, and long dinners stretching effortlessly under the Milky Way.', kind: 'good' },
        { label: 'Endow creator grants & 88 rural libraries', hint: 'Luck +5, Spirit +14 · Enduring light', fx: { luck: 5, mood: 14, vit: 2 }, setFlag: 'philanthropist', log: 'Warm yellow lamps lit eighty-eight quiet towns, launching a hundred fearless young builders.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age66', age: 66,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 66 · The Last Bucket-List Glow',
      prompt: 'Flipping through faded journals on an autumn evening, you choose your brightest encore:',
      options: [
        { label: 'Publish an unfiltered memoir of your journey', hint: 'Mind +2, Spirit +12 · Bestseller legacy', fx: { iq: 2, mood: 12, wealth: 2 }, setFlag: 'wroteMemoir', log: 'Three million copies sold. Readers wrote from 40 countries: "You gave me courage to fight again."', kind: 'epic' },
        { label: 'Sail to see the Southern Aurora with love', hint: 'Health +3, Spirit +16 · Zero regrets', fx: { vit: 3, mood: 16, luck: 2 }, setFlag: 'auroraDone', log: 'Emerald ribbons danced over polar ice as you squeezed their hand: "What a ride."', kind: 'epic' },
        { label: 'Rule the neighborhood park chess & food scene', hint: 'Spirit +18, Health +2 · Pure joy', fx: { mood: 18, vit: 2, charm: 2 }, setFlag: 'streetSage', log: 'Thirty-seven straight park chess victories turned you into an accidental viral grandmaster.', kind: 'good' }
      ]
    },
    {
      id: 'c_xianxia_48', age: 48,
      reqTrack: 'xianxia',
      title: '[ARCANE] Age 48 · Awakening of the Cloud Leyline',
      prompt: 'At peak Golden Core, an ancient jade leyline erupts inside the valley while shadow beasts stir nearby:',
      options: [
        {
          label: 'Channel the leyline to forge Nascent Soul!',
          hint: '[Health 18+ Check] Break through or backlash',
          fx: { luck: 2, mood: 6 },
          setFlag: 'goldenCorePeak',
          log: 'You sat at the storm eye and drew a river of jade starlight straight into your core!',
          kind: 'secret',
          check: {
            stat: 'vit',
            min: 18,
            passFx: { vit: 6, luck: 4, mood: 14 },
            passText: '[Health Check PASS] Your iron frame mastered the surge; Nascent Soul ignited as valley beasts bowed!',
            failFx: { vit: -4, mood: -10 },
            failText: '[Health Check FAIL] Wild Qi tore through your meridians, forcing three grueling years of recovery.'
          }
        },
        { label: 'Share half the spring to revive valley farms', hint: 'Luck +5, Spirit +16 · Karmic grace', fx: { luck: 5, mood: 16, vit: 2 }, setFlag: 'meritAura', log: 'Soft rain fell over drought-cracked fields by sunrise; villagers left lanterns at the trailhead.', kind: 'secret' },
        { label: 'Trade spirit herbs for timeless elixirs', hint: 'Charm +4, Health +4, Wealth +3', fx: { charm: 4, vit: 4, wealth: 3, mood: 8 }, setFlag: 'elixirMaster', log: 'Fragrant mist drifted off the cauldron; decades later your eyes still shone like twenty.', kind: 'epic' }
      ]
    },
    {
      id: 'c_cosmos_42', age: 42,
      reqTrack: 'cosmos',
      title: '[STARSHIP] Age 42 · Mars Orbit Solar Flare Crisis',
      prompt: 'A violent solar storm slams Orbital Lab One; you have sixty seconds to pick one emergency override:',
      options: [
        { label: 'Steer the magnetic shield to save warp data', hint: 'Mind +4, Luck +3 · Warp drive leap', fx: { iq: 4, luck: 3, mood: 10 }, setFlag: 'warpCoreReady', log: 'Blind-typing 300 lines through klaxons, you pulled the warp equation straight out of the flare!', kind: 'secret' },
        { label: 'Divert all power to crew pods for zero loss', hint: 'Spirit +16, Charm +2, Luck +4', fx: { mood: 16, charm: 2, luck: 4, vit: 2 }, setFlag: 'crewHero', log: 'When all twelve crew stepped onto the tarmac safely, mission control wept and cheered your name.', kind: 'secret' },
        { label: 'Harvest flare plasma to crack clean fusion', hint: 'Wealth +5, Mind +3 · Clean energy leap', fx: { wealth: 5, iq: 3, mood: 8 }, setFlag: 'fusionBreak', log: 'Crisis turned eureka: the flare telemetry revealed a zero-loss containment wave.', kind: 'epic' }
      ]
    },
    {
      id: 'c_xianxia_tribulation', age: 99,
      reqTrack: 'xianxia',
      title: '[ASCENSION] Age 99 · Ninefold Celestial Lightning!',
      prompt: 'After sixty years atop Misty Summit, nine violet lightning pillars tear the sky open. Immortality waits:',
      options: [
        {
          label: 'Cleave the ninefold storm & ascend!',
          hint: '[Health 24+ Check] SSR [Eternal Sword Sovereign]',
          fx: { vit: 2, luck: 3 },
          setFlag: 'ascendedImmortal',
          log: 'Drawing your Lotus Blade, you surged skyward straight into the violet lightning!',
          kind: 'secret',
          check: {
            stat: 'vit',
            min: 24,
            passFx: { vit: 6, luck: 6, mood: 20 },
            passText: '[Health Check PASS] One arc parted the storm into golden petals; you ascended into eternal myth!',
            failFx: { vit: -5, luck: -2, mood: -6 },
            failText: '[Health Check FAIL] The ninth bolt cracked your blade; only raw grit carried your scarred soul through!'
          }
        },
        { label: 'Bless the mortal realm as a wandering sage', hint: 'SSR [Guardian of the Mortal Realm]', fx: { mood: 20, luck: 6, vit: 3 }, setFlag: 'earthImmortal', log: 'Declining heaven\'s gate, you wandered coastlines in white linen, silently shielding travelers.', kind: 'secret' },
        { label: 'Found Cloud Pavilion Academy for 3,000 heirs', hint: 'S [Cloud Pavilion Founder]', fx: { iq: 5, wealth: 5, mood: 14 }, setFlag: 'sectFounder', log: 'Centuries later, your hilltop academy still rings with morning chimes and blade forms.', kind: 'secret' }
      ]
    },
    {
      id: 'c_cosmos_launch', age: 56,
      reqTrack: 'cosmos',
      title: '[STARSHIP] Age 56 · Dawnstar Warp Launch!',
      prompt: 'Humanity\'s first faster-than-light ark stands fueled on the pad as eight billion watch live:',
      options: [
        {
          label: 'Take command & jump to Alpha Centauri!',
          hint: '[Mind 24+ Check] SSR [Interstellar Navigator]',
          fx: { iq: 2, luck: 3 },
          setFlag: 'starshipCaptain',
          log: '"Engage warp ring!" Stars stretched into ribbons of liquid gold across the viewport!',
          kind: 'secret',
          check: {
            stat: 'iq',
            min: 24,
            passFx: { iq: 6, luck: 6, mood: 20 },
            passText: '[Mind Check PASS] Sub-millisecond warp tuning nailed the jump; humanity entered Year Zero of the Stars!',
            failFx: { vit: -3, mood: -6 },
            failText: '[Mind Check FAIL] Gravity shear fried the auxiliary ring, forcing a white-knuckle manual jump to safety!'
          }
        },
        { label: 'Lead Mars Dome One & terraform red dust', hint: 'SSR [Architect of Mars City]', fx: { wealth: 6, vit: 4, mood: 15 }, setFlag: 'marsFounder', log: 'First golden wheat swayed under the glass dome; a bronze astrolabe rose in the plaza in your honor.', kind: 'secret' },
        { label: 'Gift limitless clean fusion freely to Earth', hint: 'S [Clean Energy Visionary]', fx: { luck: 6, mood: 20, charm: 3 }, setFlag: 'earthSavior', log: 'Energy scarcity ended overnight. Clear blue skies returned across every continent.', kind: 'secret' }
      ]
    }
  ];

  // 180 Vivid Shuangwen Events (100% 1-to-1 structural parity with CN!)
  var EVENTS = [
    // ==================== CHILDHOOD (0-12): 20 GENERIC + 5 FLAG ====================
    { min: 1, max: 3, text: 'At your first birthday grab, you crawled past shiny toys straight to a gleaming mechanical watch, stunning every elder.', fx: { luck: 1, iq: 1 }, kind: 'good' },
    { min: 1, max: 4, text: 'The fiercest orange tabby in the courtyard bowed right at your boots, making neighbors joke you had a ruler\'s aura.', fx: { vit: 1, mood: 4 }, kind: 'normal' },
    { min: 2, max: 5, reqFlag: 'richFamily', text: 'Family trips through European museums gave you a collector\'s instinct for master brushstrokes by age five.', fx: { charm: 1, iq: 1, wealth: 1 }, kind: 'good' },
    { min: 3, max: 7, text: 'During a summer blackout on the rooftop, you traced the Milky Way and vowed one day the city lights would answer to you.', fx: { mood: 6, vit: 1 }, kind: 'good' },
    { min: 4, max: 8, text: 'Forgetting your lines at the school showcase, you improvised a razor-sharp stand-up bit and stole first place.', fx: { charm: 2, mood: 5 }, kind: 'good' },
    { min: 5, max: 9, text: 'A stubborn three-day fever tested your grit; when it broke, you shot up two inches taller and twice as tough.', fx: { vit: -1, mood: 2 }, kind: 'bad' },
    { min: 7, max: 11, reqFlag: 'playedRetro', text: 'After beating every secret stage, you drew custom dungeon maps on graph paper as classmates traded snacks to play.', fx: { iq: 2, mood: 5 }, kind: 'good' },
    { min: 7, max: 11, reqFlag: 'lovedArt', text: 'Your watercolor of rain-slick alleyways won a national youth gold medal and hung outside City Hall for a month.', fx: { charm: 2, luck: 1, mood: 6 }, kind: 'epic' },
    { min: 7, max: 11, reqFlag: 'childhoodLove', text: 'Your childhood soulmate slipped rare strawberry candy into your pencil box with a note: "I have your back forever."', fx: { mood: 8, charm: 1 }, kind: 'good' },
    { min: 8, max: 12, text: 'You tore the broken hallway clock into thirty parts and rebuilt it ticking sharper than new, with two spare screws left.', fx: { iq: 2 }, kind: 'normal' },
    { min: 8, max: 12, text: 'Sheltering from a sudden downpour, you split your warm roll with a soaked stray kitten and sparked quiet karma.', fx: { luck: 1, mood: 5 }, kind: 'good' },
    { min: 9, max: 12, reqFlag: 'catLord', text: 'Seven neighborhood strays marched in formation walking you home daily, earning you the title "Commander of Cats."', fx: { charm: 1, mood: 8, luck: 1 }, kind: 'epic' },
    { min: 9, max: 12, text: 'Running anchor leg in the 400m relay, you overtook three rivals at the tape and set the whole field roaring!', fx: { vit: 2, mood: 6 }, kind: 'good' },
    // +12 NEW CHILDHOOD GENERIC SHUANGWEN BEATS
    { min: 2, max: 5, text: 'Reading storefront signs at age three, you left a bragging older cousin speechless by reciting three classic poems cold.', fx: { iq: 2, mood: 4 }, kind: 'good' },
    { min: 3, max: 6, text: 'Studying the arcade claw machine for ten seconds, you nailed the physics and walked away with four top prizes on three coins.', fx: { luck: 2, iq: 1 }, kind: 'good' },
    { min: 4, max: 7, text: 'When an older bully swiped your friend\'s marbles, you outsmarted him in three moves and won back double.', fx: { charm: 1, vit: 1, mood: 5 }, kind: 'good' },
    { min: 5, max: 8, text: 'A tarnished brass whistle you bought for two bucks turned out to be a rare antique sought by a dealer at tenfold value.', fx: { wealth: 2, luck: 1 }, kind: 'good' },
    { min: 5, max: 9, text: 'You led neighborhood kids in building a six-foot snow fortress that landed straight on the local newspaper front page.', fx: { charm: 2, vit: 1, mood: 5 }, kind: 'good' },
    { min: 6, max: 10, text: 'Your unconventional shortcut cracked the math contest tiebreaker so cleanly that the teacher stayed after class to study it.', fx: { iq: 2, luck: 1 }, kind: 'epic' },
    { min: 6, max: 10, text: 'After watching park chess for thirty minutes, you swept three retired champions in a row and earned local fame.', fx: { iq: 2, mood: 5 }, kind: 'good' },
    { min: 7, max: 11, text: 'Trading rare foil cards over summer break netted you $200 cash, turning you into the undisputed block tycoon.', fx: { wealth: 2, charm: 1 }, kind: 'good' },
    { min: 7, max: 12, text: 'You conquered deep-water jitters on day one and swam the full Olympic lane, catching the city youth coach\'s eye.', fx: { vit: 2, mood: 4 }, kind: 'good' },
    { min: 8, max: 12, text: 'Scaling an old brick wall earned scraped knees and a stern lecture, yet forged fearless iron grit.', fx: { vit: -1, luck: 1, mood: 2 }, kind: 'bad' },
    { min: 9, max: 12, text: 'Throwing away your cue cards at the school speech contest, you brought the auditorium to a standing ovation.', fx: { charm: 2, iq: 1, mood: 6 }, kind: 'epic' },
    { min: 10, max: 12, text: 'You rocketed from the bottom half to top three in entrance exams, silencing smug relatives at Sunday dinner.', fx: { iq: 2, mood: 8 }, kind: 'epic' },
    { min: 1, max: 4, text: 'Neighbors playfully tested you on multiplication tables; barely out of diapers, you rattled off every answer cold.', fx: { iq: 1, luck: 1 }, kind: 'good' },
    { min: 2, max: 6, text: 'You commanded five neighborhood kids building an intricate sandbox canal system, flashing natural leader instincts.', fx: { charm: 1, iq: 1, mood: 4 }, kind: 'good' },
    { min: 3, max: 7, text: 'You swept twelve straight final riddles at the lantern fair and marched home arms full of prizes under cheering crowds!', fx: { iq: 2, luck: 1, mood: 6 }, kind: 'epic' },
    { min: 4, max: 8, text: 'Stepping between a stray hound and a crying toddler on the slide crowned you the fearless block guardian.', fx: { vit: 2, charm: 1, mood: 5 }, kind: 'good' },
    { min: 6, max: 10, text: 'Assigned a simple still life, you sketched a bird\'s-eye perspective of the entire avenue and stole the school art show.', fx: { charm: 2, mood: 5 }, kind: 'good' },
    { min: 7, max: 11, text: 'Turning your allowance into a playground comic-rental tin box tripled your capital in one single semester!', fx: { wealth: 2, iq: 1 }, kind: 'good' },
    { min: 8, max: 12, text: 'When a summer storm tripped the house breaker, you calmly traced the bad socket by flashlight as adults stared amazed.', fx: { iq: 1, vit: 1, mood: 4 }, kind: 'good' },
    { min: 9, max: 12, text: 'Your crisp martial-arts showcase forms snapped like thunder, leaving the master raving about your rare natural form.', fx: { vit: 2, charm: 1, mood: 5 }, kind: 'good' },

    // ==================== YOUTH (13-22): 20 GENERIC + 10 FLAG ====================
    { min: 13, max: 17, reqFlag: 'hasMentor', text: 'A retired strategist at the corner teahouse spotted your sharp eyes and tutored you in high-stakes thinking every weekend.', fx: { iq: 3, luck: 2, mood: 6 }, kind: 'epic' },
    { min: 13, max: 17, reqFlag: 'guitarist', text: 'Your dusk corridor guitar riff drew open windows across the entire dorm wing, sparking an instant school legend.', fx: { charm: 2, mood: 7 }, kind: 'good' },
    { min: 13, max: 17, text: 'Caught reading under a flashlight at 1 AM, your detention essay hit so hard the teacher pinned it to the honor board.', fx: { iq: 1, vit: -1, mood: 3 }, kind: 'normal' },
    { min: 14, max: 17, reqFlag: 'teenCoder', text: 'Your homemade campus scheduler went viral across 3,000 students; a rival principal paid cash to license it.', fx: { iq: 2, wealth: 2, mood: 6 }, kind: 'epic' },
    { min: 14, max: 17, text: 'After a sharp clash with snobbish relatives, you biked twenty miles to sunrise and vowed to let results do the talking.', fx: { vit: 1, mood: 5 }, kind: 'normal' },
    { min: 15, max: 18, reqFlag: 'examGod', text: 'All three tough prompts you predicted the night before appeared verbatim on finals; classmates dubbed you the Exam Oracle!', fx: { iq: 2, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 16, max: 19, reqFlag: 'koiLuck', text: 'Scanning a random soda cap won the year\'s sole flagship creator laptop right as bystanders cheered for luck.', fx: { wealth: 2, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 18, max: 21, reqFlag: 'youthPromise', text: 'First crisp autumn of college, your rooftop friend appeared outside your dorm holding two warm scarves and a radiant smile.', fx: { mood: 12, charm: 2 }, kind: 'epic' },
    { min: 19, max: 22, reqFlag: 'csMajor', text: 'Your 48-hour Game Jam squad shipped a jaw-dropping prototype that swept National Best Design Gold!', fx: { iq: 3, charm: 1, wealth: 2, mood: 8 }, kind: 'epic' },
    { min: 19, max: 22, reqFlag: 'bizMajor', text: 'Rolling scholarship savings into a sleek campus venture earned your first $30,000 before junior year even ended.', fx: { wealth: 3, iq: 1, mood: 6 }, kind: 'epic' },
    { min: 19, max: 22, reqFlag: 'artMajor', text: 'Your five-minute short shot on a borrowed lens swept the youth film festival; jurors called you a born auteur.', fx: { charm: 3, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 19, max: 22, text: 'Freshman camp left you sunburned, yet midnight sing-alongs forged ride-or-die allies who would back you for life.', fx: { vit: 2, mood: 6, luck: 1 }, kind: 'good' },
    { min: 19, max: 22, reqFlag: 'bookworm', text: 'Three margin notes inside a dusty rare edition unlocked a mental framework that multiplied your insight overnight.', fx: { iq: 2, luck: 1, mood: 4 }, kind: 'good' },
    { min: 20, max: 22, text: 'Fixing a roommate\'s laptop and optimizing their code landed you a surprise fast-track core internship invite.', fx: { iq: 1, luck: 2, wealth: 1 }, kind: 'good' },
    // +16 NEW YOUTH GENERIC SHUANGWEN BEATS
    { min: 13, max: 16, text: 'Down two with three seconds left in finals, you drained a double-teamed fadeaway three that shook the gym roof!', fx: { vit: 2, charm: 2, mood: 8 }, kind: 'epic' },
    { min: 13, max: 16, text: 'A wealthy classmate mocked your sneakers all week until midterm rankings posted you two hundred points ahead.', fx: { iq: 2, mood: 7 }, kind: 'good' },
    { min: 14, max: 17, text: 'Your serialized sci-fi short blew up online overnight; a magazine editor mailed your very first royalty check.', fx: { wealth: 2, iq: 1, mood: 6 }, kind: 'good' },
    { min: 14, max: 18, text: 'Grinding all-nighters through flu season knocked you flat after finals, proving stamina beats reckless crunch.', fx: { vit: -2, mood: -3, iq: 1 }, kind: 'bad' },
    { min: 15, max: 18, text: 'In the regional debate finals, your three-step cross-examination left the defending champion completely speechless!', fx: { iq: 2, charm: 2, mood: 8 }, kind: 'epic' },
    { min: 15, max: 18, text: 'You walked a lost silver-haired traveler back to his hotel; he handed you an embossed gold card promising future favor.', fx: { luck: 3, mood: 5 }, kind: 'good' },
    { min: 16, max: 19, text: 'Jumping fifty ranks every mock exam in senior year turned you into the unstoppable dark-horse myth of your school.', fx: { iq: 3, vit: -1, mood: 8 }, kind: 'epic' },
    { min: 16, max: 20, text: 'When a shady part-time boss tried docking your pay, your ironclad time logs forced double compensation on the spot.', fx: { wealth: 1, charm: 1, mood: 6 }, kind: 'good' },
    { min: 17, max: 20, text: 'Spotting a mispriced rare art monograph for ten dollars, you flipped it to a collector for fifty times the price.', fx: { wealth: 3, luck: 2 }, kind: 'epic' },
    { min: 18, max: 21, text: 'Your club fair showcase pulled 300 signups in one afternoon, fast-tracking you to president as a freshman.', fx: { charm: 2, mood: 6 }, kind: 'good' },
    { min: 18, max: 21, text: 'Chasing a campus collectible craze right before the bubble popped cost half a month\'s rent and taught sharp discipline.', fx: { wealth: -2, mood: -4, iq: 1 }, kind: 'bad' },
    { min: 19, max: 22, text: 'Solo-architecting a winning hackathon build crushed graduate teams and earned a $10,000 champion check!', fx: { iq: 3, wealth: 2, mood: 8 }, kind: 'epic' },
    { min: 19, max: 22, text: 'Commanding an international youth forum in crisp English sent your clip viral as the sharpest rising voice of the year.', fx: { charm: 3, iq: 2, mood: 8 }, kind: 'epic' },
    { min: 20, max: 22, text: 'When a smug recruiter dismissed your pedigree, you opened a live product with 100k users and walked out with a VIP offer.', fx: { wealth: 2, charm: 2, mood: 9 }, kind: 'epic' },
    { min: 20, max: 22, text: 'Helping a stranded convoy fix a fuel line in the desert forged a brotherhood with a future billionaire founder.', fx: { luck: 3, vit: 1, mood: 6 }, kind: 'good' },
    { min: 21, max: 22, text: 'Five hostile thesis questions bounced straight off your proof; the panel awarded the lone perfect honors score.', fx: { iq: 3, charm: 1, mood: 8 }, kind: 'epic' },
    { min: 13, max: 17, text: 'While peers gasped on the track test, you lapped the field at cruise speed and took the school stamina crown.', fx: { vit: 2, mood: 5 }, kind: 'good' },
    { min: 15, max: 19, text: 'Spotting a handmade vintage guitar at a pawn stall for $30, your very first chord drew a cheering ring of students.', fx: { charm: 2, luck: 1, mood: 6 }, kind: 'good' },
    { min: 17, max: 21, text: 'Over summer break you rebuilt a fading heritage brand\'s online launch, ten-folding monthly sales for a fat profit bonus!', fx: { wealth: 3, iq: 1, mood: 8 }, kind: 'epic' },
    { min: 19, max: 22, text: 'Your disruptive business-case pitch stunned judges so hard a top VC partner handed you an angel term sheet on stage!', fx: { wealth: 2, iq: 2, luck: 2 }, kind: 'epic' },

    // ==================== CAREER (23-45): 22 GENERIC + 31 FLAG/TRACK ====================
    { min: 23, max: 32, reqTrack: 'indie', text: 'Your debut indie release rocketed up global charts; players flooded reviews begging for a sequel.', fx: { wealth: 4, iq: 2, mood: 10 }, kind: 'epic' },
    { min: 24, max: 35, reqFlag: 'garageStartup', text: 'Down to your last rent check in the garage, a global publisher wired a surprise seven-figure advance!', fx: { wealth: 5, luck: 2, mood: 12 }, kind: 'epic' },
    { min: 25, max: 38, reqFlag: 'indieSoul', text: 'Your obsessive pixel craft and razor-sharp feel broke into the Global Top 10 Sellers on launch night!', fx: { wealth: 6, charm: 2, iq: 2, mood: 14 }, kind: 'secret' },
    { min: 24, max: 36, reqTrack: 'mogul', text: 'You flipped a deadlocked cross-border merger with three hours left; partners hailed you as the ice-cold hunter.', fx: { wealth: 5, iq: 2, vit: -1 }, kind: 'epic' },
    { min: 24, max: 36, reqTrack: 'artist', text: 'A midnight premiere sparked a worldwide wave of fan art, two million followers, and luxury brand bidding wars.', fx: { charm: 4, wealth: 4, mood: 10 }, kind: 'epic' },
    { min: 24, max: 38, reqTrack: 'hearth', text: 'A bruised tycoon wept over your midnight broth and featured your tiny bistro on the front page of a global magazine.', fx: { wealth: 3, mood: 12, charm: 2 }, kind: 'epic' },
    { min: 25, max: 40, reqFlag: 'chefBlood', text: 'Your grandmother\'s heirloom dish stunned anonymous inspectors; your tiny bistro earned three stars overnight!', fx: { wealth: 5, charm: 3, mood: 14 }, kind: 'secret' },
    { min: 24, max: 35, reqFlag: 'futureMem', text: 'Positioning two years ahead of consensus quietly multiplied your net worth tenfold while markets slept.', fx: { wealth: 6, luck: 2, mood: 8 }, kind: 'secret' },
    { min: 25, max: 38, reqFlag: 'slackerZen', text: 'Your automation scripts crushed weekly reports in ninety seconds: four straight S-ratings with zero overtime!', fx: { mood: 10, vit: 2, iq: 1 }, kind: 'good' },
    { min: 25, max: 38, reqFlag: 'streetSmart', text: 'You exposed a slick franchise trap at a glance, protecting your vault and pulling three friends out unscathed.', fx: { wealth: 2, luck: 2, mood: 6 }, kind: 'good' },
    { min: 24, max: 40, text: 'Two weeks of nonstop overtime tripped an amber health alert; you hired a top trainer and swore to rebuild peak stamina.', fx: { vit: -2, mood: -4 }, kind: 'bad' },
    { min: 26, max: 42, reqFlag: 'earlyBird', text: 'Six years of sunrise runs paid off: at the reunion everyone looked worn down while you stood sharp as twenty-two.', fx: { vit: 3, charm: 3, mood: 8 }, kind: 'good' },
    { min: 27, max: 40, reqFlag: 'marriedTrueLove', text: 'Picking fresh strawberries with your partner before lighting up the kitchen felt richer than any penthouse.', fx: { mood: 10, vit: 2 }, kind: 'good' },
    { min: 28, max: 42, reqFlag: 'phoenix', text: 'After a brutal project cancellation, you rebuilt overnight and shipped a comeback hit five times stronger!', fx: { iq: 3, wealth: 4, mood: 10 }, kind: 'epic' },
    { min: 28, max: 44, reqFlag: 'codeSaint', text: 'Your weekend open-source tool crossed 50k stars globally; Silicon Valley legends flew in for private dinner.', fx: { iq: 3, wealth: 3, luck: 2 }, kind: 'epic' },
    { min: 23, max: 39, reqFlag: 'polyglot', text: 'When a live deal interpreter froze, you switched smoothly across three languages and closed an eight-figure contract!', fx: { wealth: 4, charm: 2, iq: 2, mood: 8 }, kind: 'epic' },
    { min: 24, max: 44, reqFlag: 'runner', text: 'Winning a brutal 100K mountain ultra built relentless endurance that let you outlast every business rival.', fx: { vit: 4, mood: 8, charm: 1 }, kind: 'good' },
    { min: 23, max: 42, reqFlag: 'coffeePro', text: 'Your studio pour-over bar fueled crunch nights and charmed a surprise angel backer into writing a term sheet.', fx: { wealth: 3, mood: 8, luck: 2 }, kind: 'good' },
    { min: 25, max: 42, text: 'Three straight all-nighters before launch sent your heart racing; the ER doctor ordered immediate rest.', fx: { vit: -3, mood: -6, wealth: 1 }, kind: 'bad' },
    { min: 30, max: 44, text: 'A nasty bout of pneumonia put you in bed for three days, reminding you vitality outranks every trophy.', fx: { vit: -3, mood: -5 }, kind: 'bad' },
    { min: 29, max: 44, reqFlag: 'filmEye', text: 'An eight-minute standing ovation shook the international festival hall as your credits rolled!', fx: { charm: 4, wealth: 5, mood: 14 }, kind: 'secret' },
    { min: 30, max: 45, reqFlag: 'minimalist', text: 'Checking your accounts one morning, you realized silent compounding already covered your family for life.', fx: { wealth: 4, mood: 10 }, kind: 'good' },
    { min: 26, max: 44, text: 'You connected a cornered young founder to a key mentor, forging a powerhouse ally for decades to come.', fx: { luck: 3, mood: 6 }, kind: 'good' },
    { min: 27, max: 45, text: 'A sudden sector winter shaved off part of your stake, yet your cash discipline outlasted half the field.', fx: { wealth: -2, mood: -5, iq: 1 }, kind: 'bad' },
    { min: 29, max: 45, reqFlag: 'socialKing', text: 'Over one casual dinner, three crisp lines won over two titans and opened doors rivals chased for years.', fx: { wealth: 4, luck: 3, charm: 2 }, kind: 'epic' },
    // +10 NEW DEAD-FLAG & TRACK SHUANGWEN EVENTS (CAREER)
    { min: 23, max: 35, reqFlag: 'olympiadStar', text: 'An Olympiad senior brought you into a flagship lab where you solved a three-year bottleneck for a seven-figure patent!', fx: { iq: 3, wealth: 4, mood: 10 }, kind: 'epic' },
    { min: 24, max: 36, reqFlag: 'bigCorp', text: 'When a parachuted VP stole your credit, you live-demoed the raw commit tree; the CEO fired him and promoted you!', fx: { wealth: 4, charm: 2, mood: 12 }, kind: 'epic' },
    { min: 27, max: 42, reqFlag: 'betWave', text: 'The wave you called early erupted worldwide; former mockers now line up paying premium rates for your API!', fx: { wealth: 5, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 28, max: 44, reqFlag: 'globalNet', text: 'A brilliant peer from your overseas fellowship now runs a top European fund and opened an entire continent for you!', fx: { wealth: 4, luck: 3, iq: 2 }, kind: 'epic' },
    { min: 30, max: 45, reqFlag: 'daoBody', text: 'Practicing the mountain breath scroll kept you looking twenty-two at thirty-five while maxing out every fitness test!', fx: { vit: 5, charm: 3, mood: 10 }, kind: 'secret' },
    { min: 30, max: 45, reqFlag: 'viralDoc', text: 'Your mountain documentary won top international gold; streaming giants triggered an eight-figure sequel bidding war!', fx: { wealth: 5, charm: 3, mood: 12 }, kind: 'epic' },
    { min: 32, max: 45, reqTrack: 'indie', text: '[Indie] Ignoring doubters, you overhauled combat feel; the demo hit #1 trending in three hours as mega-publishers begged to sign!', fx: { iq: 3, charm: 2, wealth: 4, mood: 12 }, kind: 'epic' },
    { min: 32, max: 45, reqTrack: 'mogul', text: '[Empire] Three rival funds tried shorting your flagship; you triggered a surgical short squeeze and pocketed $150M!', fx: { wealth: 6, iq: 3, mood: 12 }, kind: 'secret' },
    { min: 32, max: 45, reqTrack: 'artist', text: '[Cinema] Coordinated trolls bombed your premiere until word-of-mouth flipped the box office to $500M and silenced every critic!', fx: { charm: 5, wealth: 4, mood: 14 }, kind: 'secret' },
    { min: 32, max: 45, reqTrack: 'hearth', text: '[Bistro] A notorious food-critic streamer came to roast your counter, tasted one spoon of broth, ordered three bowls, and apologized live!', fx: { charm: 3, wealth: 3, mood: 14 }, kind: 'epic' },
    // +17 NEW CAREER GENERIC SHUANGWEN BEATS
    { min: 23, max: 30, text: 'An office veteran tried pinning a blown launch on you; your timestamped logs flipped the room and earned a double raise!', fx: { wealth: 2, iq: 2, mood: 8 }, kind: 'good' },
    { min: 23, max: 31, text: 'A crooked broker tried pocketing your deposit until your airtight evidence forced a full refund plus triple damages!', fx: { wealth: 2, luck: 1, mood: 7 }, kind: 'good' },
    { min: 24, max: 32, text: 'Stepping onto a summit stage as a last-minute speaker, your 30-minute breakdown drew a swarm of VCs!', fx: { charm: 3, luck: 2, mood: 9 }, kind: 'epic' },
    { min: 24, max: 33, text: 'A smug high-school rival bragged about his leased coupe until the venue director bowed and comped your entire table.', fx: { charm: 2, mood: 10 }, kind: 'good' },
    { min: 25, max: 34, text: 'A neglected painting you grabbed for pennies at a side auction soared 100x when the artist became a global icon!', fx: { wealth: 4, luck: 3 }, kind: 'epic' },
    { min: 25, max: 35, text: 'Rivals undercut your key client by 30%; in 72 hours you delivered double ROI and locked a five-year exclusive deal!', fx: { wealth: 4, iq: 2, mood: 10 }, kind: 'epic' },
    { min: 26, max: 36, text: 'Sharing your last car during a storm-canceled flight turned a stranded stranger into your biggest partner next week!', fx: { luck: 3, wealth: 3, mood: 8 }, kind: 'epic' },
    { min: 26, max: 37, text: 'Co-signing a hasty deal for an acquaintance stung hard; salvaging most of it gave you steel-plated judgment.', fx: { wealth: -3, mood: -5, iq: 2 }, kind: 'bad' },
    { min: 27, max: 38, text: 'Helping a dizzy stranger outside the subway introduced you to a quiet industrial titan who handed you a lifelong VIP line!', fx: { luck: 4, charm: 2, mood: 8 }, kind: 'epic' },
    { min: 28, max: 39, text: 'Rivals hired smear bots against your product; your unedited live stress-test went mega-viral and quintupled sales!', fx: { wealth: 4, charm: 3, mood: 10 }, kind: 'epic' },
    { min: 29, max: 40, text: 'A midnight strategy memo you posted went viral across executive circles, earning a top business-school guest chair!', fx: { iq: 3, charm: 2, mood: 8 }, kind: 'good' },
    { min: 30, max: 41, text: 'Your charity livestream moved 100,000 pounds of stranded mountain fruit in one night, drawing nationwide applause!', fx: { luck: 3, charm: 3, mood: 12 }, kind: 'epic' },
    { min: 31, max: 42, text: 'When layoffs hit your old firm, you hired its five sharpest builders on the spot, locking unbreakable loyalty!', fx: { charm: 3, wealth: 2, mood: 10 }, kind: 'good' },
    { min: 32, max: 43, text: 'Outmaneuvering legacy giants in an overseas tender with lightning delivery won the entire contract and stunned rivals!', fx: { wealth: 5, iq: 2, mood: 10 }, kind: 'epic' },
    { min: 33, max: 44, text: 'Dawn boxing and cold-plunge discipline carved away fatigue, giving you unmistakable presence at every table.', fx: { vit: 3, charm: 2, mood: 6 }, kind: 'good' },
    { min: 35, max: 45, text: 'With ten minutes left in a stalled cross-city acquisition, your fresh structure turned both boards into cheering allies!', fx: { iq: 3, wealth: 4, luck: 2 }, kind: 'epic' },
    { min: 36, max: 45, text: 'An old rival who once sneered at you faced bankruptcy; your timely buyout rescued his staff and crowned your supply chain!', fx: { wealth: 5, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 24, max: 34, text: 'Spotting a seven-figure clause flaw for an overseas client in half a day had their CEO calling you sharper than ten lawyers!', fx: { iq: 3, wealth: 3, mood: 8 }, kind: 'epic' },
    { min: 27, max: 39, text: 'When a rival tried embarrassing you at a summit lunch, two surgical insights won the room and had titans raising glasses to you!', fx: { charm: 3, luck: 2, mood: 9 }, kind: 'epic' },
    { min: 31, max: 43, text: 'You ruthlessly shut down a flashy money-losing side unit; when the sector crashed next year, your ledger stood untouched!', fx: { wealth: 4, iq: 2, mood: 8 }, kind: 'good' },
    { min: 35, max: 45, text: 'A midnight airport chat with a stranded top engineer recruited the sharpest lieutenant of your next ten years!', fx: { luck: 3, iq: 2, mood: 8 }, kind: 'epic' },
    // +16 TRACK-EXCLUSIVE CAREER SAGAS (4 EACH FOR INDIE/MOGUL/ARTIST/HEARTH)
    { min: 23, max: 33, reqTrack: 'indie', text: '[Indie] A mega-streamer stumbled onto your indie game at 2 AM; live viewers topped a million and wishlists exploded by 500k!', fx: { wealth: 4, charm: 2, mood: 12 }, kind: 'epic' },
    { min: 26, max: 37, reqTrack: 'indie', text: '[Indie] A corporate giant cloned your core loop; outraged players flooded charts and sent your original soaring 10x higher!', fx: { wealth: 5, luck: 2, mood: 12 }, kind: 'epic' },
    { min: 30, max: 42, reqTrack: 'indie', text: '[Indie] Your gameplay trailer broke the internet at Tokyo Game Show; all three console giants queued overnight for exclusives!', fx: { iq: 3, wealth: 5, charm: 3 }, kind: 'secret' },
    { min: 34, max: 45, reqTrack: 'indie', text: '[Indie] Releasing your custom rendering engine to the world turned three hundred indie studios into lifelong disciples!', fx: { iq: 4, luck: 3, mood: 12 }, kind: 'secret' },
    { min: 23, max: 33, reqTrack: 'mogul', text: '[Empire] Dropping a lethal financing structure with three minutes left snatched a $2B tender straight from old-money dynasties!', fx: { wealth: 5, iq: 2, mood: 10 }, kind: 'epic' },
    { min: 26, max: 37, reqTrack: 'mogul', text: '[Empire] Foreign short-sellers attacked the market; your allied counter-strike banked nine figures overnight and shook finance!', fx: { wealth: 6, luck: 3, mood: 12 }, kind: 'secret' },
    { min: 30, max: 42, reqTrack: 'mogul', text: '[Empire] Your incubated clean-energy unicorn rang the exchange bell, vaulting your net worth straight to #1 in the city!', fx: { wealth: 6, charm: 3, mood: 12 }, kind: 'secret' },
    { min: 34, max: 45, reqTrack: 'mogul', text: '[Empire] Turning a century-old industrial giant profitable in six months landed your playbook in top business-school textbooks!', fx: { wealth: 5, iq: 3, mood: 10 }, kind: 'epic' },
    { min: 23, max: 33, reqTrack: 'artist', text: '[Cinema] Your shoestring experimental short stunned Cannes, putting your portrait on five European cinema covers overnight!', fx: { charm: 4, luck: 2, mood: 12 }, kind: 'epic' },
    { min: 26, max: 37, reqTrack: 'artist', text: '[Cinema] Studios demanded you water down your script; you walked out, self-funded the real cut, and swept every single award!', fx: { charm: 5, wealth: 3, mood: 14 }, kind: 'secret' },
    { min: 30, max: 42, reqTrack: 'artist', text: '[Cinema] Your sweeping visual epic exploded across sixty countries at once, reshaping global cinema aesthetics overnight!', fx: { charm: 5, wealth: 5, mood: 14 }, kind: 'secret' },
    { min: 34, max: 45, reqTrack: 'artist', text: '[Cinema] Sweeping both Best Director and Jury Grand Prize in Venice turned the red carpet into a storm of flashbulbs!', fx: { charm: 5, luck: 3, mood: 14 }, kind: 'secret' },
    { min: 23, max: 33, reqTrack: 'hearth', text: '[Bistro] Reviving a lost heirloom crab-broth dumpling drew a 300-yard dawn line of foodies down the old street!', fx: { wealth: 3, mood: 12, charm: 2 }, kind: 'epic' },
    { min: 26, max: 37, reqTrack: 'hearth', text: '[Bistro] A franchise giant offered millions to buy and bury your recipe; you declined and opened across the street, stealing every table!', fx: { wealth: 4, charm: 3, mood: 14 }, kind: 'epic' },
    { min: 30, max: 42, reqTrack: 'hearth', text: '[Bistro] A global culinary documentary crew filmed your wok for a week; the night it aired, reservations booked out three years!', fx: { wealth: 5, charm: 3, mood: 14 }, kind: 'secret' },
    { min: 34, max: 45, reqTrack: 'hearth', text: '[Bistro] A legendary state banquet chef visited incognito, tasted one spoon of your slow-simmered broth, and bowed in pure awe!', fx: { charm: 4, luck: 3, mood: 15 }, kind: 'secret' },

    // ==================== XIANXIA SECRET REALM EVENTS (29-180) ====================
    { min: 29, max: 55, reqTrack: 'xianxia', text: '[Arcane] Three days of waterfall meditation shattered your mortal bottleneck; Foundation Realm awakened!', fx: { vit: 5, iq: 2, mood: 10 }, kind: 'secret' },
    { min: 36, max: 75, reqTrack: 'xianxia', text: '[Arcane] Violet dawn crowned the peak as you forged a flawless Golden Core; mortal ailments could touch you no more.', fx: { vit: 6, luck: 4, charm: 3 }, kind: 'secret' },
    { min: 50, max: 98, reqTrack: 'xianxia', text: '[Arcane] Traveling incognito, a flick of your sleeve halted a midnight landslide, saving a busload of hikers.', fx: { luck: 5, mood: 14 }, kind: 'secret' },
    { min: 70, max: 140, reqTrack: 'xianxia', text: '[Arcane] Decades turned skylines to glass while your silver hair stayed vibrant, sipping mist tea above the clouds.', fx: { vit: 5, iq: 3, mood: 12 }, kind: 'secret' },
    { min: 52, max: 95, reqFlag: 'goldenCorePeak', text: '[Arcane] Upon forming your Nascent Soul, a hundred ancient blades hummed in salute while shadow beasts fled miles away!', fx: { vit: 5, charm: 3, luck: 4 }, kind: 'secret' },
    { min: 52, max: 96, reqFlag: 'meritAura', text: '[Arcane] Gratitude from a hundred thousand valley villagers wove a golden ward around you that even thunderclouds parted for!', fx: { luck: 6, mood: 16, vit: 3 }, kind: 'secret' },
    { min: 52, max: 96, reqFlag: 'elixirMaster', text: '[Arcane] Half a lotus elixir added thirty vibrant years to an ailing old friend; noble houses soon queued at your ridge!', fx: { wealth: 5, charm: 4, mood: 12 }, kind: 'epic' },
    { min: 40, max: 85, reqTrack: 'xianxia', text: '[Arcane] When an ancient sea realm opened, one sword arc scattered three rogue elders as you claimed the millennium spirit fruit!', fx: { vit: 5, luck: 4, mood: 12 }, kind: 'secret' },
    { min: 60, max: 110, reqTrack: 'xianxia', text: '[Arcane] Mastering the Ninth Lotus Blade Array atop snowy cliffs sent sword light blazing across three thousand miles!', fx: { iq: 4, vit: 5, charm: 3 }, kind: 'secret' },
    { min: 80, max: 130, reqTrack: 'xianxia', text: '[Arcane] Watching a century of skylines shift below clouds, you casually mentored a lost youth who founded a new sword era!', fx: { luck: 5, mood: 15 }, kind: 'secret' },
    { min: 100, max: 148, reqTrack: 'xianxia', text: '[Arcane] Nine golden Dao rings orbited your silent seat atop Misty Summit as wind and thunder aligned with your breath!', fx: { vit: 5, iq: 4, luck: 4 }, kind: 'secret' },

    // ==================== COSMOS SECRET REALM EVENTS (32-95) ====================
    { min: 32, max: 48, reqTrack: 'cosmos', text: '[Starship] Your quantum navigation core passed orbital firing with zero drift; mission control roared!', fx: { iq: 4, wealth: 3, mood: 12 }, kind: 'secret' },
    { min: 38, max: 55, reqTrack: 'cosmos', text: '[Starship] Seeing Earth\'s thin sapphire curve from orbital deck left you speechless with cosmic ambition.', fx: { mood: 15, vit: 2, luck: 3 }, kind: 'secret' },
    { min: 45, max: 85, reqTrack: 'cosmos', text: '[Starship] Mars Outpost One beamed home the first photo of a blooming sunflower; humanity named it Starlight Day.', fx: { iq: 3, charm: 3, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 44, max: 55, reqFlag: 'warpCoreReady', text: '[Starship] Your rescued warp equation cleared a billion supercomputer trials; global space agencies named you Fleet Marshal!', fx: { iq: 5, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 44, max: 55, reqFlag: 'crewHero', text: '[Starship] All twelve saved astronauts petitioned to name Mars Port One after you; your legend rang across the system!', fx: { charm: 5, luck: 4, mood: 16 }, kind: 'secret' },
    { min: 44, max: 55, reqFlag: 'fusionBreak', text: '[Starship] Your zero-loss fusion cells went commercial, slashing global power costs by 80% and crowning you Energy Titan!', fx: { wealth: 6, iq: 3, mood: 12 }, kind: 'secret' },
    { min: 34, max: 52, reqTrack: 'cosmos', text: '[Starship] When the Lunar far-side quantum relay failed, your three-minute live patch restored system comms to worldwide cheers!', fx: { iq: 4, charm: 3, mood: 12 }, kind: 'secret' },
    { min: 46, max: 66, reqTrack: 'cosmos', text: '[Starship] Mars Dome One\'s glass conservatory brought in its first golden harvest as bells rang across Earth in your honor!', fx: { vit: 3, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 58, max: 84, reqTrack: 'cosmos', text: '[Starship] Deep-space probes beamed your signature coordinates from beneath Europa\'s ice, opening your era in cosmic history!', fx: { iq: 4, charm: 4, mood: 15 }, kind: 'secret' },
    { min: 65, max: 95, reqTrack: 'cosmos', text: '[Starship] Delivering your final starship architecture lecture in low orbit, a thousand future captains rose in salute!', fx: { charm: 4, luck: 4, mood: 16 }, kind: 'secret' },

    // ==================== PEAK (46-69): 20 GENERIC + 14 FLAG ====================
    { min: 46, max: 65, reqFlag: 'masterpieceDone', text: 'Your defining masterpiece entered the Global Hall of Fame; millions wrote thanking you for lighting their path.', fx: { charm: 3, luck: 3, mood: 14 }, kind: 'epic' },
    { min: 46, max: 68, reqFlag: 'stayedIndependent', text: 'The independent house you refused to sell now towers thirty times larger than the titan\'s old buyout bid!', fx: { wealth: 7, mood: 14, luck: 3 }, kind: 'secret' },
    { min: 53, max: 69, reqFlag: 'philanthropist', text: 'A rural student you funded won the global top science prize and spoke your name first on live TV!', fx: { luck: 4, charm: 3, mood: 16 }, kind: 'epic' },
    { min: 46, max: 65, reqFlag: 'bottomFisher', text: 'Assets you calmly seized during the crash now spin effortless dividends while you still stroll in canvas sneakers.', fx: { wealth: 5, mood: 10 }, kind: 'epic' },
    { min: 46, max: 68, reqFlag: 'ironBody', text: 'Your fifties bloodwork crushed twenty-five-year-old averages; the physician double-checked the lab sheet in awe.', fx: { vit: 4, mood: 8 }, kind: 'good' },
    { min: 47, max: 68, text: 'Walking your family down your childhood lane, you pointed to the old willow and told how an empire began from zero.', fx: { mood: 12, vit: 1 }, kind: 'good' },
    { min: 48, max: 66, text: 'An unexpected recovery stay kept you quiet for two months; stepping back into sunlight fueled your vow to outlive a century.', fx: { vit: -3, mood: -2 }, kind: 'bad' },
    { min: 53, max: 68, reqFlag: 'dreamEstate', text: 'Your coastal estate graced architectural covers worldwide, yet its proudest nights were old allies raising glasses past midnight.', fx: { mood: 14, vit: 3, charm: 2 }, kind: 'epic' },
    { min: 52, max: 69, reqFlag: 'finalMagnumOpus', text: 'Critics hailed your final work as the crowning peak of an entire generation: "Unmatched for a century."', fx: { iq: 4, wealth: 5, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 54, max: 69, text: 'Returning for your alma mater commencement, three thousand rising voices stood cheering your legend.', fx: { charm: 2, mood: 10, luck: 2 }, kind: 'good' },
    // +6 NEW FLAG CALLBACKS (PEAK)
    { min: 46, max: 64, reqFlag: 'aiUnicorn', text: 'The civilian AI unicorn born from your open-source code rang the global IPO bell past a $15B valuation!', fx: { wealth: 6, iq: 3, mood: 14 }, kind: 'secret' },
    { min: 46, max: 65, reqFlag: 'careerForge', text: 'Your Age 30 core-track stake hit peak harvest, cementing your undisputed #1 throne in your craft!', fx: { wealth: 4, iq: 3, charm: 2, mood: 12 }, kind: 'epic' },
    { min: 46, max: 65, reqFlag: 'secondWind', text: 'Your Age 38 midlife pivot bloomed across every front; rivals marveled at your unstoppable second prime!', fx: { vit: 2, wealth: 4, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 46, max: 66, reqFlag: 'humbleHearth', text: 'Trading corporate glare for your quiet courtyard turned it into the city\'s most coveted salon for titans seeking clarity.', fx: { mood: 15, charm: 3, vit: 2 }, kind: 'epic' },
    { min: 46, max: 67, reqFlag: 'freeSpirit', text: 'Staying lean and fiercely independent spared you corporate bloat; every release from your tight crew shook the market!', fx: { iq: 3, charm: 3, mood: 14 }, kind: 'epic' },
    { min: 47, max: 68, reqFlag: 'patronLegend', text: 'An unknown rookie you once backed now leads half the sector and bowed deeply to you from the gala podium!', fx: { luck: 4, charm: 3, mood: 14 }, kind: 'epic' },
    // +17 NEW PEAK GENERIC SHUANGWEN BEATS
    { min: 46, max: 55, text: 'A global magazine crowned you Person of the Year in black-and-gold portrait, sparking worldwide praise for your rise!', fx: { charm: 3, luck: 2, mood: 10 }, kind: 'epic' },
    { min: 46, max: 56, text: 'A loud young mogul sneered at a gala until you casually noted his key supplier answered directly to your holding group.', fx: { charm: 3, wealth: 2, mood: 12 }, kind: 'epic' },
    { min: 47, max: 57, text: 'A sleepy parcel of old-town land you bought years ago became a flagship transit hub, adding nine figures overnight!', fx: { wealth: 5, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 47, max: 58, text: 'When patent sharks cornered a young relative\'s startup, you stepped in for three days and flipped the lawsuit into victory!', fx: { iq: 3, luck: 2, mood: 12 }, kind: 'epic' },
    { min: 48, max: 59, text: 'The global summit adopted your open standard unanimously; from now on, the entire world builds on your rules!', fx: { iq: 4, charm: 3, mood: 12 }, kind: 'secret' },
    { min: 49, max: 60, text: 'A sudden currency storm rattled overseas holdings; your lightning hedge saved the fortress with only minor scratches.', fx: { wealth: -2, mood: -4, iq: 1 }, kind: 'bad' },
    { min: 50, max: 61, text: 'At your fiftieth birthday banquet, ten original day-one allies raised glasses to the wildest rise of their lives!', fx: { mood: 14, luck: 2, charm: 2 }, kind: 'epic' },
    { min: 51, max: 62, text: 'You restored your hometown\'s century-old theater and library; the whole district carved your name into the stone arch!', fx: { luck: 4, mood: 12, charm: 2 }, kind: 'good' },
    { min: 52, max: 63, text: 'Three frontier startups you quietly backed rang IPO bells the same year, exposing you as the shadow kingmaker!', fx: { wealth: 6, luck: 3, mood: 12 }, kind: 'secret' },
    { min: 53, max: 64, text: 'At a Swiss alpine forum, two crisp predictions from you mapped the next decade and left world leaders nodding in awe!', fx: { iq: 3, charm: 3, mood: 10 }, kind: 'epic' },
    { min: 55, max: 65, text: 'Testing a bold new breakthrough yourself cost weeks of sleep; the results shone, though family ordered a two-week rest.', fx: { vit: -2, iq: 2, mood: 4 }, kind: 'normal' },
    { min: 56, max: 66, text: 'You delivered the keynote at the national theater premiere of your documentary as elders and teens cheered together!', fx: { charm: 3, mood: 12, luck: 2 }, kind: 'epic' },
    { min: 57, max: 67, text: 'A struggling chef you once loaned rent money now runs a nationwide group and sent a royal banquet team to honor you!', fx: { luck: 3, wealth: 2, mood: 12 }, kind: 'good' },
    { min: 58, max: 68, text: 'Converting a cliffside lighthouse into your private study, you penned a strategy playbook read by every founder alive.', fx: { iq: 3, mood: 12, vit: 1 }, kind: 'good' },
    { min: 60, max: 69, text: 'At sixty you summited a 5,000-meter alpine ridge on your first try; young guides shook their heads yelling "Ageless!"', fx: { vit: 4, charm: 2, mood: 12 }, kind: 'epic' },
    { min: 61, max: 69, text: 'Your International Breakthrough Prize held its debut gala, drawing prodigies worldwide to salute your legacy!', fx: { luck: 4, charm: 3, mood: 14 }, kind: 'epic' },
    { min: 63, max: 69, text: 'Landing a record bluefin offshore, you hosted a harbor feast for old friends whose laughter echoed across the bay!', fx: { vit: 2, luck: 2, mood: 10 }, kind: 'good' },
    { min: 46, max: 58, text: 'An early angel check you casually signed returned 100x five years later, earning you the nickname Midas Touch!', fx: { wealth: 5, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 48, max: 62, text: 'A top university named you Honorary Dean; your debut lecture packed every aisle with wide-eyed future founders!', fx: { charm: 3, iq: 2, mood: 10 }, kind: 'good' },
    { min: 50, max: 64, text: 'Publishing your candid Survival Field Guide free online hit ten million shares and earned gratitude from strangers everywhere!', fx: { luck: 3, mood: 12 }, kind: 'good' },
    { min: 54, max: 67, text: 'Outbidding overseas syndicates for a lost royal porcelain vase, you donated it straight to the National Museum on the spot!', fx: { charm: 4, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 58, max: 69, text: 'Your holdings actually climbed through a global market quake; central bank thinkers flew in seeking your cycle playbook!', fx: { wealth: 5, iq: 3, mood: 10 }, kind: 'epic' },
    { min: 62, max: 69, text: 'Opening a free oceanfront stargazing library turned the quiet cliff into the city\'s most beloved cultural beacon!', fx: { mood: 14, luck: 3, charm: 2 }, kind: 'epic' },
    // +20 TRACK-EXCLUSIVE PEAK SAGAS (5 EACH FOR INDIE/MOGUL/ARTIST/HEARTH)
    { min: 46, max: 56, reqTrack: 'indie', text: '[Indie] The indie festival you founded became the global Mecca for creators, with 100,000 fans chanting your handle!', fx: { charm: 4, luck: 3, mood: 14 }, kind: 'epic' },
    { min: 49, max: 60, reqTrack: 'indie', text: '[Indie] Your flagship series\' 20th-anniversary symphony tour sold out three stadium nights in ten flat seconds!', fx: { wealth: 5, charm: 4, mood: 15 }, kind: 'secret' },
    { min: 52, max: 63, reqTrack: 'indie', text: '[Indie] Ten three-person garage teams you funded swept Game of the Year nominations, crowning you Indie Kingmaker!', fx: { wealth: 5, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 56, max: 66, reqTrack: 'indie', text: '[Indie] Major museums archived your hand-drawn level sheets and collector\'s editions as permanent interactive art!', fx: { iq: 3, charm: 4, mood: 14 }, kind: 'secret' },
    { min: 60, max: 69, reqTrack: 'indie', text: '[Indie] At sixty you still coded a crisp new prototype yourself; the surprise drop had young directors cheering in awe!', fx: { iq: 4, mood: 14, vit: 1 }, kind: 'epic' },
    { min: 46, max: 56, reqTrack: 'mogul', text: '[Empire] Three calm insights at a closed Davos table steadied cross-Pacific supply chains to unanimous titan applause!', fx: { wealth: 5, charm: 3, iq: 2 }, kind: 'epic' },
    { min: 49, max: 60, reqTrack: 'mogul', text: '[Empire] Your strategic fund linked ports and compute hubs across five continents, making you the quiet anchor of global trade!', fx: { wealth: 6, luck: 3, mood: 12 }, kind: 'secret' },
    { min: 52, max: 63, reqTrack: 'mogul', text: '[Empire] When foreign raiders targeted a beloved heritage firm, your billion-dollar white-knight rescue set the nation cheering!', fx: { wealth: 4, charm: 5, luck: 4, mood: 15 }, kind: 'secret' },
    { min: 56, max: 66, reqTrack: 'mogul', text: '[Empire] Your family office letter became Wall Street\'s annual bible after twenty-five straight undefeated market-beating years!', fx: { wealth: 6, iq: 3, mood: 12 }, kind: 'secret' },
    { min: 60, max: 69, reqTrack: 'mogul', text: '[Empire] Handing daily operations to the next generation while holding the golden veto let you steer empires with a smile!', fx: { wealth: 4, mood: 14, vit: 2 }, kind: 'epic' },
    { min: 46, max: 56, reqTrack: 'artist', text: '[Cinema] All three top international festivals held simultaneous retrospectives of your films to mile-long sold-out lines!', fx: { charm: 5, luck: 3, mood: 15 }, kind: 'secret' },
    { min: 49, max: 60, reqTrack: 'artist', text: '[Cinema] Three unknown actors you discovered swept Best Actor & Actress honors in the same year, cementing your golden eye!', fx: { charm: 4, luck: 4, mood: 14 }, kind: 'epic' },
    { min: 52, max: 63, reqTrack: 'artist', text: '[Cinema] Your 70mm visual epic shattered overseas box-office records and left Hollywood scrambling to study your craft!', fx: { charm: 5, wealth: 5, mood: 15 }, kind: 'secret' },
    { min: 56, max: 66, reqTrack: 'artist', text: '[Cinema] Your free youth cinema workshop launched half the next generation of visionary directors worldwide!', fx: { charm: 4, luck: 4, mood: 14 }, kind: 'epic' },
    { min: 60, max: 69, reqTrack: 'artist', text: '[Cinema] Accepting dual lifetime golden statuettes brought an entire arena of world-famous stars to their feet!', fx: { charm: 6, luck: 4, mood: 18 }, kind: 'secret' },
    { min: 46, max: 56, reqTrack: 'hearth', text: '[Bistro] Your culinary philosophy swept Paris and Tokyo as Michelin chefs flew in just to apprentice beside your flame!', fx: { charm: 4, wealth: 4, mood: 14 }, kind: 'secret' },
    { min: 49, max: 60, reqTrack: 'hearth', text: '[Bistro] Your illustrated Heritage Flavor Compendium topped global charts, rescuing dozens of vanished regional classics!', fx: { iq: 3, charm: 3, mood: 14 }, kind: 'epic' },
    { min: 52, max: 63, reqTrack: 'hearth', text: '[Bistro] Twelve midnight bistros across twelve world cities kept one golden lamp lit for every weary traveler!', fx: { wealth: 5, luck: 4, mood: 15 }, kind: 'secret' },
    { min: 56, max: 66, reqTrack: 'hearth', text: '[Bistro] Named Lifetime Culinary Chair of the Global Food Forum, a single nod from you made any kitchen famous overnight!', fx: { charm: 4, luck: 3, mood: 14 }, kind: 'secret' },
    { min: 60, max: 69, reqTrack: 'hearth', text: '[Bistro] Passing every secret broth and knife technique freely to thirty apprentices kept your hearth blazing across cities!', fx: { mood: 16, vit: 2, luck: 3 }, kind: 'epic' },

    // ==================== TWILIGHT (70+): 20 GENERIC + 5 FLAG ====================
    { min: 70, max: 95, reqFlag: 'auroraDone', text: 'Your living-room wall holds photos from seven continents, crowned by two wrinkled grins beneath Arctic auroras.', fx: { mood: 14, vit: 2 }, kind: 'epic' },
    { min: 70, max: 95, reqFlag: 'wroteMemoir', text: 'Translated into twenty languages, your fearless memoir still brings handwritten postcards from readers every winter.', fx: { mood: 12, luck: 3, wealth: 2 }, kind: 'epic' },
    { min: 70, max: 96, reqFlag: 'streetSage', text: 'Young neighbors pulled up stools around your park chess table just to hear stories from half a century of wild turns.', fx: { mood: 14, charm: 2 }, kind: 'good' },
    { min: 70, max: 98, text: 'Listening to vintage vinyl in a sunlit courtyard chair, you smiled dreaming back to the night your ambition first lit.', fx: { mood: 10, vit: 1 }, kind: 'good' },
    { min: 72, max: 105, text: 'Beside a crackling winter hearth, four generations and lifelong allies raised spiced wine to an unbroken century!', fx: { mood: 12, vit: 2 }, kind: 'good' },
    { min: 74, max: 110, text: 'Your stride slowed gently, yet every sunset found you briskly pacing the seawall with eyes bright as youth.', fx: { vit: -2, mood: 6 }, kind: 'normal' },
    // +2 NEW FLAG CALLBACKS (TWILIGHT)
    { min: 70, max: 98, reqFlag: 'heirloomGold', text: 'At the family centennial gala, you clasped the solid gold watch from Age 60 onto your brightest heir to thunderous cheers!', fx: { wealth: 3, luck: 3, mood: 14 }, kind: 'epic' },
    { min: 70, max: 98, reqFlag: 'heirloomWine', text: 'Uncorking the thirty-year honey wine cask drew old allies from across the city; one toast turned a century of storms to gold!', fx: { vit: 3, mood: 16, charm: 2 }, kind: 'epic' },
    // +17 NEW TWILIGHT GENERIC SHUANGWEN BEATS
    { min: 70, max: 82, text: 'For your seventieth birthday, proteges flew in from twelve countries, lining three whole blocks with golden floral arches!', fx: { charm: 3, luck: 3, mood: 14 }, kind: 'epic' },
    { min: 70, max: 84, text: 'Accepting the Lifetime Achievement Golden Chalice, you stood through a five-minute ovation from the entire arena!', fx: { charm: 4, luck: 3, mood: 16 }, kind: 'secret' },
    { min: 71, max: 86, text: 'Three casual pointers you gave a discouraged founder on a park bench turned into a billion-dollar startup three years later!', fx: { luck: 4, mood: 12, iq: 1 }, kind: 'epic' },
    { min: 72, max: 88, text: 'When corporate raiders ambushed a family heir, you rolled into the boardroom, spoke one calm sentence, and froze every rival cold!', fx: { charm: 4, wealth: 3, mood: 14 }, kind: 'secret' },
    { min: 73, max: 90, text: 'Your alma mater named its main hall after you at its centennial; you grinned: "Never fear starting from zero!"', fx: { charm: 3, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 74, max: 92, text: 'A sharp winter cold woke an old ache; after a quiet month with top doctors, you stepped back out brisk as ever.', fx: { vit: -2, mood: -2 }, kind: 'bad' },
    { min: 75, max: 94, text: 'Donating your rare manuscripts and art to the City Museum earned a permanent wing bearing your family crest!', fx: { luck: 4, charm: 3, mood: 14 }, kind: 'epic' },
    { min: 76, max: 96, text: 'A street vlogger filmed your chess banter; once viewers recognized your legendary name, the clip exploded past 200M views!', fx: { charm: 3, mood: 12, luck: 2 }, kind: 'epic' },
    { min: 77, max: 98, text: 'Past eighty you still practiced dawn calligraphy and martial forms, leaving foreign journalists amazed at your poise.', fx: { vit: 3, mood: 10, charm: 1 }, kind: 'good' },
    { min: 78, max: 100, text: 'Your lifetime playbook was bound into The Century House Code, memorized by every rising heir in the dynasty!', fx: { iq: 3, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 79, max: 102, text: 'Chartering a vintage luxury train, you rode through five cities of your prime with old friends laughing like twenty-year-olds!', fx: { mood: 15, vit: 2 }, kind: 'epic' },
    { min: 80, max: 104, text: 'The hundredth rural school you funded celebrated its first PhD graduates, mailing you a hundred-foot scroll of thanks!', fx: { luck: 5, mood: 16 }, kind: 'secret' },
    { min: 81, max: 106, text: 'Great-grandchildren begged for tales of how you defied fate; flipping open your gold album filled the room with wonder.', fx: { mood: 14, vit: 1 }, kind: 'good' },
    { min: 82, max: 108, text: 'Under autumn chrysanthemums you chaired your final family council, sealing a century charter that united every branch.', fx: { wealth: 3, iq: 2, mood: 12 }, kind: 'epic' },
    { min: 84, max: 112, text: 'National historians arrived to record your oral chronicle, engraving your century permanently into public memory!', fx: { charm: 3, luck: 3, mood: 14 }, kind: 'secret' },
    { min: 86, max: 115, text: 'Soft winter snow drifted past warm window glass as you sipped tea, smiling at a bold life lived with zero regrets.', fx: { mood: 12, vit: 1 }, kind: 'good' },
    { min: 88, max: 120, text: 'Beneath deep harbor stars you rested your eyes, feeling the next grand reincarnation already stirring on the horizon.', fx: { vit: -2, mood: 10, luck: 2 }, kind: 'normal' },
    { min: 70, max: 86, text: 'A crisp essay you wrote went viral overnight; young readers marveled that your edge stayed two decades ahead of the curve!', fx: { iq: 2, charm: 2, mood: 10 }, kind: 'good' },
    { min: 72, max: 90, text: 'A luxury house offered seven figures for your portrait; you posed on one condition: every cent went to mountain schools!', fx: { luck: 4, charm: 3, mood: 12 }, kind: 'epic' },
    { min: 74, max: 94, text: 'Beneath the courtyard willow you buried a century time capsule for your great-grandchildren to open fifty years ahead.', fx: { mood: 12, luck: 2 }, kind: 'good' },
    { min: 76, max: 98, text: 'Revisiting your cramped first studio revealed a bustling landmark plaque quoting your boldest early line on the wall!', fx: { mood: 14, charm: 2 }, kind: 'epic' },
    { min: 78, max: 102, text: 'Gathering a hundred scattered allies at a snow-ringed hot spring lodge ended with everyone belting your youth anthem!', fx: { mood: 15, vit: 2 }, kind: 'epic' },
    { min: 80, max: 106, text: 'A sharp winter chill tested your grit; surrounded by fiercely devoted family, you bounced back onto the porch smiling!', fx: { vit: -2, mood: 4 }, kind: 'normal' },
    { min: 83, max: 112, text: 'You gifted your prized vinyl records and vintage watches to every young heir: "Treasures belong in living hands."', fx: { mood: 14, luck: 2 }, kind: 'good' },
    { min: 86, max: 118, text: 'Sea wind combed your silver hair beneath a molten sunset as one proud verdict echoed inside: what a triumphant ride!', fx: { mood: 15, vit: 1 }, kind: 'epic' },
    // +16 TRACK-EXCLUSIVE TWILIGHT SAGAS (4 EACH FOR INDIE/MOGUL/ARTIST/HEARTH)
    { min: 70, max: 95, reqTrack: 'indie', text: '[Indie] The Global Game Awards named its Lifetime Innovation Trophy after you; the debut winner wept thanking your games!', fx: { charm: 4, luck: 3, mood: 16 }, kind: 'secret' },
    { min: 74, max: 100, reqTrack: 'indie', text: '[Indie] Past seventy you co-op speedran your own secret boss with your great-grandkid, clearing it no-hit as the room roared!', fx: { iq: 2, mood: 14, vit: 2 }, kind: 'epic' },
    { min: 78, max: 105, reqTrack: 'indie', text: '[Indie] Fans crowdfunded your old damp garage into an Indie Shrine Museum where flowers sit outside every single day!', fx: { charm: 4, mood: 15, luck: 3 }, kind: 'secret' },
    { min: 82, max: 112, reqTrack: 'indie', text: '[Indie] A million players lit virtual sky lanterns across your worlds, saluting the eternal grandmaster of interactive dreams!', fx: { mood: 18, luck: 4 }, kind: 'secret' },
    { min: 70, max: 95, reqTrack: 'mogul', text: '[Empire] Three generations of titans packed the Global Finance Gala just to hear your final masterclass on reading cycles!', fx: { wealth: 4, charm: 4, mood: 15 }, kind: 'secret' },
    { min: 74, max: 100, reqTrack: 'mogul', text: '[Empire] Your perpetual Century Fellowship Trust launched, funding ten thousand humble prodigies every year to defy fate!', fx: { luck: 5, mood: 16, charm: 3 }, kind: 'secret' },
    { min: 78, max: 105, reqTrack: 'mogul', text: '[Empire] Twin financial-district towers lit up in gold on your eightieth birthday as the whole skyline toasted your house!', fx: { charm: 4, wealth: 3, mood: 15 }, kind: 'epic' },
    { min: 82, max: 112, reqTrack: 'mogul', text: '[Empire] Historians opened Century of Capital with one line: "For fifty years, markets danced to a script written by one mind."', fx: { iq: 3, charm: 4, mood: 16 }, kind: 'secret' },
    { min: 70, max: 95, reqTrack: 'artist', text: '[Cinema] 4K restorations of your classic films sold out every theater; a whole new generation walked out wiping happy tears!', fx: { charm: 4, mood: 16, luck: 3 }, kind: 'secret' },
    { min: 74, max: 100, reqTrack: 'artist', text: '[Cinema] The National Film Archive enshrined your director chair and hand-inked storyboards as the century\'s visual apex!', fx: { charm: 5, iq: 2, mood: 15 }, kind: 'secret' },
    { min: 78, max: 105, reqTrack: 'artist', text: '[Cinema] Past eighty, a three-minute sunset clip you filmed on your phone drew thirty million tearful shares overnight!', fx: { charm: 4, mood: 15, vit: 1 }, kind: 'epic' },
    { min: 82, max: 112, reqTrack: 'artist', text: '[Cinema] Your golden star blazed eternal along the Grand Promenade, keeping your cinema alive for every century ahead!', fx: { charm: 5, luck: 4, mood: 18 }, kind: 'secret' },
    { min: 70, max: 95, reqTrack: 'hearth', text: '[Bistro] Three generations of midnight regulars lined the whole cobblestone block to celebrate your bistro\'s 50th golden year!', fx: { mood: 18, charm: 3, luck: 3 }, kind: 'secret' },
    { min: 74, max: 100, reqTrack: 'hearth', text: '[Bistro] Whenever you stepped behind the stove to simmer a single pot, critics flew across oceans just for one warm bowl!', fx: { vit: 3, mood: 15, charm: 3 }, kind: 'epic' },
    { min: 78, max: 105, reqTrack: 'hearth', text: '[Bistro] Your Midnight Warm-Bowl Foundation passed one million free meals served to weary night workers across the city!', fx: { luck: 5, mood: 16, vit: 2 }, kind: 'secret' },
    { min: 82, max: 112, reqTrack: 'hearth', text: '[Bistro] Evening hearth smoke curled into starlight as you polished your lifelong iron wok, leaving warmth eternal on earth!', fx: { mood: 18, vit: 2 }, kind: 'secret' }
  ];

  var ENDINGS = [
    { id: 'e_sword_sovereign', name: 'Eternal Sword Sovereign', tier: 'SSR', stamp: 'ASCENDED', epitaph: 'One luminous stroke parted nine heavens. A mortal century passed like morning dew.', hint: 'Awaken the Arcane Lotus Core and ascend at Age 99' },
    { id: 'e_star_captain', name: 'Interstellar Navigator', tier: 'SSR', stamp: 'STARFARER', epitaph: 'You opened the solar system\'s gate for eight billion souls, writing Year Zero of the stars.', hint: 'Enter Starship track and captain Dawnstar at Age 56' },
    { id: 'e_earth_immortal', name: 'Guardian of Mortal Realm', tier: 'SSR', stamp: 'SAGE KING', epitaph: 'Declining heaven\'s gate, you walked sunlit coastlines shielding ordinary joy for centuries.', hint: 'Choose mortal guardianship at the Age 99 Ascension' },
    { id: 'e_mars_founder', name: 'Architect of Mars City', tier: 'SSR', stamp: 'MARS PIONEER', epitaph: 'You turned red dust into golden wheat and gave humanity its second blue sky.', hint: 'Lead Mars Dome One at Age 56' },
    { id: 'e_indie_godfather', name: 'Indie Auteur Legend', tier: 'SSR', stamp: 'AUTEUR', epitaph: 'From a damp garage to timeless worlds cherished by millions, proving craft outlives hype.', hint: 'Stay independent and forge a masterpiece on the Indie Track' },
    { id: 'e_century_mogul', name: 'Titan of the Century', tier: 'SSR', stamp: 'TITAN', epitaph: 'Across booms and winters you stood serene, turning bold vision into a generational legacy.', hint: 'Reach massive wealth on Empire track with magnum opus or independence' },
    { id: 'e_sect_founder', name: 'Cloud Pavilion Founder', tier: 'S', stamp: 'FOUNDER', epitaph: 'Three thousand students carried your discipline and kindness into a brighter millennium.', hint: 'Found an academy on the Arcane track' },
    { id: 'e_earth_savior', name: 'Clean Energy Visionary', tier: 'S', stamp: 'LAUREATE', epitaph: 'You handed the key to limitless clean power back to humanity for free.', hint: 'Open-source clean fusion on the Starship track' },
    { id: 'e_cinema_legend', name: 'Silver Screen Luminary', tier: 'S', stamp: 'LUMIERE', epitaph: 'Your frames captured the heartbreak and wonder of an entire era.', hint: 'Reach peak acclaim on the Cinema & Arts track' },
    { id: 'e_michelin_hearth', name: 'Legendary Hearth Master', tier: 'S', stamp: 'THREE-STAR', epitaph: 'A single warm bowl healed a thousand weary nights: ordinary fire turned culinary magic.', hint: 'Flourish on the Bistro track with culinary mastery' },
    { id: 'e_patron_saint', name: 'Beacon for Dreamers', tier: 'S', stamp: 'PATRON', epitaph: 'Having walked through rain yourself, you built umbrellas for an entire generation.', hint: 'Endow creator grants or rural libraries' },
    { id: 'e_stealth_billionaire', name: 'Stealth Island Billionaire', tier: 'S', stamp: 'STEALTH', epitaph: 'Wired nine figures, deleted work email forever, and perfected the art of coastal coffee.', hint: 'Take the $120M buyout at Age 42 with high wealth' },
    { id: 'e_aurora_love', name: 'Golden Lifetime Together', tier: 'S', stamp: 'SOULMATES', epitaph: 'From rooftop soda to southern auroras, the rarest luxury was growing old beside the right hand.', hint: 'Marry true love and complete the Aurora voyage' },
    { id: 'e_tech_unicorn', name: 'Tech Unicorn Founder', tier: 'A', stamp: 'UNICORN', epitaph: 'Lines of midnight code reshaped how millions play, create, and connect.', hint: 'Finish strong on the Indie & Tech track' },
    { id: 'e_memoir_icon', name: 'Beloved Storyteller', tier: 'A', stamp: 'AUTHOR', epitaph: 'Your honest pages became nightlights for restless dreamers across forty countries.', hint: 'Publish a bestselling memoir or sci-fi fable' },
    { id: 'e_centenarian', name: 'Centenarian Luminary', tier: 'A', stamp: '100+ CLUB', epitaph: 'You outlasted a full century of change with sharp wit and an unbroken smile.', hint: 'Live naturally past Age 98' },
    { id: 'e_slacker_immortal', name: 'Grandmaster of Cozy Zen', tier: 'A', stamp: 'COZY ZEN', epitaph: 'Zero burnout, full paycheck, spotless peace of mind: you solved modern life early.', hint: 'Hold Zero-Burnout Zen and finish with high Spirit' },
    { id: 'e_cat_emperor', name: 'Sanctuary of 300 Cats', tier: 'A', stamp: 'CAT KING', epitaph: 'You built a sunlit meadow haven for strays, escorted offstage by three hundred purring friends.', hint: 'Hold Feline Sovereign and live past 65' },
    { id: 'e_street_sage', name: 'Undefeated Park Legend', tier: 'B', stamp: 'PARK SAGE', epitaph: 'Thirty-seven chess wins in a row and the best taco spot in town: pure joyful freedom.', hint: 'Choose the Park Legend encore at Age 66 or 72' },
    { id: 'e_peaceful_hearth', name: 'Warm Lantern, Full Heart', tier: 'B', stamp: 'SERENE', epitaph: 'No tabloid drama; just warm kitchens, loyal friends, and a conscience clear as morning air.', hint: 'Live past 70 with steady Spirit' },
    { id: 'e_rich_heir', name: 'Effortless Connoisseur', tier: 'B', stamp: 'GRACEFUL', epitaph: 'Dealt a royal hand and wise enough never to spoil it: a masterclass in relaxed living.', hint: 'Finish comfortably with high Wealth' },
    { id: 'e_vivid_wanderer', name: 'Horizon Chaser', tier: 'B', stamp: 'NOMAD', epitaph: 'You refused every box and treated Earth like an open-world playground.', hint: 'Complete the cross-continent roadtrip or live fiercely free' },
    { id: 'e_koi_restart', name: 'Speedrun Encore', tier: 'C', stamp: 'SPEEDRUN', epitaph: 'Hit fast-forward a bit early, yet the Hall of Fate always grants infinite rebirths!', hint: 'Curtain falls before Age 45' },
    { id: 'e_ordinary_spark', name: 'Quiet Everyday Spark', tier: 'B', stamp: 'LUMINOUS', epitaph: 'Every honest day lived with curiosity leaves an irreplaceable trace in the universe.', hint: 'Complete any regular lifetime' }
  ];

  // 82 Punchy Shuangwen Fillers (100% 1-to-1 mirrored with CN!)
  var FILLER_POOL = [
    // --- CHILDHOOD (0-12): 14 FILLERS ---
    { min: 0, max: 12, text: 'You dug a tattered strategy handbook from a corner stall and devoured every diagram with fierce focus.', fx: { iq: 1, mood: 3 }, kind: 'normal' },
    { min: 0, max: 12, text: 'You logged every crisp holiday bill in a ledger inside a tin box, plotting your first seed fund.', fx: { wealth: 1, mood: 3 }, kind: 'normal' },
    { min: 0, max: 12, text: 'Coasting downhill on two wheels with wind filling your jacket, the entire block felt like your racetrack.', fx: { vit: 1, mood: 4 }, kind: 'good' },
    { min: 0, max: 12, text: 'Your two-story cardboard command fort had every kid on the block lining up for your orders.', fx: { iq: 1, charm: 1 }, kind: 'good' },
    { min: 0, max: 12, text: 'While thunder knocked out the lights, you calmly counted lightning seconds on the sill to map the storm.', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 0, max: 12, text: 'One explosive leap shattered a five-year school long-jump record and lit up the coach\'s eyes.', fx: { vit: 1, mood: 4 }, kind: 'good' },
    { min: 0, max: 12, text: 'Passing wrenches to the neighborhood mechanic taught you enough gears to fix the kitchen sink by dinner.', fx: { iq: 1, vit: 1 }, kind: 'normal' },
    { min: 0, max: 12, text: 'You led the field trip hike straight to the summit and hauled tired pals up, earning the nickname Captain.', fx: { vit: 1, charm: 1 }, kind: 'good' },
    { min: 0, max: 12, text: 'A random blind-pack sticker outside school pulled the one-in-ten-thousand gold chase foil!', fx: { luck: 1, mood: 4 }, kind: 'good' },
    { min: 0, max: 12, text: 'Your chalk starship mural on the classroom board drew older students downstairs all week just to stare.', fx: { charm: 1, mood: 4 }, kind: 'good' },
    { min: 0, max: 12, text: 'Straight 100s on final exams brought home the honor pin and a proud nod from the toughest elder at dinner.', fx: { iq: 1, mood: 5 }, kind: 'good' },
    { min: 0, max: 12, text: 'You hooked the biggest golden carp in the park pond on bamboo line and released it with a grin of pure luck.', fx: { luck: 1, mood: 4 }, kind: 'normal' },
    { min: 0, max: 12, text: 'Helping tally holiday shop receipts, you spotted three vendor math errors and saved the family a bundle.', fx: { wealth: 1, iq: 1 }, kind: 'good' },
    { min: 0, max: 12, text: 'Watching three endgame puzzles at the chess hall, you rebuilt every trap at home with bottle caps until midnight.', fx: { iq: 1, luck: 1 }, kind: 'normal' },

    // --- YOUTH (13-22): 14 FILLERS ---
    { min: 13, max: 22, text: 'A ten-minute blackout hit study hall and you led an electric flashlight chorus that shook the whole floor!', fx: { charm: 1, mood: 5 }, kind: 'good' },
    { min: 13, max: 22, text: 'Crushing a five-kilometer sprint against headwind left you convinced no wall in life could hold you back.', fx: { vit: 1, mood: 4 }, kind: 'normal' },
    { min: 13, max: 22, text: 'Finishing a dense foundational monograph at dawn lifted how you read the world by an entire tier.', fx: { iq: 1, mood: 3 }, kind: 'normal' },
    { min: 13, max: 22, text: 'On the breezy rooftop you penned a ten-year ambition list bold enough to make skeptics laugh out loud.', fx: { mood: 5, luck: 1 }, kind: 'good' },
    { min: 13, max: 22, text: 'You casually solved the week-old bonus math challenge between classes and walked back to roaring applause.', fx: { iq: 1, charm: 1 }, kind: 'good' },
    { min: 13, max: 22, text: 'Taking remote freelance design gigs over break sharpened your blade and tucked five figures into your savings.', fx: { wealth: 1, iq: 1 }, kind: 'good' },
    { min: 13, max: 22, text: 'Over midnight skewers with close allies, you debated markets and stars and vowed to meet at the summit.', fx: { mood: 5, charm: 1 }, kind: 'good' },
    { min: 13, max: 22, text: 'Distilling three years of toughest mistakes into one crisp playbook doubled your speed and made you a campus star.', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 13, max: 22, text: 'Clearing the winning high-jump bar on your first try froze the bleachers in a flash of cheers.', fx: { vit: 1, charm: 1 }, kind: 'good' },
    { min: 13, max: 22, text: 'Flipping scarce reference editions in campus groups funded an entire semester of espresso and seed cash.', fx: { wealth: 1, luck: 1 }, kind: 'good' },
    { min: 13, max: 22, text: 'When a condescending senior lectured you, your crisp benchmark numbers turned him into a respectful ally.', fx: { iq: 1, charm: 1 }, kind: 'good' },
    { min: 13, max: 22, text: 'Watching a master lecture late on a rainy night fanned the restless fire inside your chest even hotter.', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 13, max: 22, text: 'Touring seven industrial hubs on a field expedition showed you real market pulse while peers binged shows.', fx: { vit: 1, iq: 1 }, kind: 'good' },
    { min: 13, max: 22, text: 'Clearing the industry\'s toughest certification early slipped another gleaming trump card into your pocket.', fx: { iq: 1, wealth: 1 }, kind: 'good' },

    // --- CAREER (23-45): 14 GENERIC FILLERS ---
    { min: 23, max: 45, text: 'After crushing a make-or-break sprint, you ordered double-egg midnight ramen and geared up for tomorrow\'s sweep!', fx: { mood: 4, vit: 1 }, kind: 'normal' },
    { min: 23, max: 45, text: 'An old ally flew in for drinks until 3 AM; between laughs you sketched a joint venture built to win.', fx: { mood: 6, luck: 1 }, kind: 'good' },
    { min: 23, max: 45, text: 'A ruthless audit of three years of ledgers cut three draining dead-ends and instantly doubled your firepower.', fx: { iq: 1, wealth: 1, mood: 4 }, kind: 'good' },
    { min: 23, max: 45, text: 'When a rival sniped at your review, you projected 3x year-over-year growth and left the room dead silent!', fx: { charm: 1, wealth: 1, mood: 5 }, kind: 'good' },
    { min: 23, max: 45, text: 'Grabbing a Friday night flight to the coast reset your edge; Monday morning you closed the deal of the year.', fx: { mood: 6, vit: 1 }, kind: 'good' },
    { min: 23, max: 45, text: '6 AM iron sessions kept your gaze sharp and frame coiled, proving relentless discipline is the truest cheat code.', fx: { vit: 2, mood: 3 }, kind: 'good' },
    { min: 23, max: 45, text: 'Upgrading your asset strategy kept quiet compound dividends rolling in while you slept soundly.', fx: { wealth: 2, mood: 3 }, kind: 'good' },
    { min: 23, max: 45, text: 'At a niche salon you met a quiet engineering genius and recruited them into your core squad over three cups of tea.', fx: { luck: 1, iq: 1, mood: 4 }, kind: 'good' },
    { min: 23, max: 45, text: 'Rivals offered double pay to poach your top deputy, who forwarded the chat laughing: "I only ride with you, boss!"', fx: { charm: 1, mood: 6 }, kind: 'good' },
    { min: 23, max: 45, text: 'Surviving a brutal price war wiped out half the copycats and drove every premium client straight to your door.', fx: { wealth: 2, luck: 1 }, kind: 'good' },
    { min: 23, max: 45, text: 'You wired surprise blowout bonuses to your crew; morale skyrocketed and next month\'s launch broke every record!', fx: { charm: 1, wealth: 1, mood: 5 }, kind: 'good' },
    { min: 23, max: 45, text: 'Mapping the next five years on a midnight whiteboard, you circled three untouched territories with a hunter\'s grin.', fx: { iq: 2, mood: 3 }, kind: 'normal' },
    { min: 23, max: 45, text: 'Speaking at your alumni summit, former campus stars lined up trading cards for five minutes of your playbook.', fx: { charm: 2, mood: 5 }, kind: 'good' },
    { min: 23, max: 45, text: 'Fixing the final supply-chain bottleneck over a single weekend lifted margins by eight crisp points.', fx: { wealth: 2, iq: 1 }, kind: 'good' },

    // --- PEAK (46-69): 14 GENERIC FILLERS ---
    { min: 46, max: 69, text: 'Sipping rare tea above the clouds as your empire kept expanding, your fire burned just as fierce as twenty.', fx: { mood: 6, charm: 1 }, kind: 'good' },
    { min: 46, max: 69, text: 'Sharing decades of battle-tested notes online unlocked breakthroughs for ten thousand rising builders overnight.', fx: { luck: 2, mood: 6 }, kind: 'good' },
    { min: 46, max: 69, text: 'Driving alpine passes with ride-or-die allies under golden sunrise, you toasted half a century of bold wins!', fx: { vit: 1, mood: 7 }, kind: 'good' },
    { min: 46, max: 69, text: 'One offhand sector forecast at an international dinner sent two blue-chip giants rallying by morning!', fx: { wealth: 2, charm: 1 }, kind: 'good' },
    { min: 46, max: 69, text: 'Picking up equestrian riding and cello at fifty proved true legends never stop collecting new arenas.', fx: { vit: 1, charm: 1, mood: 5 }, kind: 'good' },
    { min: 46, max: 69, text: 'Anonymously funding a cutting-edge imaging wing for your hometown hospital felt richer than any headline.', fx: { luck: 2, mood: 6 }, kind: 'good' },
    { min: 46, max: 69, text: 'Three proteges you trained made the Global Top 100 the same year; press dubbed your circle the Kingmaker Academy.', fx: { charm: 2, mood: 6 }, kind: 'good' },
    { min: 46, max: 69, text: 'A five-minute rebalance of your family trust casually booked another oceanfront villa\'s worth of annual yield.', fx: { wealth: 2, iq: 1 }, kind: 'good' },
    { min: 46, max: 69, text: 'Hosting an autumn estate dinner for veterans and prodigies set the whole industry\'s compass over clinking glasses.', fx: { charm: 1, luck: 1, mood: 6 }, kind: 'good' },
    { min: 46, max: 69, text: 'Your tailored longevity regimen kept your stamina outpacing thirty-year-old executives every single week.', fx: { vit: 2, mood: 4 }, kind: 'good' },
    { min: 46, max: 69, text: 'Flipping through twenty-year-old ledgers, disasters that once felt lethal now looked like mere stepping stones.', fx: { mood: 6, iq: 1 }, kind: 'normal' },
    { min: 46, max: 69, text: 'Stepping in as peacemaker between two feuding titans settled a century lawsuit in three hours for double retainer!', fx: { wealth: 2, luck: 1 }, kind: 'good' },
    { min: 46, max: 69, text: 'Retreating to an alpine village to devour thirty histories gave your gaze the calm weight of a grandmaster.', fx: { iq: 2, mood: 5 }, kind: 'good' },
    { min: 46, max: 69, text: 'Spotting the noodle shop owner who once fed you on credit, you quietly bought his block and waived rent for ten years.', fx: { luck: 2, mood: 7 }, kind: 'good' },

    // --- TWILIGHT (70-200): 14 GENERIC FILLERS ---
    { min: 70, max: 200, text: 'Trimming ancient bonsai on the sea terrace while paging through your medals, every decade sparkled like gold.', fx: { mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: 'Opening spring tea and victory letters from overseas proteges filled the study with pride and warm aroma.', fx: { mood: 6, vit: 1 }, kind: 'good' },
    { min: 70, max: 200, text: 'Strolling the harbor seawall at twilight, passersby nodded with unmistakable awe for a living legend.', fx: { mood: 5, vit: 1 }, kind: 'good' },
    { min: 70, max: 200, text: 'Your fiercest old corporate rival arrived with vintage liquor to laugh over past duels until the courtyard echoed.', fx: { mood: 7, charm: 1 }, kind: 'good' },
    { min: 70, max: 200, text: 'Cooking your signature house feast for four generations and watching every bowl come back empty felt priceless.', fx: { mood: 6, charm: 1 }, kind: 'good' },
    { min: 70, max: 200, text: 'Rain tapped glass as symphonic vinyl spun beside a brass lamp while you penned fresh lines of house wisdom.', fx: { mood: 6, iq: 1 }, kind: 'normal' },
    { min: 70, max: 200, text: 'A hit drama inspired by your rise topped streaming charts; young viewers flooded feeds wishing for half your flair!', fx: { charm: 2, mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: 'When heirs sought counsel over chess, one razor-sharp sacrifice flipped the board and left every junior cheering.', fx: { iq: 1, mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: 'Cruising the coastal highway in a classic convertible with your love drew cheers from every passing car!', fx: { mood: 7, vit: 1 }, kind: 'good' },
    { min: 70, max: 200, text: 'You framed ten early rejection letters on the wall with a grin: every single institution now begs for your keynote.', fx: { mood: 6, luck: 1 }, kind: 'good' },
    { min: 70, max: 200, text: 'Finishing dawn martial forms with steady breath had your physician joking you still had twenty fierce years left!', fx: { vit: 2, mood: 4 }, kind: 'good' },
    { min: 70, max: 200, text: 'Thank-you postcards from strangers half a world away stacked knee-high beside your study desk.', fx: { luck: 1, mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: 'At the family banquet you endowed a Century Explorer Fund so every future heir keeps defying limits.', fx: { luck: 2, mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: 'Harbor lights glittered in your bright eyes at midnight: a full century conquered on your own fearless terms!', fx: { mood: 7 }, kind: 'normal' },

    // --- REGULAR + SECRET TRACK FILLERS (12) ---
    { min: 23, max: 75, reqTrack: 'indie', text: '[Indie] Tuning the final combat hit-stop frame at 3 AM felt so electric the whole test crew cheered!', fx: { iq: 1, mood: 5 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'indie', text: '[Indie] Fans mailed hand-painted wall scrolls and a 200-page lore bible that covered your studio wall!', fx: { charm: 1, mood: 6 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'mogul', text: '[Empire] Cruising above the skyline by private jet, you signed cross-continental merger clauses before lunch.', fx: { wealth: 2, mood: 5 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'mogul', text: '[Empire] Catching a morning macro swing in ten minutes banked a decade\'s salary before noon.', fx: { wealth: 2, iq: 1 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'artist', text: '[Cinema] Closing the red carpet in tailored black-gold sent flashbulbs roaring and topped trends in ten minutes!', fx: { charm: 2, mood: 5 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'artist', text: '[Cinema] Locking the final single-take cut gave even the veteran producer chills the second the score swelled.', fx: { charm: 1, iq: 1, mood: 5 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'hearth', text: '[Bistro] Picking the freshest catch on the 4 AM pier sent rich golden broth aroma drifting down the avenue!', fx: { vit: 1, mood: 6 }, kind: 'good' },
    { min: 23, max: 75, reqTrack: 'hearth', text: '[Bistro] Even booked out three months ahead, you always kept one warm bowl waiting for weary midnight regulars.', fx: { wealth: 1, mood: 6, charm: 1 }, kind: 'good' },
    { min: 30, max: 200, reqTrack: 'xianxia', text: '[Arcane] Breathing dawn mist atop jade cliffs cleared every last trace of mortal fatigue.', fx: { vit: 2, mood: 6 }, kind: 'secret' },
    { min: 30, max: 200, reqTrack: 'xianxia', text: '[Arcane] Traded a carved jade charm at a hidden mountain market for lost sword annotations.', fx: { iq: 2, luck: 2 }, kind: 'good' },
    { min: 32, max: 120, reqTrack: 'cosmos', text: '[Starship] Logged Jupiter storm telemetry from zero-G deck, feeling calm as deep starlight.', fx: { iq: 2, mood: 6 }, kind: 'secret' },
    { min: 32, max: 120, reqTrack: 'cosmos', text: '[Starship] Taped kids\' crayon rocket drawings from Earth right beside the main bridge viewport.', fx: { mood: 8, luck: 2 }, kind: 'good' }
  ];

  global.LIFE_CONTENT = {
    lang: 'en',
    UI: UI,
    ERAS: ERAS,
    TALENTS: TALENTS,
    CHOICES: CHOICES,
    EVENTS: EVENTS,
    FILLER_POOL: FILLER_POOL,
    ENDINGS: ENDINGS
  };
})(window);
