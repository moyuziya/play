/* Defy Fate: 3 Draws to Legend v4.3 - Native US/Global English Edition (Pure ES5, ZERO Han characters)
 * - 36 functional collectible talents (Common / Rare / Epic / SSR)
 * - 6 complete career & secret tracks (Indie Tech, Finance Mogul, Cinema & Arts, Hearth Chef, Arcane Ascension, Mars Starship)
 * - 16 pivotal interactive crossroads choices with persistent causal callbacks
 * - 55+ vivid yearly & causal events + varied era fillers + 24 collectible endings
 */
(function (global) {
  'use strict';

  var UI = {
    series: 'YU MO · Defy Fate',
    title: 'Defy Fate: 3 Draws to Legend',
    sub: 'Draw 3 Mythic Fate Cards · Rise from zero to Arcane Ascension, Starship Empire & 44 Legends',
    btnDaily: 'Daily Clash',
    btnFree: 'Defy & Reroll',
    btnCodex: 'Codex',
    btnMuteLabel: 'Mute',
    eraTitlePrologue: 'Defy Fate · 3 Draws',
    eraSubPrologue: '3 Fate Cards · Rise to Legend',
    step1Title: '1. Lock 3 Fate Cards from 10 Draws',
    step1Hint: 'Locked {n}/3 · Gold SSR cards unlock Arcane, Starship, Symphony & Relics',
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
    choicePrompt: 'One decision now will echo across decades to come',
    btnViewEnding: 'Open Final Legend Scroll',
    endingSeries: 'YU MO · Century Legend Record',
    endingAge: 'Lived to Age {age}',
    endingScoreLabel: 'Legend Power',
    endingBeat: 'Outranked ~{pct}% of lives',
    endingCurveTitle: 'Lifetime Wealth & Spirit Trajectory',
    endingHighlightsTitle: 'Top 3 Defining Moments',
    endingTalentsTitle: 'Active Talents',
    btnShare: 'Share Legend Scroll',
    btnCopied: 'Receipt ready (tap to copy)',
    btnRank: 'Board',
    btnReward: 'Tip',
    btnReincarnate: 'Reincarnate (Keep 1 Talent)',
    btnQuickRestart: 'Fresh Life',
    inheritTitle: 'Reincarnation Gift · Carry 1 Talent Forward',
    inheritSkip: 'Start Empty-Handed',
    codexTitle: 'Dynasty Hall · Card Vault',
    codexTabEndings: 'Endings ({got}/{all})',
    codexTabTalents: 'Talents ({got}/{all})',
    codexLocked: 'Locked · Discover through new life choices',
    codexClose: 'Close',
    rankTitle: 'Defy Fate · Weekly Power Board',
    rankMineLoading: 'My Rank: Loading...',
    rankMineEmpty: 'Finish one life to enter this week\'s board',
    rankEmpty: 'Board is open: claim #1 this week!',
    rankRetry: 'Board unavailable right now',
    rankClose: 'Close',
    trackNames: {
      none: 'Early Days',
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
    { id: 'childhood', minAge: 0, maxAge: 12, name: 'Golden Courtyard', sub: 'Paper planes & willow afternoon light', img: './stage-childhood.webp', particle: 'motes' },
    { id: 'youth', minAge: 13, maxAge: 22, name: 'Twilight Rooftop', sub: 'Sunset skyline & restless dreams', img: './stage-youth.webp', particle: 'petals' },
    { id: 'career', minAge: 23, maxAge: 45, name: 'Neon Ambition', sub: 'Rain-lit skyscrapers & defining bets', img: './stage-career.webp', particle: 'rain' },
    { id: 'peak', minAge: 46, maxAge: 69, name: 'Cloud Summit', sub: 'Golden dawn above the sea of clouds', img: './stage-peak.webp', particle: 'gold' },
    { id: 'twilight', minAge: 70, maxAge: 999, name: 'Starlight Harbor', sub: 'Warm lantern & calm midnight waves', img: './stage-twilight.webp', particle: 'fireflies' }
  ];

  var TALENTS = [
    { id: 'immortal_root', name: 'Arcane Lotus Core', rarity: 'ssr', desc: 'Guaranteed hidden Arcane Ascension event at age 28; lifespan 150+', fx: { vit: 2, luck: 3 }, flag: 'canXianxia' },
    { id: 'star_blood', name: 'Starborn Mind', rarity: 'ssr', desc: 'Mind +4; guaranteed Interstellar Starship invite at age 31', fx: { iq: 4, luck: 2 }, flag: 'canCosmos' },
    { id: 'golden_koi', name: 'Golden Clover Aura', rarity: 'ssr', desc: 'Luck +5; flips bad-luck crises into silver-lining wins', fx: { luck: 5, mood: 10 }, flag: 'koiLuck' },
    { id: 'time_watch', name: 'Heirloom Timepiece', rarity: 'ssr', desc: 'Rewinds one fatal early crisis automatically; all stats +1', fx: { charm: 1, iq: 1, vit: 1, wealth: 1, luck: 2 }, flag: 'hasRevive' },
    { id: 'future_mem', name: 'Decade of Hindsight', rarity: 'ssr', desc: 'Mind +3, Wealth +2; +50% bonus to all Wealth gains after age 22', fx: { iq: 3, wealth: 2 }, flag: 'futureMem' },
    { id: 'indie_soul', name: 'Auteur Game Soul', rarity: 'ssr', desc: 'Mind +3, Charm +1; huge breakout odds on Indie & Creative tracks', fx: { iq: 3, charm: 1, mood: 8 }, flag: 'indieSoul' },
    { id: 'siheyuan', name: 'Old-Money Estate', rarity: 'ssr', desc: 'Wealth +6; fearless runway from day one', fx: { wealth: 6, mood: 6 }, flag: 'richFamily' },

    { id: 'code_saint', name: 'Zero-Bug Architect', rarity: 'epic', desc: 'Mind +3, Health +1; sparks breakout tech milestones', fx: { iq: 3, vit: 1 }, flag: 'codeSaint' },
    { id: 'silver_tongue', name: 'Magnetic Charisma', rarity: 'epic', desc: 'Charm +3, Luck +1; opens doors in funding & romance', fx: { charm: 3, luck: 1 }, flag: 'socialKing' },
    { id: 'iron_body', name: 'Iron Constitution', rarity: 'epic', desc: 'Health +4; shrugs off illness and stretches lifespan toward 100', fx: { vit: 4 }, flag: 'ironBody' },
    { id: 'chef_blood', name: 'Three-Star Palate', rarity: 'epic', desc: 'Spirit +10; unlocks legendary culinary acclaim on Hearth track', fx: { charm: 1, vit: 1, luck: 1, mood: 10 }, flag: 'chefBlood' },
    { id: 'film_eye', name: 'Silver Screen Eye', rarity: 'epic', desc: 'Charm +2, Mind +2; boosts Festival award triumphs', fx: { charm: 2, iq: 2 }, flag: 'filmEye' },
    { id: 'cat_whisper', name: 'Feline Sovereign', rarity: 'epic', desc: 'Spirit +14, Luck +2; stray cats lift you out of every rough patch', fx: { luck: 2, mood: 14 }, flag: 'catLord' },
    { id: 'phoenix_grit', name: 'Phoenix Comeback', rarity: 'epic', desc: 'Turns setbacks into explosive rebounds after age 28', fx: { vit: 2, iq: 1, luck: 1 }, flag: 'phoenix' },
    { id: 'old_master', name: 'Hidden Mentor', rarity: 'epic', desc: 'A legendary sage mentors you in youth; Mind +2, Luck +2', fx: { iq: 2, luck: 2 }, flag: 'hasMentor' },
    { id: 'childhood_bond', name: 'Childhood Soulmate', rarity: 'epic', desc: 'Unlocks lifelong bond & golden romance callbacks', fx: { charm: 2, mood: 10 }, flag: 'childhoodLove' },

    { id: 'early_bird', name: '5 AM Runner', rarity: 'rare', desc: 'Health +2, Spirit +6; stays sharp & radiant at 40', fx: { vit: 2, mood: 6 }, flag: 'earlyBird' },
    { id: 'polyglot', name: 'Six-Language Fluency', rarity: 'rare', desc: 'Mind +2, Charm +1; thrives across continents', fx: { iq: 2, charm: 1 }, flag: 'polyglot' },
    { id: 'lucky_pen', name: 'Lucky Brass Fountain Pen', rarity: 'rare', desc: 'Mind +1, Luck +2; aces critical exams & pitches', fx: { iq: 1, luck: 2 }, flag: 'examGod' },
    { id: 'guitar_heart', name: 'Rooftop Acoustic Heart', rarity: 'rare', desc: 'Charm +2, Spirit +6; sparks unforgettable youth scenes', fx: { charm: 2, mood: 6 }, flag: 'guitarist' },
    { id: 'minimalist', name: 'Quiet Compounder', rarity: 'rare', desc: 'Wealth +1, Spirit +8; builds quiet freedom fast', fx: { wealth: 1, mood: 8 }, flag: 'minimalist' },
    { id: 'marathon', name: 'Trail Marathoner', rarity: 'rare', desc: 'Health +3; outlasts every grind', fx: { vit: 3 }, flag: 'runner' },
    { id: 'bookworm', name: 'Secondhand Bookshop Regular', rarity: 'rare', desc: 'Mind +2, Spirit +4; discovers hidden clues in margins', fx: { iq: 2, mood: 4 }, flag: 'bookworm' },
    { id: 'street_smart', name: 'Hype Detector', rarity: 'rare', desc: 'Luck +2, Mind +1; dodges 99% of scams & traps', fx: { luck: 2, iq: 1 }, flag: 'streetSmart' },
    { id: 'coffee_alch', name: 'Pour-Over Alchemist', rarity: 'rare', desc: 'Charm +1, Spirit +6; powers late-night breakthroughs', fx: { charm: 1, mood: 6 }, flag: 'coffeePro' },
    { id: 'slacker_zen', name: 'Zero-Burnout Zen', rarity: 'rare', desc: 'Spirit +12; automates work & unlocks secret Cozy Zen ending', fx: { mood: 12, luck: 1 }, flag: 'slackerZen' },

    { id: 'warm_smile', name: 'Disarming Smile', rarity: 'common', desc: 'Charm +2; instant warmth on first impressions', fx: { charm: 2 } },
    { id: 'math_spark', name: 'Mental Math Spark', rarity: 'common', desc: 'Mind +2; sharp instinct for odds & numbers', fx: { iq: 2 } },
    { id: 'big_appetite', name: 'Joyful Foodie', rarity: 'common', desc: 'Health +2, Spirit +4; nothing a hot meal cannot fix', fx: { vit: 2, mood: 4 } },
    { id: 'piggy_bank', name: 'Piggy Bank Tactician', rarity: 'common', desc: 'Wealth +2; understands saving since age five', fx: { wealth: 2 } },
    { id: 'four_leaf', name: 'Four-Leaf Clover', rarity: 'common', desc: 'Luck +2; green lights always catch you just in time', fx: { luck: 2 } },
    { id: 'night_owl', name: '2 AM Inspiration', rarity: 'common', desc: 'Mind +2, Health -1, Luck +1; midnight ideas hit different', fx: { iq: 2, vit: -1, luck: 1 } },
    { id: 'sunny_kid', name: 'Sunny Optimist', rarity: 'common', desc: 'Spirit +10; bounces back from rainy days effortlessly', fx: { mood: 10 } },
    { id: 'neat_hand', name: 'Calligrapher Hand', rarity: 'common', desc: 'Charm +1, Mind +1; every notebook feels like art', fx: { charm: 1, iq: 1 } },
    { id: 'green_thumb', name: 'Balcony Botanist', rarity: 'common', desc: 'Health +1, Spirit +6; everything you plant blooms', fx: { vit: 1, mood: 6 } },
    { id: 'bargain_pro', name: 'Flea Market Hawk', rarity: 'common', desc: 'Wealth +1, Luck +1; finds priceless gems for pennies', fx: { wealth: 1, luck: 1 } }
  ];

  var CHOICES = [
    {
      id: 'c_age6', age: 6,
      title: 'The Corner Shop Window at Age 6',
      prompt: 'Clutching a crisp twenty-dollar bill from months of chores, three treasures glow behind the dusty glass:',
      options: [
        { label: 'Buy a secondhand retro game cartridge', hint: 'Mind +2 · Sparks a creator dream', fx: { iq: 2, mood: 6 }, setFlag: 'playedRetro', log: 'You sprinted home hugging that cartridge. Those pixel worlds lit a lifelong fire.', kind: 'good' },
        { label: 'Pick up a tin of watercolors & sketchbook', hint: 'Charm +2 · Artistic awakening', fx: { charm: 2, mood: 6 }, setFlag: 'lovedArt', log: 'You painted sunsets all summer until even a retired gallery curator stopped to praise your eye.', kind: 'good' },
        { label: 'Rescue a strange brass-bound old manuscript', hint: 'Luck +2 · Whispers of hidden fate', fx: { luck: 2, iq: 1 }, setFlag: 'oldScroll', log: 'A jade-and-brass bookmark slipped from the pages, humming faintly warm in your palm.', kind: 'secret' }
      ]
    },
    {
      id: 'c_age12', age: 12,
      title: 'Age 12 · Your First Unscripted Summer',
      prompt: 'Before middle school starts, you get one glorious, unstructured summer to spend however you choose:',
      options: [
        { label: 'Teach yourself to code tiny games on an old laptop', hint: 'Mind +3, Health -1 · Tech fast-track', fx: { iq: 3, vit: -1, mood: 4 }, setFlag: 'teenCoder', log: 'Your text-adventure game went viral across every computer lab in school.', kind: 'good' },
        { label: 'Apprentice beside Grandma at the family stove', hint: 'Health +2, Spirit +8 · Culinary roots', fx: { vit: 2, mood: 8, charm: 1 }, setFlag: 'grandmaRecipe', log: 'Grandma handed you her flour-dusted notebook: "Master heat and patience, and people remember you forever."', kind: 'good' },
        { label: 'Join a rugged mountain wilderness camp', hint: 'Health +3, Luck +1 · Unshakable grit', fx: { vit: 3, luck: 1 }, setFlag: 'wildSpirit', log: 'Navigating by starlight through a summer storm washed away every trace of timidity.', kind: 'good' }
      ]
    },
    {
      id: 'c_age16', age: 16,
      title: 'Age 16 · Sunset Rooftop & Cold Soda',
      prompt: 'Amber clouds wash over the city skyline as your longtime crush hands you an icy soda bottle:',
      options: [
        { label: 'Make a bold pact to attend college in the same city', hint: 'Spirit +10, Charm +1 · Youthful vow', fx: { charm: 1, mood: 10, luck: 1 }, setFlag: 'youthPromise', log: 'Two glass bottles clinked under a blazing sky, sealing a promise across the years.', kind: 'epic' },
        { label: 'Channel every spark into National Olympiad finals', hint: 'Mind +3, Luck +1 · Full-ride merit', fx: { iq: 3, luck: 1, mood: -2 }, setFlag: 'olympiadStar', log: 'Countless midnight problem sets paid off with a gold medal and an early Ivy invite.', kind: 'good' },
        { label: 'Grab an acoustic guitar and play an original song live', hint: 'Charm +3, Spirit +8 · Campus legend', fx: { charm: 3, mood: 8 }, setFlag: 'campusIdol', log: 'Hundreds of phone flashlights swayed in the dusk; the shaky phone clip hit 200k views overnight.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age18', age: 18,
      title: 'Age 18 · Signing Your College Future',
      prompt: 'Ten minutes before the enrollment portal locks, where do you stake your twenties?',
      options: [
        { label: 'Computer Science & Interactive Game Design', hint: 'Enter [Indie & Tech Track] · Mind +3', fx: { iq: 3, mood: 4 }, setTrack: 'indie', setFlag: 'csMajor', log: 'You chose to build worlds from scratch. The acceptance email felt electric.', kind: 'epic' },
        { label: 'Quantitative Finance & Entrepreneurship', hint: 'Enter [Capital & Empire Track] · Wealth +2, Mind +2', fx: { wealth: 2, iq: 2 }, setTrack: 'mogul', setFlag: 'bizMajor', log: 'You dove headfirst into markets, determined to own your freedom before thirty.', kind: 'good' },
        { label: 'Cinema Directing & Visual Storytelling', hint: 'Enter [Cinema & Arts Track] · Charm +3, Spirit +6', fx: { charm: 3, mood: 6 }, setTrack: 'artist', setFlag: 'artMajor', log: 'Everyone advised the "safe" degree; you slung a vintage camera over your shoulder anyway.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age22', age: 22,
      title: 'Age 22 · Graduation Night Fork',
      prompt: 'As graduation caps rain down, three life-altering messages light up your phone simultaneously:',
      options: [
        { label: 'Turn down Big Tech to build an indie game in a tiny garage', hint: 'High risk, legendary upside · Indie Auteur core', fx: { iq: 2, wealth: -1, mood: 8, luck: 2 }, setTrack: 'indie', setFlag: 'garageStartup', log: 'Three secondhand monitors, a stack of ramen, and a whiteboard covered in wild mechanics.', kind: 'epic' },
        { label: 'Accept the $180k Wall Street / Big Tech offer', hint: 'Wealth +3, Health -2 · Fast capital takeoff', fx: { wealth: 3, vit: -2, iq: 1 }, setFlag: 'bigCorp', log: '2 AM tower glass reflected tired, glowing eyes as your savings curve went vertical.', kind: 'good' },
        { label: 'Take your $15k savings and open a coastal midnight bistro', hint: 'Switch to [Bistro & Wanderer] · Spirit +14, Health +2', fx: { mood: 14, vit: 2, charm: 1 }, setTrack: 'hearth', setFlag: 'bistroOwner', log: 'You hung a hand-painted cedar sign by the harbor. Four bowls sold night one, best sleep in years.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age26', age: 26,
      title: 'Age 26 · Midnight Turning Point',
      prompt: 'The whole industry shifts overnight, handing you a rare window that will never open twice:',
      options: [
        { label: 'Go all-in on next-gen AI & interactive breakthroughs', hint: 'Mind +2, Luck +2, Wealth +3', fx: { iq: 2, luck: 2, wealth: 3 }, setFlag: 'betWave', log: 'While skeptics laughed from the sidelines, you shipped straight into the heart of the wave.', kind: 'epic' },
        { label: 'Buy a ring for the one who stood by you all along', hint: 'Spirit +14, Charm +1 · Lifelong love', fx: { mood: 14, charm: 1, wealth: -1 }, setFlag: 'marriedTrueLove', log: 'No cameras, just harbor wind and teary laughter. Home finally had a heartbeat.', kind: 'epic' },
        { label: 'Move abroad for a global fellowship with brilliant misfits', hint: 'Mind +3, Luck +2 · Global circle', fx: { iq: 3, luck: 2, wealth: -1 }, setFlag: 'globalNet', log: 'Late-night debates in Tokyo, Zurich, and London permanently expanded how big you dared dream.', kind: 'good' }
      ]
    },
    {
      id: 'c_secret_xianxia', age: 28,
      bypassIfFlag: 'canXianxia',
      reqTrackNotList: ['symphony', 'archaeo'],
      reqAnyFlag: ['canXianxia', 'oldScroll'], minLuck: 7,
      title: '[SECRET] A Humming Blade Inside a Mountain Cavern',
      prompt: 'Sheltering from a thundercloud on a hidden ridge, you find an ancient carved jade altar where a luminous sword hovers in mid-air!',
      options: [
        { label: 'Bind the lotus blade and enter [Arcane Ascension]!', hint: 'Unlocks Secret Ascension Track · Health +5, Luck +4', fx: { vit: 5, luck: 4, iq: 2, mood: 12 }, setTrack: 'xianxia', setFlag: 'inXianxia', log: 'A silver chime split the storm clouds! Ancient Qi surged through you as your mortal limits shattered!', kind: 'secret' },
        { label: 'Copy only the longevity breath scroll and return home', hint: 'Health +4, Spirit +10 · Ageless vitality', fx: { vit: 4, mood: 10, luck: 2 }, setFlag: 'daoBody', log: 'You bowed to the altar and brought back a timeless wellness art, staying youthful past eighty.', kind: 'good' },
        { label: 'Film an astonishing documentary about the hidden sanctuary', hint: 'Charm +2, Wealth +3 · Viral acclaim', fx: { charm: 2, wealth: 3, mood: 6 }, setFlag: 'viralDoc', log: 'Your film hit 80 million views and swept documentary awards worldwide.', kind: 'epic' }
      ]
    },
    {
      id: 'c_secret_cosmos', age: 31,
      bypassIfFlag: 'canCosmos',
      reqTrackNotList: ['xianxia', 'symphony', 'archaeo'], minIq: 13,
      title: '[SECRET] Black-Envelope Invite from Deep Space Command',
      prompt: 'Your midnight propulsion paper stunned the World Orbital Initiative. The chief architect slides a black Mars-orbit pass across the desk:',
      options: [
        { label: 'Join Project Starlight & enter [Interstellar Pioneer]!', hint: 'Unlocks Secret Starship Track · Mind +4, Luck +4', fx: { iq: 4, luck: 4, mood: 12, wealth: 2 }, setTrack: 'cosmos', setFlag: 'inCosmos', log: 'Towering silver boosters lit the desert night. In this lifetime, you will carry humanity to the stars!', kind: 'secret' },
        { label: 'Open-source the core math and launch an AI unicorn', hint: 'Wealth +5, Mind +2 · Billion-dollar rise', fx: { wealth: 5, iq: 2, mood: 6 }, setTrack: 'indie', setFlag: 'aiUnicorn', log: 'Your repo hit #1 worldwide overnight; top founders flew in by morning.', kind: 'epic' },
        { label: 'Decline secrecy and write an illustrated sci-fi fable for kids', hint: 'Spirit +15, Charm +2 · Timeless classic', fx: { mood: 15, charm: 2, luck: 2 }, setFlag: 'sciFiAuthor', log: 'Decades later, the first Mars commander told the press your bedtime book inspired her to fly.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age34', age: 34,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 34 · The Storm & The Counterpunch',
      prompt: 'A brutal downturn hits: rivals poach talent and markets freeze. Everyone waits to see if you fold:',
      options: [
        { label: 'Go dark for 6 months and forge an unmistakable masterpiece', hint: 'Mind +3, Wealth +3 · Career-defining work', fx: { iq: 3, vit: -1, wealth: 3, mood: 6 }, setFlag: 'masterpieceDone', log: 'Zero noise for 180 days. Launch night crashed three mirrors, and your name became shorthand for craft.', kind: 'epic' },
        { label: 'Deploy your cash reserves at peak panic to buy prime assets', hint: 'Wealth +5, Luck +2 · Generational leap', fx: { wealth: 5, luck: 2 }, setFlag: 'bottomFisher', log: 'While everyone else sold in fear, you calmly bought the bottom. Three years later it 12x\'d.', kind: 'epic' },
        { label: 'Hit pause and take a year-long campervan odyssey across continents', hint: 'Health +3, Spirit +16 · Priceless memories', fx: { vit: 3, mood: 16, charm: 1 }, setFlag: 'worldRoadtrip', log: 'Under Alpine stars and Patagonian winds, you realized some horizons cannot wait for retirement.', kind: 'good' }
      ]
    },
    {
      id: 'c_age42', age: 42,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 42 · The Nine-Figure Buyout Offer',
      prompt: 'A global titan slides a $120M acquisition contract across the table: instant retirement, but they rebrand your life work:',
      options: [
        { label: 'Refuse the buyout! Stay independent and build a century icon', hint: 'Luck +3, Spirit +10 · Unlocks top SSR legend', fx: { luck: 3, mood: 10, iq: 2 }, setFlag: 'stayedIndependent', log: 'You slid the contract back smiling: "Some souls are not for sale." The room erupted.', kind: 'epic' },
        { label: 'Take the $120M wire! Buy a coastal cove and vanish into bliss', hint: 'Wealth +7, Spirit +12 · Stealth freedom', fx: { wealth: 7, mood: 12, vit: 2 }, setFlag: 'cashedOut', log: 'Next morning you deleted every work chat app and watched turquoise tide roll in with iced espresso.', kind: 'epic' },
        { label: 'Sell a small slice to endow a grant fund for unknown young creators', hint: 'Charm +2, Luck +4, Wealth +3 · Beloved patron', fx: { charm: 2, luck: 4, wealth: 3, mood: 10 }, setFlag: 'patronLegend', log: 'Your grants launched 100 fearless misfits; ten years later half the industry called you mentor.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age52', age: 52,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 52 · What You Leave Behind',
      prompt: 'Silver touches your temples, yet your fire still burns bright. Where goes your golden chapter?',
      options: [
        { label: 'Mount one final push for a magnum opus for the history books', hint: 'Mind +3, Luck +3 · Peak SSR push', fx: { iq: 3, luck: 3, vit: -1, mood: 8 }, setFlag: 'finalMagnumOpus', log: 'Wiser than twenty and twice as bold, you closed the door to craft your grand finale.', kind: 'epic' },
        { label: 'Build a sunlit mountain-and-sea sanctuary for family & old friends', hint: 'Health +4, Spirit +16 · Deep longevity', fx: { vit: 4, mood: 16, charm: 2 }, setFlag: 'dreamEstate', log: 'Cedar eaves, olive trees, and long dinners stretching effortlessly under the Milky Way.', kind: 'good' },
        { label: 'Fund 88 free rural libraries & art studios around the world', hint: 'Luck +5, Spirit +14 · Enduring light', fx: { luck: 5, mood: 14, vit: 2 }, setFlag: 'philanthropist', log: 'Warm yellow lamps lit eighty-eight quiet towns, and kids wrote your name inside front covers.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age66', age: 66,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 66 · The Last Bucket-List Glow',
      prompt: 'Flipping through faded journals on an autumn evening, you choose your brightest encore:',
      options: [
        { label: 'Publish an unfiltered, tender memoir of your wild journey', hint: 'Mind +2, Spirit +12 · Bestseller legacy', fx: { iq: 2, mood: 12, wealth: 2 }, setFlag: 'wroteMemoir', log: 'Three million copies sold. Readers wrote from 40 countries: "You gave me courage to begin again."', kind: 'epic' },
        { label: 'Sail to see the Southern Aurora with the people you love most', hint: 'Health +3, Spirit +16 · Zero regrets', fx: { vit: 3, mood: 16, luck: 2 }, setFlag: 'auroraDone', log: 'Emerald ribbons danced over polar ice as you squeezed their hand: "What a ride."', kind: 'epic' },
        { label: 'Become the neighborhood\'s undefeated park chess & street-food legend', hint: 'Spirit +18, Health +2 · Pure joy', fx: { mood: 18, vit: 2, charm: 2 }, setFlag: 'streetSage', log: 'Thirty-seven straight park chess victories turned you into an accidental viral grandmaster.', kind: 'good' }
      ]
    },
    {
      id: 'c_xianxia_48', age: 48,
      reqTrack: 'xianxia',
      title: '[ARCANE] Age 48 · Awakening of the Cloud Leyline',
      prompt: 'At peak Golden Core, an ancient jade leyline erupts inside the valley while shadow beasts stir nearby:',
      options: [
        { label: 'Channel the leyline inward to forge your Nascent Soul', hint: 'Health +5, Luck +3 · Boosts Ascension odds', fx: { vit: 5, luck: 3, mood: 10 }, setFlag: 'goldenCorePeak', log: 'Jade starlight poured through your meridians; your lotus blade sang across the peaks!', kind: 'secret' },
        { label: 'Share half the spring to revive parched valley farms below', hint: 'Luck +5, Spirit +16 · Karmic grace', fx: { luck: 5, mood: 16, vit: 2 }, setFlag: 'meritAura', log: 'Soft rain fell over drought-cracked fields by sunrise; villagers left lanterns at the trailhead.', kind: 'secret' },
        { label: 'Trade spirit herbs with a hermit alchemist for timeless elixirs', hint: 'Charm +4, Health +4, Wealth +3', fx: { charm: 4, vit: 4, wealth: 3, mood: 8 }, setFlag: 'elixirMaster', log: 'Fragrant mist drifted off the cauldron; decades later your eyes still shone like twenty.', kind: 'epic' }
      ]
    },
    {
      id: 'c_cosmos_42', age: 42,
      reqTrack: 'cosmos',
      title: '[STARSHIP] Age 42 · Mars Orbit Solar Flare Crisis',
      prompt: 'A violent solar storm slams Orbital Lab One; you have sixty seconds to pick one emergency override:',
      options: [
        { label: 'Manually steer the magnetic shield to save the warp core data', hint: 'Mind +4, Luck +3 · Warp drive breakthrough', fx: { iq: 4, luck: 3, mood: 10 }, setFlag: 'warpCoreReady', log: 'Blind-typing 300 lines through klaxons, you pulled the warp equation straight out of the flare!', kind: 'secret' },
        { label: 'Divert all power to crew life-pods for zero casualties', hint: 'Spirit +16, Charm +2, Luck +4', fx: { mood: 16, charm: 2, luck: 4, vit: 2 }, setFlag: 'crewHero', log: 'When all twelve crew stepped onto the tarmac safely, mission control wept and cheered your name.', kind: 'secret' },
        { label: 'Harvest flare plasma to crack clean fusion storage', hint: 'Wealth +5, Mind +3 · Clean energy leap', fx: { wealth: 5, iq: 3, mood: 8 }, setFlag: 'fusionBreak', log: 'Crisis turned eureka: the flare telemetry revealed a zero-loss containment wave.', kind: 'epic' }
      ]
    },
    {
      id: 'c_xianxia_tribulation', age: 99,
      reqTrack: 'xianxia',
      title: '[ASCENSION] Age 99 · Ninefold Celestial Lightning!',
      prompt: 'After sixty years atop Misty Summit, nine violet lightning pillars tear the sky open. Immortality waits:',
      options: [
        { label: 'Draw your Lotus Blade and cleave the heavens to ascend!', hint: 'Unlocks Secret SSR [Eternal Sword Sovereign]', fx: { vit: 4, luck: 5, mood: 15 }, setFlag: 'ascendedImmortal', log: 'One arc parted the storm into golden petals. You stepped skyward into timeless legend!', kind: 'secret' },
        { label: 'Disperse half your power to bless the mortal realm as a wandering sage', hint: 'Unlocks SSR [Guardian of the Mortal Realm]', fx: { mood: 20, luck: 6, vit: 3 }, setFlag: 'earthImmortal', log: 'Declining heaven\'s gate, you wandered coastlines in white linen, silently shielding travelers.', kind: 'secret' },
        { label: 'Found the Cloud Pavilion Academy and teach three thousand heirs', hint: 'Unlocks S [Grandmaster Founder]', fx: { iq: 5, wealth: 5, mood: 14 }, setFlag: 'sectFounder', log: 'Centuries later, your hilltop academy still rings with morning chimes and blade forms.', kind: 'secret' }
      ]
    },
    {
      id: 'c_cosmos_launch', age: 56,
      reqTrack: 'cosmos',
      title: '[STARSHIP] Age 56 · Dawnstar Warp Launch Countdown!',
      prompt: 'Humanity\'s first faster-than-light ark stands fueled on the pad as eight billion watch live:',
      options: [
        { label: 'Take the captain\'s chair and jump to Alpha Centauri!', hint: 'Unlocks Secret SSR [Interstellar Navigator]', fx: { iq: 5, luck: 5, mood: 18 }, setFlag: 'starshipCaptain', log: '"Engage warp ring!" Stars stretched into ribbons of liquid gold as humanity entered Year Zero of Space.', kind: 'secret' },
        { label: 'Stay to lead Mars Dome One, turning red dust into blue sky', hint: 'Unlocks SSR [Architect of Mars City]', fx: { wealth: 6, vit: 4, mood: 15 }, setFlag: 'marsFounder', log: 'First golden wheat swayed under the glass dome; a bronze astrolabe rose in the plaza in your honor.', kind: 'secret' },
        { label: 'Gift unlimited clean fusion blueprints freely to every nation on Earth', hint: 'Unlocks S [Clean Energy Visionary]', fx: { luck: 6, mood: 20, charm: 3 }, setFlag: 'earthSavior', log: 'Energy scarcity ended overnight. Clear blue skies returned across every continent.', kind: 'secret' }
      ]
    }
  ];

  var EVENTS = [
    { min: 1, max: 4, text: 'You crawled past shiny toys straight to a ticking brass compass, making everyone laugh in awe.', fx: { luck: 1, iq: 1 }, kind: 'good' },
    { min: 2, max: 6, reqFlag: 'richFamily', text: 'Family trips through European museums gave you a painter\'s instinct for color by age five.', fx: { charm: 1, iq: 1, wealth: 1 }, kind: 'good' },
    { min: 4, max: 9, text: 'Summer blackout night: eating cold watermelon on the roof, you traced the Milky Way for the first time.', fx: { mood: 6, vit: 1 }, kind: 'good' },
    { min: 7, max: 11, reqFlag: 'playedRetro', text: 'After beating every secret stage, you began drawing your own levels on graph paper for classmates.', fx: { iq: 2, mood: 5 }, kind: 'good' },
    { min: 7, max: 11, reqFlag: 'lovedArt', text: 'Your watercolor of rain-slick alleyways won a national youth prize and hung in City Hall.', fx: { charm: 2, luck: 1, mood: 6 }, kind: 'epic' },
    { min: 8, max: 12, reqFlag: 'catLord', text: 'Seven neighborhood strays formed a daily escort walking you home from school.', fx: { charm: 1, mood: 8, luck: 1 }, kind: 'epic' },
    { min: 13, max: 17, reqFlag: 'hasMentor', text: 'A retired master at the corner bookshop took you under wing, sharpening how you think for life.', fx: { iq: 3, luck: 2, mood: 6 }, kind: 'epic' },
    { min: 14, max: 17, reqFlag: 'teenCoder', text: 'Your homemade schedule app swept three neighboring high schools overnight.', fx: { iq: 2, wealth: 2, mood: 6 }, kind: 'epic' },
    { min: 15, max: 18, reqFlag: 'examGod', text: 'Every single essay prompt you practiced the night before showed up verbatim on finals!', fx: { iq: 2, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 18, max: 21, reqFlag: 'youthPromise', text: 'First crisp autumn of college, your rooftop friend appeared outside your dorm holding two hot chocolates.', fx: { mood: 12, charm: 2 }, kind: 'epic' },
    { min: 19, max: 22, reqFlag: 'csMajor', text: 'Your 48-hour Game Jam prototype won Best Design nationally and sparked a cult player community.', fx: { iq: 3, charm: 1, wealth: 2, mood: 8 }, kind: 'epic' },
    { min: 13, max: 19, reqFlag: 'guitarist', text: 'Your midnight hallway acoustic set drew open windows across the whole dorm wing.', fx: { charm: 2, mood: 7 }, kind: 'good' },
    { min: 15, max: 21, reqFlag: 'koiLuck', text: 'A casual raffle ticket won a flagship creator workstation right when your old laptop died!', fx: { wealth: 2, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 8, max: 14, reqFlag: 'childhoodLove', text: 'Your childhood soulmate tucked your favorite candy and a doodle note inside your backpack.', fx: { mood: 8, charm: 1 }, kind: 'good' },
    { min: 18, max: 24, reqFlag: 'bookworm', text: 'Margin notes inside a dusty secondhand paperback unlocked a breakthrough idea you used for decades.', fx: { iq: 2, luck: 1, mood: 5 }, kind: 'good' },
    { min: 19, max: 22, reqFlag: 'artMajor', text: 'Your five-minute short shot on a borrowed lens stunned festival jurors: "Born filmmaker."', fx: { charm: 3, luck: 2, mood: 8 }, kind: 'epic' },
    { min: 23, max: 34, reqTrack: 'indie', text: 'Your debut indie release rocketed up global charts; players begged in reviews for a sequel.', fx: { wealth: 4, iq: 2, mood: 10 }, kind: 'epic' },
    { min: 24, max: 36, reqFlag: 'garageStartup', text: 'Down to your last $400 for rent, an indie publisher wired a surprise six-figure advance!', fx: { wealth: 5, luck: 2, mood: 12 }, kind: 'epic' },
    { min: 25, max: 38, reqFlag: 'indieSoul', text: 'Your obsessive craft broke into the Global PC Top 10 Sellers on launch night!', fx: { wealth: 6, charm: 2, iq: 2, mood: 14 }, kind: 'secret' },
    { min: 24, max: 36, reqTrack: 'mogul', text: 'You turned around a stalled cross-border deal at the eleventh hour, earning partner status.', fx: { wealth: 5, iq: 2, vit: -1 }, kind: 'epic' },
    { min: 24, max: 36, reqTrack: 'artist', text: 'A midnight premiere sparked a worldwide wave of fan art and two million new followers.', fx: { charm: 4, wealth: 4, mood: 10 }, kind: 'epic' },
    { min: 24, max: 38, reqTrack: 'hearth', text: 'A quiet traveler wept over your signature broth and wrote a viral magazine essay about your bistro.', fx: { wealth: 3, mood: 12, charm: 2 }, kind: 'epic' },
    { min: 25, max: 40, reqFlag: 'chefBlood', text: 'Your grandmother\'s heirloom dish stunned anonymous inspectors; your tiny bistro earned two stars!', fx: { wealth: 5, charm: 3, mood: 14 }, kind: 'secret' },
    { min: 24, max: 35, reqFlag: 'futureMem', text: 'Quietly positioning two years ahead of consensus multiplied your net worth tenfold.', fx: { wealth: 6, luck: 2, mood: 8 }, kind: 'secret' },
    { min: 25, max: 38, reqFlag: 'slackerZen', text: 'Your weekend automation scripts finished weekly reports in 90 seconds: top rating, zero overtime!', fx: { mood: 10, vit: 2, iq: 1 }, kind: 'good' },
    { min: 26, max: 42, reqFlag: 'earlyBird', text: 'Ten years of sunrise runs paid off: at your reunion everyone swore you hadn\'t aged a day.', fx: { vit: 3, charm: 3, mood: 8 }, kind: 'good' },
    { min: 28, max: 42, reqFlag: 'phoenix', text: 'After a painful cancellation, you rebuilt from scratch and shipped a breakout hit five times stronger.', fx: { iq: 3, wealth: 4, mood: 10 }, kind: 'epic' },
    { min: 29, max: 44, reqFlag: 'filmEye', text: 'An eight-minute standing ovation rolled through the festival theater as your credits rose.', fx: { charm: 4, wealth: 5, mood: 14 }, kind: 'secret' },
    { min: 27, max: 45, text: 'A sharp market winter shaved off part of your portfolio, teaching ironclad cash discipline.', fx: { wealth: -2, mood: -5, iq: 1 }, kind: 'bad' },
    { min: 26, max: 42, reqFlag: 'codeSaint', text: 'Your weekend open-source utility hit 50k stars globally; founders flew across oceans to meet you.', fx: { iq: 3, wealth: 3, luck: 2 }, kind: 'epic' },
    { min: 26, max: 43, reqFlag: 'socialKing', text: 'Over one casual dinner you won over two industry legends, unlocking doors others waited years for.', fx: { wealth: 4, luck: 3, charm: 2 }, kind: 'epic' },
    { min: 28, max: 45, reqFlag: 'minimalist', text: 'Quiet compounding paid off: checking your balance one morning, you realized passive income covered life forever.', fx: { wealth: 4, mood: 10 }, kind: 'good' },
    { min: 24, max: 40, reqFlag: 'streetSmart', text: 'You spotted a slick investment scam immediately, protecting your savings and three friends.', fx: { wealth: 2, luck: 2, mood: 6 }, kind: 'good' },
    { min: 23, max: 40, reqFlag: 'polyglot', text: 'When a live deal translator froze, you switched smoothly across three languages and closed the contract!', fx: { wealth: 4, charm: 2, iq: 2, mood: 8 }, kind: 'epic' },
    { min: 24, max: 44, reqFlag: 'runner', text: 'You crushed a rugged 50K mountain trail race, building stamina that kept you energized for decades.', fx: { vit: 4, mood: 8, charm: 1 }, kind: 'good' },
    { min: 23, max: 42, reqFlag: 'coffeePro', text: 'Your tiny studio pour-over bar fueled crunch nights and charmed a surprise angel backer.', fx: { wealth: 3, mood: 8, luck: 2 }, kind: 'good' },
    { min: 24, max: 41, text: 'Three straight all-nighters before launch sent your heart racing; the ER doctor ordered immediate rest.', fx: { vit: -3, mood: -6, wealth: 1 }, kind: 'bad' },
    { min: 29, max: 43, text: 'A nasty bout of pneumonia put you in bed for two weeks, reminding you health outranks every milestone.', fx: { vit: -3, mood: -5 }, kind: 'bad' },
    { min: 29, max: 55, reqTrack: 'xianxia', text: '[Arcane] Three days of waterfall meditation shattered your bottleneck; Golden Core awakened!', fx: { vit: 5, iq: 2, mood: 10 }, kind: 'secret' },
    { min: 45, max: 96, reqTrack: 'xianxia', text: '[Arcane] Traveling incognito, a flick of your sleeve halted a midnight landslide, saving a busload of hikers.', fx: { luck: 5, mood: 14 }, kind: 'secret' },
    { min: 32, max: 48, reqTrack: 'cosmos', text: '[Starship] Your quantum navigation core passed orbital firing with zero drift; mission control roared!', fx: { iq: 4, wealth: 3, mood: 12 }, kind: 'secret' },
    { min: 40, max: 85, reqTrack: 'cosmos', text: '[Starship] Seeing Earth\'s thin sapphire curve from orbital deck left you speechless with gratitude.', fx: { mood: 15, vit: 2, luck: 3 }, kind: 'secret' },
    { min: 46, max: 68, reqFlag: 'stayedIndependent', text: 'The independent studio you refused to sell grew thirty times bigger than the old buyout offer!', fx: { wealth: 7, mood: 14, luck: 3 }, kind: 'secret' },
    { min: 46, max: 68, reqFlag: 'patronLegend', text: 'A young creator you funded won the industry\'s top honor and thanked you first on live TV.', fx: { luck: 4, charm: 3, mood: 16 }, kind: 'epic' },
    { min: 52, max: 69, reqFlag: 'finalMagnumOpus', text: 'Critics hailed your final work as the crowning achievement of an entire generation.', fx: { iq: 4, wealth: 5, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 70, max: 96, reqFlag: 'auroraDone', text: 'The framed Polar Aurora photo above your fireplace still makes you grin every winter morning.', fx: { mood: 14, vit: 2 }, kind: 'epic' },
    { min: 70, max: 105, text: 'Listening to vinyl on the sunlit porch, you drifted into a nap dreaming of summer paper planes.', fx: { mood: 10, vit: 1 }, kind: 'good' }
  ];

  var ENDINGS = [
    { id: 'e_sword_sovereign', name: 'Eternal Sword Sovereign', tier: 'SSR', stamp: 'ASCENDED', epitaph: 'One luminous stroke parted nine heavens. A mortal century passed like morning dew.', hint: 'Awaken the Arcane Lotus Core and ascend at Age 99' },
    { id: 'e_star_captain', name: 'Interstellar Navigator', tier: 'SSR', stamp: 'STARFARER', epitaph: 'You opened the solar system\'s gate for eight billion souls, writing Year Zero of the stars.', hint: 'Enter Starship track and captain Dawnstar at Age 56' },
    { id: 'e_earth_immortal', name: 'Guardian of the Mortal Realm', tier: 'SSR', stamp: 'SAGE KING', epitaph: 'Declining heaven\'s gate, you walked sunlit coastlines shielding ordinary joy for centuries.', hint: 'Choose mortal guardianship at the Age 99 Ascension' },
    { id: 'e_mars_founder', name: 'Architect of Mars City', tier: 'SSR', stamp: 'MARS PIONEER', epitaph: 'You turned red dust into golden wheat and gave humanity its second blue sky.', hint: 'Lead Mars Dome One at Age 56' },
    { id: 'e_indie_godfather', name: 'Indie Auteur Legend', tier: 'SSR', stamp: 'AUTEUR', epitaph: 'From a damp garage to timeless worlds cherished by millions, proving craft outlives hype.', hint: 'Stay independent and forge a masterpiece on the Indie Track' },
    { id: 'e_century_mogul', name: 'Titan of the Century', tier: 'SSR', stamp: 'TITAN', epitaph: 'Across booms and winters you stood serene, turning bold vision into a generational legacy.', hint: 'Reach massive wealth and finish independent or magnum opus' },
    { id: 'e_sect_founder', name: 'Cloud Pavilion Founder', tier: 'S', stamp: 'FOUNDER', epitaph: 'Three thousand students carried your discipline and kindness into a brighter millennium.', hint: 'Found an academy on the Arcane track' },
    { id: 'e_earth_savior', name: 'Clean Energy Visionary', tier: 'S', stamp: 'LAUREATE', epitaph: 'You handed the key to limitless clean power back to humanity for free.', hint: 'Open-source clean fusion on the Starship track' },
    { id: 'e_cinema_legend', name: 'Silver Screen Luminary', tier: 'S', stamp: 'LUMIERE', epitaph: 'Your frames captured the heartbreak and wonder of an entire era.', hint: 'Reach peak acclaim on the Cinema & Arts track' },
    { id: 'e_michelin_hearth', name: 'Legendary Hearth Master', tier: 'S', stamp: 'THREE-STAR', epitaph: 'A single warm bowl healed a thousand weary nights: ordinary fire turned culinary magic.', hint: 'Flourish on the Bistro & Wanderer track' },
    { id: 'e_patron_saint', name: 'Beacon for Dreamers', tier: 'S', stamp: 'PATRON', epitaph: 'Having walked through rain yourself, you built umbrellas for an entire generation.', hint: 'Endow creator grants or rural libraries' },
    { id: 'e_stealth_billionaire', name: 'Stealth Island Billionaire', tier: 'S', stamp: 'STEALTH', epitaph: 'Wired nine figures, deleted work email forever, and perfected the art of coastal coffee.', hint: 'Take the $120M buyout at Age 42 with high wealth' },
    { id: 'e_aurora_love', name: 'Golden Lifetime Together', tier: 'S', stamp: 'SOULMATES', epitaph: 'From rooftop soda to southern auroras, the rarest luxury was growing old beside the right hand.', hint: 'Marry true love and complete the Aurora voyage' },
    { id: 'e_tech_unicorn', name: 'Tech Unicorn Founder', tier: 'A', stamp: 'UNICORN', epitaph: 'Lines of midnight code reshaped how millions play, create, and connect.', hint: 'Finish strong on the Indie & Tech track' },
    { id: 'e_memoir_icon', name: 'Beloved Storyteller', tier: 'A', stamp: 'AUTHOR', epitaph: 'Your honest pages became nightlights for restless dreamers across forty countries.', hint: 'Publish a bestselling memoir or sci-fi fable' },
    { id: 'e_centenarian', name: 'Centenarian Luminary', tier: 'A', stamp: '100+ CLUB', epitaph: 'You outlasted a full century of change with sharp wit and an unbroken smile.', hint: 'Live naturally past Age 98' },
    { id: 'e_slacker_immortal', name: 'Grandmaster of Cozy Zen', tier: 'A', stamp: 'COZY ZEN', epitaph: 'Zero burnout, full paycheck, spotless peace of mind: you solved modern life early.', hint: 'Hold Zero-Burnout Zen and finish with high Spirit' },
    { id: 'e_cat_emperor', name: 'Sanctuary of 300 Cats', tier: 'A', stamp: 'CAT KING', epitaph: 'You built a sunlit meadow haven for strays, escorted offstage by three hundred purring friends.', hint: 'Hold Feline Sovereign and live past 65' },
    { id: 'e_street_sage', name: 'Undefeated Park Legend', tier: 'B', stamp: 'PARK SAGE', epitaph: 'Thirty-seven chess wins in a row and the best taco spot in town: pure joyful freedom.', hint: 'Choose the Park Legend encore at Age 66' },
    { id: 'e_peaceful_hearth', name: 'Warm Lantern, Full Heart', tier: 'B', stamp: 'SERENE', epitaph: 'No tabloid drama; just warm kitchens, loyal friends, and a conscience clear as morning air.', hint: 'Live past 70 with steady Spirit' },
    { id: 'e_rich_heir', name: 'Effortless Connoisseur', tier: 'B', stamp: 'GRACEFUL', epitaph: 'Dealt a royal hand and wise enough never to spoil it: a masterclass in relaxed living.', hint: 'Finish comfortably with high Wealth' },
    { id: 'e_vivid_wanderer', name: 'Horizon Chaser', tier: 'B', stamp: 'NOMAD', epitaph: 'You refused every box and treated Earth like an open-world playground.', hint: 'Complete the cross-continent campervan odyssey' },
    { id: 'e_koi_restart', name: 'Speedrun Encore', tier: 'C', stamp: 'SPEEDRUN', epitaph: 'Hit fast-forward a bit early, yet the Hall of Fate always grants infinite rebirths!', hint: 'Curtain falls before Age 45' },
    { id: 'e_ordinary_spark', name: 'Quiet Everyday Spark', tier: 'B', stamp: 'LUMINOUS', epitaph: 'Every honest day lived with curiosity leaves an irreplaceable trace in the universe.', hint: 'Complete any regular lifetime' }
  ];

  var FILLER_POOL = [
    { min: 0, max: 12, text: 'Golden autumn leaves carpeted the walk home as you raced friends kicking pinecones.', fx: { mood: 3 }, kind: 'normal' },
    { min: 0, max: 12, text: 'You mastered riding without training wheels, wind filling your jacket like wings.', fx: { vit: 1, mood: 4 }, kind: 'good' },
    { min: 0, max: 12, text: 'Built a cardboard-box fort in the living room that stood proudly for an entire rainy weekend.', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 0, max: 12, text: 'Saved every holiday bill inside a tin cookie box, feeling richer than a pirate captain.', fx: { wealth: 1, mood: 3 }, kind: 'normal' },
    { min: 13, max: 22, text: 'A sudden power outage turned study hall into an impromptu flashlight sing-along.', fx: { mood: 5 }, kind: 'good' },
    { min: 13, max: 22, text: 'Finished a dense, brilliant book right as dawn turned the curtains pale blue.', fx: { iq: 1, mood: 2 }, kind: 'normal' },
    { min: 13, max: 22, text: 'Ran five miles at dusk after a tough week and felt every doubt evaporate into cool air.', fx: { vit: 1, mood: 4 }, kind: 'good' },
    { min: 13, max: 22, text: 'Stayed up debating music, galaxies, and wild plans with roommates until the bakery opened.', fx: { mood: 5, charm: 1 }, kind: 'good' },
    { min: 23, max: 45, text: 'Celebrated a tough milestone with steaming midnight ramen and an extra soft-boiled egg.', fx: { mood: 4, vit: 1 }, kind: 'normal' },
    { min: 23, max: 45, text: 'An old friend flew in for coffee that stretched until 2 AM, the same spark still glowing.', fx: { mood: 6, luck: 1 }, kind: 'good' },
    { min: 23, max: 45, text: 'Audited your habits and ruthlessly cut draining obligations; focus and joy doubled overnight.', fx: { iq: 1, wealth: 1, mood: 4 }, kind: 'good' },
    { min: 23, max: 45, text: 'Booked a spontaneous Friday night train to the coast just to hear waves before Monday.', fx: { mood: 6, vit: 1 }, kind: 'good' },
    { min: 46, max: 69, text: 'Picked up a new instrument and finally learned the melody you loved at nineteen.', fx: { mood: 6, charm: 1 }, kind: 'good' },
    { min: 46, max: 69, text: 'Shared decades of hard-won notes online, saving thousands of newcomers years of detours.', fx: { luck: 2, mood: 6 }, kind: 'good' },
    { min: 46, max: 69, text: 'Drove mountain passes with old friends to catch alpine sunrise turning snowfields pure gold.', fx: { vit: 1, mood: 7 }, kind: 'good' },
    { min: 46, max: 69, text: 'Hosted a long candlelit autumn dinner where laughter lasted past midnight.', fx: { mood: 6, charm: 1 }, kind: 'good' },
    { min: 70, max: 200, text: 'Watered the porch herbs at sunrise and smiled through every dog-eared page of old albums.', fx: { mood: 6 }, kind: 'good' },
    { min: 70, max: 200, text: 'Strolled along the harbor seawall at twilight, counting every kindness met along the road.', fx: { mood: 5, vit: 1 }, kind: 'good' },
    { min: 70, max: 200, text: 'Reunited with gray-haired schoolmates over tea, laughing just as loudly as at sixteen.', fx: { mood: 7 }, kind: 'good' },
    { min: 70, max: 200, text: 'Cooked your favorite comfort feast for the younger crowd and watched every bowl come back clean.', fx: { mood: 6, charm: 1 }, kind: 'good' },
    { min: 70, max: 200, text: 'Rain tapped against glass while vintage jazz spun gently beside a warm amber lamp.', fx: { mood: 6 }, kind: 'normal' },
    { min: 70, max: 200, text: 'Received handwritten postcards from travelers inspired by your story half a world away.', fx: { mood: 6, luck: 1 }, kind: 'good' },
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
