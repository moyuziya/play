(function (root) {
  'use strict';

  var UI = {
    title: 'Midnight Hotpot: Chopstick Clash',
    subtitle: 'Snowy Alley Hearth · 7-Second Crunch & Sauce Wars',
    tagline: 'Rush the roaring center for crispy bites, hide lotus in quiet corners, and keep one warm cell for a tired soul.',
    studio: 'YU MO AI LAB',
    playNow: 'Fire Up the Pot',
    continueNight: 'Continue Night {n}',
    modesTitle: 'Choose Your Table',
    modes: {
      story: {
        name: '100 Nights',
        badge: 'Story Mode',
        desc: 'Face 12 chopstick rivals, meet 100 snowy-night diners, and unlock hidden Mercy Choices to complete the Night-100 Grand Reunion Mural.'
      },
      brawl: {
        name: '1v1 Brawl',
        badge: '12 Rivals',
        desc: 'Climb from Bronze Intern to Chongqing Chopstick Grandmaster using 7-Second Crunch timing and 4 outrageous table pranks.'
      },
      daily: {
        name: 'Daily Pot',
        badge: 'UTC+8 Sync',
        desc: 'One deterministic global pot rule rotates daily at midnight UTC+8. Compete worldwide and stamp your 3:4 foodie receipt.'
      },
      pvp: {
        name: '2P Split',
        badge: '2P Chaos',
        desc: 'Battle live online or face-to-face over one bubbling copper 9-grid pot. Snatch crispy beef, drop soggy garlic, and clash chopsticks!',
        offlineDesc: 'Face-to-face split-screen 2P clash on one table!'
      },
      sandbox: {
        name: 'Practice',
        badge: 'Relax & Practice',
        desc: 'Mix all 4 regional broths and 48 ingredients at your own pace. Listen to snow and rolling bubbles with zero pressure.'
      },
      endless: {
        name: 'Endless',
        badge: 'Peak Rush',
        desc: 'Heat rises nonstop as rivals rotate across the table. Push your crispy chain to the limit on the global board.'
      }
    },
    tabs: {
      play: 'Simmer',
      rivals: 'Rivals',
      story: 'Story',
      shop: 'Shop',
      codex: 'Codex',
      achievements: 'Badges'
    },
    shopTabs: {
      broths: 'Broths',
      chopsticks: 'Sticks',
      decors: 'Decor',
      sauces: 'Sauces'
    },
    hud: {
      score: 'Crave',
      combo: 'Crispy Chain',
      fever: 'Boil Gauge',
      feverActive: 'BOIL FEVER x2',
      timer: 'Time',
      coins: 'Coins',
      warmth: 'Warmth',
      nightPrefix: 'Night ',
      nightSuffix: '',
      rivalLabel: 'Rival',
      playerLabel: 'You',
      sauceLabel: 'Sauce Faction',
      brothLabel: 'Broth',
      clashTitle: 'CHOPSTICK CLASH! TAP FAST!',
      clashWin: 'COUNTER-STEAL! +150%',
      clashLose: 'Snatched right off your tips!',
      clashSplit: 'Clean Split! Half Each!',
      pause: 'Pause',
      resume: 'Back to Pot',
      restart: 'Re-Boil Pot',
      backHome: 'Main Hall',
      soundOn: 'Sound On',
      soundOff: 'Muted',
      nextNight: 'Next Snowy Night',
      challengeNext: 'Next Rival',
      openPoster: '3:4 Foodie Poster',
      close: 'Close',
      confirm: 'Confirm',
      cancel: 'Hold On',
      equip: 'Equip',
      equipped: 'Active',
      buy: 'Unlock',
      owned: 'Owned',
      locked: 'Locked',
      unlockAtNight: 'Unlocks Night {n}',
      free: 'House Gift',
      claim: 'Claim',
      claimed: 'Claimed',
      progress: 'Progress',
      bestScore: 'Best Crave',
      dailySeedLabel: 'Daily Global Pot',
      dailyDone: 'Cleared Today',
      muralTitle: 'Night-100 Grand Reunion Mural',
      muralProgress: 'Warmth Mural Tiles {done}/{total}',
      muralTilePrefix: 'Night {n}',
      endlessWave: 'Wave {wave} · Endless',
      waveShort: 'W{wave}',
      waveLabel: 'Wave'
    },
    zones: {
      center: {
        name: 'Center Clash Cell',
        rate: '1.6x Roaring',
        tip: 'Flash-boil tripe and beef for +25% Center Glory, but rivals camp this rim waiting to snatch!'
      },
      cross: {
        name: 'Cross Steady Cells',
        rate: '1.0x Balanced',
        tip: 'Steady rolling simmer for shrimp paste, meatballs, and reliable crispy chains.'
      },
      corner: {
        name: 'Corner Hideout Cells',
        rate: '0.55x Slow Vault',
        tip: 'Slow-simmer lotus root and tofu under thick chili oil that hides your stash from rivals\' eyes.'
      }
    },
    states: {
      raw: 'Still Raw!',
      warming: 'Curling Up...',
      crispy: 'CRISPY!',
      goldCrispy: '7s GOLDEN CRUNCH!',
      overcooked: 'Chewy & Overdone!',
      burnt: 'Melted Into Broth...',
      stolen: 'SNATCHED!',
      clashed: 'CLASH SPARKS!',
      mercyLeft: 'Kept Warm For Them',
      rhythmLocked: '7-Second Crunch Locked!'
    },
    tutorial: {
      step1: 'Hold to dip in Center!',
      step2: 'Lift on Golden Ring!',
      step3: 'Hide veggies in Corners!',
      step4: 'Rival lunge? Tap Clash!',
      step5: 'Fire table pranks below!'
    },
    mercy: {
      badge: 'Mercy Warmth Path',
      title: 'Keep this last warm bite for them?',
      keepScoreBtn: 'Take For Score',
      leaveWarmBtn: 'Leave It Warm',
      savedBanner: 'Warmth +1 · A tile glows on the Reunion Mural!'
    },
    lobby: {
      pill: 'Live Lobby',
      title: 'Live 9-Grid Chopstick Clash Lobby',
      onlineCount: '{n} diners at the stove',
      quickMatch: 'Quick 1v1 Match',
      createRoom: 'Open Private Table',
      joinRoom: 'Join 4-Digit Table',
      local2P: '2P Split',
      roomCodeHint: 'Tap 4-digit table code',
      clearKey: 'Clear',
      delKey: 'Back',
      joinBtn: 'Take a Seat',
      connecting: 'Heating up the copper pot...',
      fallbackNotice: 'Tables are packed: switched smoothly to local 2P or live AI rival!',
      waitingRival: 'Pot is simmering, waiting for rival...',
      roomReady: 'Table {code} is boiling!'
    },
    poster: {
      header: 'Old Zhou\'s Alley 9-Grid · Midnight Receipt',
      factionStamp: 'Sauce Faction',
      verdictLabel: 'Table Verdict',
      scoreLabel: 'Crave Score',
      crispyLabel: 'Crispy Chain',
      crispyCountLabel: 'Crispy',
      stealLabel: 'Counter-Steals',
      stealClashLabel: 'Steal·Clash',
      stealUnit: 'S',
      clashWinUnit: 'W',
      maxComboLabel: 'Best Chain',
      warmthLabel: 'Warmth Left',
      dailyTag: 'UTC+8 Daily Global Pot',
      nightTag: 'Night {n} Chronicle',
      saveBtn: 'Save 3:4 Poster',
      shareBtn: 'Challenge Friends',
      commentBtn: 'Post Receipt to Comments',
      noteBtn: 'Share Midnight Note',
      rewardBtn: 'Tip Soup',
      tieTitle: 'Dead Even Pot',
      tieStamp: 'DRAW',
      waveFmt: 'Wave {wave}',
      waveLabel: 'Wave',
      endlessSub: 'Endless Boil · Wave {wave}',
      inviteTitle: 'House Record Challenge',
      inviteTitleZero: 'Midnight Table Open',
      inviteStamp: 'HOT',
      inviteQuote: 'Seven-second crunch and rolling broth. Pull up a stool and clash chopsticks!',
      inviteTag: 'Midnight Invite · Open Table',
      bestScoreLabel: 'Best Crave',
      nightsLabel: 'Nights',
      rivalsLabel: 'Rivals',
      p1Wins: 'P1 Wins',
      p2Wins: 'P2 Wins',
      savedTip: 'Your 3:4 Midnight Receipt is ready. Represent your dipping faction!',
      savedAlbumOk: 'Saved to your photo album!',
      savedLongPressTip: 'Long-press the 3:4 receipt above to save it to your album.',
      shareFallbackTip: 'Direct share is unavailable here. Long-press the receipt to save and share.',
      commentFailTip: 'Could not post comment image. Save the receipt and share it in the comments!',
      noteFailTip: 'Could not open note composer. Please try again or save the receipt image.',
      rewardThanks: 'Thank you for the warm soup! Wishing you crispy bites tonight.',
      footerCallout: 'Team Sesame Oil, Peanut Sauce, Shacha, or Dry Chili?'
    },
    leaderboard: {
      retrying: 'Refreshing the leaderboard, hang tight...',
      noScore: 'No score yet',
      overLimit: '500+',
      notParticipating: 'Not ranked',
      boards: ['Crave', 'Daily', 'Nights', 'Rivals', 'Warmth'],
      periods: {
        day: 'Day',
        week: 'Week',
        all: 'All'
      }
    },
    result: {
      p1WinTitle: 'Player 1 Wins!',
      p2WinTitle: 'Player 2 Wins!',
      tieTitle: 'Dead Heat Draw!',
      viewMural: 'View Reunion Mural',
      rewardBtn: 'Tip Soup'
    },
    factionWar: {
      title: 'Swear Your Dipping Faction',
      subtitle: 'Pick your bowl at the door. Every faction brings real table perks and stamps your poster!',
      switchHint: 'Switch dipping bowls anytime in Zhou\'s Shop.'
    },
    streak: {
      label: 'Day {n} Streak',
      badge: 'Nightly Streak',
      day2Reward: 'Day-2 Return Chest: +150 Coins from Uncle Zhou!',
      day7Reward: 'Day-7 Regulars Chest: +500 Coins & Warm Lantern Crest!',
      claimBtn: 'Claim Streak Gift',
      claimed: 'Streak Claimed'
    },
    potFull: 'Pot is full! Scoop one first!',
    endlessMode: 'Endless',
    endlessWave: 'Wave {wave} · Endless',
    confirmSwitch: 'Match active - switch mode?',
    muralView: 'View Grand Reunion Mural',
    credits: {
      title: 'Music & Audio Credits',
      musicTitle: 'Music Licenses',
      sfxTitle: 'Foley & Sound Effects',
      items: [
        'PeriTune (Sei Mutsuki): Shizima4 / Michikusa3 / Ohayashi2A / Sakuya3 (CC BY 4.0)',
        'Kevin MacLeod: Asian Drums (CC BY 3.0)',
        'Antti Luode: Guzheng Morning (CC BY 3.0)',
        'Richard Humphries: Nosferatu Thunderclap (CC BY 4.0)',
        'Kenney, OpenGameArt & Freesound Foley Contributors (CC0 1.0)',
        'YU MO AI LAB Original & Commercial Studio Audio'
      ]
    }
  };

  var SKILLS = [
    {
      id: 'ladle_scoop',
      name: 'Brass Ladle Scoop',
      shortName: 'Ladle',
      spriteKey: 'ladle_brass',
      sfxKey: 'sfx_ladle_scoop',
      cooldownSec: 14,
      durationSec: 1.2,
      radiusCells: 4,
      desc: 'Sweep a 2x2 quadrant with a gleaming brass strainer, harvesting every crispy bite and raiding rival corner stashes at once.',
      flavorQuip: 'Oh, were you saving that shrimp paste in the corner? Mine now!'
    },
    {
      id: 'plum_splash',
      name: 'Iced Plum Splash',
      shortName: 'Plum Ice',
      spriteKey: 'plum_cup',
      sfxKey: 'sfx_plum_splash',
      cooldownSec: 16,
      durationSec: 4.0,
      radiusCells: 1,
      desc: 'Splash frosty sour plum tea into one cell for 4.0s, cooling heat to 0.30x to protect crispy food while slowing rival chopsticks by 60%.',
      flavorQuip: 'Cool down, pal. Your boiling corner just met winter!'
    },
    {
      id: 'chili_boil',
      name: 'Dry Chili Eruption',
      shortName: 'Chili',
      spriteKey: 'chili_bomb',
      sfxKey: 'sfx_chili_boom',
      cooldownSec: 18,
      durationSec: 4.0,
      radiusCells: 5,
      desc: 'Toss Sichuan lantern chilies into the center, surging Center and Cross cells to 2.4x heat and stunning rivals in a 1.4s spicy sneeze.',
      flavorQuip: 'Real Chongqing tallow fury! Step back if you cannot take the heat!'
    },
    {
      id: 'garlic_stuff',
      name: 'Soggy Garlic Sabotage',
      shortName: 'Garlic',
      spriteKey: 'garlic_stink',
      sfxKey: 'sfx_garlic_plop',
      cooldownSec: 20,
      durationSec: 1.4,
      radiusCells: 1,
      desc: 'Drop a mushy boiled garlic clove into your rival\'s dipping bowl, interrupting grabs and arming a 1.4s horrified-chew trap.',
      flavorQuip: 'Thought that was a juicy fish ball? Enjoy three-hour boiled garlic!'
    }
  ];

  var SAUCES = [
    {
      id: 'oil',
      name: 'Garlic Sesame Oil',
      shortName: 'Oil Bowl',
      factionTitle: 'Chongqing Sesame Oil Faction',
      spriteKey: 'sauce_oil',
      color: '#E5A93C',
      rallyCry: 'Toasted sesame oil, crushed garlic, and cilantro: pure crispy tripe heaven!',
      mechanicalBuff: '+15% Crispy Offal score, +10% high-heat forgiveness',
      rivalBanter: 'Silky sesame oil cools the burn and unlocks every drop of chili aroma!',
      unlockNight: 1,
      cost: 0
    },
    {
      id: 'sesame',
      name: 'Velvet Peanut-Sesame',
      shortName: 'Sesame Paste',
      factionTitle: 'Northern Sesame Paste Faction',
      spriteKey: 'sauce_sesame',
      color: '#C68B59',
      rallyCry: 'Thick roasted sesame paste with chive flower: coat every slice in gold!',
      mechanicalBuff: '+15% Marbled Meat score, +18% anti-slip chopstick grip',
      rivalBanter: 'If your marbled beef is not blanketed in creamy sesame paste, what is the point?',
      unlockNight: 1,
      cost: 0
    },
    {
      id: 'shacha',
      name: 'House Shacha Umami',
      shortName: 'Shacha Bowl',
      factionTitle: 'Coastal Shacha Umami Faction',
      spriteKey: 'sauce_shacha',
      color: '#B5522A',
      rallyCry: 'Savory toasted shrimp, garlic, and roasted peanut crunch for bouncy perfection!',
      mechanicalBuff: '+16% Bouncy Balls & Veggies score, +15% corner stealth',
      rivalBanter: 'Hand-sliced ribeye and bouncy beef balls were born to meet Shacha!',
      unlockNight: 1,
      cost: 0
    },
    {
      id: 'dry',
      name: 'Blazing Peanut Dry Dip',
      shortName: 'Dry Chili',
      factionTitle: 'Wildfire Dry Chili Faction',
      spriteKey: 'sauce_dry',
      color: '#C8281B',
      rallyCry: 'Crushed roasted chili, toasted soybean flour, and crunchy peanuts: zero mercy!',
      mechanicalBuff: '+18% Chopstick Clash power, +15% Boil Fever charge speed',
      rivalBanter: 'Roll sizzling offal straight through dry chili spice and watch sparks fly!',
      unlockNight: 1,
      cost: 0
    }
  ];

  var BROTHS = [
    {
      id: 'sichuan_red',
      name: 'Chongqing Tallow 9-Grid',
      region: 'Chongqing Alley',
      textureKey: 'broth_sichuan_red',
      accentColor: '#C8281B',
      unlockNight: 1,
      cost: 0,
      heatProfile: {
        center: 1.60,
        cross: 1.00,
        corner: 0.55,
        boilRate: 1.10,
        crispyBonus: 1.12
      },
      aromaTag: 'Rich Beef Tallow · Bold & Fragrant',
      flavorDesc: 'Eight-hour house tallow infused with Sichuan peppercorns. Thick crimson oil shields your corner stash while the center cell roars like embers.',
      signatureTrait: '+12% Crispy Offal score, +15% Corner Hideout concealment'
    },
    {
      id: 'canton_gold',
      name: 'Cantonese Golden Maw Chicken',
      region: 'Guangdong Winter',
      textureKey: 'broth_canton_gold',
      accentColor: '#F2B84B',
      unlockNight: 16,
      cost: 2400,
      heatProfile: {
        center: 1.35,
        cross: 0.95,
        corner: 0.65,
        boilRate: 0.88,
        crispyBonus: 1.18
      },
      aromaTag: 'Velvet Gold · Gentle Crunch',
      flavorDesc: 'Slow-simmered golden hen and fish maw bubbling in silky pearls. Forgiving, aromatic, and brewed for weary travelers craving warmth.',
      signatureTrait: '+22% wider Golden Crunch timing window, +15% Warmth bonus'
    },
    {
      id: 'northeast_brass',
      name: 'Northeast Pickled-Cabbage Brass',
      region: 'Snowy Manchuria',
      textureKey: 'broth_northeast_brass',
      accentColor: '#D98C36',
      unlockNight: 41,
      cost: 3600,
      heatProfile: {
        center: 1.80,
        cross: 1.05,
        corner: 0.50,
        boilRate: 1.25,
        crispyBonus: 1.15
      },
      aromaTag: 'Charcoal Chimney · Crisp & Tangy',
      flavorDesc: 'Crackling fruitwood charcoal blasts the center flue while tangy fermented cabbage balances rich marbled meats with roaring heat.',
      signatureTrait: '+18% Marbled Meat score, +20% Boil Fever charge speed'
    },
    {
      id: 'tomyum_amber',
      name: 'Amber Tom Yum Seafood Pot',
      region: 'Night Market',
      textureKey: 'broth_tomyum_amber',
      accentColor: '#E86A2B',
      unlockNight: 71,
      cost: 4800,
      heatProfile: {
        center: 1.50,
        cross: 1.10,
        corner: 0.60,
        boilRate: 1.08,
        crispyBonus: 1.20
      },
      aromaTag: 'Lemongrass Lime · Zesty Snap',
      flavorDesc: 'Freshly pounded lemongrass, galangal, lime, and roasted shrimp paste awaken every bouncy ball and noodle with sparkling electric tang.',
      signatureTrait: '+20% Bouncy Balls score, -25% slipperiness penalty'
    }
  ];

  var CHOPSTICKS = [
    {
      id: 'bamboo_starter',
      name: 'Old Zhou\'s Bamboo-Brass',
      spriteKey: 'chopsticks_player',
      unlockNight: 1,
      cost: 0,
      gripBonus: 1.00,
      clashPower: 1,
      reachBonus: 1.00,
      crispyWindowBonus: 1.00,
      traitShort: 'Balanced alley classic',
      loreLine: 'Polished mountain bamboo capped in brass rings, weathered by three thousand snowy nights.'
    },
    {
      id: 'ebony_groove',
      name: 'Grooved Ebony Anti-Slip',
      spriteKey: 'chopsticks_player',
      unlockNight: 5,
      cost: 600,
      gripBonus: 1.22,
      clashPower: 2,
      reachBonus: 1.02,
      crispyWindowBonus: 1.04,
      traitShort: 'Tames slick noodles & balls',
      loreLine: 'Twelve micro-carved grip rings at the tip keep even oiled glass noodles firmly locked.'
    },
    {
      id: 'red_lacquer_long',
      name: 'Long Crimson Snatcher',
      spriteKey: 'chopsticks_rival',
      unlockNight: 12,
      cost: 1100,
      gripBonus: 1.12,
      clashPower: 3,
      reachBonus: 1.18,
      crispyWindowBonus: 1.02,
      traitShort: 'Extra reach across grids',
      loreLine: 'Three inches longer than standard sticks so you can snipe the center cell from the far end.'
    },
    {
      id: 'silver_tip_calm',
      name: 'Silver-Tipped Precision',
      spriteKey: 'chopsticks_player',
      unlockNight: 22,
      cost: 1800,
      gripBonus: 1.18,
      clashPower: 3,
      reachBonus: 1.06,
      crispyWindowBonus: 1.16,
      traitShort: 'Wider crispy sweet spot',
      loreLine: 'Silver tips read broth heat like a tuning fork, steady in combat and gentle when sharing.'
    },
    {
      id: 'steel_brawl_twin',
      name: 'Forged Steel Spark Twins',
      spriteKey: 'chopsticks_rival',
      unlockNight: 34,
      cost: 2600,
      gripBonus: 1.15,
      clashPower: 5,
      reachBonus: 1.10,
      crispyWindowBonus: 1.06,
      traitShort: 'Dominates Chopstick Clashes',
      loreLine: 'Clink them together and bright sparks fly, built to knock arrogant table bullies aside.'
    },
    {
      id: 'jade_warm_ember',
      name: 'Warm Mutton-Fat Jade',
      spriteKey: 'chopsticks_gold',
      unlockNight: 50,
      cost: 3600,
      gripBonus: 1.28,
      clashPower: 4,
      reachBonus: 1.12,
      crispyWindowBonus: 1.22,
      traitShort: 'Silky control & chain ease',
      loreLine: 'Holds the warmth of your palm, turning every shared lotus slice into a quiet blessing.'
    },
    {
      id: 'bronze_whirl_master',
      name: 'Hammered Copper Cyclone',
      spriteKey: 'chopsticks_gold',
      unlockNight: 68,
      cost: 4800,
      gripBonus: 1.32,
      clashPower: 6,
      reachBonus: 1.20,
      crispyWindowBonus: 1.15,
      traitShort: 'Blazing lift & clash power',
      loreLine: 'Forged in the same hearth as the antique 9-grid copper pot; even Auntie Mei respects its swing.'
    },
    {
      id: 'dragon_gold_saint',
      name: 'Gilded Dragon Grandmaster',
      spriteKey: 'chopsticks_gold',
      unlockNight: 85,
      cost: 6500,
      gripBonus: 1.45,
      clashPower: 8,
      reachBonus: 1.24,
      crispyWindowBonus: 1.28,
      traitShort: 'Peak stats across every grid',
      loreLine: 'Hand-engraved twin dragons revealed only to masters who balance fierce timing with a warm heart.'
    }
  ];

  var INGREDIENT_CATEGORIES = [
    { id: 'crispy_offal', name: 'Crispy Offal', badge: 'Flash Clash' },
    { id: 'marbled_meat', name: 'Marbled Meats', badge: 'Savory Rush' },
    { id: 'bouncy_balls', name: 'Bouncy Balls & Paste', badge: 'Juicy Bounce' },
    { id: 'simmer_veggies', name: 'Slow-Simmer Classics', badge: 'Corner Vault' },
    { id: 'midnight_specials', name: 'Midnight Specials', badge: 'House Gems' }
  ];

  var INGREDIENTS = [
    // Category 1: crispy_offal (10)
    { id: 'fresh_tripe', category: 'crispy_offal', name: 'Chongqing Crispy Tripe', spriteKey: 'tripe_raw', cookedSpriteKey: 'tripe_crispy', idealSec: 7.5, toleranceSec: 1.1, slipperiness: 0.20, baseScore: 140, flavorNote: 'The authentic 7-Second Crunch star of the 9-grid pot: loud snap and juicy tallow spice.', unlockNight: 1 },
    { id: 'thousand_tripe', category: 'crispy_offal', name: 'Shredded Omasum', spriteKey: 'tripe_raw', cookedSpriteKey: 'tripe_crispy', idealSec: 8.5, toleranceSec: 1.4, slipperiness: 0.28, baseScore: 135, flavorNote: 'Fine ribbons cradle rich chili oil and burst with crunchy texture in garlic sesame dip.', unlockNight: 2 },
    { id: 'pork_aorta', category: 'crispy_offal', name: 'Iced Crispy Aorta', spriteKey: 'aorta', cookedSpriteKey: 'aorta', idealSec: 9.0, toleranceSec: 1.3, slipperiness: 0.35, baseScore: 145, flavorNote: 'Cross-scored ivory slices that snap cleanly between teeth, yet love to spring off loose tips.', unlockNight: 4 },
    { id: 'goose_intestine', category: 'crispy_offal', name: 'Nine-Foot Goose Intestine', spriteKey: 'duck_intestine', cookedSpriteKey: 'duck_intestine', idealSec: 6.8, toleranceSec: 0.95, slipperiness: 0.55, baseScore: 160, flavorNote: 'Glossy pink ribbons curl the moment they kiss roaring broth. Blink too late and they turn chewy.', unlockNight: 7 },
    { id: 'ox_omasum', category: 'crispy_offal', name: 'Jade White Tripe', spriteKey: 'tripe_raw', cookedSpriteKey: 'tripe_crispy', idealSec: 7.8, toleranceSec: 1.2, slipperiness: 0.24, baseScore: 138, flavorNote: 'Clean snow-white crunch that tastes just as glorious dipped in Cantonese Golden Chicken broth.', unlockNight: 11 },
    { id: 'duck_intestine', category: 'crispy_offal', name: 'Chilled Duck Intestine', spriteKey: 'duck_intestine', cookedSpriteKey: 'duck_intestine', idealSec: 6.4, toleranceSec: 0.90, slipperiness: 0.58, baseScore: 165, flavorNote: 'Lifted in a dramatic drape, curling to perfection in five blazing seconds in the center cell.', unlockNight: 18 },
    { id: 'duck_gizzard', category: 'crispy_offal', name: 'Daisy-Cut Duck Gizzard', spriteKey: 'aorta', cookedSpriteKey: 'aorta', idealSec: 11.5, toleranceSec: 1.8, slipperiness: 0.30, baseScore: 150, flavorNote: 'Hand-scored into blooming petals that open wide in boiling oil with springy bite.', unlockNight: 27 },
    { id: 'crispy_trachea', category: 'crispy_offal', name: 'Chongqing Snap Ring', spriteKey: 'aorta', cookedSpriteKey: 'aorta', idealSec: 10.0, toleranceSec: 1.5, slipperiness: 0.42, baseScore: 155, flavorNote: 'Louder crunch than aorta. Roll it straight through dry peanut chili for fireworks.', unlockNight: 38 },
    { id: 'beef_heart_tube', category: 'crispy_offal', name: 'Tender Beef Heart Tube', spriteKey: 'aorta', cookedSpriteKey: 'aorta', idealSec: 10.5, toleranceSec: 1.4, slipperiness: 0.46, baseScore: 162, flavorNote: 'A midnight regular\'s secret order prized for its clean, sweet crunch.', unlockNight: 52 },
    { id: 'iced_kidney_slice', category: 'crispy_offal', name: 'Paper-Thin Iced Kidney', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 7.2, toleranceSec: 0.95, slipperiness: 0.38, baseScore: 175, flavorNote: 'Shaved translucent on crushed ice; dip fast and dust heavily in blazing dry chili.', unlockNight: 66 },

    // Category 2: marbled_meat (10)
    { id: 'marbled_beef', category: 'marbled_meat', name: 'Snowflake Marbled Beef', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 8.0, toleranceSec: 1.3, slipperiness: 0.16, baseScore: 135, flavorNote: 'Lacy ribbons of beef fat unfurl instantly, uniting Sesame Paste and Oil Bowl fans in fierce rivalry.', unlockNight: 1 },
    { id: 'handcut_diaolong', category: 'marbled_meat', name: 'Hand-Cut Ribeye Strip', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 7.4, toleranceSec: 1.05, slipperiness: 0.18, baseScore: 158, flavorNote: 'Fresh-sliced so clean it clings to a vertical plate. Pure poetry dipped in house Shacha.', unlockNight: 3 },
    { id: 'tender_beef', category: 'marbled_meat', name: 'Velvet Egg-White Beef', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 9.2, toleranceSec: 1.6, slipperiness: 0.25, baseScore: 142, flavorNote: 'Massaged with silky egg white so every slice stays cloud-soft even in a wild clash.', unlockNight: 6 },
    { id: 'spicy_beef', category: 'marbled_meat', name: 'Twin-Chili Fiery Beef', spriteKey: 'spicy_beef', cookedSpriteKey: 'spicy_beef', idealSec: 9.6, toleranceSec: 1.5, slipperiness: 0.20, baseScore: 165, flavorNote: 'Blanketed in crushed roasted chilies. Only bold chopstick brawlers dare steal this slice.', unlockNight: 10 },
    { id: 'luncheon_meat', category: 'marbled_meat', name: 'Thick-Cut Luncheon Ham', spriteKey: 'beef_crispy', cookedSpriteKey: 'beef_crispy', idealSec: 12.5, toleranceSec: 2.5, slipperiness: 0.12, baseScore: 120, flavorNote: 'Hearty savory cubes studded with pork chunks that soak up bubbling broth like warm comfort.', unlockNight: 5 },
    { id: 'blade_beef', category: 'marbled_meat', name: 'Crisp-Vein Chuck Blade', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 7.6, toleranceSec: 1.1, slipperiness: 0.20, baseScore: 160, flavorNote: 'A delicate center tendon adds gentle snap to rich juicy beef that connoisseurs spot immediately.', unlockNight: 19 },
    { id: 'lamb_roll', category: 'marbled_meat', name: 'Steppe Crispy-Bone Lamb', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 7.9, toleranceSec: 1.3, slipperiness: 0.18, baseScore: 148, flavorNote: 'Crescent cartilage ribbons melt sweetly inside Northeast Pickled-Cabbage Brass broth.', unlockNight: 24 },
    { id: 'beef_tongue', category: 'marbled_meat', name: 'Prime Snowflake Tongue', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 7.0, toleranceSec: 1.0, slipperiness: 0.26, baseScore: 178, flavorNote: 'Rosy, springy, and melt-in-the-mouth at seven seconds flat. Watch your rival\'s eyes lock on.', unlockNight: 42 },
    { id: 'black_chicken_roll', category: 'marbled_meat', name: 'Silky Silkie Chicken Roll', spriteKey: 'beef_raw', cookedSpriteKey: 'beef_crispy', idealSec: 8.8, toleranceSec: 1.5, slipperiness: 0.22, baseScore: 152, flavorNote: 'Delicate savory curls that double in sweetness inside Cantonese Golden Maw broth.', unlockNight: 31 },
    { id: 'crispy_mini_sausage', category: 'marbled_meat', name: 'Crispy Split Sausage', spriteKey: 'beef_crispy', cookedSpriteKey: 'beef_crispy', idealSec: 13.0, toleranceSec: 2.4, slipperiness: 0.34, baseScore: 136, flavorNote: 'Cross-cut ends bloom into four crispy petals that pop with smoky juice.', unlockNight: 14 },

    // Category 3: bouncy_balls (9)
    { id: 'shrimp_paste', category: 'bouncy_balls', name: 'Hand-Beaten Shrimp Paste', spriteKey: 'shrimp_paste', cookedSpriteKey: 'shrimp_paste', idealSec: 12.0, toleranceSec: 2.0, slipperiness: 0.36, baseScore: 152, flavorNote: 'Packed with whole sweet prawn chunks; lifts up blush-pink and wildly springy when ready.', unlockNight: 1 },
    { id: 'juicy_beef_ball', category: 'bouncy_balls', name: 'Juicy Pounded Beef Ball', spriteKey: 'beef_ball', cookedSpriteKey: 'beef_ball', idealSec: 15.0, toleranceSec: 2.5, slipperiness: 0.62, baseScore: 160, flavorNote: 'So bouncy it could rally across the table if your chopsticks squeeze too hard!', unlockNight: 3 },
    { id: 'fish_roe_bun', category: 'bouncy_balls', name: 'Golden Fish-Roe Dumpling', spriteKey: 'beef_ball', cookedSpriteKey: 'beef_ball', idealSec: 13.5, toleranceSec: 2.2, slipperiness: 0.56, baseScore: 155, flavorNote: 'Bite through tender surimi skin to unleash a crackling pop of golden tobiko pearls.', unlockNight: 8 },
    { id: 'cheese_rice_cake', category: 'bouncy_balls', name: 'Molten Cheese Rice Cake', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 11.5, toleranceSec: 1.9, slipperiness: 0.45, baseScore: 148, flavorNote: 'Chewy mochi pillows hiding molten cheddar that stretches half a yard when pulled warm.', unlockNight: 13 },
    { id: 'crab_stick', category: 'bouncy_balls', name: 'Velvet Snow Crab Stick', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 9.5, toleranceSec: 1.7, slipperiness: 0.30, baseScore: 132, flavorNote: 'Feathers into sweet ribbons that drink up zesty Tom Yum and golden broth alike.', unlockNight: 9 },
    { id: 'cartilage_meatball', category: 'bouncy_balls', name: 'Crunchy Cartilage Ball', spriteKey: 'beef_ball', cookedSpriteKey: 'beef_ball', idealSec: 14.5, toleranceSec: 2.4, slipperiness: 0.58, baseScore: 150, flavorNote: 'Savory pork meatballs speckled with playful crunch in every single bite.', unlockNight: 21 },
    { id: 'shrimp_wonton', category: 'bouncy_balls', name: 'Fresh Prawn Wonton', spriteKey: 'shrimp_paste', cookedSpriteKey: 'shrimp_paste', idealSec: 11.0, toleranceSec: 1.6, slipperiness: 0.44, baseScore: 162, flavorNote: 'Gossamer wrappers cradling whole snapping prawns. Lift gently so the silk tail stays intact.', unlockNight: 35 },
    { id: 'cuttlefish_ball', category: 'bouncy_balls', name: 'Pounded Cuttlefish Ball', spriteKey: 'beef_ball', cookedSpriteKey: 'beef_ball', idealSec: 14.0, toleranceSec: 2.3, slipperiness: 0.60, baseScore: 164, flavorNote: 'Snowy, springy, studded with diced squid, and notoriously slippery under pressure.', unlockNight: 48 },
    { id: 'salted_yolk_shrimp', category: 'bouncy_balls', name: 'Lava Salted-Yolk Prawn Ball', spriteKey: 'shrimp_paste', cookedSpriteKey: 'shrimp_paste', idealSec: 13.0, toleranceSec: 1.8, slipperiness: 0.50, baseScore: 180, flavorNote: 'Sweet shrimp paste hiding molten sandy duck yolk that bursts golden richness on impact.', unlockNight: 62 },

    // Category 4: simmer_veggies (12)
    { id: 'lotus_root', category: 'simmer_veggies', name: 'Nine-Hole Crispy Lotus', spriteKey: 'lotus_root', cookedSpriteKey: 'lotus_root', idealSec: 14.0, toleranceSec: 2.6, slipperiness: 0.14, baseScore: 125, flavorNote: 'Sweet corner-simmered crunch, and the unforgettable centerpiece of Night 10 kindness.', unlockNight: 1 },
    { id: 'sweet_corn', category: 'simmer_veggies', name: 'Honey-Pop Sweet Corn', spriteKey: 'corn', cookedSpriteKey: 'corn', idealSec: 18.0, toleranceSec: 3.4, slipperiness: 0.22, baseScore: 130, flavorNote: 'Sweetens the entire pot as it simmers slowly in the corner, bursting like sunshine.', unlockNight: 1 },
    { id: 'enoki_mushroom', category: 'simmer_veggies', name: 'Broth-Soaked Enoki', spriteKey: 'enoki', cookedSpriteKey: 'enoki', idealSec: 10.5, toleranceSec: 2.0, slipperiness: 0.32, baseScore: 122, flavorNote: 'Nature\'s chili-oil sponge: one big snowy bundle carries half the pot flavor to your bowl.', unlockNight: 2 },
    { id: 'frozen_tofu', category: 'simmer_veggies', name: 'Honeycomb Frozen Tofu', spriteKey: 'tofu', cookedSpriteKey: 'tofu', idealSec: 16.5, toleranceSec: 3.0, slipperiness: 0.15, baseScore: 134, flavorNote: 'Blow three times before biting! Every tiny honeycomb pocket brims with molten broth.', unlockNight: 4 },
    { id: 'wide_noodle', category: 'simmer_veggies', name: 'Hand-Pulled Glass Noodle', spriteKey: 'noodle', cookedSpriteKey: 'noodle', idealSec: 15.5, toleranceSec: 2.4, slipperiness: 0.78, baseScore: 146, flavorNote: 'The ultimate slippery escape artist of hotpot. Landing this cleanly proves elite chopstick skill.', unlockNight: 6 },
    { id: 'tofu_roll', category: 'simmer_veggies', name: 'Three-Second Ring Roll', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 5.2, toleranceSec: 0.85, slipperiness: 0.16, baseScore: 150, flavorNote: 'Golden fried bean-curd curls! Pull at the exact split-second where crisp shell meets silky soup.', unlockNight: 8 },
    { id: 'bamboo_shoot', category: 'simmer_veggies', name: 'Highland Bamboo Shoots', spriteKey: 'lotus_root', cookedSpriteKey: 'lotus_root', idealSec: 13.5, toleranceSec: 2.4, slipperiness: 0.24, baseScore: 132, flavorNote: 'Woodsy, crisp mountain slices that cut right through rich chili heat.', unlockNight: 15 },
    { id: 'potato_slice', category: 'simmer_veggies', name: 'Velvet Thick Potato', spriteKey: 'lotus_root', cookedSpriteKey: 'lotus_root', idealSec: 17.0, toleranceSec: 2.8, slipperiness: 0.20, baseScore: 128, flavorNote: 'Team crunchy potato or team creamy mash? Either way, coat the rim in red oil!', unlockNight: 12 },
    { id: 'tribute_veggie', category: 'simmer_veggies', name: 'Loud-Snap Tribute Stem', spriteKey: 'enoki', cookedSpriteKey: 'enoki', idealSec: 10.0, toleranceSec: 1.8, slipperiness: 0.28, baseScore: 144, flavorNote: 'Every crunchy bite echoes across the wooden booth like midnight ASMR.', unlockNight: 22 },
    { id: 'fresh_duck_blood', category: 'simmer_veggies', name: 'Silky Cold-Pot Duck Curd', spriteKey: 'duck_blood', cookedSpriteKey: 'duck_blood', idealSec: 16.0, toleranceSec: 2.6, slipperiness: 0.52, baseScore: 156, flavorNote: 'Tender as custard; squeeze too hard and it breaks, cradle it gently and it melts.', unlockNight: 29 },
    { id: 'lettuce_leaf', category: 'simmer_veggies', name: 'Crisp Emerald Lettuce', spriteKey: 'lettuce', cookedSpriteKey: 'lettuce', idealSec: 6.5, toleranceSec: 1.2, slipperiness: 0.22, baseScore: 118, flavorNote: 'A quick dunk refreshes the palate between fiery rounds of tripe and beef.', unlockNight: 17 },
    { id: 'bamboo_fungus', category: 'simmer_veggies', name: 'Lace-Veil Bamboo Fungus', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 11.5, toleranceSec: 2.0, slipperiness: 0.26, baseScore: 168, flavorNote: 'Delicate snow-lace veils that drink up golden chicken broth with forest sweetness.', unlockNight: 45 },

    // Category 5: midnight_specials (7)
    { id: 'imperial_iced_tripe', category: 'midnight_specials', name: 'Imperial Iced King Tripe', spriteKey: 'tripe_raw', cookedSpriteKey: 'tripe_crispy', idealSec: 7.0, toleranceSec: 0.85, slipperiness: 0.28, baseScore: 240, flavorNote: 'Palm-sized crown tripe served over crushed ice. The moment it hits the table, sparks fly!', unlockNight: 20 },
    { id: 'crispy_pork_strips', category: 'midnight_specials', name: 'Peppercorn Crispy Pork', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 6.0, toleranceSec: 1.1, slipperiness: 0.14, baseScore: 210, flavorNote: 'Crunchy straight off the plate, or dipped three seconds in red oil for pure midnight bliss.', unlockNight: 15 },
    { id: 'snow_osmanthus_ciba', category: 'midnight_specials', name: 'Snow-Night Osmanthus Ciba', spriteKey: 'ciba', cookedSpriteKey: 'ciba', idealSec: 5.5, toleranceSec: 1.2, slipperiness: 0.24, baseScore: 205, flavorNote: 'Warm brown-sugar rice cakes dusted in roasted soy and osmanthus blossoms to mend tired hearts.', unlockNight: 30 },
    { id: 'hidden_garlic_king', category: 'midnight_specials', name: 'Hidden Purple Garlic King', spriteKey: 'garlic_stink', cookedSpriteKey: 'garlic_stink', idealSec: 14.0, toleranceSec: 3.0, slipperiness: 0.40, baseScore: 190, flavorNote: 'A legendary clove fished from the depths: comforting to veterans, pure comedy in a rival\'s bowl!', unlockNight: 40 },
    { id: 'lny_reunion_pouch', category: 'midnight_specials', name: 'Spring Reunion Gold Pouch', spriteKey: 'tofu_roll', cookedSpriteKey: 'tofu_roll', idealSec: 12.0, toleranceSec: 2.2, slipperiness: 0.30, baseScore: 250, flavorNote: 'Tofu-skin fortune pouch tied with scallion and stuffed with prawn, pork, and sweet corn.', unlockNight: 60 },
    { id: 'midnight_ice_jelly', category: 'midnight_specials', name: 'Midnight Brown-Sugar Jelly', spriteKey: 'plum_cup', cookedSpriteKey: 'plum_cup', idealSec: 5.0, toleranceSec: 1.4, slipperiness: 0.48, baseScore: 215, flavorNote: 'Cool brown-sugar jelly topped with hawthorn flakes: fire-and-ice magic beside boiling red broth.', unlockNight: 75 },
    { id: 'aged_plum_jelly', category: 'midnight_specials', name: 'Ten-Year Tangerine Plum Jelly', spriteKey: 'plum_cup', cookedSpriteKey: 'plum_cup', idealSec: 5.5, toleranceSec: 1.3, slipperiness: 0.42, baseScore: 230, flavorNote: 'Old Zhou\'s prized cellar recipe brewed with aged tangerine peel, reserved for true late-night friends.', unlockNight: 90 }
  ];

  var RIVALS = [
    {
      id: 1,
      rankTitle: 'Bronze Intern',
      name: 'Lin',
      badge: 'Off Overtime',
      avatarMood: 'shy_hungry',
      portraitKey: 'rival_intern',
      aiStyle: 'cautious_learner',
      favoredFood: 'marbled_beef',
      introLine: 'Leave me one slice! Eight slide decks tonight - I need hot marbled beef!',
      stealTaunt: 'Practiced picking marbles all week! That beef is mine!',
      robbedLine: 'Wait! I counted to seven and you already snatched it!',
      clashLine: 'Do not let go! This is overtime dinner honor!',
      defeatLine: 'Lightning chopsticks! Fine, I will stick to corner potatoes.',
      winLine: 'Yes! Won a crispy beef slice - tomorrow is looking bright!',
      rewardCoins: 180
    },
    {
      id: 2,
      rankTitle: 'Corner Lurker',
      name: 'Zhe',
      badge: 'Vault Hoarder',
      avatarMood: 'sly_grin',
      portraitKey: 'rival_smug',
      aiStyle: 'corner_hoarder',
      favoredFood: 'frozen_tofu',
      introLine: 'Center is too noisy. Real pros quietly fatten tofu in the corner vault.',
      stealTaunt: 'Eyes glued to the center? I just took your corner lotus!',
      robbedLine: 'How did you spot my secret tofu under that chili oil?!',
      clashLine: 'I guarded that corner fifteen seconds - hands off!',
      defeatLine: 'Respect. You even scooped my submerged glass noodles clean.',
      winLine: 'Slow-simmer patience always wins the warm broth.',
      rewardCoins: 200
    },
    {
      id: 3,
      rankTitle: 'Sesame Preacher',
      name: 'Big Jing',
      badge: 'Sesame Loyal',
      avatarMood: 'proud_jovial',
      portraitKey: 'rival_smug',
      aiStyle: 'meat_rusher',
      favoredFood: 'lamb_roll',
      introLine: 'Fair warning: every lamb roll here belongs to Team Sesame Paste!',
      stealTaunt: 'Thick sesame paste clinging to lamb - pure winter gold!',
      robbedLine: 'Whoa! Your wrist moves faster than a Beijing butcher!',
      clashLine: 'The Sesame Paste banner never falls! Let go!',
      defeatLine: 'Oil-bowl speed earned my respect. Rematch on brass charcoal!',
      winLine: 'Ha! Thick sesame paste rules the winter table!',
      rewardCoins: 220
    },
    {
      id: 4,
      rankTitle: 'Office Banquet Raider',
      name: 'Old Wang',
      badge: 'Plate Sweeper',
      avatarMood: 'smug_loud',
      portraitKey: 'rival_smug',
      aiStyle: 'center_brawler',
      favoredFood: 'fresh_tripe',
      introLine: 'Do not be shy! Let Old Wang taste-test this whole plate of tripe!',
      stealTaunt: 'Right at 7-Second Crunch! Old Wang claims first bite!',
      robbedLine: 'Who snuck mushy boiled garlic into my oil bowl?! Ruthless!',
      clashLine: 'Ten years of office hotpots and I never lose a clash!',
      defeatLine: 'Alright, you own this table. Let me pour your iced plum tea!',
      winLine: 'Ha! Experience wins again - not a scrap left!',
      rewardCoins: 245
    },
    {
      id: 5,
      rankTitle: 'Sneaky Gym Foodie',
      name: 'Tang',
      badge: 'Just One Bite',
      avatarMood: 'playful_sneaky',
      portraitKey: 'rival_spicy',
      aiStyle: 'agile_sniper',
      favoredFood: 'shrimp_paste',
      introLine: 'Watching carbs - just one shrimp paste and one tripe... okay three!',
      stealTaunt: 'Pure protein bite! Totally counts as post-workout fuel!',
      robbedLine: 'Aww, that was the one snack my coach approved tonight!',
      clashLine: 'Tiny hands, heavy deadlifts! Can your wrist hold up?',
      defeatLine: 'Fine! Two extra miles tomorrow - you win this round!',
      winLine: 'Hehe, cleanest bouncy shrimp paste on the table!',
      rewardCoins: 265
    },
    {
      id: 6,
      rankTitle: 'Night-Market Vlogger',
      name: 'Lens',
      badge: 'Camera Eats First',
      avatarMood: 'dramatic_flash',
      portraitKey: 'rival_intern',
      aiStyle: 'timing_perfectionist',
      favoredFood: 'goose_intestine',
      introLine: 'Freeze! Let me grab a steam close-up before we clash chopsticks!',
      stealTaunt: 'Golden curl caught in 4K! That hero shot is mine!',
      robbedLine: 'My thumbnail cut! You just ate my viral cover shot!',
      clashLine: 'Camera is rolling - I cannot lose a clash on stream!',
      defeatLine: 'Unreal timing! Can I film your 7-Second Crunch in slow-mo?',
      winLine: 'And wrap! Tonight\'s midnight food clip is trending!',
      rewardCoins: 290
    },
    {
      id: 7,
      rankTitle: 'Slick Noodle Phantom',
      name: 'Slick',
      badge: 'Zero-Grip Pro',
      avatarMood: 'cool_trickster',
      portraitKey: 'rival_smug',
      aiStyle: 'slippery_specialist',
      favoredFood: 'wide_noodle',
      introLine: 'Flat cuts are easy. Real pros snatch oiled glass noodles in one second.',
      stealTaunt: 'Feather touch - bouncy beef ball straight into my bowl!',
      robbedLine: 'Wait, how did my glass noodle curve into your ladle?!',
      clashLine: 'Slippery food rewards finesse. See whose tips slip first!',
      defeatLine: 'Steady as steel. Are tiny suction cups on your bamboo?',
      winLine: 'Nothing too slick for calm wrists. Next boil!',
      rewardCoins: 315
    },
    {
      id: 8,
      rankTitle: 'Stopwatch Beef Purist',
      name: 'Brother Chao',
      badge: '7.4s Exact',
      avatarMood: 'focused_pro',
      portraitKey: 'rival_master',
      aiStyle: 'precision_timer',
      favoredFood: 'handcut_diaolong',
      introLine: 'Ribeye past eight seconds is a crime. Shacha ready - show your timing.',
      stealTaunt: '7.4 seconds exact! I just rescued that tender ribeye!',
      robbedLine: 'What?! You lifted two tenths before my count ended!',
      clashLine: 'Let go before we ruin this prime cut in the boil!',
      defeatLine: 'Sharp instinct for heat. Share half my house-toasted Shacha.',
      winLine: 'Blush-pink, juicy, exact. That honors fine beef.',
      rewardCoins: 340
    },
    {
      id: 9,
      rankTitle: '9-Grid Ladle Auntie',
      name: 'Auntie Mei',
      badge: 'Clean Sweep',
      avatarMood: 'fierce_cheerful',
      portraitKey: 'rival_auntie',
      aiStyle: 'ladle_sweeper',
      favoredFood: 'lotus_root',
      introLine: 'Eyes off your phone, kiddo! Auntie\'s brass ladle is sweeping the pot!',
      stealTaunt: 'Eat up! Auntie will just scoop this half into her bowl!',
      robbedLine: 'Cheeky kid! Splashing iced plum into Auntie\'s corner?',
      clashLine: 'Thirty years winning market bargains - bamboo scares me?',
      defeatLine: 'Great hands! Healthy appetite is gold - next plate is on Auntie!',
      winLine: 'Pot swept spotless, zero waste! Auntie approves!',
      rewardCoins: 370
    },
    {
      id: 10,
      rankTitle: 'Chongqing Chili Heiress',
      name: 'Miss Jiao',
      badge: 'Dry-Dip Ace',
      avatarMood: 'fiery_bold',
      portraitKey: 'rival_spicy',
      aiStyle: 'chili_aggressor',
      favoredFood: 'spicy_beef',
      introLine: 'Mild broth insults copper! Dare duel me in the roaring center cell?',
      stealTaunt: 'Rolled in dry chili crunch! That fiery beef hits like lightning!',
      robbedLine: 'Ooh, brave enough to snatch from Miss Jiao? I like it!',
      clashLine: 'Crank the heat! See whose hand shakes first!',
      defeatLine: 'Brilliant! Your rhythm fits Chongqing\'s finest first-pot tallow!',
      winLine: 'Build your spice grit and face my dry-chili storm again!',
      rewardCoins: 400
    },
    {
      id: 11,
      rankTitle: 'Alley Hearth Keeper',
      name: 'Uncle Zhou',
      badge: 'Owner Test',
      avatarMood: 'warm_master',
      portraitKey: 'rival_master',
      aiStyle: 'adaptive_master',
      favoredFood: 'imperial_iced_tripe',
      introLine: 'Twenty years over this fire. Sit across and show what you learned.',
      stealTaunt: 'Right past 7-Second Crunch: Old Zhou claims King Tripe!',
      robbedLine: 'Sharp eyes, kid! You read my wrist before I moved!',
      clashLine: 'Stay calm, breathe, and hear the bubbles speak!',
      defeatLine: 'With you tending the pot, Old Zhou can finally sip jasmine tea.',
      winLine: 'Just a hair hasty. One more pot till dawn, kid.',
      rewardCoins: 430
    },
    {
      id: 12,
      rankTitle: 'Chongqing Chopstick Grandmaster',
      name: 'Elder Jiang',
      badge: 'Living Legend',
      avatarMood: 'legendary_calm',
      portraitKey: 'rival_master',
      aiStyle: 'grandmaster_allround',
      favoredFood: 'imperial_iced_tripe',
      introLine: 'Snow drapes the river. Word says a new Grandmaster tends this alley?',
      stealTaunt: 'Before shadows fell, tripe met sesame oil. Catch that?',
      robbedLine: 'Splendid! A corner feint to bait me, then a crisp lift!',
      clashLine: 'Vibrant spirit! Let our chopsticks sing over crimson!',
      defeatLine: 'Fierce in clashes, kind to strangers. The Grandmaster title is yours!',
      winLine: 'Victory rests on half a beat. Broth stays hot anytime.',
      rewardCoins: 450
    }
  ];

  var DECORS = [
    { id: 'warm_paper_lantern', category: 'lighting', name: 'Amber Hand-Painted Lantern', unlockNight: 1, cost: 280, moodBonus: 2, tipBonusPct: 2, desc: 'The first golden glow welcoming travelers through winter snow.', festiveTag: 'evergreen' },
    { id: 'vintage_menu_board', category: 'wall', name: 'Chalkboard Midnight Specials', unlockNight: 3, cost: 360, moodBonus: 3, tipBonusPct: 3, desc: 'Hand-lettered wooden menu with Old Zhou\'s daily chalk notes on the back.', festiveTag: 'evergreen' },
    { id: 'brass_teapot_set', category: 'table', name: 'Antique Brass Jasmine Kettle', unlockNight: 6, cost: 480, moodBonus: 3, tipBonusPct: 4, desc: 'Fragrant hot tea warms chilly hands while the tallow comes to a boil.', festiveTag: 'evergreen' },
    { id: 'chili_garland', category: 'wall', name: 'Crimson Lantern Chili Strings', unlockNight: 9, cost: 580, moodBonus: 4, tipBonusPct: 4, desc: 'Glossy dried Shizhu chilies strung along timber beams promise authentic heat.', festiveTag: 'evergreen' },
    { id: 'plum_glass_jar', category: 'table', name: 'Frosty Sour-Plum Dispenser', unlockNight: 13, cost: 720, moodBonus: 5, tipBonusPct: 5, desc: 'Amber iced plum tea bobbing with osmanthus blossoms, free refills all night.', festiveTag: 'evergreen' },
    { id: 'snow_window_curtain', category: 'window', name: 'Indigo Linen Door Noren', unlockNight: 17, cost: 860, moodBonus: 5, tipBonusPct: 5, desc: 'Blocks freezing alley drafts with a stitched steaming copper pot emblem.', festiveTag: 'winter' },
    { id: 'porcelain_sauce_bar', category: 'table', name: 'Blue-Porcelain 12-Sauce Bar', unlockNight: 21, cost: 1050, moodBonus: 6, tipBonusPct: 6, desc: 'Garlic, sesame paste, Shacha, cilantro, and chili flakes lined up for every faction.', festiveTag: 'evergreen' },
    { id: 'cassette_radio', category: 'wall', name: 'Walnut Retro Vinyl Radio', unlockNight: 26, cost: 1200, moodBonus: 7, tipBonusPct: 6, desc: 'Plays soft nineties acoustic ballads as snow taps quietly against the glass.', festiveTag: 'evergreen' },
    { id: 'wooden_cat_bed', category: 'corner', name: 'Hearthside Tabby Cat Cushion', unlockNight: 31, cost: 1350, moodBonus: 8, tipBonusPct: 7, desc: 'Chubby alley tabby Pepper naps beside the heater and cheers up every diner.', festiveTag: 'evergreen' },
    { id: 'copper_vent_hood', category: 'lighting', name: 'Hammered Copper Steam Hood', unlockNight: 37, cost: 1500, moodBonus: 8, tipBonusPct: 7, desc: 'Polished sunset-copper canopy lifts curls of steam without fogging glasses.', festiveTag: 'evergreen' },
    { id: 'calligraphy_scroll', category: 'wall', name: 'Simmering Life Ink Scroll', unlockNight: 43, cost: 1650, moodBonus: 9, tipBonusPct: 8, desc: 'Brushed by a retired schoolteacher after a healing winter meal.', festiveTag: 'evergreen' },
    { id: 'ceramic_lucky_cat', category: 'counter', name: 'Tripe-Holding Ceramic Cat', unlockNight: 49, cost: 1800, moodBonus: 9, tipBonusPct: 8, desc: 'A plump smiling porcelain cat waving bamboo chopsticks at every guest.', festiveTag: 'evergreen' },
    { id: 'bamboo_screen', category: 'corner', name: 'Carved Bamboo Privacy Screen', unlockNight: 55, cost: 1950, moodBonus: 10, tipBonusPct: 9, desc: 'Offers a quiet amber alcove for anyone needing a gentle pause before eating.', festiveTag: 'evergreen' },
    { id: 'ice_jelly_cart', category: 'counter', name: 'Brown-Sugar Ice Jelly Cart', unlockNight: 61, cost: 2100, moodBonus: 11, tipBonusPct: 9, desc: 'Rose syrup, hawthorn flakes, and mini rice pearls sparkle under glass.', festiveTag: 'evergreen' },
    { id: 'snow_pine_bonsai', category: 'window', name: 'Snow-Dusted Pine Bonsai', unlockNight: 67, cost: 2250, moodBonus: 11, tipBonusPct: 10, desc: 'Evergreen needles framed against midnight snowfall turn the window into living art.', festiveTag: 'winter' },
    { id: 'photo_memory_wall', category: 'wall', name: 'Polaroid Smiles Memory Wall', unlockNight: 73, cost: 2450, moodBonus: 12, tipBonusPct: 11, desc: 'Pinned snapshots of clinking bowls across a hundred nights, each signed with thanks.', festiveTag: 'evergreen' },
    { id: 'stained_glass_lamp', category: 'lighting', name: 'Begonia Stained-Glass Pendant', unlockNight: 79, cost: 2700, moodBonus: 13, tipBonusPct: 12, desc: 'Amber and ruby glass paints golden edges across every simmering slice of beef.', festiveTag: 'evergreen' },
    { id: 'brass_bell_door', category: 'window', name: 'Winter Wind Brass Doorbell', unlockNight: 85, cost: 2950, moodBonus: 14, tipBonusPct: 12, desc: 'Every crisp chime announces another night traveler safely out of the cold.', festiveTag: 'evergreen' },
    { id: 'grand_mural_frame', category: 'wall', name: 'Walnut Reunion Mural Frame', unlockNight: 92, cost: 3400, moodBonus: 16, tipBonusPct: 14, desc: 'A full-wall walnut frame waiting to illuminate all ten Night-100 Reunion Mural tiles.', festiveTag: 'evergreen' },
    { id: 'lny_reunion_pot', category: 'pot_skin', name: 'Spring Festival Reunion Copper Pot', unlockNight: 60, cost: 5200, moodBonus: 25, tipBonusPct: 18, desc: 'Hand-chased auspicious clouds and festive crimson brass handles: built for joyful Lunar New Year gatherings around roaring warmth!', festiveTag: 'lunar_new_year' }
  ];

  var DAILY_MODIFIERS = [
    { id: 'dm_center_inferno', name: 'Roaring Center Day', badge: '2.0x Fire', ruleDesc: 'Center Clash cell surges to 2.0x heat with +30% Golden Crunch points. Lift fast or burn!', paramKey: 'centerHeat', paramVal: 2.0, banter: 'Old Zhou tossed two extra fruitwood logs under the center tonight!' },
    { id: 'dm_tripe_carnival', name: 'Crispy Tripe Carnival', badge: '2x Offal', ruleDesc: 'Crispy tripe and omasum spawn twice as often and score +25% extra Crave.', paramKey: 'offalWeight', paramVal: 2.0, banter: 'Fresh morning-market tripe just landed. Nobody leaves hungry!' },
    { id: 'dm_slippery_storm', name: 'Slick Noodle Gauntlet', badge: 'Grip Test', ruleDesc: 'All ingredients gain +25% slipperiness, rewarding +40% finesse bonus on clean catches.', paramKey: 'slipMod', paramVal: 1.25, banter: 'Every glass noodle and beef ball feels oiled tonight. Steady wrists!' },
    { id: 'dm_garlic_chaos', name: 'Flying Garlic Night', badge: '-35% Skill CD', ruleDesc: 'All four table pranks cool down 35% faster for nonstop sabotage comedy!', paramKey: 'skillCdMult', paramVal: 0.65, banter: 'Three soggy garlic cloves in one bowl? Call it table destiny!' },
    { id: 'dm_corner_gold', name: 'Corner Vault Heist', badge: 'Corner +45%', ruleDesc: 'Corner Hideout harvests pay +45% Crave, but rivals sweep corners more aggressively.', paramKey: 'cornerScoreMult', paramVal: 1.45, banter: 'Hiding lotus root in the corner? Watch out for rival brass ladles!' },
    { id: 'dm_oil_vs_sesame', name: 'Sauce Faction Clash', badge: '2x Faction', ruleDesc: 'All four dipping sauce faction passives double and stamp an elite crest on posters.', paramKey: 'sauceBuffMult', paramVal: 2.0, banter: 'Forget polite talk: settle the Oil vs. Sesame debate on the scoreboard!' },
    { id: 'dm_clash_frenzy', name: 'Chopstick Spark Night', badge: '2x Clash', ruleDesc: 'Winning a Chopstick Clash pays +200% bonus Crave and +30 instant Boil Fever.', paramKey: 'clashBonusMult', paramVal: 2.0, banter: 'Whoever blinks during a chopstick clash washes the bowls!' },
    { id: 'dm_fever_express', name: 'Boil Fever Express', badge: '+50% Fever', ruleDesc: 'Boil Fever fills 50% faster, letting skilled chains trigger multiple 2x storms per match.', paramKey: 'feverGainMult', paramVal: 1.5, banter: 'The crimson broth refuses to calm down tonight!' },
    { id: 'dm_golden_gentle', name: 'Velvet Simmer Night', badge: '+30% Window', ruleDesc: 'Golden Crunch timing windows widen by +30% for record-breaking crispy chains.', paramKey: 'windowMult', paramVal: 1.3, banter: 'Gentle snow outside, forgiving golden heat inside.' },
    { id: 'dm_ladle_party', name: 'Brass Ladle Harvest', badge: 'Half Ladle CD', ruleDesc: 'Brass Ladle Scoop cools down 50% faster; scooping 3+ crispy items triggers a jackpot bonus.', paramKey: 'ladleCdMult', paramVal: 0.5, banter: 'No hidden shrimp paste survives a golden ladle sweep!' },
    { id: 'dm_speed_shabu', name: '7-Second Blitz', badge: '1.2x Pace', ruleDesc: 'All nine cells heat 20% faster for rapid-fire reflexes and high-tempo thrills.', paramKey: 'globalHeatMult', paramVal: 1.2, banter: 'Blink twice and your marbled beef is already golden!' },
    { id: 'dm_meat_feast', name: 'All-Meat Banquet', badge: 'Meat Rush', ruleDesc: 'Marbled beef, ribeye, lamb, and beef tongue flood the pot back-to-back.', paramKey: 'meatWeight', paramVal: 2.2, banter: 'Veggies can wait: tonight belongs to snowflake marbling!' },
    { id: 'dm_plum_frost', name: 'Fire & Ice Plum Night', badge: 'Frost Aura', ruleDesc: 'Iced Plum Splash chills neighboring cells for 2 seconds, turning temperature control into art.', paramKey: 'plumBoost', paramVal: 1.5, banter: 'Boiling oil on the left, icy plum mist on the right!' },
    { id: 'dm_warm_lantern', name: 'Golden Lantern Night', badge: '+35% Coins', ruleDesc: 'Earn +35% bonus Coins and extra Warmth cheer on every completed pot.', paramKey: 'coinMult', paramVal: 1.35, banter: 'Under snowy midnight lanterns, there is always an extra pair of chopsticks for you.' }
  ];

  var POSTER_VERDICTS = [
    { tier: 'ZERO', minScore: 0, title: 'Empty Chopsticks', stamp: 'EMPTY', quote: 'The red oil boiled three times while you just inhaled the aroma! Dip in for real!', badgeColor: '#6E7A8A' },
    { tier: 'D', minScore: 1, title: 'Rubber-Cut Rookie', stamp: 'OVERDONE', quote: 'You boiled dinner into sneaker soles. Even your rival quietly slid over a glass of water.', badgeColor: '#8B5A3C' },
    { tier: 'C', minScore: 500, title: 'Corner Nibbler', stamp: 'COZY', quote: 'Camping the corner for sweet corn and potatoes - zero beef stress, zero burned tongues!', badgeColor: '#5B8C5A' },
    { tier: 'B', minScore: 1100, title: 'Beef Vanisher', stamp: 'SNEAKY', quote: '7-Second Crunch unlocked! Touch my marbled beef again and enjoy soggy garlic!', badgeColor: '#3B7EA1' },
    { tier: 'A', minScore: 1900, title: 'Chili-Oil Menace', stamp: 'MENACE', quote: 'Center snipes, corner vaults, and garlic pranks: the chaotic dinner buddy everyone loves!', badgeColor: '#D97B29' },
    { tier: 'S', minScore: 2900, title: '7-Second Crunch Master', stamp: 'MASTER', quote: 'Chopsticks moving like wind and crispness accurate to the heartbeat!', badgeColor: '#C8281B' },
    { tier: 'SS', minScore: 4200, title: '9-Grid Grandmaster', stamp: 'LEGEND', quote: 'Ten blocks smell the chili tallow! One pair of bamboo sticks commands all nine grids!', badgeColor: '#9C5B00' },
    { tier: 'MERCY', minScore: 1, title: 'Midnight Hearth Keeper', stamp: 'WARMTH', quote: 'Fast enough to win the crispiest cuts, kind enough to leave the last warm bite for someone cold.', badgeColor: '#E06D53' }
  ];

  var NIGHT_ACTS = [
    { act: 1, rangeStart: 1, rangeEnd: 10, title: 'Act I · First Snow Fire', seasonMood: 'First snowflakes & glowing amber lanterns', brothFocus: 'sichuan_red', summary: 'Step behind Old Zhou\'s copper 9-grid stove, master 7-Second Crunch timing, and meet the exhausted midnight designer on Night 10.' },
    { act: 2, rangeStart: 11, rangeEnd: 20, title: 'Act II · Dipping Bowl Feuds', seasonMood: 'Deep winter chill, roaring steam', brothFocus: 'canton_gold', summary: 'Oil Bowl and Sesame Paste regulars argue passionately until golden maw chicken broth unites the table.' },
    { act: 3, rangeStart: 21, rangeEnd: 30, title: 'Act III · Travelers in the Blizzard', seasonMood: 'Heavy snowstorm & ringing brass doorbells', brothFocus: 'canton_gold', summary: 'Night-shift nurses and freezing delivery couriers seek shelter, culminating in Night 30\'s warm corner broth.' },
    { act: 4, rangeStart: 31, rangeEnd: 40, title: 'Act IV · Corner Vault Legends', seasonMood: 'Frosted glass & loud table laughter', brothFocus: 'sichuan_red', summary: 'Ladle scoops and soggy garlic pranks go viral across the night market as skilled tricksters visit the alley.' },
    { act: 5, rangeStart: 41, rangeEnd: 50, title: 'Act V · Northern Charcoal Glow', seasonMood: 'Deepest January freeze & crackling embers', brothFocus: 'northeast_brass', summary: 'Long-haul friends bring tangy pickled cabbage and a roaring brass chimney pot that warms homesick dreamers.' },
    { act: 6, rangeStart: 51, rangeEnd: 60, title: 'Act VI · Year-End Hearth', seasonMood: 'Lanterns rising toward Lunar New Year', brothFocus: 'northeast_brass', summary: 'Travelers count down train tickets home while Night 60 unveils the gleaming Spring Festival Reunion Copper Pot.' },
    { act: 7, rangeStart: 61, rangeEnd: 70, title: 'Act VII · Amber Zest Revival', seasonMood: 'Fresh snow & fragrant lemongrass', brothFocus: 'tomyum_amber', summary: 'Returning chef Nan sparks the alley with electric Tom Yum seafood broth and reunited friends.' },
    { act: 8, rangeStart: 71, rangeEnd: 80, title: 'Act VIII · Table of Aces', seasonMood: 'Quiet midnight, sparks flying overhead', brothFocus: 'tomyum_amber', summary: 'Ladle Auntie Mei and Chili Heiress Jiao test every trick in your kit while the Polaroid wall fills with smiles.' },
    { act: 9, rangeStart: 81, rangeEnd: 90, title: 'Act IX · Passing the Lantern', seasonMood: 'Late winter thaw & plum blossoms', brothFocus: 'sichuan_red', summary: 'Uncle Zhou and Elder Jiang test your wrists and heart, proving true mastery blends boldness with mercy.' },
    { act: 10, rangeStart: 91, rangeEnd: 100, title: 'Act X · Night-100 Grand Reunion', seasonMood: 'Clear snowy Eve & fireworks overhead', brothFocus: 'sichuan_red', summary: 'Every friend you kept warm across ninety-nine snowy nights returns through the brass bell door to complete the Grand Reunion Mural.' }
  ];

  // Rotating midnight regulars for all 79 non-milestone nights (10 Acts x 4 guests)
  var ACT_NIGHT_BANTERS = [
    // Act 0 (Nights 1-10): First Snow Fire
    [
      { guestName: 'Ming', guestRole: 'Night-Shift Clerk', portraitKey: 'rival_intern', introLine: 'Just finished restocking shelves - hit me with crispy beef!', finishLine: 'Steam warmed my fingers right up. Ready for the late shift!' },
      { guestName: 'Aunt Lin', guestRole: 'Alley Florist', portraitKey: 'rival_auntie', introLine: 'Packed the last plum blossoms and followed your tallow aroma!', finishLine: 'Steady heat tonight! Fresh blooms for your window tomorrow!' },
      { guestName: 'Chuan', guestRole: 'Acoustic Busker', portraitKey: 'rival_smug', introLine: 'Frozen fingers off the guitar - fire up the center grid!', finishLine: 'Rolling broth beats any metronome. See you next gig!' },
      { guestName: 'Pepper', guestRole: 'Window Tabby Cat', portraitKey: 'rival_spicy', introLine: 'Meow! Uncle Zhou promised a whiff of sizzling marbled beef!', finishLine: 'Purr... nothing beats napping by a bubbling copper stove!' }
    ],
    // Act 1 (Nights 11-20): Dipping Bowl Feuds
    [
      { guestName: 'Old Hu', guestRole: 'Midnight Cabbie', portraitKey: 'rival_smug', introLine: 'Parked outside with sesame paste ready - hands off my lamb!', finishLine: 'Thick sesame perfection! Best way to end a snowy shift!' },
      { guestName: 'Shan', guestRole: 'Coastal Pastry Chef', portraitKey: 'rival_spicy', introLine: 'Brought house Shacha - eyeing your hand-cut ribeye tonight!', finishLine: 'That snap was unreal. Bringing ginger milk pudding next!' },
      { guestName: 'Uncle Joe', guestRole: 'River Night Angler', portraitKey: 'rival_master', introLine: 'Zero fish by the pier, so crispy cuts it is tonight!', finishLine: 'Empty bucket, full belly - totally worth the walk!' },
      { guestName: 'Kui', guestRole: 'Late Illustrator', portraitKey: 'rival_spicy', introLine: 'Ten storyboards down! I need blazing dry chili to wake up!', finishLine: 'Spicy sweat broke my art block! Ideas are flying now!' }
    ],
    // Act 2 (Nights 21-30): Travelers in the Blizzard
    [
      { guestName: 'Uncle Liang', guestRole: 'Snowplow Crew', portraitKey: 'rival_master', introLine: 'Cleared the subway steps - dip me some honeycomb tofu!', finishLine: 'Broth warmed me straight through my winter boots!' },
      { guestName: 'Lulu', guestRole: 'Night Pharmacist', portraitKey: 'rival_spicy', introLine: 'The wind rattled your bell twice before I made it in!', finishLine: 'Crisp sweet lotus hits the spot. Thanks for staying open!' },
      { guestName: 'Feng', guestRole: 'Designated Driver', portraitKey: 'rival_intern', introLine: 'Folded my e-bike by the door - crispy pork strips first!', finishLine: 'Crunchy pork and hot soup - ready for the next ride!' },
      { guestName: 'Aunt Li', guestRole: 'Last-Train Cleaner', portraitKey: 'rival_auntie', introLine: 'Final subway pulled in! Let me try that golden chicken pot!', finishLine: 'Silky golden broth chased the frost right out of my knees!' }
    ],
    // Act 3 (Nights 31-40): Corner Vault Legends
    [
      { guestName: 'Kai', guestRole: 'Comedy Club Fan', portraitKey: 'rival_smug', introLine: 'Heard folks slip soggy garlic in bowls here - count me in!', finishLine: 'Laughed so hard I dropped my sticks! Best show in town!' },
      { guestName: 'Milo', guestRole: 'Midnight Podcaster', portraitKey: 'rival_intern', introLine: 'Recording rolling broth ASMR for tonight\'s show outro!', finishLine: 'That duck intestine crunch is going to make listeners starve!' },
      { guestName: 'Bao', guestRole: 'Esports Coach', portraitKey: 'rival_intern', introLine: 'High-APM player checking in! Hiding tofu in the corners!', finishLine: 'Wait - you ladle-swept my entire corner stash?! Respect!' },
      { guestName: 'Sister Qin', guestRole: 'Alley Tailor', portraitKey: 'rival_auntie', introLine: 'Hemmed three wool coats - craving nine-hole crispy lotus!', finishLine: 'Your timing is cleaner than my finest stitchwork!' }
    ],
    // Act 4 (Nights 41-50): Northern Charcoal Glow
    [
      { guestName: 'Zhuang', guestRole: 'Cold-Storage Mover', portraitKey: 'rival_smug', introLine: 'Straight out of a subzero freezer - stoke that brass flue!', finishLine: 'Pickled cabbage and lamb thawed me back to life!' },
      { guestName: 'Mei-Lin', guestRole: 'Stage Actress', portraitKey: 'rival_spicy', introLine: 'Still in stage makeup - pass me a juicy pounded beef ball!', finishLine: 'Brighter than spotlights: this copper hearth steals the show!' },
      { guestName: 'Yu', guestRole: 'Weather Observer', portraitKey: 'rival_intern', introLine: 'Cold front hit hard - prescribing snowflake beef tongue!', finishLine: 'Seven seconds to melt-in-mouth bliss. What cold snap?' },
      { guestName: 'Grandpa Sun', guestRole: 'Used Book Seller', portraitKey: 'rival_master', introLine: 'Closed my bookstall to borrow a warm corner of tangy broth.', finishLine: 'Crackling charcoal and good banter - timeless comfort.' }
    ],
    // Act 5 (Nights 51-60): Year-End Hearth
    [
      { guestName: 'Wen', guestRole: 'Holiday Commuter', portraitKey: 'rival_spicy', introLine: 'Finally scored a train ticket home! Double marbled beef!', finishLine: 'Full and happy - catching the sunrise express to Mom\'s!' },
      { guestName: 'Master Zheng', guestRole: 'Woodblock Printer', portraitKey: 'rival_master', introLine: 'Carved two hundred Lunar prints - ready for tender beef!', finishLine: 'Festive red boil! Bringing you a fresh door print soon!' },
      { guestName: 'Leo', guestRole: 'Night Baker', portraitKey: 'rival_intern', introLine: 'Smelled sweet frosting all night - I need fiery red oil!', finishLine: 'Salty, spicy heaven! Fresh pretzel rolls on me tomorrow!' },
      { guestName: 'Sister Hua', guestRole: 'Cured-Meat Grocer', portraitKey: 'rival_auntie', introLine: 'Holiday rush wore me out - time for bouncy shrimp paste!', finishLine: 'Snap and sweetness brought my whole spark right back!' }
    ],
    // Act 6 (Nights 61-70): Amber Zest Revival
    [
      { guestName: 'Tai', guestRole: 'Seafood Wharf Buyer', portraitKey: 'rival_smug', introLine: 'Heard Tom Yum hit the stove! Brought fresh prawn paste!', finishLine: 'Lemongrass and lime snap - could eat three pots straight!' },
      { guestName: 'Roxy', guestRole: 'Off-Duty Bartender', portraitKey: 'rival_spicy', introLine: 'Mixed cocktails till two - pour me zesty broth and jelly!', finishLine: 'Fire and ice combo! Crafting you a plum spritz next!' },
      { guestName: 'Zhe-Ming', guestRole: 'Lab Grad Student', portraitKey: 'rival_intern', introLine: 'My experiment finally worked! Molten cheese rice cakes now!', finishLine: 'Stretchy cheese melted every ounce of lab stress away!' },
      { guestName: 'Aunt Wen', guestRole: 'Choir Director', portraitKey: 'rival_auntie', introLine: 'Rehearsed Lunar carols all night - warm amber soup please!', finishLine: 'Voice is bright again, and the table laughs are music!' }
    ],
    // Act 7 (Nights 71-80): Table of Aces
    [
      { guestName: 'Lie', guestRole: 'Sichuan Sous-Chef', portraitKey: 'rival_spicy', introLine: 'Word says aces gather here - test my 7-Second Crunch!', finishLine: 'Humbled! Even my spicy beef got sniped clean!' },
      { guestName: 'Tong', guestRole: 'Street Dance Lead', portraitKey: 'rival_spicy', introLine: 'Three-hour rehearsal done - bring the all-meat rush!', finishLine: 'Landing crispy chains hits harder than a beat drop!' },
      { guestName: 'Uncle Fang', guestRole: 'Rail Inspector', portraitKey: 'rival_master', introLine: 'Back from midnight track checks - craving honey sweet corn.', finishLine: 'Tender cuts and honest broth beat any fancy banquet.' },
      { guestName: 'Noah', guestRole: 'Neon Street Shooter', portraitKey: 'rival_intern', introLine: 'Shot snowy neon all night - now for iced crispy aorta!', finishLine: 'That Polaroid wall is magic. Save a pin for my shot!' }
    ],
    // Act 8 (Nights 81-90): Passing the Lantern
    [
      { guestName: 'Master Tang', guestRole: 'Veteran Tea Judge', portraitKey: 'rival_master', introLine: 'Zhou praised your rhythm - show me your finest first lift!', finishLine: 'Bold yet gentle, like steeping aged mountain oolong!' },
      { guestName: 'Snow', guestRole: 'Pediatric Intern', portraitKey: 'rival_spicy', introLine: 'Long ER shift finally wrapped - lace bamboo fungus please.', finishLine: 'Warm to my toes. Ready to greet the morning ward!' },
      { guestName: 'Leopard', guestRole: 'Hotpot Critic', portraitKey: 'rival_smug', introLine: 'Reviewed a hundred pots - tonight I test your slick cuts!', finishLine: 'Glass noodles caught cleanly! Five stars from this skeptic!' },
      { guestName: 'Aunt Lan', guestRole: 'Retired Teacher', portraitKey: 'rival_auntie', introLine: 'That Simmering Life scroll looks brighter every winter!', finishLine: 'Hot broth and warm hearts - this alley never loses glow.' }
    ],
    // Act 9 (Nights 91-100): Night-100 Grand Reunion
    [
      { guestName: 'Chen-Yu', guestRole: 'Returning Architect', portraitKey: 'rival_smug', introLine: 'Flew home before Eve - first stop is Old Zhou\'s 9-grid!', finishLine: 'Same crimson steam, same warm laughs. Truly home now!' },
      { guestName: 'Ximei', guestRole: 'Lantern Crafter', portraitKey: 'rival_spicy', introLine: 'Finished my fish lanterns - time for Reunion Gold Pouches!', finishLine: 'Lucky prawn pouches bursting sweet - happy New Year!' },
      { guestName: 'Old Mo', guestRole: 'Night Watchman', portraitKey: 'rival_master', introLine: 'Every alley lantern is lit! Pour that tangerine plum jelly!', finishLine: 'Chilled, tangy, comforting - a hundred nights well kept!' },
      { guestName: 'Manman', guestRole: 'New City Arrival', portraitKey: 'rival_intern', introLine: 'First night in a new city - your warm window pulled me in.', finishLine: 'Turns out even a brand-new town saves chopsticks for you!' }
    ]
  ];

  var NIGHT_STORIES = {
    1: {
      night: 1, act: 1, guestName: 'Uncle Zhou', guestRole: 'Alley Hotpot Founder', portraitKey: 'rival_master', orderFood: 'fresh_tripe',
      introLine: 'Snow is falling! Dip fresh tripe in the center for winter\'s first boil!',
      climaxLine: 'Tight red bubbles mean peak heat! Watch Lin lunge for your beef!',
      finishLine: 'Real snap! Tonight we start keeping this lantern lit for 100 nights.',
      mercyChoice: null
    },
    5: {
      night: 5, act: 1, guestName: 'Lin', guestRole: 'First-Year Intern', portraitKey: 'rival_intern', orderFood: 'marbled_beef',
      introLine: 'Boss! Client approved v8 today! Splurging on snowflake marbled beef!',
      climaxLine: 'Even with an 8 AM standup, I am winning this crispy slice!',
      finishLine: 'Spicy sweat and a full heart. Tomorrow feels lighter already!',
      mercyChoice: null
    },
    10: {
      night: 10, act: 1, guestName: 'Lin Wan', guestRole: 'Midnight Designer', portraitKey: 'rival_spicy', orderFood: 'lotus_root',
      introLine: 'My whole pitch was scrapped... just one crispy lotus slice from the corner.',
      climaxLine: 'Rival tips hover near steam as the last lotus turns gold in the corner...',
      finishLine: 'Holding this crisp lotus makes a tough city feel gentler tonight.',
      mercyChoice: {
        triggerHint: 'In the final 18s, leave the crispy corner lotus for Lin Wan (or tap Leave It Warm)',
        foodId: 'lotus_root',
        choiceLabel: 'Leave the last crispy lotus slice for Lin Wan',
        warmReaction: 'Lin Wan smiles through mist: "At 2 AM, someone saved me the crispiest bite."',
        warmthReward: 1,
        muralPiece: 'The young designer smiling with sketchbook and warm lotus under amber lanterns'
      }
    },
    15: {
      night: 15, act: 2, guestName: 'Big Jing', guestRole: 'Sesame Paste Fan', portraitKey: 'rival_smug', orderFood: 'crispy_pork_strips',
      introLine: 'Straight off the train! Crunch two pork strips dry, dunk the rest!',
      climaxLine: 'Sesame paste over chili-dipped pork is north-meets-south genius!',
      finishLine: 'Glorious! Next week I am bringing my Cantonese soup buddy too!',
      mercyChoice: null
    },
    20: {
      night: 20, act: 2, guestName: 'Ah Jie', guestRole: 'Cantonese Apprentice', portraitKey: 'rival_intern', orderFood: 'imperial_iced_tripe',
      introLine: 'Lugged my clay pot across town to try Golden Broth and King Tripe!',
      climaxLine: 'Ah Jie stares at a plump shrimp paste in gold broth, missing Mom\'s soup.',
      finishLine: 'That golden broth hit straight home. Calling Mom first thing tomorrow!',
      mercyChoice: {
        triggerHint: 'Tap Leave It Warm or reserve the plumpest corner shrimp paste for Ah Jie\'s bowl',
        foodId: 'shrimp_paste',
        choiceLabel: 'Ladle the plumpest shrimp paste to Ah Jie\'s bowl',
        warmReaction: 'Ah Jie wipes his sleeve: "Heavy steam in here! Tastes just like home."',
        warmthReward: 1,
        muralPiece: 'The young chef cradling a golden broth bowl while calling home'
      }
    },
    25: {
      night: 25, act: 3, guestName: 'Nurse Su', guestRole: 'ER Night-Shift Nurse', portraitKey: 'rival_auntie', orderFood: 'frozen_tofu',
      introLine: 'Twelve-hour ER shift done - I even count your 7-Second Crunch like a pulse!',
      climaxLine: 'Honeycomb tofu puffed with rich broth wakes frozen fingertips right up!',
      finishLine: 'Seeing your amber window on the walk home gets me through every shift.',
      mercyChoice: null
    },
    30: {
      night: 30, act: 3, guestName: 'Courier Chen', guestRole: 'Blizzard Delivery Rider', portraitKey: 'rival_smug', orderFood: 'snow_osmanthus_ciba',
      introLine: 'Sixty-eight snow deliveries done... anything hot and fast, Boss?',
      climaxLine: 'Sleet taps glass as Chen checks alerts while corner broth stays hot.',
      finishLine: 'Sweet osmanthus Ciba hit the spot! Ready for my last three drops!',
      mercyChoice: {
        triggerHint: 'Keep the corner broth warm and save Snow-Night Osmanthus Ciba for Courier Chen',
        foodId: 'snow_osmanthus_ciba',
        choiceLabel: 'Keep corner broth and warm Ciba for Courier Chen',
        warmReaction: 'Chen bows, snowy helmet off: "Fed everyone all night - now one is mine."',
        warmthReward: 1,
        muralPiece: 'The snow-dusted courier grinning over steaming broth and sweet Ciba'
      }
    },
    35: {
      night: 35, act: 4, guestName: 'Lens', guestRole: 'Midnight Filmmaker', portraitKey: 'rival_intern', orderFood: 'shrimp_wonton',
      introLine: 'Filmed a hundred spots - nothing beats Old Zhou\'s hammered copper!',
      climaxLine: 'Look at that lantern steam! Hey, stop sniping my prawn wonton!',
      finishLine: 'No fancy cuts tonight - just real laughs and clacking chopsticks!',
      mercyChoice: null
    },
    40: {
      night: 40, act: 4, guestName: 'Old Zhao', guestRole: 'Alley Watchmaker', portraitKey: 'rival_master', orderFood: 'hidden_garlic_king',
      introLine: 'I tune Swiss gears daily, yet solo pots at home never keep lively time.',
      climaxLine: 'Old Zhao\'s glasses fog as slick noodles slip twice off his tips.',
      finishLine: 'Your table clashes beat any ticking escapement! Same seat tomorrow!',
      mercyChoice: {
        triggerHint: 'Reserve the corner glass noodle for Old Zhao\'s dipping bowl (or tap Leave It Warm)',
        foodId: 'wide_noodle',
        choiceLabel: 'Serve a tender glass noodle to Old Zhao\'s bowl',
        warmReaction: 'Old Zhao beams: "Steadier hands than my finest Swiss watch springs!"',
        warmthReward: 1,
        muralPiece: 'The gentle watchmaker laughing beneath warm lantern light'
      }
    },
    45: {
      night: 45, act: 5, guestName: 'Big Qiang', guestRole: 'Ice-Road Trucker', portraitKey: 'rival_smug', orderFood: 'lamb_roll',
      introLine: 'Eight hundred icy miles dreaming of Pickled-Cabbage Brass! Stoke it!',
      climaxLine: 'Crispy-bone lamb melts road aches away! Race me for the next dip!',
      finishLine: 'Now that is living! Bringing you sweet frost pears next run south!',
      mercyChoice: null
    },
    50: {
      night: 50, act: 5, guestName: 'Xiao Yu', guestRole: 'Grad-Exam Student', portraitKey: 'rival_spicy', orderFood: 'sweet_corn',
      introLine: 'Missed my mock score by five again. Your lantern led me in.',
      climaxLine: 'Xiao Yu tucks vocab cards under her bowl, nibbling corn in doubt.',
      finishLine: 'Right - sweet corn needs corner simmering. I will keep studying!',
      mercyChoice: {
        triggerHint: 'Save the sweetest slow-simmered corner corn cob for Xiao Yu',
        foodId: 'sweet_corn',
        choiceLabel: 'Slide sweet corner corn & a note to Xiao Yu',
        warmReaction: 'Xiao Yu closes her notes beaming: "Like sweet corn, I just need more simmer!"',
        warmthReward: 1,
        muralPiece: 'The starry-eyed student raising her bowl over closed textbooks'
      }
    },
    55: {
      night: 55, act: 6, guestName: 'Auntie Mei', guestRole: 'Ladle Champion', portraitKey: 'rival_auntie', orderFood: 'lotus_root',
      introLine: 'Folded chive dumplings for late-shift kids! Lending me a corner?',
      climaxLine: 'Hold the tears: crispy lotus still goes to the fastest brass ladle!',
      finishLine: 'Brilliant hands! On New Year\'s Eve, Auntie brings cured sausages!',
      mercyChoice: null
    },
    60: {
      night: 60, act: 6, guestName: 'Zhou & Neighbors', guestRole: 'Reunion Pot Preview', portraitKey: 'rival_master', orderFood: 'lny_reunion_pouch',
      introLine: 'Our Spring Festival Reunion Copper Pot arrived! Boil Gold Pouches!',
      climaxLine: 'One plump Gold Pouch bobs as the shy new apprentice swallows hard.',
      finishLine: 'Copper shining bright - let us invite every neighbor staying for Eve!',
      mercyChoice: {
        triggerHint: 'Offer the first Spring Reunion Gold Pouch to the shy kitchen apprentice',
        foodId: 'lny_reunion_pouch',
        choiceLabel: 'Give the first Reunion Gold Pouch to the apprentice',
        warmReaction: 'The apprentice cups the warm bowl as the whole alley erupts in cheers!',
        warmthReward: 1,
        muralPiece: 'The beaming young apprentice cradling the first golden fortune pouch'
      }
    },
    65: {
      night: 65, act: 7, guestName: 'Chef Nan', guestRole: 'Returning Coastal Chef', portraitKey: 'rival_master', orderFood: 'shrimp_paste',
      introLine: 'Ten years abroad - brought fresh lime to test Tom Yum in 9 grids!',
      climaxLine: 'Electric citrus fills the rafters as prawn paste bounces in amber!',
      finishLine: 'Far as we sail, nothing beats shoulder-to-shoulder chopstick duels.',
      mercyChoice: null
    },
    70: {
      night: 70, act: 7, guestName: 'Tang & Bestie', guestRole: 'Reunited Friends', portraitKey: 'rival_spicy', orderFood: 'cheese_rice_cake',
      introLine: 'Three years of video-call hotpot - tonight we clash for cheese cakes!',
      climaxLine: 'Last stretchy rice cake floats, and both push it to each other\'s bowl.',
      finishLine: 'Promise: every snowy winter, we meet right back at Old Zhou\'s!',
      mercyChoice: {
        triggerHint: 'Guard the corner molten cheese rice cake for the reunited friends to share',
        foodId: 'cheese_rice_cake',
        choiceLabel: 'Protect twin cheese rice cakes for both friends',
        warmReaction: 'Both stretch golden cheese for a snapshot: "Pin this center of the wall!"',
        warmthReward: 1,
        muralPiece: 'Two best friends laughing over long stretchy cheese rice cakes'
      }
    },
    75: {
      night: 75, act: 8, guestName: 'Miss Jiao', guestRole: 'Chongqing Chili Heiress', portraitKey: 'rival_spicy', orderFood: 'midnight_ice_jelly',
      introLine: 'Heard your sticks leave afterimages! Ten cuts, then an ice jelly race!',
      climaxLine: 'Dry Chili Eruption meets cool jelly - fire and ice full throttle!',
      finishLine: 'Real Chongqing soul! Bringing peppercorns on New Year\'s Eve!',
      mercyChoice: null
    },
    80: {
      night: 80, act: 8, guestName: 'Driver Lu', guestRole: 'Retiring Bus Captain', portraitKey: 'rival_master', orderFood: 'beef_tongue',
      introLine: 'Parked Route 304 one last time - retiring tomorrow! Beef tongue please!',
      climaxLine: 'Driver Lu smiles over twenty years of steering-wheel calluses.',
      finishLine: 'Finest retirement feast ever. Tomorrow I sleep right past sunrise!',
      mercyChoice: {
        triggerHint: 'Reserve the corner Golden Snowflake Tongue to toast retiring Driver Lu',
        foodId: 'beef_tongue',
        choiceLabel: 'Toast retiring Driver Lu with Snowflake Tongue',
        warmReaction: 'Lu lifts his cup: "Drove folks home 20 years - tonight you brought me home."',
        warmthReward: 1,
        muralPiece: 'The retiring night-bus captain raising his glass in warm salute'
      }
    },
    85: {
      night: 85, act: 9, guestName: 'Brother Chao', guestRole: 'Beef Craftsman', portraitKey: 'rival_master', orderFood: 'handcut_diaolong',
      introLine: 'Brought my finest ribeye strip. Forget points - listen to the boil.',
      climaxLine: 'At 7.4s exact, both sticks dip in sync and lift twin blush slices!',
      finishLine: 'Meeting a true peer beats ten trophies. Keep my Shacha recipe!',
      mercyChoice: null
    },
    90: {
      night: 90, act: 9, guestName: 'Uncle Zhou', guestRole: 'Alley 9-Grid Founder', portraitKey: 'rival_master', orderFood: 'aged_plum_jelly',
      introLine: 'Nearly a hundred nights. Brought ten-year plum jelly - dine with me.',
      climaxLine: 'Uncle Zhou\'s wrists tremble slightly, yet he slides best cuts to you.',
      finishLine: 'With you here, Old Zhou\'s Alley 9-Grid will never go cold.',
      mercyChoice: {
        triggerHint: 'Reserve the corner plum jelly and crispy tripe for Uncle Zhou\'s own bowl',
        foodId: 'aged_plum_jelly',
        choiceLabel: 'Serve crispy tripe & plum jelly to Uncle Zhou\'s bowl',
        warmReaction: 'Uncle Zhou laughs with bright eyes: "Caring for the old master now! Best pot!"',
        warmthReward: 1,
        muralPiece: 'Uncle Zhou beaming proudly in his flour-dusted white apron'
      }
    },
    95: {
      night: 95, act: 10, guestName: 'Elder Jiang', guestRole: 'Chopstick Grandmaster', portraitKey: 'rival_master', orderFood: 'imperial_iced_tripe',
      introLine: 'Skies clear. One final clash across all nine grids before Night 100!',
      climaxLine: 'Dragon gold meets ebony in seven ringing sparks as the room cheers!',
      finishLine: 'Fierce skill, warmer spirit. Bringing fine tea for Night 100!',
      mercyChoice: null
    },
    100: {
      night: 100, act: 10, guestName: 'All 100-Night Friends', guestRole: 'Grand Reunion Feast', portraitKey: 'rival_auntie', orderFood: 'lny_reunion_pouch',
      introLine: 'Eve snow clears! Lin Wan, Chen, Xiao Yu, Zhao, Lu & Zhou pack every seat!',
      climaxLine: 'The Reunion Copper Pot roars as all cheer for your ceremonial first lift!',
      finishLine: 'Fireworks bloom and the Night-100 Mural glows! Someone always waits here!',
      mercyChoice: {
        triggerHint: 'Raise the ceremonial First Reunion Chopsticks to toast all 100-night friends',
        foodId: 'lny_reunion_pouch',
        choiceLabel: 'Raise the Reunion Toast & Light the Grand Mural!',
        warmReaction: 'Cheers shake the rafters! All ten warmth tiles unite in golden glow!',
        warmthReward: 1,
        muralPiece: 'The glowing centerpiece painting of all friends gathered around the Reunion Copper Pot'
      }
    }
  };

  var MURAL_REUNION = {
    title: 'Night-100 · Midnight 9-Grid Grand Reunion Mural',
    subtitle: 'Every gentle bite you left warm across a hundred snowy nights illuminates a smiling face on the walnut wall.',
    tileLabel: 'Night {n}',
    totalPieces: 10,
    unlockedEndingTitle: 'True Ending · Forever Simmering Together',
    unlockedEndingQuote: 'Winter snow always melts by spring, yet the fragrant steam of nine grids and the friends clinking bowls stay warm forever.'
  };

  var ACHIEVEMENT_TRACKS = [
    { id: 'craft', name: 'Crispy Craft', color: '#F6C453' },
    { id: 'brawl', name: 'Table Brawl', color: '#C8281B' },
    { id: 'collection', name: 'Alley Codex', color: '#D98C36' },
    { id: 'warmth', name: 'Midnight Warmth', color: '#E06D53' },
    { id: 'mastery', name: 'Grandmaster', color: '#7D9B76' }
  ];

  var ACHIEVEMENTS = [
    // Track 1: craft (8)
    { id: 'ach_first_crispy', track: 'craft', iconKey: 'tripe_crispy', title: 'First 7-Second Crunch', condition: 'Lift any ingredient at Crispy or Golden Crunch for the first time', targetKey: 'crispyCount', targetVal: 1, rewardCoins: 100 },
    { id: 'ach_combo_5', track: 'craft', iconKey: 'tripe_crispy', title: 'Rolling Crunch', condition: 'Reach a 5-hit Crispy Chain in a single match', targetKey: 'maxCombo', targetVal: 5, rewardCoins: 140 },
    { id: 'ach_combo_12', track: 'craft', iconKey: 'beef_crispy', title: '9-Grid Metronome', condition: 'Reach a 12-hit Crispy Chain in a single match', targetKey: 'maxCombo', targetVal: 12, rewardCoins: 220 },
    { id: 'ach_gold_50', track: 'craft', iconKey: 'tripe_crispy', title: 'Golden Wrists', condition: 'Land 50 lifetime 7s Golden Crunch lifts', targetKey: 'goldCrispyTotal', targetVal: 50, rewardCoins: 200 },
    { id: 'ach_gold_250', track: 'craft', iconKey: 'chopsticks_gold', title: 'Living Stopwatch', condition: 'Land 250 lifetime 7s Golden Crunch lifts', targetKey: 'goldCrispyTotal', targetVal: 250, rewardCoins: 320 },
    { id: 'ach_slippery_master', track: 'craft', iconKey: 'noodle', title: 'Glass Noodle Tamer', condition: 'Catch 10 high-slip ingredients in a row without dropping once', targetKey: 'slipperyStreak', targetVal: 10, rewardCoins: 220 },
    { id: 'ach_fever_chain', track: 'craft', iconKey: 'chili_bomb', title: 'Double Boil Fever', condition: 'Trigger Boil Fever x2 twice in a single match', targetKey: 'feverInMatch', targetVal: 2, rewardCoins: 180 },
    { id: 'ach_zero_burn', track: 'craft', iconKey: 'lotus_root', title: 'Zero Waste Chef', condition: 'Finish with 1800+ Crave and zero overcooked or burnt items', targetKey: 'cleanHighMatch', targetVal: 1, rewardCoins: 260 },

    // Track 2: brawl (8)
    { id: 'ach_first_clash', track: 'brawl', iconKey: 'chopsticks_rival', title: 'First Spark Clash', condition: 'Win your first Chopstick Clash QTE counter-steal', targetKey: 'clashWins', targetVal: 1, rewardCoins: 120 },
    { id: 'ach_clash_25', track: 'brawl', iconKey: 'chopsticks_rival', title: 'Table Duelist', condition: 'Win 25 lifetime Chopstick Clash QTE battles', targetKey: 'clashWins', targetVal: 25, rewardCoins: 240 },
    { id: 'ach_ladle_triple', track: 'brawl', iconKey: 'ladle_brass', title: 'Triple Ladle Heist', condition: 'Harvest 3 or more crispy items in a single Brass Ladle Scoop', targetKey: 'ladleMaxHaul', targetVal: 3, rewardCoins: 180 },
    { id: 'ach_plum_save', track: 'brawl', iconKey: 'plum_cup', title: 'Ice-Cold Rescue', condition: 'Chill nearly ready food with Iced Plum Splash and lift it crispy 5 times', targetKey: 'plumSaves', targetVal: 5, rewardCoins: 180 },
    { id: 'ach_chili_sneeze', track: 'brawl', iconKey: 'chili_bomb', title: 'Peppercorn Sneeze', condition: 'Stun rivals 15 times with Dry Chili Eruption', targetKey: 'chiliStuns', targetVal: 15, rewardCoins: 200 },
    { id: 'ach_garlic_karma', track: 'brawl', iconKey: 'garlic_stink', title: 'Soggy Garlic Karma', condition: 'Prank or interrupt rivals 10 times with Soggy Garlic Sabotage', targetKey: 'garlicInterrupts', targetVal: 10, rewardCoins: 220 },
    { id: 'ach_center_king', track: 'brawl', iconKey: 'tripe_raw', title: 'Center Boil Monarch', condition: 'Score 8 uncontested crispy lifts in the 1.6x Center cell in one match', targetKey: 'centerStreak', targetVal: 8, rewardCoins: 240 },
    { id: 'ach_pvp_first', track: 'brawl', iconKey: 'chopsticks_player', title: 'Shared Pot Rivalry', condition: 'Complete 1 Live 1v1 or Same-Screen 2P Chopstick Clash match', targetKey: 'pvpMatches', targetVal: 1, rewardCoins: 160 },

    // Track 3: collection (8)
    { id: 'ach_ing_16', track: 'collection', iconKey: 'corn', title: 'Alley Tasting Menu', condition: 'Unlock 16 ingredients in the Codex', targetKey: 'ingredientsUnlocked', targetVal: 16, rewardCoins: 140 },
    { id: 'ach_ing_32', track: 'collection', iconKey: 'shrimp_paste', title: 'Abundant Pantry', condition: 'Unlock 32 ingredients in the Codex', targetKey: 'ingredientsUnlocked', targetVal: 32, rewardCoins: 240 },
    { id: 'ach_ing_48', track: 'collection', iconKey: 'beef_ball', title: 'All Forty-Eight Flavors', condition: 'Complete all 48 collectible ingredients in the Codex', targetKey: 'ingredientsUnlocked', targetVal: 48, rewardCoins: 400 },
    { id: 'ach_broth_all', track: 'collection', iconKey: 'pot_copper_9grid', title: 'Four Regional Broths', condition: 'Unlock all 4 regional hotpot broths', targetKey: 'brothsUnlocked', targetVal: 4, rewardCoins: 300 },
    { id: 'ach_chopstick_all', track: 'collection', iconKey: 'chopsticks_gold', title: 'Eight Legendary Pairs', condition: 'Collect all 8 legendary chopsticks', targetKey: 'chopsticksUnlocked', targetVal: 8, rewardCoins: 360 },
    { id: 'ach_decor_10', track: 'collection', iconKey: 'diner_happy', title: 'Cozy Lantern Booth', condition: 'Collect 10 shop decor pieces', targetKey: 'decorsOwned', targetVal: 10, rewardCoins: 220 },
    { id: 'ach_decor_lny', track: 'collection', iconKey: 'tofu_roll', title: 'Reunion Copper Glow', condition: 'Unlock the Spring Festival Reunion Copper Pot decor', targetKey: 'hasLnyPot', targetVal: 1, rewardCoins: 320 },
    { id: 'ach_sauce_all', track: 'collection', iconKey: 'sauce_oil', title: 'Four-Faction Diplomat', condition: 'Win at least 1 match with each of the 4 dipping sauce factions', targetKey: 'saucesWon', targetVal: 4, rewardCoins: 200 },

    // Track 4: warmth (6)
    { id: 'ach_mercy_n10', track: 'warmth', iconKey: 'lotus_root', title: '2 AM Crispy Lotus', condition: 'Complete the Night 10 Mercy Choice to leave crispy lotus for Lin Wan', targetKey: 'mercyNight10', targetVal: 1, rewardCoins: 180 },
    { id: 'ach_mercy_n30', track: 'warmth', iconKey: 'ciba', title: 'Warmth in the Blizzard', condition: 'Complete the Night 30 Mercy Choice for Courier Chen', targetKey: 'mercyNight30', targetVal: 1, rewardCoins: 220 },
    { id: 'ach_mercy_5', track: 'warmth', iconKey: 'diner_warm', title: 'Alley Lantern Keeper', condition: 'Complete 5 hidden Mercy Warmth Choices across the 100-night story', targetKey: 'mercyCount', targetVal: 5, rewardCoins: 260 },
    { id: 'ach_mercy_all', track: 'warmth', iconKey: 'diner_happy', title: 'Grand Reunion Mural', condition: 'Complete all 10 Mercy Choices to illuminate the Night-100 Grand Reunion Mural', targetKey: 'mercyCount', targetVal: 10, rewardCoins: 450 },
    { id: 'ach_corner_hide', track: 'warmth', iconKey: 'tofu', title: 'Patient Corner Chef', condition: 'Harvest 60 lifetime crispy bites from 0.55x Corner Hideout cells', targetKey: 'cornerCrispyTotal', targetVal: 60, rewardCoins: 180 },
    { id: 'ach_story_half', track: 'warmth', iconKey: 'diner_warm', title: 'Fifty Snowy Nights', condition: 'Reach Night 50 in 100 Midnight Nights Story Mode', targetKey: 'maxNight', targetVal: 50, rewardCoins: 240 },

    // Track 5: mastery (6)
    { id: 'ach_rivals_6', track: 'mastery', iconKey: 'rival_smug', title: 'Halfway Up the Ladder', condition: 'Defeat the first 6 Chopstick Clash rivals', targetKey: 'rivalsDefeated', targetVal: 6, rewardCoins: 220 },
    { id: 'ach_rivals_12', track: 'mastery', iconKey: 'rival_master', title: 'New Chongqing Grandmaster', condition: 'Defeat all 12 rivals including Elder Jiang', targetKey: 'rivalsDefeated', targetVal: 12, rewardCoins: 450 },
    { id: 'ach_daily_7', track: 'mastery', iconKey: 'sauce_dry', title: 'Seven Global Pots', condition: 'Clear 7 UTC+8 Daily Global Pot challenges', targetKey: 'dailyClears', targetVal: 7, rewardCoins: 260 },
    { id: 'ach_score_3600', track: 'mastery', iconKey: 'sauce_shacha', title: '7-Second Crunch Seal', condition: 'Score 2900+ Crave in a single match for an S-rank poster', targetKey: 'bestScore', targetVal: 2900, rewardCoins: 240 },
    { id: 'ach_score_5000', track: 'mastery', iconKey: 'chopsticks_gold', title: 'Unrivaled 9-Grid Legend', condition: 'Score 4200+ Crave in a single match for an SS-rank poster', targetKey: 'bestScore', targetVal: 4200, rewardCoins: 380 },
    { id: 'ach_night_100', track: 'mastery', iconKey: 'diner_happy', title: 'The Hearth Never Sleeps', condition: 'Complete Night 100 Grand Reunion Feast and become the true Alley Hearth Keeper', targetKey: 'maxNight', targetVal: 100, rewardCoins: 500 }
  ];

  root.HOTPOT_LOCALE = {
    lang: 'en',
    meta: {
      title: 'Midnight Hotpot: Chopstick Clash',
      subtitle: 'Snowy Alley 9-Grid Chopstick Duels',
      version: '2.2.0',
      slug: '20270102-midnight-hotpot'
    },
    ui: UI,
    SKILLS: SKILLS,
    SAUCES: SAUCES,
    BROTHS: BROTHS,
    CHOPSTICKS: CHOPSTICKS,
    INGREDIENT_CATEGORIES: INGREDIENT_CATEGORIES,
    INGREDIENTS: INGREDIENTS,
    RIVALS: RIVALS,
    DECORS: DECORS,
    DAILY_MODIFIERS: DAILY_MODIFIERS,
    POSTER_VERDICTS: POSTER_VERDICTS,
    NIGHT_ACTS: NIGHT_ACTS,
    ACT_NIGHT_BANTERS: ACT_NIGHT_BANTERS,
    NIGHT_STORIES: NIGHT_STORIES,
    MURAL_REUNION: MURAL_REUNION,
    ACHIEVEMENT_TRACKS: ACHIEVEMENT_TRACKS,
    ACHIEVEMENTS: ACHIEVEMENTS
  };
})(typeof window !== 'undefined' ? window : this);
