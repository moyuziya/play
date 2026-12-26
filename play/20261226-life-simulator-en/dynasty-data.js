/* Defy Fate v4.3 Dynasty Expansion Module (EN) — Pure ES5, ZERO Han characters, ZERO LLM em-dashes
 * Appends: +24 Fate Card Talents (60 total), +8 Crossroads (24 total, incl. Symphony & Archaeology Secret Tracks),
 * +26 vivid Events, +12 Secret Track Fillers, +16 Legendary Endings (40 total), 6 Ancestral Heirlooms (Lv.0-5), 18 Claimable Bounties!
 */
(function (global) {
  'use strict';

  var C = global.LIFE_CONTENT;
  if (!C) return;

  C.UI.series = 'YU MO · Defy Fate';
  C.UI.endingSeries = 'YU MO · Century Legend Record';
  C.UI.rankEmpty = 'Board is open! Claim #1 this week!';
  for (var ei = 0; ei < C.EVENTS.length; ei++) {
    C.EVENTS[ei].text = C.EVENTS[ei].text.replace(/\u2014/g, ', ');
  }
  C.UI.trackNames.symphony = 'Symphony';
  C.UI.trackNames.archaeo = 'Relics';

  var EXTRA_TALENTS = [
    { id: 'symphony_ear', name: 'Absolute Pitch Prodigy', rarity: 'ssr', desc: 'Charm +3, Mind +2; guaranteed Vienna audition at Age 25 (Secret Symphony Track)', fx: { charm: 3, iq: 2, mood: 8 }, flag: 'canSymphony' },
    { id: 'relic_compass', name: 'Bronze Relic Compass', rarity: 'ssr', desc: 'Luck +4, Health +2; unlocks hidden Desert Star Map at Age 27 (Secret Archaeology Track)', fx: { luck: 4, vit: 2 }, flag: 'canArchaeo' },
    { id: 'dynasty_blood', name: 'Century Dynasty Bloodline', rarity: 'ssr', desc: 'Wealth +4, Charm +2, Luck +2; +25% bonus Fate Dust earned every lifetime', fx: { wealth: 4, charm: 2, luck: 2 }, flag: 'dynastyBlood' },
    { id: 'sage_heart', name: 'Luminous Heart', rarity: 'ssr', desc: 'Spirit +18, Luck +3; charity & mentorship choices echo doubly strong', fx: { mood: 18, luck: 3 }, flag: 'sageHeart' },
    { id: 'dragon_vein', name: 'Late-Blooming Phoenix', rarity: 'ssr', desc: 'Humble youth; every 5 years past Age 35 grants automatic Wealth & Luck surge', fx: { vit: 2, luck: 3 }, flag: 'dragonVein' },

    { id: 'violin_soul', name: 'Stradivarius Hands', rarity: 'epic', desc: 'Charm +3, Spirit +10; electric stage presence in classical concert halls', fx: { charm: 3, mood: 10 }, flag: 'violinSoul' },
    { id: 'desert_hawk', name: 'Desert Star-Seeker', rarity: 'epic', desc: 'Health +3, Luck +2; unearths hidden chambers on expedition arcs', fx: { vit: 3, luck: 2 }, flag: 'desertHawk' },
    { id: 'tea_master', name: 'Mountain Tea Sommelier', rarity: 'epic', desc: 'Spirit +14, Health +2; turns rivals into lifelong allies over oolong', fx: { mood: 14, vit: 2, charm: 1 }, flag: 'teaMaster' },
    { id: 'quant_mind', name: 'Quantitative Game Theorist', rarity: 'epic', desc: 'Mind +4, Wealth +1; thrives during market crashes', fx: { iq: 4, wealth: 1 }, flag: 'quantMind' },
    { id: 'ink_callig', name: 'Master Calligrapher', rarity: 'epic', desc: 'Charm +2, Mind +2, Spirit +8; prized brushwork sought by collectors', fx: { charm: 2, iq: 2, mood: 8 }, flag: 'inkMaster' },
    { id: 'sea_captain', name: 'Bluewater Sailing Heir', rarity: 'epic', desc: 'Health +3, Wealth +2; drawn to round-the-world ocean voyages', fx: { vit: 3, wealth: 2 }, flag: 'seaCaptain' },

    { id: 'vinyl_ear', name: 'Midnight Vinyl Curator', rarity: 'rare', desc: 'Charm +1, Spirit +8; hears hidden magic in forgotten records', fx: { charm: 1, mood: 8 }, flag: 'vinylEar' },
    { id: 'watchmaker', name: 'Horologist Precision', rarity: 'rare', desc: 'Mind +2, Health +1; obsessed with craft built to last a century', fx: { iq: 2, vit: 1 }, flag: 'watchmaker' },
    { id: 'mountain_tea', name: 'Alpine Herbalist', rarity: 'rare', desc: 'Health +3, Luck +1; keeps vibrant longevity into old age', fx: { vit: 3, luck: 1 }, flag: 'herbalist' },
    { id: 'chess_fox', name: 'Park Chess Strategist', rarity: 'rare', desc: 'Mind +2, Luck +1; reads negotiations three moves ahead', fx: { iq: 2, luck: 1 }, flag: 'chessFox' },
    { id: 'lens_poet', name: '35mm Street Poet', rarity: 'rare', desc: 'Charm +2, Spirit +6; candid snapshots land magazine covers', fx: { charm: 2, mood: 6 }, flag: 'lensPoet' },
    { id: 'baker_dawn', name: '5 AM Sourdough Baker', rarity: 'rare', desc: 'Spirit +10, Health +1; warm crusts heal a whole neighborhood', fx: { mood: 10, vit: 1 }, flag: 'bakerDawn' },
    { id: 'star_gazer', name: 'Observatory Night-Watch', rarity: 'rare', desc: 'Mind +2, Luck +1; perspective bigger than everyday stress', fx: { iq: 2, luck: 1 }, flag: 'starGazer' },

    { id: 'lucky_cat', name: 'Corner Lucky Charm', rarity: 'common', desc: 'Wealth +1, Luck +1; small windfalls keep pockets warm', fx: { wealth: 1, luck: 1 } },
    { id: 'morning_swim', name: 'Cold-Plunge Swimmer', rarity: 'common', desc: 'Health +2; winter mornings feel effortless', fx: { vit: 2 } },
    { id: 'sketch_pad', name: 'Pocket Sketchbook', rarity: 'common', desc: 'Charm +1, Spirit +5; turns mundane commutes into art', fx: { charm: 1, mood: 5 } },
    { id: 'memory_palace', name: 'Memory Palace Spark', rarity: 'common', desc: 'Mind +2; recalls details read a decade ago', fx: { iq: 2 } },
    { id: 'warm_tea', name: 'Herbal Thermos Devotee', rarity: 'common', desc: 'Health +1, Spirit +5; steady wellness through every decade', fx: { vit: 1, mood: 5 } },
    { id: 'street_cat', name: 'Porch Calico Friend', rarity: 'common', desc: 'Spirit +8; a soft greeting waits at your door every evening', fx: { mood: 8 } }
  ];

  var EXTRA_CHOICES = [
    {
      id: 'c_secret_symphony', age: 25,
      bypassIfFlag: 'canSymphony',
      reqAnyFlag: ['canSymphony', 'violinSoul', 'guitarist', 'vinylEar'], minCharm: 10,
      title: '[SECRET] Age 25 · Midnight Audition at Vienna’s Golden Hall',
      prompt: 'Your improvised sonata recording crossed oceans. A legendary conductor wires a gold invitation asking you to devote your life to the podium:',
      options: [
        { label: 'Take the baton and enter [Symphony Virtuoso]!', hint: 'Unlocks Secret Symphony Track · Charm +4, Mind +3', fx: { charm: 4, iq: 3, mood: 14 }, setTrack: 'symphony', setFlag: 'inSymphony', log: 'Your opening downbeat echoed beneath gilded chandeliers; Europe remembered your name overnight!', kind: 'secret' },
        { label: 'Fuse symphonic scores into indie video games', hint: 'Mind +3, Wealth +4 · Iconic soundtrack', fx: { iq: 3, wealth: 4, mood: 10 }, setTrack: 'indie', setFlag: 'gameComposer', log: 'Players sat weeping on the title screen long after credits rolled.', kind: 'epic' },
        { label: 'Launch free youth orchestras across mountain towns', hint: 'Luck +4, Spirit +16 · Living gift', fx: { luck: 4, mood: 16, charm: 2 }, setFlag: 'musicMentor', log: 'Bright violin bows rose inside rural schoolrooms, outweighing every trophy.', kind: 'epic' }
      ]
    },
    {
      id: 'c_secret_archaeo', age: 27,
      bypassIfFlag: 'canArchaeo',
      reqTrackNotList: ['symphony'],
      reqAnyFlag: ['canArchaeo', 'desertHawk', 'oldScroll'], minLuck: 9,
      title: '[SECRET] Age 27 · The Star Map Inside a Silk Road Scroll',
      prompt: 'Brushing centuries of silt off a damaged scroll reveals a crisp celestial map pointing to a vanished desert citadel:',
      options: [
        { label: 'Lead an expedition deep into the dunes: [Lost Relic Explorer]!', hint: 'Unlocks Secret Archaeology Track · Health +4, Luck +4', fx: { vit: 4, luck: 4, iq: 2, mood: 14 }, setTrack: 'archaeo', setFlag: 'inArchaeo', log: 'As dawn wind cleared the ridge, a two-thousand-year-old bronze gate gleamed in the sand!', kind: 'secret' },
        { label: 'Donate the map and become Chief Curator of the National Museum', hint: 'Mind +4, Charm +2 · Cultural icon', fx: { iq: 4, charm: 2, mood: 12 }, setFlag: 'museumDean', log: 'Three-mile queues formed outside your exhibition as ancient history came alive.', kind: 'epic' },
        { label: 'Craft museum-grade heritage tabletop art inspired by the scroll', hint: 'Wealth +5, Spirit +8', fx: { wealth: 5, mood: 8, charm: 2 }, setFlag: 'craftMogul', log: 'Collectors across thirty countries chased every numbered edition.', kind: 'epic' }
      ]
    },
    {
      id: 'c_symphony_climax', age: 48,
      reqTrack: 'symphony',
      title: '[SYMPHONY] Age 48 · Global New Year Concert Finale',
      prompt: 'Broadcast live to 160 countries from the world’s grandest concert stage, which crowning premiere defines your legacy?',
      options: [
        { label: 'Premiere your original epic symphony "Eternal Horizon"!', hint: 'Unlocks Secret SSR [Golden Hall Virtuoso]', fx: { charm: 5, iq: 4, mood: 20, luck: 4 }, setFlag: 'symphonySaint', log: 'Three seconds of breathless silence broke into thunderous applause; your score entered the permanent canon!', kind: 'secret' },
        { label: 'Perform an open-air night concert alongside 100 street musicians', hint: 'Unlocks S [Maestro of the Streets]', fx: { mood: 22, luck: 5, charm: 3 }, setFlag: 'streetMaestro', log: 'No tuxedos, no tickets. Thirty thousand voices hummed together beneath warm harbor stars.', kind: 'secret' },
        { label: 'Found the International Youth Conservatory', hint: 'Wealth +5 · Shapes future legends', fx: { wealth: 5, iq: 3, mood: 14 }, setFlag: 'musicDean', log: 'For thirty years, concertmasters worldwide traced their spark back to your studio.', kind: 'epic' }
      ]
    },
    {
      id: 'c_archaeo_climax', age: 50,
      reqTrack: 'archaeo',
      title: '[RELICS] Age 50 · Unsealing the Bronze Star Citadel!',
      prompt: 'After twenty years of desert storms, the inner stone doors swing open to reveal an intact celestial astrolabe and jade chronicles:',
      options: [
        { label: 'Preserve the site in place as a living desert sanctuary museum', hint: 'Unlocks Secret SSR [Guardian of Lost Worlds]', fx: { iq: 5, luck: 5, vit: 3, mood: 18 }, setFlag: 'relicGuardian', log: 'You saved an entire lost civilization intact; historians named the era after you!', kind: 'secret' },
        { label: 'Decode the ancient astronomical math etched on the bronze astrolabe', hint: 'Unlocks SSR [Chronicle Cipher Master]', fx: { iq: 6, wealth: 4, luck: 4, mood: 16 }, setFlag: 'cipherMaster', log: 'Two-thousand-year-old orbital formulas awakened in your notes as astrophysicists stood and cheered!', kind: 'secret' },
        { label: 'Film your twenty-year odyssey as a global documentary epic', hint: 'Charm +4, Wealth +5 · Beloved explorer', fx: { charm: 4, wealth: 5, mood: 15 }, setFlag: 'adventureIcon', log: 'An entire generation packed backpacks to see earth’s hidden wonders because of your lens.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age30_dynasty', age: 30,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 30 · Laying Your Family Cornerstone',
      prompt: 'Standing firm at thirty with hard-won savings, what enduring pillar will anchor your family dynasty?',
      options: [
        { label: 'Build a seaside library home rooted in lifelong learning', hint: 'Wealth +3, Mind +2, Spirit +10', fx: { wealth: 3, iq: 2, mood: 10 }, setFlag: 'scholarClan', log: 'Salt air drifted past floor-to-ceiling shelves; you inscribed the family motto on page one.', kind: 'good' },
        { label: 'Establish a generational trust investing in frontier breakthroughs', hint: 'Wealth +5, Luck +2', fx: { wealth: 5, luck: 2 }, setFlag: 'wealthClan', log: 'Quiet compounding took root, planting an oak tree meant to shade five generations.', kind: 'epic' },
        { label: 'Buy a bluewater catamaran and sail across the Pacific with family', hint: 'Health +3, Spirit +14, Charm +2', fx: { vit: 3, mood: 14, charm: 2 }, setFlag: 'oceanVoyager', log: 'Trade winds snapped white canvas taut as dolphins raced the bow.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age60_legacy', age: 60,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 60 · Sealing the Family Heirloom',
      prompt: 'At sixty, you seal one treasured keepsake inside the Dynasty Vault for future generations of your lineage:',
      options: [
        { label: 'Seal your handwritten notebooks of every lesson & turning point', hint: 'Mind +3, Luck +3 · Bonus Fate Dust', fx: { iq: 3, luck: 3, mood: 10 }, setFlag: 'heirloomNotes', log: 'Inside the cover you wrote: "Walk steadily. Time always sides with honest craft."', kind: 'epic' },
        { label: 'Seal a solid gold pocket watch engraved with the family crest', hint: 'Wealth +4, Spirit +10', fx: { wealth: 4, mood: 10 }, setFlag: 'heirloomGold', log: 'Its steady tick reminded every heir that an hour matters far more than gold.', kind: 'good' },
        { label: 'Seal a thirty-year oak cask of orchard honey wine', hint: 'Health +3, Spirit +14', fx: { vit: 3, mood: 14, charm: 2 }, setFlag: 'heirloomWine', log: 'Decades turned every bitter mile into warm, amber sweetness.', kind: 'good' }
      ]
    },
    {
      id: 'c_age42_secondact', age: 38,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 38 · The Midlife Second Act',
      prompt: 'Halfway down the road, a quiet fire still burns inside. Where do you stake your next bold decade?',
      options: [
        { label: 'Launch an open fellowship mentoring young builders for free', hint: 'Mind +3, Luck +3 · Living legacy', fx: { iq: 3, luck: 3, mood: 12 }, setFlag: 'patronLegend', log: 'A hundred proteges rose from your small workshop, proving generosity outlasts titles.', kind: 'epic' },
        { label: 'Reinvest steadily into timeless real-world craft & trust assets', hint: 'Wealth +4 · Quiet fortress', fx: { wealth: 4, iq: 2, mood: 6 }, setFlag: 'wealthClan', log: 'Skipping hype cycles built a quiet financial moat that shielded your whole house.', kind: 'good' },
        { label: 'Take a six-month rail sabbatical and publish a candid memoir', hint: 'Spirit +15, Charm +2 · Beloved book', fx: { mood: 15, charm: 2, vit: 2 }, setFlag: 'wroteMemoir', log: 'Strangers on commuter trains wrote to say your slim book carried them through winter.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age72_reunion', age: 72,
      reqTrackNotList: ['xianxia'],
      title: 'Age 72 · The Half-Century Reunion',
      prompt: 'Golden autumn leaves drift down as friends from your eighteen-year-old summer gather one more time:',
      options: [
        { label: 'Book the old teahouse and toast every unspoken thank-you', hint: 'Spirit +16, Luck +3 · Zero regrets', fx: { mood: 16, luck: 3, vit: 2 }, setFlag: 'streetSage', log: 'Silver-haired kids laughed until tears rolled down, right back at eighteen.', kind: 'epic' },
        { label: 'Bring the next generation along to pass the family lantern', hint: 'Wealth +3, Mind +2 · Passing the torch', fx: { wealth: 3, iq: 2, mood: 12 }, setFlag: 'heirloomNotes', log: 'Seeing bright sparks in younger eyes told you the story was only getting better.', kind: 'good' },
        { label: 'Sail north together to catch the aurora promised fifty years ago', hint: 'Charm +2, Spirit +18 · Timeless romance', fx: { charm: 2, mood: 18, vit: 2 }, setFlag: 'auroraDone', log: 'Emerald ribbons danced across Arctic stars; wonder never had an expiration date.', kind: 'secret' }
      ]
    }
  ];

  var EXTRA_EVENTS = [
    { min: 26, max: 58, reqTrack: 'symphony', text: '[Symphony] Stepping in at Salzburg on two hours notice, your finale drew a rain of white roses!', fx: { charm: 4, luck: 3, mood: 14 }, kind: 'secret' },
    { min: 30, max: 66, reqTrack: 'symphony', text: '[Symphony] Your vinyl box set sold out worldwide in ten minutes; critics called it spun moonlight.', fx: { wealth: 4, charm: 3, mood: 12 }, kind: 'epic' },
    { min: 28, max: 58, reqTrack: 'archaeo', text: '[Relics] Beneath wind-carved cliffs you uncovered an untouched gilt bronze tally, electrifying the dig!', fx: { iq: 3, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 40, max: 85, reqTrack: 'archaeo', text: '[Relics] Your forensic archive helped repatriate three priceless ancient bronzes home.', fx: { charm: 4, luck: 4, mood: 16 }, kind: 'secret' },
    { min: 35, max: 65, reqFlag: 'dragonVein', text: 'Ten years of quiet groundwork erupted at once, propelling your reputation and fortune skyward.', fx: { wealth: 5, luck: 4, iq: 2, mood: 12 }, kind: 'secret' },
    { min: 20, max: 55, reqFlag: 'teaMaster', text: 'Over one pot of rare mountain oolong, two bitter industry rivals laughed and signed peace.', fx: { charm: 3, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 22, max: 55, reqFlag: 'quantMind', text: 'During a flash market panic, your calm probability model returned triple digits.', fx: { wealth: 5, iq: 3, mood: 8 }, kind: 'epic' },
    { min: 18, max: 60, reqFlag: 'inkMaster', text: 'Your calligraphy scroll fetched a record bid at charity auction, funding two rural schools.', fx: { charm: 3, luck: 4, mood: 12 }, kind: 'epic' },
    { min: 25, max: 65, reqFlag: 'seaCaptain', text: 'Rounding the Cape of Good Hope under twin rainbows gave you the proudest photo of your life.', fx: { vit: 4, mood: 14, charm: 2 }, kind: 'epic' },
    { min: 24, max: 58, reqFlag: 'gameComposer', text: 'Fans packed symphony halls in Tokyo and London for a live concert of your game scores.', fx: { charm: 3, wealth: 3, mood: 14 }, kind: 'epic' },
    { min: 24, max: 55, reqFlag: 'bakerDawn', text: 'At 5 AM your corner oven warmed the avenue with caramelized crust and neighborly smiles.', fx: { wealth: 2, mood: 12, vit: 2 }, kind: 'good' },
    { min: 22, max: 58, reqFlag: 'watchmaker', text: 'Your three-year handmade celestial tourbillon entered Geneva’s permanent museum collection.', fx: { iq: 3, wealth: 4, charm: 2 }, kind: 'epic' },
    { min: 32, max: 68, reqFlag: 'oceanVoyager', text: 'Snorkeling turquoise lagoons with family felt wealthier than any penthouse.', fx: { mood: 14, vit: 2 }, kind: 'good' },
    { min: 32, max: 75, reqFlag: 'scholarClan', text: 'Weekend reading nights at your seaside library lit up an entire coastal town.', fx: { mood: 12, iq: 2, luck: 2 }, kind: 'good' },
    { min: 35, max: 78, reqFlag: 'wealthClan', text: 'Two decades of disciplined trust compounding now fund clean-ocean initiatives worldwide.', fx: { wealth: 5, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 16, max: 45, reqFlag: 'lensPoet', text: 'Your rain-soaked commuter portrait won Photo of the Year and touched millions online.', fx: { charm: 3, mood: 10, luck: 2 }, kind: 'epic' },
    { min: 36, max: 85, reqTrack: 'symphony', text: '[Symphony] Writing Winter Nocturne in an alpine cabin gave pianists worldwide a new classic.', fx: { iq: 3, mood: 14, luck: 2 }, kind: 'secret' },
    { min: 33, max: 68, reqTrack: 'archaeo', text: '[Relics] Star sightings at your desert camp pinpointed a lost Silk Road caravan oasis.', fx: { vit: 3, iq: 3, mood: 12 }, kind: 'epic' },
    { min: 18, max: 60, reqFlag: 'chessFox', text: 'At a deadlocked negotiation, your quiet double-fork proposal won smiles and signatures.', fx: { iq: 2, wealth: 3, luck: 2 }, kind: 'good' },
    { min: 20, max: 65, reqFlag: 'herbalist', text: 'An alpine herbal infusion healed a nagging ailment and added decades of spring to your step.', fx: { vit: 4, mood: 8 }, kind: 'good' },
    { min: 16, max: 52, reqFlag: 'vinylEar', text: 'You rescued an uncataloged master tape at a flea market, thrilling European classical archivists.', fx: { charm: 2, luck: 2, mood: 10 }, kind: 'epic' },
    { min: 18, max: 55, reqFlag: 'starGazer', text: 'On a freezing observatory shift you logged a new comet arc; astronomers named it after you!', fx: { iq: 3, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 30, max: 72, reqFlag: 'musicMentor', text: 'A violinist from your rural youth camp won a conservatory seat and wrote thanking you for lighting her path.', fx: { luck: 3, mood: 14, charm: 2 }, kind: 'epic' },
    { min: 32, max: 70, reqFlag: 'craftMogul', text: 'Your Silk Road bronze astrolabe tabletop edition won International Design Gold in Paris and Tokyo.', fx: { wealth: 4, charm: 2, mood: 10 }, kind: 'epic' },
    { min: 32, max: 64, reqTrack: 'symphony', text: '[Symphony] Rehearsing Movement III on a rainy Prague evening brought tears to the principal cellist.', fx: { charm: 3, iq: 2, mood: 12 }, kind: 'epic' },
    { min: 35, max: 66, reqTrack: 'archaeo', text: '[Relics] Piecing together weathered limestone fragments restored a lost frontier poem from two millennia ago.', fx: { iq: 3, vit: 2, mood: 12 }, kind: 'epic' }
  ];

  var EXTRA_FILLERS = [
    { min: 25, max: 95, reqTrack: 'symphony', text: '[Symphony] Morning light warmed the ebony grand piano as you tuned every phrasing note by ear.', fx: { charm: 1, mood: 5 }, kind: 'good' },
    { min: 25, max: 95, reqTrack: 'symphony', text: '[Symphony] Annotating a century-old orchestral manuscript in red pencil revealed a fresh crescendo.', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 25, max: 95, reqTrack: 'symphony', text: '[Symphony] Backstage after encore, an elderly listener handed you a charcoal sketch of your podium silhouette.', fx: { mood: 6, luck: 1 }, kind: 'good' },
    { min: 25, max: 95, reqTrack: 'symphony', text: '[Symphony] Testing a 300-year spruce violin with an old luthier filled the workshop with cedar and rosin.', fx: { charm: 1, mood: 5 }, kind: 'normal' },
    { min: 25, max: 95, reqTrack: 'symphony', text: '[Symphony] Hearing a busker play your nocturne outside the hall, you slipped front-row tickets into his case.', fx: { mood: 6, charm: 1 }, kind: 'good' },
    { min: 25, max: 95, reqTrack: 'symphony', text: '[Symphony] Spent a quiet week polishing brass voicings until every silence felt charged with stars.', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '[Relics] Tracing bronze inscriptions by lantern light inside your oasis tent while desert wind hummed outside.', fx: { iq: 1, mood: 5 }, kind: 'good' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '[Relics] Brushing fine ochre dust from a ceramic shard uncovered crisp vermilion cloud motifs.', fx: { luck: 1, mood: 5 }, kind: 'good' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '[Relics] Shared salted milk tea by the campfire as local guides sang ballads of vanished caravan towns.', fx: { vit: 1, mood: 6 }, kind: 'good' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '[Relics] Cross-checking Silk Road coinage in the museum lab closed a century-old timeline gap.', fx: { iq: 1, mood: 4 }, kind: 'normal' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '[Relics] Surveyed wind-carved ridges at dusk as sunset turned the canyon floor to molten gold.', fx: { vit: 1, mood: 5 }, kind: 'normal' },
    { min: 27, max: 95, reqTrack: 'archaeo', text: '[Relics] Indexed three crates of field logs and radiocarbon reports, every margin dusted with desert sand.', fx: { iq: 1, luck: 1 }, kind: 'normal' }
  ];

  var EXTRA_ENDINGS = [
    { id: 'e_symphony_saint', name: 'Golden Hall Virtuoso', tier: 'SSR', stamp: 'VIRTUOSO', epitaph: 'Your premiere of Eternal Horizon held the world breathless; its cadence outlives the century.', hint: 'Premiere Eternal Horizon on the Symphony track at Age 48' },
    { id: 'e_relic_guardian', name: 'Guardian of Lost Worlds', tier: 'SSR', stamp: 'GUARDIAN', epitaph: 'Twenty years of sandstorms paid off: you returned a vanished kingdom intact to humanity.', hint: 'Preserve the desert citadel on the Archaeology track' },
    { id: 'e_cipher_master', name: 'Chronicle Cipher Master', tier: 'SSR', stamp: 'DECIPHERED', epitaph: 'Your mind bridged two millennia, unlocking ancient star math that stunned modern science.', hint: 'Decode the bronze astrolabe on the Archaeology track' },
    { id: 'e_dynasty_supreme', name: 'Founder of a Century Dynasty', tier: 'SSR', stamp: 'DYNASTY', epitaph: 'Across generations your house stood tall, passing wisdom and courage down an unbroken line.', hint: 'Reach Generation 3+ with a 16,000+ Legacy Score' },
    { id: 'e_street_maestro', name: 'Maestro of the Streets', tier: 'S', stamp: 'MAESTRO', epitaph: 'Thirty thousand strangers singing beneath harbor stars outshone every gilded trophy.', hint: 'Choose the open-air street concert on the Symphony track' },
    { id: 'e_game_composer', name: 'Symphonic Game Auteur', tier: 'S', stamp: 'COMPOSER', epitaph: 'Players forget boss patterns, yet your title-screen cello theme stays in their hearts forever.', hint: 'Fuse symphonic scores into indie games at Age 25' },
    { id: 'e_museum_dean', name: 'Keeper of Living History', tier: 'S', stamp: 'CURATOR', epitaph: 'You taught ancient bronze and silk to speak again to a restless new century.', hint: 'Become Chief Curator on the Silk Road scroll fork' },
    { id: 'e_adventure_icon', name: 'Horizon Explorer Icon', tier: 'S', stamp: 'EXPLORER', epitaph: 'Your documentary handed a whole generation the courage to chase distant horizons.', hint: 'Film your expedition epic at Age 50' },
    { id: 'e_ocean_captain', name: 'Master of Seven Seas', tier: 'S', stamp: 'CAPTAIN', epitaph: 'White canvas over three oceans: your compass always pointed straight toward open freedom.', hint: 'Sail the oceans with high Health & Spirit' },
    { id: 'e_music_dean', name: 'Conservatory Laureate', tier: 'A', stamp: 'MENTOR', epitaph: 'Half a century later, soloists on every continent still bow with your phrasing.', hint: 'Found the International Youth Conservatory' },
    { id: 'e_scholar_clan', name: 'Seaside House of Letters', tier: 'A', stamp: 'SCHOLARS', epitaph: 'Fortunes rise and ebb like tides, yet a shelf of honest books lasts five generations.', hint: 'Build the seaside library home & finish with high Mind' },
    { id: 'e_tea_sage', name: 'Cloud-Mist Tea Sage', tier: 'A', stamp: 'TEA SAGE', epitaph: 'One fragrant pour dissolved bitter rivalries and left serenity in every cup.', hint: 'Hold Mountain Tea Sommelier with high Spirit' },
    { id: 'e_ink_legend', name: 'Master of Living Ink', tier: 'A', stamp: 'CALLIGRAPHER', epitaph: 'Bold brushwork worth a fortune, quietly turned into sunlit rural classrooms.', hint: 'Hold Master Calligrapher with high Charm' },
    { id: 'e_quant_emperor', name: 'Silent Market Architect', tier: 'A', stamp: 'QUANT KING', epitaph: 'Where others heard chaos, you heard pure geometry and compounded serenely.', hint: 'Hold Quantitative Game Theorist with high Wealth' },
    { id: 'e_dawn_baker', name: 'Heart of the Morning Street', tier: 'B', stamp: 'ARTISAN', epitaph: 'Your 5 AM hearth glow warmed more souls than every neon billboard downtown.', hint: 'Hold 5 AM Sourdough Baker and live happily' },
    { id: 'e_heirloom_keeper', name: 'Keeper of the Sealed Chronicle', tier: 'B', stamp: 'HEIRLOOM', epitaph: 'You sealed a lifetime of handwritten craft and passed the key smiling to the next generation.', hint: 'Seal your handwritten notebooks at Age 60 and live past 65' }
  ];

  for (var t = 0; t < EXTRA_TALENTS.length; t++) C.TALENTS.push(EXTRA_TALENTS[t]);
  for (var ch = 0; ch < EXTRA_CHOICES.length; ch++) C.CHOICES.push(EXTRA_CHOICES[ch]);
  for (var ev = 0; ev < EXTRA_EVENTS.length; ev++) C.EVENTS.push(EXTRA_EVENTS[ev]);
  for (var fl = 0; fl < EXTRA_FILLERS.length; fl++) C.FILLER_POOL.push(EXTRA_FILLERS[fl]);
  for (var en = 0; en < EXTRA_ENDINGS.length; en++) C.ENDINGS.push(EXTRA_ENDINGS[en]);

  var HEIRLOOMS = [
    { id: 'chronicle', maxLv: 5, baseCost: 60, stepCost: 55, name: 'Gilded Chronicle', desc: '+1 Starting Birth Destiny Point per level (up to 25 pts)' },
    { id: 'abacus',    maxLv: 5, baseCost: 65, stepCost: 60, name: 'Jade Abacus',      desc: '+1 Starting Wealth & +15% Fate Dust earned per level' },
    { id: 'compass',   maxLv: 5, baseCost: 75, stepCost: 70, name: 'Astral Compass',   desc: '+1 Free Sandbox Reroll & higher Gold SSR Fate Card drop rate per level' },
    { id: 'cauldron',  maxLv: 5, baseCost: 65, stepCost: 60, name: 'Elixir Cauldron',  desc: '+1 Starting Health & stronger late-life longevity per level' },
    { id: 'study',     maxLv: 5, baseCost: 70, stepCost: 65, name: 'Rosewood Study',   desc: '+1 Starting Mind per level (+1 Charm at Lv.3 & Lv.5)' },
    { id: 'casket',    maxLv: 5, baseCost: 90, stepCost: 85, name: 'Fate Casket',      desc: '+1 Starting Luck per level; Lv.3 lets you carry 2 Talents on Reincarnation!' }
  ];

  var BOUNTIES = [
    { id: 'lb_run1',   dust: 60,  target: 1,     stat: 'runs',        name: 'First Turning',     desc: 'Complete 1 full lifetime' },
    { id: 'lb_run5',   dust: 130, target: 5,     stat: 'runs',        name: 'Five Generations',  desc: 'Guide 5 generations of your dynasty' },
    { id: 'lb_run15',  dust: 260, target: 15,    stat: 'runs',        name: 'Fifteen Legacies',  desc: 'Guide 15 generations of your dynasty' },
    { id: 'lb_end3',   dust: 80,  target: 3,     stat: 'endings',     name: 'First Paths',       desc: 'Unlock 3 distinct endings in the Codex' },
    { id: 'lb_end10',  dust: 180, target: 10,    stat: 'endings',     name: 'Ten Destinies',     desc: 'Unlock 10 distinct endings' },
    { id: 'lb_end20',  dust: 320, target: 20,    stat: 'endings',     name: 'Half the Chronicle',desc: 'Unlock 20 distinct endings' },
    { id: 'lb_end40',  dust: 680, target: 40,    stat: 'endings',     name: 'Legend Collector',  desc: 'Unlock 40 distinct legendary endings in your Dynasty Hall' },
    { id: 'lb_tal15',  dust: 90,  target: 15,    stat: 'talents',     name: 'Card Hunter',      desc: 'Collect 15 Destiny Fate Cards' },
    { id: 'lb_tal35',  dust: 200, target: 35,    stat: 'talents',     name: 'Star Archivist',    desc: 'Collect 35 Destiny Fate Cards' },
    { id: 'lb_tal60',  dust: 480, target: 60,    stat: 'talents',     name: 'Full Card Vault',       desc: 'Collect all 60 Destiny Fate Cards (60/60)' },
    { id: 'lb_ssr1',   dust: 120, target: 1,     stat: 'ssrCount',    name: 'First Legend',      desc: 'Unlock any 1 SSR ending' },
    { id: 'lb_ssr5',   dust: 320, target: 5,     stat: 'ssrCount',    name: 'Fivefold Myth',     desc: 'Unlock 5 distinct SSR endings' },
    { id: 'lb_sc12k',  dust: 140, target: 12000, stat: 'bestScore',   name: '12K Milestone',     desc: 'Reach 12,000 Legacy Score in one life' },
    { id: 'lb_sc18k',  dust: 280, target: 18000, stat: 'bestScore',   name: '18K Luminary',      desc: 'Reach 18,000 Legacy Score in one life' },
    { id: 'lb_daily1', dust: 100, target: 1,     stat: 'dailyWins',   name: 'Daily Seed Debut',  desc: 'Finish 1 Daily Seed lifetime' },
    { id: 'lb_daily3', dust: 220, target: 3,     stat: 'dailyStreak', name: 'Three-Day Bond',    desc: 'Reach a 3-day consecutive Daily Seed streak' },
    { id: 'lb_hl5',    dust: 140, target: 5,     stat: 'heirloomLv',  name: 'Family Vault',      desc: 'Reach 5 total Ancestral Heirloom levels' },
    { id: 'lb_hl18',   dust: 380, target: 18,    stat: 'heirloomLv',  name: 'Immortal House',    desc: 'Reach 18 total Ancestral Heirloom levels' }
  ];

  var DYNASTY_RANKS = [
    { minGen: 1,  name: 'Humble Spark' },
    { minGen: 3,  name: 'Rising Force' },
    { minGen: 6,  name: 'Realm Titan' },
    { minGen: 10, name: 'Century Clan' },
    { minGen: 16, name: 'Imperial House' },
    { minGen: 25, name: 'Celestial Dynasty' }
  ];

  C.DYNASTY = {
    HEIRLOOMS: HEIRLOOMS,
    BOUNTIES: BOUNTIES,
    RANKS: DYNASTY_RANKS,
    ui: {
      dustFmt: function (n) { return 'Dust ' + n; },
      genFmt: function (g, rank) { return 'Gen ' + g + ' · ' + rank; },
      dailyStreakFmt: function (n) { return n + 'd Streak'; },
      tabDynasty: 'Dynasty',
      heirloomHead: '6 Ancestral Heirlooms (Permanent Dynasty Boosts)',
      bountyHead: '18 Dynasty Bounties (Claim Fate Dust)',
      upgradeFmt: function (c) { return 'Refine ' + c; },
      maxLabel: 'MAX',
      claimFmt: function (d) { return 'Claim +' + d; },
      claimLockedFmt: function (d) { return '+' + d + ' Dust'; },
      claimedLabel: 'Claimed',
      dailyFairNote: 'Daily Seed is globally fair (Heirloom stat boosts apply in Free Sandbox)',
      dailyHookOpenFmt: function (st) {
        return 'Daily Seed: Open (+80 Dust) · ' + st + 'd Streak · Day 3 +150 / Day 7 +350 Chest';
      },
      dailyHookDoneFmt: function (st) {
        var to3 = st < 3 ? (3 - st) : 0;
        var to7 = 7 - (st % 7 || 7);
        var nextTip = to3 > 0 ? (to3 + 'd to +150 Chest') : (to7 + 'd to +350 Chest');
        return 'Daily Seed: Cleared ✓ · ' + st + 'd Streak · ' + nextTip;
      },
      lackDust: 'Need more Fate Dust! Finish a life or claim Bounties.',
      dustEarnedFmt: function (d, total, dailyBonus, chestBonus, isSpeedSkip) {
        if (isSpeedSkip) return 'Early speedrun grants no daily or repeat Dust (Vault: ' + total + ')';
        if (chestBonus > 0) return 'Earned +' + d + ' Dust (incl. Daily Streak Chest +' + chestBonus + ') · Vault: ' + total;
        if (dailyBonus > 0) return 'Earned +' + d + ' Dust (incl. Daily Seed Clear +' + dailyBonus + ') · Vault: ' + total;
        return 'Earned +' + d + ' Fate Dust (Vault: ' + total + ')';
      },
      inheritMultiTitle: function (n) { return 'Reincarnation Gift · Carry up to ' + n + ' Talents'; },
      inheritConfirm: 'Reincarnate with Selected →'
    }
  };
})(window);
