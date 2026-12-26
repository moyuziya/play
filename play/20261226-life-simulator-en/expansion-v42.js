/* Defy Fate v4.3 Masterpiece Expansion (EN) — Pure ES5, ZERO Han characters, ZERO LLM em-dashes
 * - Brings EN event pool to 100% parity with CN (+28 culturally native English base events)
 * - Auto-retiring Seasonal Fate Tracks (2027 NYE 12/18-01/05, Lunar New Year 01/30-02/21, Evergreen auto-fallback)
 * - 3-Act Causal Echo Payoffs (explicit echoFrom links + 8 multi-decade climax events)
 * - 2P Offline Same-Seed Duel (4-Rune Destiny Dial, zero free-text input, witty showdown verdicts)
 * - Ancestral Lineage Wall & Live Champion / Supporter UI strings
 */
(function (global) {
  'use strict';

  var C = global.LIFE_CONTENT;
  if (!C) return;

  // ==================== 0. 100% EN EVENT PARITY (+28 NATIVE BASE EVENTS) ====================
  var PARITY_EVENTS = [
    { min: 1, max: 4, text: 'Chasing a plump orange tabby across the porch, you tumbled three times laughing and earned a lifelong feline bond.', fx: { vit: 1, mood: 4 }, kind: 'normal' },
    { min: 4, max: 8, text: 'Forgetting your lines at the kindergarten showcase, you improvised a stand-up routine and brought down the house!', fx: { charm: 2, mood: 5 }, kind: 'good' },
    { min: 5, max: 9, text: 'Three feverish days faded after Grandma\'s warm pear broth; you bounced back two inches taller.', fx: { vit: -1, mood: 2 }, kind: 'bad' },
    { min: 8, max: 12, text: 'You took apart the hallway alarm clock into thirty pieces and reassembled it running smoother, with two spare screws left.', fx: { iq: 2 }, kind: 'normal' },
    { min: 8, max: 12, text: 'Sheltering from a sudden downpour after school, you shared half your warm roll with a soaked stray kitten.', fx: { luck: 1, mood: 5 }, kind: 'good' },
    { min: 9, max: 12, text: 'Running anchor leg in the school 400m relay, you passed three runners at the wire and beamed for a month.', fx: { vit: 2, mood: 6 }, kind: 'good' },
    { min: 13, max: 17, text: 'Caught reading novels under a flashlight at 1 AM, your two-thousand-word detention essay won the teacher\'s secret praise.', fx: { iq: 1, vit: -1, mood: 3 }, kind: 'normal' },
    { min: 14, max: 17, text: 'After a stormy teenage argument, you biked twenty miles to watch sunrise and came home to a steaming bowl waiting on the table.', fx: { vit: 1, mood: 5 }, kind: 'normal' },
    { min: 19, max: 22, reqFlag: 'bizMajor', text: 'Pooling scholarship savings into a campus venture earned your first $30,000 before junior year ended.', fx: { wealth: 3, iq: 1, mood: 6 }, kind: 'epic' },
    { min: 19, max: 22, text: 'Freshman camp left you sunburned, yet late-night sing-alongs forged friends who would back you sight unseen for life.', fx: { vit: 2, mood: 6, luck: 1 }, kind: 'good' },
    { min: 20, max: 22, text: 'Fixing a roommate\'s laptop and optimizing their code landed you a surprise fast-track internship invite.', fx: { iq: 1, luck: 2, wealth: 1 }, kind: 'good' },
    { min: 24, max: 40, text: 'Two weeks of nonstop overtime triggered an amber checkup alert; you joined a gym and swore off midnight energy drinks.', fx: { vit: -2, mood: -4 }, kind: 'bad' },
    { min: 27, max: 40, reqFlag: 'marriedTrueLove', text: 'Picking fresh berries at the Saturday farmer\'s market with your partner, kitchen lights felt richer than any mansion.', fx: { mood: 10, vit: 2 }, kind: 'good' },
    { min: 26, max: 44, text: 'You introduced a struggling young builder to a vital mentor and forgot all about it, planting extraordinary future karma.', fx: { luck: 3, mood: 6 }, kind: 'good' },
    { min: 36, max: 75, reqTrack: 'xianxia', text: '[Arcane] Violet dawn crowned the peak as you forged a flawless Golden Core; mortal ailments could touch you no more.', fx: { vit: 6, luck: 4, charm: 3 }, kind: 'secret' },
    { min: 70, max: 140, reqTrack: 'xianxia', text: '[Arcane] Decades turned skylines to glass while your silver hair stayed vibrant, sipping mist tea above the clouds.', fx: { vit: 5, iq: 3, mood: 12 }, kind: 'secret' },
    { min: 45, max: 85, reqTrack: 'cosmos', text: '[Starship] Mars Outpost One beamed home the first photo of a blooming sunflower; humanity named it Starlight Day.', fx: { iq: 3, charm: 3, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 46, max: 65, reqFlag: 'masterpieceDone', text: 'Your defining work entered the Global Interactive Hall of Fame; fans wrote from across the world thanking you.', fx: { charm: 3, luck: 3, mood: 14 }, kind: 'epic' },
    { min: 46, max: 65, reqFlag: 'bottomFisher', text: 'Assets you calmly bought during the crash now paid effortless dividends while you still wore canvas sneakers.', fx: { wealth: 5, mood: 10 }, kind: 'epic' },
    { min: 46, max: 68, reqFlag: 'ironBody', text: 'Your fifties bloodwork beat twenty-five-year-olds; the doctor checked the chart twice in disbelief.', fx: { vit: 4, mood: 8 }, kind: 'good' },
    { min: 47, max: 68, text: 'Walking your family down your childhood lane, the old willow still stood as you told the story of that twenty-dollar bill.', fx: { mood: 12, vit: 1 }, kind: 'good' },
    { min: 48, max: 66, text: 'An unexpected recovery stay kept you quiet for two months; stepping back into bright sunlight made every breath feel sacred.', fx: { vit: -3, mood: -2 }, kind: 'bad' },
    { min: 53, max: 68, reqFlag: 'dreamEstate', text: 'Your coastal sanctuary graced architectural magazines, yet its best review was old friends laughing past midnight.', fx: { mood: 14, vit: 3, charm: 2 }, kind: 'epic' },
    { min: 54, max: 69, text: 'Invited back for your alma mater commencement speech, three thousand bright faces reminded you of your own first spark.', fx: { charm: 2, mood: 10, luck: 2 }, kind: 'good' },
    { min: 70, max: 95, reqFlag: 'wroteMemoir', text: 'Translated into twenty languages, your honest memoir still brings handwritten postcards from readers every winter.', fx: { mood: 12, luck: 3, wealth: 2 }, kind: 'epic' },
    { min: 70, max: 96, reqFlag: 'streetSage', text: 'Young neighbors pulled up stools around your park chess table just to hear stories from half a century of wild turns.', fx: { mood: 14, charm: 2 }, kind: 'good' },
    { min: 72, max: 105, text: 'Beside a crackling winter hearth, grandchildren and lifelong friends raised spiced cider to a century well lived.', fx: { mood: 12, vit: 2 }, kind: 'good' },
    { min: 74, max: 110, text: 'Your pace slowed gently, yet you never missed a thirty-minute evening walk along the seawall at golden hour.', fx: { vit: -2, mood: 6 }, kind: 'normal' }
  ];

  for (var pei = 0; pei < PARITY_EVENTS.length; pei++) C.EVENTS.push(PARITY_EVENTS[pei]);

  // ==================== 1. AUTO-RETIRING SEASONAL FATE ENGINE ====================
  var SEASONS = {
    nye27: {
      id: 'nye27',
      badge: '2027 NYE Event',
      banner: 'Seasonal Fate · 2027 Midnight Watch active (Age 29 NYE Crossroads + 2 Limited Endings)',
      posterTag: '2027 Midnight Watch Edition',
      accent: '#f59e0b'
    },
    lny27: {
      id: 'lny27',
      badge: 'Lunar NY Event',
      banner: 'Seasonal Fate · Lantern Reunion active (Age 32 Reunion Crossroads + 2 Limited Endings)',
      posterTag: 'Golden Lantern Edition',
      accent: '#e11d48'
    },
    evergreen: {
      id: 'evergreen',
      badge: '',
      banner: '',
      posterTag: 'Defy Fate · Legend Scroll',
      accent: '#c89132'
    }
  };

  function getActiveSeason(overrideId) {
    if (overrideId && SEASONS[overrideId]) return SEASONS[overrideId];
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    if ((m === 12 && day >= 18) || (m === 1 && day <= 5)) return SEASONS.nye27;
    if ((m === 1 && day >= 30) || (m === 2 && day <= 21)) return SEASONS.lny27;
    return SEASONS.evergreen;
  }

  var SEASONAL_CHOICES = [
    {
      id: 'c_season_nye27',
      age: 29,
      reqSeason: 'nye27',
      title: '[SEASONAL] Age 29 · Midnight Chimes of 2027',
      prompt: 'Snow drifts over the riverside bell tower with three minutes left until midnight. How do you step across the new year?',
      options: [
        {
          label: 'Light the hilltop watch lantern & seal a letter to your 39-year-old self',
          hint: 'Spirit +16, Luck +4 · Seasonal SSR [Midnight Lanterns]',
          fx: { mood: 16, luck: 4, charm: 2 },
          setFlag: 'nyeKeeper',
          log: 'Fireworks bloomed across the river as you sealed your boldest wishes in brass, keeping a warm light burning every New Year.',
          kind: 'secret'
        },
        {
          label: 'Catch a midnight red-eye north to chase the first aurora of the year',
          hint: 'Charm +3, Health +3 · Seasonal S [Dawn-Flight Chaser]',
          fx: { charm: 3, vit: 3, mood: 14, luck: 2 },
          setFlag: 'nyeVoyager',
          log: 'Rose-gold dawn broke above silver clouds at thirty thousand feet as you left every old hesitation behind.',
          kind: 'secret'
        },
        {
          label: 'Set up a steaming midnight broth stand for late-shift strangers',
          hint: 'Luck +5, Wealth +3 · Radiant goodwill',
          fx: { luck: 5, wealth: 3, mood: 15 },
          setFlag: 'nyeWarmth',
          log: 'Thirty tired strangers clinked paper cups in the snow, turning a cold metropolis warm in one night.',
          kind: 'epic'
        }
      ]
    },
    {
      id: 'c_season_lny27',
      age: 32,
      reqSeason: 'lny27',
      title: '[SEASONAL] Age 32 · Lanterns of the Reunion Courtyard',
      prompt: 'Crisp winter bells echo across the old family courtyard strung with crimson silk lanterns. How do you celebrate this New Year?',
      options: [
        {
          label: 'Revive the lost family lantern & lion-dance craft for a town parade',
          hint: 'Luck +5, Charm +3 · Seasonal SSR [Golden Lantern Heir]',
          fx: { luck: 5, charm: 3, iq: 2, mood: 16 },
          setFlag: 'lnyHeir',
          log: 'A ribbon of glowing lanterns wound through snowy cobblestones as a thirty-year-old heirloom craft blazed back to life!',
          kind: 'secret'
        },
        {
          label: 'Cook a twenty-four-dish feast welcoming three generations and old friends',
          hint: 'Spirit +18, Health +3 · Seasonal S [Reunion Table Master]',
          fx: { mood: 18, vit: 3, wealth: 2 },
          setFlag: 'lnyFeast',
          log: 'Tables stretched onto the porch filled with laughter and spiced aroma, remembered fondly for twenty winters.',
          kind: 'secret'
        },
        {
          label: 'Spend the quiet holiday mapping a bold ten-year blueprint for your house',
          hint: 'Mind +3, Wealth +5 · Quiet momentum',
          fx: { iq: 3, wealth: 5, mood: 10 },
          setFlag: 'lnyPlanner',
          log: 'Beneath distant fireworks you wrote three ironclad principles that anchored your family for a decade.',
          kind: 'epic'
        }
      ]
    }
  ];

  var SEASONAL_EVENTS = [
    {
      min: 39, max: 65, reqSeason: 'nye27', reqFlag: 'nyeKeeper',
      echoFrom: { age: 29, label: 'Age 29 Midnight Bell Tower' },
      text: 'Ten winters later, you unsealed the brass letter from Age 29 on New Year\'s Eve and discovered nine of ten wild dreams had come true.',
      fx: { luck: 4, mood: 16, wealth: 3 }, kind: 'secret'
    },
    {
      min: 32, max: 58, reqSeason: 'nye27',
      text: '[Seasonal] Ten minutes before midnight, old friends flooded the chat with vintage photos, leaving you laughing with misty eyes.',
      fx: { mood: 10, luck: 2 }, kind: 'good'
    },
    {
      min: 36, max: 68, reqSeason: 'lny27', reqFlag: 'lnyHeir',
      echoFrom: { age: 32, label: 'Age 32 Lantern Parade' },
      text: 'The lantern parade you revived became the city\'s proudest winter icon; travelers flew home from abroad just to walk beneath your golden glow.',
      fx: { charm: 4, luck: 4, mood: 16 }, kind: 'secret'
    },
    {
      min: 34, max: 62, reqSeason: 'lny27',
      text: '[Seasonal] Under crisp holiday sunshine, you drew the rarest golden fortune slip at the fair; even the booth keeper cheered.',
      fx: { luck: 3, mood: 10 }, kind: 'good'
    }
  ];

  var SEASONAL_ENDINGS = [
    {
      id: 'e_nye_keeper',
      name: 'Keeper of Midnight Lanterns',
      tier: 'SSR',
      stamp: 'MIDNIGHT',
      seasonal: 'nye27',
      epitaph: 'Every New Year\'s Eve your hilltop lantern blazed over the river, guiding restless dreamers into a brighter calendar.',
      hint: 'Available during NYE window (Dec 18-Jan 5): keep the Midnight Lantern at Age 29'
    },
    {
      id: 'e_nye_voyager',
      name: 'Dawn-Flight New Year Chaser',
      tier: 'S',
      stamp: 'NEW DAWN',
      seasonal: 'nye27',
      epitaph: 'You collected first sunrises across continents, turning every fresh calendar page into pure adventure.',
      hint: 'Available during NYE window: board the New Year red-eye flight at Age 29'
    },
    {
      id: 'e_lny_heir',
      name: 'Heir of the Golden Lanterns',
      tier: 'SSR',
      stamp: 'LANTERN',
      seasonal: 'lny27',
      epitaph: 'One courtyard lantern rekindled an entire city\'s winter warmth, proving heritage shines brightest when shared.',
      hint: 'Available during Lunar NY window (Jan 30-Feb 21): revive the lantern parade at Age 32'
    },
    {
      id: 'e_lny_feast',
      name: 'Master of the Reunion Table',
      tier: 'S',
      stamp: 'REUNION',
      seasonal: 'lny27',
      epitaph: 'After miles across the world, your proudest crown was the warm table where everyone reached for seconds.',
      hint: 'Available during Lunar NY window: host the 24-dish reunion feast at Age 32'
    }
  ];

  // ==================== 2. THREE-ACT CAUSAL ECHO CHAINS ====================
  var ECHO_ANNOTATIONS = {
    playedRetro: { age: 6, label: 'Age 6 Shop Window' },
    lovedArt: { age: 6, label: 'Age 6 Watercolors' },
    youthPromise: { age: 16, label: 'Age 16 Rooftop Pact' },
    teenCoder: { age: 12, label: 'Age 12 Old Laptop' },
    garageStartup: { age: 22, label: 'Age 22 Garage Bet' },
    masterpieceDone: { age: 34, label: 'Age 34 Six-Month Forge' },
    stayedIndependent: { age: 42, label: 'Age 42 Refused Buyout' },
    patronLegend: { age: 42, label: 'Age 42 Creator Grants' },
    bottomFisher: { age: 34, label: 'Age 34 Contrarian Bet' },
    dreamEstate: { age: 52, label: 'Age 52 Coastal Sanctuary' },
    auroraDone: { age: 66, label: 'Age 66 Aurora Voyage' },
    wroteMemoir: { age: 66, label: 'Age 66 Candid Memoir' },
    scholarClan: { age: 30, label: 'Age 30 Seaside Library' },
    oceanVoyager: { age: 30, label: 'Age 30 Pacific Voyage' }
  };

  for (var i = 0; i < C.EVENTS.length; i++) {
    var ev = C.EVENTS[i];
    if (ev.reqFlag && ECHO_ANNOTATIONS[ev.reqFlag] && !ev.echoFrom) {
      ev.echoFrom = ECHO_ANNOTATIONS[ev.reqFlag];
    }
  }

  var ECHO_PAYOFF_EVENTS = [
    {
      min: 35, max: 52, reqFlag: 'playedRetro',
      echoFrom: { age: 6, label: 'Age 6 Retro Cartridge' },
      text: 'The discontinued retro cartridge you hugged at Age 6 inspired your million-selling collector\'s remake. Its opening title read: "For the kid outside the corner window."',
      fx: { wealth: 4, iq: 3, mood: 15 }, kind: 'secret'
    },
    {
      min: 31, max: 46, reqFlag: 'youthPromise',
      echoFrom: { age: 16, label: 'Age 16 Rooftop Soda' },
      text: 'Stranded at a rainy airport, your phone buzzed with a photo: your rooftop friend had turned that exact soda bottle cap into a keychain and carried it for fifteen years.',
      fx: { mood: 16, charm: 2, luck: 3 }, kind: 'secret'
    },
    {
      min: 42, max: 66, reqFlag: 'oldScroll',
      echoFrom: { age: 6, label: 'Age 6 Jade Bookmark' },
      text: 'At your career\'s toughest crossroads, you rediscovered the brass-and-jade bookmark from Age 6. An engraved maxim on its reverse sparked the breakthrough that flipped everything!',
      fx: { luck: 5, iq: 3, mood: 14 }, kind: 'secret'
    },
    {
      min: 38, max: 58, reqFlag: 'grandmaRecipe',
      echoFrom: { age: 12, label: 'Age 12 Grandma\'s Stove' },
      text: 'On a lonely winter night far from home, you cooked from Grandma\'s flour-dusted notebook. As the familiar aroma filled the kitchen, you felt quietly held across the years.',
      fx: { mood: 16, vit: 3, charm: 2 }, kind: 'secret'
    },
    {
      min: 34, max: 54, reqFlag: 'lovedArt',
      echoFrom: { age: 6, label: 'Age 6 Sunset Watercolor' },
      text: 'A museum retrospective hung your crooked Age 6 sunset sketch right beside your masterpiece, captioned: "The fire began with the very first brushstroke."',
      fx: { charm: 4, mood: 14, luck: 2 }, kind: 'secret'
    },
    {
      min: 33, max: 56, reqFlag: 'wildSpirit',
      echoFrom: { age: 12, label: 'Age 12 Stormy Wilderness' },
      text: 'When panic froze your whole team during a crisis, you remembered steering by starlight at Age 12, drew a calm escape route, and led everyone safely through!',
      fx: { vit: 3, luck: 4, wealth: 3, mood: 12 }, kind: 'epic'
    },
    {
      min: 35, max: 60, reqFlag: 'campusIdol',
      echoFrom: { age: 16, label: 'Age 16 Dusk Guitar Song' },
      text: 'Twenty years later, the shaky phone clip from your high school field sing-along went viral again with 100,000 comments; your old band reunited before midnight.',
      fx: { charm: 4, mood: 16, luck: 2 }, kind: 'secret'
    },
    {
      min: 58, max: 82, reqFlag: 'scholarClan',
      echoFrom: { age: 30, label: 'Age 30 Family Motto' },
      text: 'A younger heir accepted an international prize quoting the family motto you inscribed at Age 30, making your silver-haired eyes shine with pride.',
      fx: { mood: 18, luck: 4, wealth: 3 }, kind: 'secret'
    }
  ];

  for (var sc = 0; sc < SEASONAL_CHOICES.length; sc++) C.CHOICES.push(SEASONAL_CHOICES[sc]);
  for (var se = 0; se < SEASONAL_EVENTS.length; se++) C.EVENTS.push(SEASONAL_EVENTS[se]);
  for (var pe = 0; pe < ECHO_PAYOFF_EVENTS.length; pe++) C.EVENTS.push(ECHO_PAYOFF_EVENTS[pe]);
  for (var sen = 0; sen < SEASONAL_ENDINGS.length; sen++) C.ENDINGS.push(SEASONAL_ENDINGS[sen]);

  // ==================== 3. 2P OFFLINE SAME-SEED DUEL + LINEAGE + POSTER STRINGS ====================
  C.SEASONAL = {
    SEASONS: SEASONS,
    getActive: getActiveSeason
  };

  C.DUEL = {
    glyphs: ['SOL', 'LUN', 'AST', 'MAR', 'ENS', 'LYR', 'REX', 'LOT'],
    ui: {
      btnModeDuel: '2P Showdown',
      setupBadgeP1: '2P Fate Duel · Player 1 Goes First',
      setupBadgeP2: '2P Fate Duel · Player 2 Takes the Same Seed',
      seedLabel: '4-Rune Fate Code (Tap Runes · Identical Draft)',
      btnRandSeed: 'Shuffle',
      p1DoneBanner: 'Player 1 sealed their life (Age {age} · {score} pts)! Player 2 now drafts from the exact same 10 Fate Cards!',
      handoffTitle: 'Player 1 · Destiny Sealed!',
      handoffSub: 'Code [{code}] Run 1 locked (Age {age} · {tier} · {score} pts). Hand the phone to Player 2!',
      handoffTip: 'Player 2 receives the exact same 10 Fate Cards and worldline seed. Choices decide the crown.',
      handoffBtn: 'Player 2 Ready · Begin Run →',
      handoffAbort: 'Back to Solo Mode',
      resultTitle: '2P Same-Seed · Fate Showdown',
      p1Label: 'Player 1',
      p2Label: 'Player 2',
      winP1: 'Player 1 claims the Crown of Fate!',
      winP2: 'Player 2 pulls off the comeback Crown!',
      winTie: 'Exact Tie! Twin Legends of the Same Seed!',
      btnPoster: 'Open HD Showdown Poster (Save & Share)',
      btnRematch: 'Rematch Same Code',
      btnNewSeed: 'New Fate Code',
      buildVerdict: function (p1, p2) {
        var diff = Math.abs(p1.score - p2.score);
        if (p1.ending.id === p2.ending.id) {
          return 'Uncanny twist! Different paths, exact same destiny: both unlocked [' + p1.ending.stamp + ']!';
        }
        if (p1.score === p2.score) {
          return 'P1 became [' + p1.ending.stamp + '], P2 became [' + p2.ending.stamp + ']: dead even to the single point!';
        }
        var win = p1.score > p2.score ? 'Player 1' : 'Player 2';
        var wEnd = p1.score > p2.score ? p1.ending.stamp : p2.ending.stamp;
        var lEnd = p1.score > p2.score ? p2.ending.stamp : p1.ending.stamp;
        if (diff >= 3500) {
          return 'Wild divergence! Same 10 cards, yet ' + win + ' soared as [' + wEnd + '] by +' + diff + ' pts while the rival ended [' + lEnd + ']!';
        }
        return 'Razor-thin finish! ' + win + ' edged ahead by +' + diff + ' pts as [' + wEnd + '] against a fierce [' + lEnd + '] run!';
      }
    }
  };

  C.V42_UI = {
    echoBadgePrefix: 'Causal Echo · From ',
    tabLineage: 'Lineage',
    tabDynastyShort: 'Vault',
    tabEndingsShort: 'Endings',
    tabTalentsShort: 'Cards',
    lineageEmpty: 'No ancestral portraits yet. Complete any lifetime to carve your ancestor seal and bloodline into the Gilded Dynasty Tree!',
    lineageLegacyMigrate: 'Carried forward Gen {gen} prestige! Every lifetime from now on is permanently etched into the Dynasty Tree.',
    lineageSummaryFmt: function (gen, secretCnt, best) {
      return 'Gen ' + gen + ' · ' + secretCnt + '/4 Secret Paths · Peak ' + best + ' pts';
    },
    lineageInheritFmt: function (names) {
      return 'Inherited ➔ ' + names;
    },
    posterCardTitle: 'Imperial Gold · Legend Scroll',
    posterCardHint: '720x1080 HD Legend Scroll ready · Tap to expand & long-press save',
    posterOpenBtn: 'Open HD Scroll',
    posterModalTitle: 'Legend Scroll · Long-Press to Save',
    posterSaveHint: 'Long-press the image above on mobile to save & share your SSR Legend Scroll!',
    championSetupFmt: function (nick, score, note) {
      return 'Live #1 Champion: ' + nick + ' · ' + score + (note ? (' (' + note + ')') : '');
    },
    championBeatFmt: function (nick, gap) {
      if (gap <= 0) return 'New Crown Pace! You surpassed live #1 Champion [' + nick + ']!';
      return 'Live #1 Target: ' + gap + ' pts behind [' + nick + ']';
    },
    supporterSealText: 'Studio Supporter Seal Active · Free Sandbox Luck +1 & Spirit +5',
    seasonalBadgeEnd: 'Seasonal'
  };
})(window);
