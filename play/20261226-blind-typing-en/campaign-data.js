/* Blind Keycaps: Custom Lab (EN) - 11 Chapters (330 Prompts / 66 Stars), 12 Themes, 12 Switches x 3 Plates (36 Acoustics), 5 Master Mods, 20 Bounties
 * Pure ES5, ZERO Han characters, ZERO em-dashes, ZERO brand trademarks, 100% pure ASCII A-Z targets!
 */
(function (global) {
  'use strict';

  var CHAPTERS = [
    {
      id: 'ch01_office', num: 1, diff: 1,
      name: 'Ch.1 · Desk Survival', tag: 'Daily Work Muscle Memory',
      words: [
        ['overtime','OVERTIME','OVERTIME'], ['coffeefirst','COFFEE FIRST','COFFEEFIRST'], ['nomeetings','NO MEETINGS','NOMEETINGS'],
        ['paydaynow','PAYDAY NOW','PAYDAYNOW'], ['fridayvibes','FRIDAY VIBES','FRIDAYVIBES'], ['mondayblues','MONDAY BLUES','MONDAYBLUES'],
        ['leftonread','LEFT ON READ','LEFTONREAD'], ['sendmemes','SEND MEMES','SENDMEMES'], ['needanap','NEED A NAP','NEEDANAP'],
        ['replyall','REPLY ALL','REPLYALL'], ['outofoffice','OUT OF OFFICE','OUTOFOFFICE'], ['mutemic','MUTE YOUR MIC','MUTEYOURMIC'],
        ['quickcall','QUICK CALL','QUICKCALL'], ['permyemail','PER MY EMAIL','PERMYEMAIL'], ['circleback','CIRCLE BACK','CIRCLEBACK'],
        ['lunchbreak','LUNCH BREAK','LUNCHBREAK'], ['clockingout','CLOCKING OUT','CLOCKINGOUT'], ['savedraft','SAVE DRAFT','SAVEDRAFT'],
        ['finalfinal','FINAL FINAL','FINALFINAL'], ['screenfreeze','SCREEN FROZE','SCREENFROZE'], ['deadlines','DEADLINES','DEADLINES'],
        ['teamchat','TEAM CHAT','TEAMCHAT'], ['coffeeaddict','ICED COFFEE','ICEDCOFFEE'], ['desksetup','DESK SETUP','DESKSETUP'],
        ['weekendsoon','WEEKEND SOON','WEEKENDSOON'], ['halfdayoff','HALF DAY OFF','HALFDAYOFF'], ['longemail','LONG EMAIL','LONGEMAIL'],
        ['missedcall','MISSED CALL','MISSEDCALL'], ['fastreply','FAST REPLY','FASTREPLY'], ['bosscoming','BOSS COMING','BOSSCOMING']
      ]
    },
    {
      id: 'ch02_meme', num: 2, diff: 1,
      name: 'Ch.2 · Viral Slang', tag: 'Internet Texting Classics',
      words: [
        ['plottwist','PLOT TWIST','PLOTTWIST'], ['touchgrass','TOUCH GRASS','TOUCHGRASS'], ['mainchar','MAIN CHARACTER','MAINCHARACTER'],
        ['redflag','HUGE RED FLAG','HUGEREDFLAG'], ['zerochill','ZERO CHILL','ZEROCHILL'], ['trustissues','TRUST ISSUES','TRUSTISSUES'],
        ['corememory','CORE MEMORY','COREMEMORY'], ['imfine','TOTALLY FINE','TOTALLYFINE'], ['vibecheck','VIBE CHECK','VIBECHECK'],
        ['sayless','SAY LESS','SAYLESS'], ['sidequest','SIDE QUEST','SIDEQUEST'], ['bigmood','BIG MOOD','BIGMOOD'],
        ['nocap','NO CAP','NOCAP'], ['lowkey','LOWKEY COOL','LOWKEYCOOL'], ['highkey','HIGHKEY GOOD','HIGHKEYGOOD'],
        ['rentfree','RENT FREE','RENTFREE'], ['greenflag','GREEN FLAG','GREENFLAG'], ['hotMess','HOT MESS','HOTMESS'],
        ['waitwhat','WAIT WHAT','WAITWHAT'], ['wildtake','WILD TAKE','WILDTAKE'], ['realones','REAL ONES','REALONES'],
        ['spicydrama','SPICY DRAMA','SPICYDRAMA'], ['softlaunch','SOFT LAUNCH','SOFTLAUNCH'], ['hardpass','HARD PASS','HARDPASS'],
        ['goodvibes','GOOD VIBES','GOODVIBES'], ['peakcomedy','PEAK COMEDY','PEAKCOMEDY'], ['chaosmode','CHAOS MODE','CHAOSMODE'],
        ['justvibing','JUST VIBING','JUSTVIBING'], ['puregold','PURE GOLD','PUREGOLD'], ['epicfail','EPIC FAIL','EPICFAIL']
      ]
    },
    {
      id: 'ch03_foodie', num: 3, diff: 1,
      name: 'Ch.3 · Midnight Cravings', tag: 'Late Night Food Orders',
      words: [
        ['icedlatte','ICED LATTE','ICEDLATTE'], ['spicyramen','SPICY RAMEN','SPICYRAMEN'], ['cheesepizza','CHEESE PIZZA','CHEESEPIZZA'],
        ['crispyfries','CRISPY FRIES','CRISPYFRIES'], ['bobatea','BOBA TEA','BOBATEA'], ['matchacake','MATCHA CAKE','MATCHACAKE'],
        ['sushiroll','SUSHI ROLL','SUSHIROLL'], ['taconight','TACO NIGHT','TACONIGHT'], ['friedchicken','FRIED CHICKEN','FRIEDCHICKEN'],
        ['garlicbread','GARLIC BREAD','GARLICBREAD'], ['ramenbowl','RAMEN BOWL','RAMENBOWL'], ['dumplings','DUMPLINGS','DUMPLINGS'],
        ['cheesecake','CHEESECAKE','CHEESECAKE'], ['espresso','ESPRESSO','ESPRESSO'], ['avocadotoast','AVOCADO TOAST','AVOCADOTOAST'],
        ['pancakes','PANCAKES','PANCAKES'], ['waffles','WAFFLES','WAFFLES'], ['chocolates','CHOCOLATE','CHOCOLATE'],
        ['gelatocup','GELATO CUP','GELATOCUP'], ['croissant','CROISSANT','CROISSANT'], ['bagelcream','WARM BAGEL','WARMBAGEL'],
        ['noodlesoup','NOODLE SOUP','NOODLESOUP'], ['hotpot','HOT POT','HOTPOT'], ['bbqwings','BBQ WINGS','BBQWINGS'],
        ['mangojuice','MANGO JUICE','MANGOJUICE'], ['berrysmooth','BERRY SHAKE','BERRYSHAKE'], ['tiramisucup','TIRAMISU','TIRAMISU'],
        ['cinnamon','CINNAMON','CINNAMON'], ['glazeddonut','GLAZED DONUT','GLAZEDDONUT'], ['extracheese','EXTRA CHEESE','EXTRACHEESE']
      ]
    },
    {
      id: 'ch04_festive', num: 4, diff: 2, mod: 'nobksp',
      name: 'Ch.4 · Holiday Lights', tag: 'No-Backspace Purist',
      words: [
        ['merryxmas','MERRY XMAS','MERRYXMAS','xmas'], ['happynewyear','HAPPY NEW YEAR','HAPPYNEWYEAR'], ['silentnight','SILENT NIGHT','SILENTNIGHT','xmas'],
        ['jinglebells','JINGLE BELLS','JINGLEBELLS','xmas'], ['snowglobe','SNOW GLOBE','SNOWGLOBE'], ['countdown','COUNTDOWN','COUNTDOWN'],
        ['fireworks','FIREWORKS','FIREWORKS'], ['goodluck','GOOD LUCK','GOODLUCK'], ['wintermagic','WINTER MAGIC','WINTERMAGIC'],
        ['hotcocoa','HOT COCOA','HOTCOCOA'], ['midnightwish','MIDNIGHT WISH','MIDNIGHTWISH'], ['freshstart','FRESH START','FRESHSTART'],
        ['silverbell','SILVER BELL','SILVERBELL','xmas'], ['snowflakes','SNOWFLAKES','SNOWFLAKES'], ['cozyfire','COZY FIRE','COZYFIRE'],
        ['sparklers','SPARKLERS','SPARKLERS'], ['goldstar','GOLD STAR','GOLDSTAR'], ['candycane','CANDY CANE','CANDYCANE','xmas'],
        ['gingerbread','GINGERBREAD','GINGERBREAD','xmas'], ['frostynight','FROSTY NIGHT','FROSTYNIGHT'], ['winterglow','WINTER GLOW','WINTERGLOW'],
        ['champagne','CHAMPAGNE','CHAMPAGNE'], ['confetti','CONFETTI','CONFETTI'], ['warmscarf','WARM SCARF','WARMSCARF'],
        ['northpole','NORTH POLE','NORTHPOLE','xmas'], ['starlight','STARLIGHT','STARLIGHT'], ['joyfulday','JOYFUL DAY','JOYFULDAY'],
        ['brightyear','BRIGHT YEAR','BRIGHTYEAR'], ['dreamchaser','DREAM CHASER','DREAMCHASER'], ['peaceful','PEACEFUL','PEACEFUL']
      ]
    },
    {
      id: 'ch05_chat', num: 5, diff: 2, mod: 'blitz',
      name: 'Ch.5 · Instant Texting', tag: '12s Blitz Speed Replies',
      words: [
        ['onmyway','ON MY WAY','ONMYWAY'], ['beRightback','BE RIGHT BACK','BERIGHTBACK'], ['callmelater','CALL ME LATER','CALLMELATER'],
        ['whereareyou','WHERE ARE YOU','WHEREAREYOU'], ['soundsgood','SOUNDS GOOD','SOUNDSGOOD'], ['seeyousoon','SEE YOU SOON','SEEYOUSOON'],
        ['textmeback','TEXT ME BACK','TEXTMEBACK'], ['goodmorning','GOOD MORNING','GOODMORNING'], ['sweetdreams','SWEET DREAMS','SWEETDREAMS'],
        ['noprob','NO PROBLEM','NOPROBLEM'], ['thankyou','THANK YOU','THANKYOU'], ['runninglate','RUNNING LATE','RUNNINGLATE'],
        ['justwokeup','JUST WOKE UP','JUSTWOKEUP'], ['grabcoffee','GRAB COFFEE','GRABCOFFEE'], ['movieplan','MOVIE NIGHT','MOVIENIGHT'],
        ['sendphotos','SEND PHOTOS','SENDPHOTOS'], ['checkthis','CHECK THIS','CHECKTHIS'], ['missyou','MISS YOU','MISSYOU'],
        ['letsgo','LETS GO','LETSGO'], ['holdon','HOLD ON','HOLDON'], ['almostthere','ALMOST THERE','ALMOSTTHERE'],
        ['madeithome','MADE IT HOME','MADEITHOME'], ['areyoufree','ARE YOU FREE','AREYOUFREE'], ['dinnerplan','DINNER PLAN','DINNERPLAN'],
        ['grabacoat','GRAB A COAT','GRABACOAT'], ['batterylow','BATTERY LOW','BATTERYLOW'], ['staywarm','STAY WARM','STAYWARM'],
        ['goodnews','GOOD NEWS','GOODNEWS'], ['wishmeluck','WISH ME LUCK','WISHMELUCK'], ['talksoon','TALK SOON','TALKSOON']
      ]
    },
    {
      id: 'ch06_gamer', num: 6, diff: 2, mod: 'blitz',
      name: 'Ch.6 · Arcade Lobby', tag: '12s Clutch Callouts',
      words: [
        ['clutchplay','CLUTCH PLAY','CLUTCHPLAY'], ['bosstime','BOSS FIGHT','BOSSFIGHT'], ['levelup','LEVEL UP','LEVELUP'],
        ['speedrun','SPEEDRUN','SPEEDRUN'], ['highscores','HIGH SCORE','HIGHSCORE'], ['criticalhit','CRITICAL HIT','CRITICALHIT'],
        ['finalround','FINAL ROUND','FINALROUND'], ['comeback','COMEBACK','COMEBACK'], ['perfectrun','PERFECT RUN','PERFECTRUN'],
        ['comboking','COMBO KING','COMBOKING'], ['flawless','FLAWLESS','FLAWLESS'], ['newrecord','NEW RECORD','NEWRECORD'],
        ['respawn','RESPAWN','RESPAWN'], ['powerup','POWER UP','POWERUP'], ['shieldon','SHIELD ON','SHIELDON'],
        ['ultimateready','ULT READY','ULTREADY'], ['flankleft','FLANK LEFT','FLANKLEFT'], ['pushmid','PUSH MID','PUSHMID'],
        ['defendbase','DEFEND BASE','DEFENDBASE'], ['lootdrop','LOOT DROP','LOOTDROP'], ['healsplease','HEALS PLEASE','HEALSPLEASE'],
        ['goodgame','GOOD GAME','GOODGAME'], ['rematchnow','REMATCH NOW','REMATCHNOW'], ['squadup','SQUAD UP','SQUADUP'],
        ['rankedmatch','RANKED MATCH','RANKEDMATCH'], ['goldmedal','GOLD MEDAL','GOLDMEDAL'], ['victorylap','VICTORY LAP','VICTORYLAP'],
        ['hardmode','HARD MODE','HARDMODE'], ['overdrive','OVERDRIVE','OVERDRIVE'], ['endlessrun','ENDLESS RUN','ENDLESSRUN']
      ]
    },
    {
      id: 'ch07_keycap', num: 7, diff: 2, mod: 'nobksp',
      name: 'Ch.7 · Keycap Atelier', tag: 'No-Backspace Craft',
      words: [
        ['keycaps','KEYCAPS','KEYCAPS'], ['mechanical','MECHANICAL','MECHANICAL'], ['clickclack','CLICK CLACK','CLICKCLACK'],
        ['blindtyping','BLIND TYPING','BLINDTYPING'], ['custombuild','CUSTOM BUILD','CUSTOMBUILD'], ['brassplate','BRASS PLATE','BRASSPLATE'],
        ['tactilebump','TACTILE BUMP','TACTILEBUMP'], ['linearfeel','LINEAR FEEL','LINEARFEEL'], ['lubedswitch','LUBED SWITCH','LUBEDSWITCH'],
        ['stabilizer','STABILIZER','STABILIZER'], ['gasketmount','GASKET MOUNT','GASKETMOUNT'], ['hotswap','HOT SWAP','HOTSWAP'],
        ['blankset','BLANK SET','BLANKSET'], ['homingbars','HOMING BARS','HOMINGBARS'], ['deepthock','DEEP THOCK','DEEPTHOCK'],
        ['creamykey','CREAMY KEY','CREAMYKEY'], ['ceramiccap','CERAMIC CAP','CERAMICCAP'], ['springping','SPRING PING','SPRINGPING'],
        ['bottomout','BOTTOM OUT','BOTTOMOUT'], ['keytravel','KEY TRAVEL','KEYTRAVEL'], ['actuation','ACTUATION','ACTUATION'],
        ['deskmat','DESK MAT','DESKMAT'], ['coiledcable','COILED CABLE','COILEDCABLE'], ['spacebar','SPACEBAR','SPACEBAR'],
        ['wristrest','WRIST REST','WRISTREST'], ['soundtest','SOUND TEST','SOUNDTEST'], ['foammod','FOAM MOD','FOAMMOD'],
        ['artisan','ARTISAN','ARTISAN'], ['backlight','BACKLIGHT','BACKLIGHT'], ['endgame','ENDGAME','ENDGAME']
      ]
    },
    {
      id: 'ch08_cinema', num: 8, diff: 3, mod: 'flash',
      name: 'Ch.8 · Night Cinema', tag: '2.2s Flash Memory',
      words: [
        ['moonlight','MOONLIGHT','MOONLIGHT'], ['velvetnight','VELVET NIGHT','VELVETNIGHT'], ['neonrain','NEON RAIN','NEONRAIN'],
        ['stargazer','STARGAZER','STARGAZER'], ['silvermist','SILVER MIST','SILVERMIST'], ['goldendusk','GOLDEN DUSK','GOLDENDUSK'],
        ['midnightsky','MIDNIGHT SKY','MIDNIGHTSKY'], ['aurora','AURORA','AURORA'], ['oceanbreeze','OCEAN BREEZE','OCEANBREEZE'],
        ['wildflower','WILDFLOWER','WILDFLOWER'], ['evergreen','EVERGREEN','EVERGREEN'], ['crystalclear','CRYSTAL BAY','CRYSTALBAY'],
        ['sunriseglow','SUNRISE GLOW','SUNRISEGLOW'], ['whispering','WHISPERING','WHISPERING'], ['daydreamer','DAYDREAMER','DAYDREAMER'],
        ['wanderlust','WANDERLUST','WANDERLUST'], ['twilight','TWILIGHT','TWILIGHT'], ['silhouette','SILHOUETTE','SILHOUETTE'],
        ['kaleidoscope','PRISM LIGHT','PRISMLIGHT'], ['symphony','SYMPHONY','SYMPHONY'], ['nocturne','NOCTURNE','NOCTURNE'],
        ['fireflies','FIREFLIES','FIREFLIES'], ['cloudnine','CLOUD NINE','CLOUDNINE'], ['thunderbolt','THUNDERBOLT','THUNDERBOLT'],
        ['raindrops','RAINDROPS','RAINDROPS'], ['emberglow','EMBER GLOW','EMBERGLOW'], ['solstice','SOLSTICE','SOLSTICE'],
        ['horizon','HORIZON','HORIZON'], ['serenade','SERENADE','SERENADE'], ['timeless','TIMELESS','TIMELESS']
      ]
    },
    {
      id: 'ch09_travel', num: 9, diff: 3, mod: 'flash',
      name: 'Ch.9 · World Cities', tag: '2.2s Flash Memory',
      words: [
        ['tokyo','TOKYO NIGHT','TOKYONIGHT'], ['kyoto','KYOTO GATE','KYOTOGATE'], ['seoul','SEOUL TOWER','SEOULTOWER'],
        ['paris','PARIS CAFE','PARISCAFE'], ['london','LONDON FOG','LONDONFOG'], ['vienna','VIENNA HALL','VIENNAHALL'],
        ['venice','VENICE CANAL','VENICECANAL'], ['newyork','NEW YORK','NEWYORK'], ['sanfran','GOLDEN GATE','GOLDENGATE'],
        ['sydney','SYDNEY BAY','SYDNEYBAY'], ['iceland','ICELAND ICE','ICELANDICE'], ['zurich','SWISS ALPS','SWISSALPS'],
        ['prague','PRAGUE DAWN','PRAGUEDAWN'], ['lisbon','LISBON TRAM','LISBONTRAM'], ['barcelona','BARCELONA','BARCELONA'],
        ['amsterdam','AMSTERDAM','AMSTERDAM'], ['stockholm','STOCKHOLM','STOCKHOLM'], ['singapore','SINGAPORE','SINGAPORE'],
        ['melbourne','MELBOURNE','MELBOURNE'], ['vancouver','VANCOUVER','VANCOUVER'], ['montreal','MONTREAL','MONTREAL'],
        ['florence','FLORENCE','FLORENCE'], ['edinburgh','EDINBURGH','EDINBURGH'], ['reykjavik','REYKJAVIK','REYKJAVIK'],
        ['santorini','SANTORINI','SANTORINI'], ['honolulu','HONOLULU','HONOLULU'], ['seattle','SEATTLE','SEATTLE'],
        ['chicago','CHICAGO','CHICAGO'], ['osaka','OSAKA FOOD','OSAKAFOOD'], ['milan','MILAN STYLE','MILANSTYLE']
      ]
    },
    {
      id: 'ch10_hell', num: 10, diff: 3, mod: 'master',
      name: 'Ch.10 · Finger Twisters', tag: 'No-Bksp + 12s Boss',
      words: [
        ['awkward','AWKWARD','AWKWARD'], ['rhythm','RHYTHM','RHYTHM'], ['musclememory','MUSCLE MEMORY','MUSCLEMEMORY'],
        ['synchronize','SYNCHRONIZE','SYNCHRONIZE'], ['labyrinth','LABYRINTH','LABYRINTH'], ['xylophone','XYLOPHONE','XYLOPHONE'],
        ['quizzical','QUIZZICAL','QUIZZICAL'], ['typography','TYPOGRAPHY','TYPOGRAPHY'], ['sphinx','SPHINX','SPHINX'],
        ['zephyr','ZEPHYR','ZEPHYR'], ['jazzclub','JAZZ CLUB','JAZZCLUB'], ['mnemonic','MNEMONIC','MNEMONIC'],
        ['pneumonia','JUXTAPOSE','JUXTAPOSE'], ['knapsack','KNAPSACK','KNAPSACK'], ['cryptic','CRYPTIC','CRYPTIC'],
        ['quicksilver','QUICKSILVER','QUICKSILVER'], ['backpack','BACKPACK','BACKPACK'], ['whirlwind','WHIRLWIND','WHIRLWIND'],
        ['polyrhythm','POLYRHYTHM','POLYRHYTHM'], ['chameleon','CHAMELEON','CHAMELEON'], ['algorithm','ALGORITHM','ALGORITHM'],
        ['paradoxical','PARADOX','PARADOX'], ['equinox','EQUINOX','EQUINOX'], ['cyberpunk','CYBERNETIC','CYBERNETIC'],
        ['exquisite','EXQUISITE','EXQUISITE'], ['fluorescent','FLUORESCENT','FLUORESCENT'], ['gymnastics','GYMNASTICS','GYMNASTICS'],
        ['hypnotize','HYPNOTIZE','HYPNOTIZE'], ['jigsaw','JIGSAW','JIGSAW'], ['grandmaster','GRANDMASTER','GRANDMASTER']
      ]
    },
    {
      id: 'ch11_viral27', num: 11, diff: 2, isHot: true, mod: 'master',
      name: 'Ch.11 · 2027 Viral Core', tag: 'No-Bksp + 12s Trending Chaos',
      words: [
        ['delulumode','DELULU MODE','DELULUMODE'], ['brainrot','ZERO LAG','ZEROLAG'], ['girlmath','PURE MOTION','PUREMOTION'],
        ['lockinnow','LOCK IN NOW','LOCKINNOW'], ['verydemure','NO NOTES','NONOTES'], ['cookedfr','COOKED FR','COOKEDFR'],
        ['zerothoughts','NO THOUGHTS','NOTHOUGHTS'], ['leftnocrumbs','LEFT NO CRUMBS','LEFTNOCRUMBS'], ['plusaura','PLUS AURA','PLUSAURA'],
        ['minusaura','MINUS AURA','MINUSAURA'], ['romanempire','PEAK FORM','PEAKFORM'], ['bedrotting','VIBE CODING','VIBECODING'],
        ['doomscroll','DOOM SCROLL','DOOMSCROLL'], ['canonevent','COOKING NOW','COOKINGNOW'], ['lethimcook','LET HIM COOK','LETHIMCOOK'],
        ['itsgiving','MAIN MENU','MAINMENU'], ['unhinged','UNHINGED','UNHINGED'], ['plotarmor','PLOT ARMOR','PLOTARMOR'],
        ['npcenergy','NPC ENERGY','NPCENERGY'], ['ghostedme','GHOSTED ME','GHOSTEDME'], ['realtalk','REAL TALK','REALTALK'],
        ['hardlaunch','HARD LAUNCH','HARDLAUNCH'], ['cozyvibes','COZY VIBES','COZYVIBES'], ['skillissue','SKILL ISSUE','SKILLISSUE'],
        ['speedrunner','SPEED RUNNER','SPEEDRUNNER'], ['lowbattery','LOW BATTERY','LOWBATTERY'], ['overthink','OVERTHINK','OVERTHINK'],
        ['spilltea','SPILL TEA','SPILLTEA'], ['fairenough','FAIR ENOUGH','FAIRENOUGH'], ['wesoback','WE SO BACK','WESOBACK']
      ]
    }
  ];

  var ALL_WORDS = [];
  for (var c = 0; c < CHAPTERS.length; c++) {
    var ch = CHAPTERS[c];
    for (var w = 0; w < ch.words.length; w++) {
      var tuple = ch.words[w];
      var py = String(tuple[2]).toUpperCase().replace(/[^A-Z]/g, '');
      ALL_WORDS.push({
        id: tuple[0],
        word: tuple[1],
        pinyin: py,
        pack: ch.id,
        chapterIdx: c,
        seasonal: tuple[3] || ''
      });
    }
  }

  var THEMES = [
    { id: 'ivory',    cost: 0,   name: 'Ivory Brass',   desc: 'Classic retro ivory PBT paired with brushed brass plate.', sw: 'linear-gradient(135deg,#fbf8f0,#d4a045)' },
    { id: 'graphite', cost: 0,   name: 'Graphite CNC',  desc: 'Anodized dark slate chassis with crisp high-contrast caps.', sw: 'linear-gradient(135deg,#4b5563,#1e293b)' },
    { id: 'glacier',  cost: 0,   name: 'Glacier Frost', desc: 'Translucent polar blue keycaps with glacial cyan glow.', sw: 'linear-gradient(135deg,#e0f2fe,#0284c7)' },
    { id: 'festive',  cost: 0,   name: 'Crimson Gold',  desc: 'Festive vermilion caps inlaid with champagne gold accents.', sw: 'linear-gradient(135deg,#dc2626,#f59e0b)' },
    { id: 'matcha',   cost: 140, name: 'Matcha Ceramic',desc: 'Warm glazed ceramic matcha keycaps & bamboo green plate.', sw: 'linear-gradient(135deg,#d9f99d,#15803d)' },
    { id: 'sakura',   cost: 180, name: 'Sakura Blush', desc: 'Blush cherry blossom caps mounted on deep plum aluminum.', sw: 'linear-gradient(135deg,#fbcfe8,#be185d)' },
    { id: 'cyber',    cost: 240, name: 'Cyber Neon',    desc: 'Electric cyan & ultraviolet pulse caps for speed sprints.', sw: 'linear-gradient(135deg,#38bdf8,#a855f7)' },
    { id: 'obsidian', cost: 300, name: 'Obsidian 24K',  desc: 'Matte volcanic black PBT framed in gleaming gold trim.', sw: 'linear-gradient(135deg,#18181b,#eab308)' },
    { id: 'sunset',   cost: 360, name: 'Sunset Vapor',  desc: 'Warm twilight amber & rose gradient studio desk aesthetic.', sw: 'linear-gradient(135deg,#fdba74,#be123c)' },
    { id: 'celadon',  cost: 420, name: 'Jade Celadon',  desc: 'Porcelain celadon ceramic sheen with soft seafoam glow.', sw: 'linear-gradient(135deg,#a5f3fc,#0f766e)' },
    { id: 'stealth',  cost: 500, name: 'Carbon Stealth',desc: 'Zero-glare stealth black matte caps for pure blind masters.', sw: 'linear-gradient(135deg,#334155,#020617)' },
    { id: 'aurora',   cost: 640, name: 'Nordic Aurora', desc: 'Deep emerald & twilight violet shimmer for max-rank pros.', sw: 'linear-gradient(135deg,#34d399,#6366f1)' }
  ];

  var SWITCHES = [
    { id: '01', cost: 0,   name: '01 Mahjong Pebble',desc: 'Deep pebble bottom-out resonance' },
    { id: '02', cost: 0,   name: '02 Red ABS',       desc: 'Crisp linear featherweight clack' },
    { id: '03', cost: 0,   name: '03 Black PBT',     desc: 'Heavy low-pitched damped thud' },
    { id: '04', cost: 0,   name: '04 Brown PBT',     desc: 'Subtle tactile bump, warm tone' },
    { id: '05', cost: 0,   name: '05 Blue Clicky',   desc: 'Sharp click-jacket snap!' },
    { id: '06', cost: 0,   name: '06 Crystal Purple',desc: 'Bright glass-like pop linear' },
    { id: '07', cost: 0,   name: '07 EC Rubber Dome',desc: 'Silky electrostatic thock-thock' },
    { id: '08', cost: 0,   name: '08 Lubed Spacebar',desc: 'Deep resonant custom stabilizer' },
    { id: '09', cost: 160, name: '09 Tactile Pop',   desc: 'Rounded early-bump woody snap' },
    { id: '10', cost: 220, name: '10 Velvet Cream',  desc: 'Hand-lubed buttery muted linear' },
    { id: '11', cost: 320, name: '11 Vintage Spring',desc: 'Metallic buckling typewriter ring' },
    { id: '12', cost: 480, name: '12 Ceramic Rain',  desc: 'Glazed ceramic raindrop acoustics' }
  ];

  var PLATES = [
    { id: 'fr4',   name: 'FR4 Balanced', desc: 'Clean resonant daily thock' },
    { id: 'brass', name: 'Brass Crisp',  desc: 'Bright metallic high snap' },
    { id: 'pc',    name: 'PC Deep Soft', desc: 'Muted velvety soft bounce' }
  ];

  // 5 Master Prestige Sinks (850-2,200 Keycaps, total 7,600 -> grand sink 11,560 Keycaps)
  var PRESTIGE = [
    { id: 'pr_tungsten', cost: 850,  name: 'Tungsten Weight Base', desc: 'Master chassis mod with brushed gold rail & dense feel' },
    { id: 'pr_stab',     cost: 1150, name: 'Hand-Lubed Stabs Kit', desc: 'Zero wire rattle · enhanced tactile press glow' },
    { id: 'pr_poron',    cost: 1500, name: 'Full Poron Foam Kit',  desc: 'Complete acoustic chamber dampening & chassis halo' },
    { id: 'pr_artisan',  cost: 1900, name: '24K Gold Artisan Cap', desc: 'Collector gilded homing bar & master receipt crest' },
    { id: 'pr_monolith', cost: 2200, name: 'Titanium CNC Crest',   desc: 'Grandmaster hall-of-fame obsidian-gold starlight frame' }
  ];

  var BOUNTIES = [
    { id: 'bt_ch1',     caps: 80,  target: 1,   stat: 'chaptersCleared', name: 'First Blank Clear', desc: 'Clear any 1 campaign chapter (60%+ accuracy)' },
    { id: 'bt_ch5',     caps: 160, target: 5,   stat: 'chaptersCleared', name: 'Halfway Typist',    desc: 'Clear 5 different campaign chapters' },
    { id: 'bt_ch10',    caps: 340, target: 10,  stat: 'chaptersCleared', name: '10 Chapters Down',  desc: 'Clear 10 different campaign chapters' },
    { id: 'bt_viral27', caps: 180, target: 1,   stat: 'viral27Cleared',  name: '2027 Meme Surfer',  desc: 'Clear Ch.11 2027 Viral Core (60%+ accuracy)' },
    { id: 'bt_duel1',   caps: 120, target: 1,   stat: 'duelsPlayed',     name: 'First 2P Duel',     desc: 'Finish any 2P Blind Typing Battle match' },
    { id: 'bt_dual5',   caps: 220, target: 5,   stat: 't9Cleared',       name: 'T9 Veteran',        desc: 'Clear 5 different chapters in Retro T9 mode' },
    { id: 'bt_dual10',  caps: 440, target: 10,  stat: 't9Cleared',       name: 'Dual-Layout Pro',   desc: 'Clear 10+ chapters in Retro T9 mode' },
    { id: 'bt_st12',    caps: 100, target: 12,  stat: 'totalStars',      name: '12 Mastery Stars',  desc: 'Earn 12 Stars across QWERTY & T9 chapters' },
    { id: 'bt_st36',    caps: 240, target: 36,  stat: 'totalStars',      name: '36 Mastery Stars',  desc: 'Earn 36 Mastery Stars in Custom Lab' },
    { id: 'bt_st54',    caps: 480, target: 54,  stat: 'totalStars',      name: '54-Star Legend',    desc: 'Earn 54 of 66 total Mastery Stars' },
    { id: 'bt_perf5',   caps: 120, target: 5,   stat: 'perfectWords',    name: 'Five Flawless',     desc: 'Type 5 words with 100% surgical precision' },
    { id: 'bt_perf30',  caps: 260, target: 30,  stat: 'perfectWords',    name: 'Thirty Flawless',   desc: 'Type 30 words with 100% precision' },
    { id: 'bt_perf100', caps: 500, target: 100, stat: 'perfectWords',    name: 'Century GPS',       desc: 'Type 100 words with 100% precision' },
    { id: 'bt_end5',    caps: 140, target: 5,   stat: 'bestEndless',     name: 'Endless Spark',     desc: 'Survive 5 words in one Endless Survival run' },
    { id: 'bt_end15',   caps: 320, target: 15,  stat: 'bestEndless',     name: 'Endless Sovereign', desc: 'Survive 15 words in one Endless Survival run' },
    { id: 'bt_daily1',  caps: 100, target: 1,   stat: 'dailyWins',       name: 'Daily Debut',       desc: 'Complete any Daily 5-Word Sprint' },
    { id: 'bt_daily3',  caps: 240, target: 3,   stat: 'dailyStreak',     name: '3-Day Streak',      desc: 'Reach a 3-day Daily Sprint streak' },
    { id: 'bt_spd5',    caps: 160, target: 50,  stat: 'bestSpeedX10',    name: '5.0 Keys/Sec',      desc: 'Hit 5.0+ keys/sec with 85%+ accuracy' },
    { id: 'bt_gear3',   caps: 180, target: 3,   stat: 'unlockedGear',    name: 'Keycap Collector',  desc: 'Unlock 3 custom Keycap Themes or Switches' },
    { id: 'bt_gear8',   caps: 420, target: 8,   stat: 'unlockedGear',    name: 'Atelier Curator',   desc: 'Unlock 8 custom Keycap Themes or Switches' }
  ];

  var RANKS = [
    { minStars: 0,  name: 'Blank Rookie' },
    { minStars: 6,  name: 'Desk Sprinter' },
    { minStars: 16, name: 'Touch Typist' },
    { minStars: 30, name: 'Keycap Artisan' },
    { minStars: 46, name: 'Blind Virtuoso' },
    { minStars: 60, name: 'Keycap Sovereign' }
  ];

  global.BLIND_WORDS = ALL_WORDS;
  global.BLIND_LAB = {
    CHAPTERS: CHAPTERS,
    THEMES: THEMES,
    SWITCHES: SWITCHES,
    PLATES: PLATES,
    PRESTIGE: PRESTIGE,
    BOUNTIES: BOUNTIES,
    RANKS: RANKS,
    MAX_STARS: CHAPTERS.length * 2 * 3
  };
})(window);
