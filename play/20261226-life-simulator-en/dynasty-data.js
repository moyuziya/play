/* Defy Fate v5.0 Dynasty & 10h+ Longevity Expansion (EN) · Pure ES5, ZERO Han characters, ZERO em-dashes
 * Appends: +24 Fate Cards (60 total), +8 Crossroads (24 total, incl. Symphony & Archaeology + stat checks),
 * +34 vivid Events, +12 Secret Track Fillers (94 total), +16 Legendary Endings (40+4=44 total),
 * 12 Named Fate Card Synergies, 5 Tribulation Realms, 6 Ancestral Relics (Lv.0-10), 24 Claimable Bounties!
 */
(function (global) {
  'use strict';

  var C = global.LIFE_CONTENT;
  if (!C) return;

  C.UI.series = 'YU MO · Defy Fate';
  C.UI.endingSeries = 'YU MO · Century Legend Record';
  C.UI.rankEmpty = 'Board is open: claim #1 this week!';
  C.UI.trackNames.symphony = 'Symphony';
  C.UI.trackNames.archaeo = 'Relics';

  var EXTRA_TALENTS = [
    { id: 'symphony_ear', name: 'Absolute Pitch Prodigy', rarity: 'ssr', desc: 'Charm +3, Mind +2; guaranteed Vienna audition at Age 25 (Secret Symphony Track)', fx: { charm: 3, iq: 2, mood: 8 }, flag: 'canSymphony' },
    { id: 'relic_compass', name: 'Bronze Relic Compass', rarity: 'ssr', desc: 'Luck +4, Health +2; unlocks hidden Desert Star Map at Age 27 (Secret Relics Track)', fx: { luck: 4, vit: 2 }, flag: 'canArchaeo' },
    { id: 'dynasty_blood', name: 'Dynasty Bloodline', rarity: 'ssr', desc: 'Wealth +4, Charm +2, Luck +2; +25% bonus Fate Dust earned every lifetime', fx: { wealth: 4, charm: 2, luck: 2 }, flag: 'dynastyBlood' },
    { id: 'sage_heart', name: 'Luminous Heart', rarity: 'ssr', desc: 'Spirit +18, Luck +3; charity & mentorship choices echo doubly strong', fx: { mood: 18, luck: 3 }, flag: 'sageHeart' },
    { id: 'dragon_vein', name: 'Late-Blooming Phoenix', rarity: 'ssr', desc: 'Humble youth; every 5 years past Age 35 grants automatic Wealth & Luck surge', fx: { vit: 2, luck: 3 }, flag: 'dragonVein' },

    { id: 'violin_soul', name: 'Stradivarius Hands', rarity: 'epic', desc: 'Charm +3, Spirit +10; electric stage presence in classical concert halls', fx: { charm: 3, mood: 10 }, flag: 'violinSoul' },
    { id: 'desert_hawk', name: 'Desert Star-Seeker', rarity: 'epic', desc: 'Health +3, Luck +2; unearths hidden chambers on expedition arcs', fx: { vit: 3, luck: 2 }, flag: 'desertHawk' },
    { id: 'tea_master', name: 'Mountain Tea Master', rarity: 'epic', desc: 'Spirit +14, Health +2; turns rivals into lifelong allies over oolong', fx: { mood: 14, vit: 2, charm: 1 }, flag: 'teaMaster' },
    { id: 'quant_mind', name: 'Quant Strategist', rarity: 'epic', desc: 'Mind +4, Wealth +1; thrives during market crashes', fx: { iq: 4, wealth: 1 }, flag: 'quantMind' },
    { id: 'ink_callig', name: 'Master Calligrapher', rarity: 'epic', desc: 'Charm +2, Mind +2, Spirit +8; prized brushwork sought by collectors', fx: { charm: 2, iq: 2, mood: 8 }, flag: 'inkMaster' },
    { id: 'sea_captain', name: 'Bluewater Captain', rarity: 'epic', desc: 'Health +3, Wealth +2; drawn to round-the-world ocean voyages', fx: { vit: 3, wealth: 2 }, flag: 'seaCaptain' },

    { id: 'vinyl_ear', name: 'Midnight Vinyl Curator', rarity: 'rare', desc: 'Charm +1, Spirit +8; hears hidden magic in forgotten records', fx: { charm: 1, mood: 8 }, flag: 'vinylEar' },
    { id: 'watchmaker', name: 'Horologist Precision', rarity: 'rare', desc: 'Mind +2, Health +1; obsessed with craft built to last a century', fx: { iq: 2, vit: 1 }, flag: 'watchmaker' },
    { id: 'mountain_tea', name: 'Alpine Herbalist', rarity: 'rare', desc: 'Health +3, Luck +1; keeps vibrant longevity into old age', fx: { vit: 3, luck: 1 }, flag: 'herbalist' },
    { id: 'chess_fox', name: 'Park Chess Strategist', rarity: 'rare', desc: 'Mind +2, Luck +1; reads negotiations three moves ahead', fx: { iq: 2, luck: 1 }, flag: 'chessFox' },
    { id: 'lens_poet', name: '35mm Street Poet', rarity: 'rare', desc: 'Charm +2, Spirit +6; candid snapshots land magazine covers', fx: { charm: 2, mood: 6 }, flag: 'lensPoet' },
    { id: 'baker_dawn', name: '5 AM Sourdough Baker', rarity: 'rare', desc: 'Spirit +10, Health +1; warm crusts heal a whole neighborhood', fx: { mood: 10, vit: 1 }, flag: 'bakerDawn' },
    { id: 'star_gazer', name: 'Observatory Watcher', rarity: 'rare', desc: 'Mind +2, Luck +1; stargazing opens hidden Deep Space doors', fx: { iq: 2, luck: 1 }, flag: 'starGazer' },

    { id: 'lucky_cat', name: 'Corner Lucky Charm', rarity: 'common', desc: 'Wealth +1, Luck +1, Spirit +4; small windfalls keep pockets warm', fx: { wealth: 1, luck: 1, mood: 4 } },
    { id: 'morning_swim', name: 'Cold-Plunge Swimmer', rarity: 'common', desc: 'Health +2; winter mornings feel effortless', fx: { vit: 2 } },
    { id: 'sketch_pad', name: 'Pocket Sketchbook', rarity: 'common', desc: 'Charm +1, Spirit +5; turns mundane commutes into art', fx: { charm: 1, mood: 5 } },
    { id: 'memory_palace', name: 'Memory Palace Spark', rarity: 'common', desc: 'Mind +2, Spirit +5; recalls details read a decade ago', fx: { iq: 2, mood: 5 } },
    { id: 'warm_tea', name: 'Herbal Thermos Fan', rarity: 'common', desc: 'Health +1, Spirit +5; steady wellness through every decade', fx: { vit: 1, mood: 5 } },
    { id: 'street_cat', name: 'Porch Calico Friend', rarity: 'common', desc: 'Spirit +8; a soft greeting waits at your door every evening', fx: { mood: 8 } }
  ];

  var EXTRA_CHOICES = [
    {
      id: 'c_secret_symphony', age: 25,
      bypassIfFlag: 'canSymphony',
      reqAnyFlag: ['canSymphony', 'violinSoul', 'guitarist', 'vinylEar'], minCharm: 10,
      title: '[SECRET] Age 25 · Midnight Audition in Vienna',
      prompt: 'Your improvised sonata recording crossed oceans. A legendary conductor wires a gold invite asking you to claim the podium:',
      options: [
        { label: 'Take the baton: [Symphony Virtuoso]!', hint: 'Secret Symphony Track · Charm +4, Mind +3', fx: { charm: 4, iq: 3, mood: 14 }, setTrack: 'symphony', setFlag: 'inSymphony', log: 'Your opening downbeat echoed beneath gilded chandeliers; Europe remembered your name overnight!', kind: 'secret' },
        { label: 'Fuse symphonic scores into indie games', hint: 'Mind +3, Wealth +4 · Iconic soundtrack', fx: { iq: 3, wealth: 4, mood: 10 }, setTrack: 'indie', setFlag: 'gameComposer', log: 'Players sat weeping on the title screen long after credits rolled.', kind: 'epic' },
        { label: 'Launch free rural youth orchestras', hint: 'Luck +4, Spirit +16 · Living gift', fx: { luck: 4, mood: 16, charm: 2 }, setFlag: 'musicMentor', log: 'Bright violin bows rose inside rural schoolrooms, outweighing every trophy.', kind: 'epic' }
      ]
    },
    {
      id: 'c_secret_archaeo', age: 27,
      bypassIfFlag: 'canArchaeo',
      reqTrackNotList: ['symphony'],
      reqAnyFlag: ['canArchaeo', 'desertHawk', 'bookworm'], minLuck: 11,
      title: '[SECRET] Age 27 · Star Map in a Silk Road Scroll',
      prompt: 'Brushing centuries of silt off a damaged scroll reveals a crisp celestial map pointing to a vanished desert citadel:',
      options: [
        { label: 'Lead a dune expedition: [Lost Relics]!', hint: 'Secret Relics Track · Health +4, Luck +4', fx: { vit: 4, luck: 4, iq: 2, mood: 14 }, setTrack: 'archaeo', setFlag: 'inArchaeo', log: 'As dawn wind cleared the ridge, a two-thousand-year-old bronze gate gleamed in the sand!', kind: 'secret' },
        { label: 'Donate the map & lead the National Museum', hint: 'Mind +4, Charm +2 · Cultural icon', fx: { iq: 4, charm: 2, mood: 12 }, setFlag: 'museumDean', log: 'Three-mile queues formed outside your exhibition as ancient history came alive.', kind: 'epic' },
        { label: 'Craft heritage tabletop art from the map', hint: 'Wealth +5, Spirit +8', fx: { wealth: 5, mood: 8, charm: 2 }, setFlag: 'craftMogul', log: 'Collectors across thirty countries chased every numbered edition.', kind: 'epic' }
      ]
    },
    {
      id: 'c_symphony_climax', age: 48,
      reqTrack: 'symphony',
      title: '[SYMPHONY] Age 48 · Global New Year Finale',
      prompt: 'Broadcast live to 160 countries from the world\'s grandest concert stage, which crowning premiere defines your legacy?',
      options: [
        {
          label: 'Premiere your epic "Eternal Horizon"!',
          hint: '[Charm 20+ Check] SSR [Golden Hall Virtuoso]',
          fx: { charm: 2, iq: 2 },
          setFlag: 'symphonySaint',
          log: 'Raising your baton over silence, you unleashed Eternal Horizon beneath Vienna\'s gilded dome!',
          kind: 'secret',
          check: {
            stat: 'charm',
            min: 20,
            passFx: { charm: 6, iq: 4, luck: 5, mood: 20 },
            passText: '[Charm Check PASS] Twelve full minutes of thunderous applause shook the Golden Hall to its rafters!',
            failFx: { mood: -6, charm: -1 },
            failText: '[Charm Check FAIL] Strings wavered in Movement III; your fierce recovery saved the finale by a hair.'
          }
        },
        { label: 'Play an open-air concert with 100 buskers', hint: 'Unlocks S [Maestro of the Streets]', fx: { mood: 22, luck: 5, charm: 3 }, setFlag: 'streetMaestro', log: 'No tuxedos, no tickets. Thirty thousand voices hummed together beneath warm harbor stars.', kind: 'secret' },
        { label: 'Found the International Youth Conservatory', hint: 'Wealth +5 · Shapes future legends', fx: { wealth: 5, iq: 3, mood: 14 }, setFlag: 'musicDean', log: 'For thirty years, concertmasters worldwide traced their spark back to your studio.', kind: 'epic' }
      ]
    },
    {
      id: 'c_archaeo_climax', age: 50,
      reqTrack: 'archaeo',
      title: '[RELICS] Age 50 · Unsealing the Bronze Citadel!',
      prompt: 'After twenty years of desert storms, the inner stone doors swing open to reveal an intact celestial astrolabe and jade chronicles:',
      options: [
        { label: 'Preserve the site as a desert museum', hint: 'SSR [Guardian of Lost Worlds]', fx: { iq: 5, luck: 5, vit: 3, mood: 18 }, setFlag: 'relicGuardian', log: 'You saved an entire lost civilization intact; historians named the era after you!', kind: 'secret' },
        {
          label: 'Decode the ancient bronze astrolabe math!',
          hint: '[Luck 20+ Check] SSR [Chronicle Cipher Master]',
          fx: { iq: 2, luck: 2 },
          setFlag: 'cipherMaster',
          log: 'You aimed your cold lamp across the bronze rings as two-thousand-year-old star math came into focus!',
          kind: 'secret',
          check: {
            stat: 'luck',
            min: 20,
            passFx: { iq: 6, wealth: 5, luck: 5, mood: 18 },
            passText: '[Luck Check PASS] Moonlight hit a hidden vault slit, exposing the lost cipher as astrophysicists cheered!',
            failFx: { vit: -2, mood: -8 },
            failText: '[Luck Check FAIL] Shifting sand buried half the jade plates; you salvaged key shards with painful regret.'
          }
        },
        { label: 'Film your 20-year quest as an epic doc', hint: 'Charm +4, Wealth +5 · Beloved explorer', fx: { charm: 4, wealth: 5, mood: 15 }, setFlag: 'adventureIcon', log: 'An entire generation packed backpacks to see earth\'s hidden wonders because of your lens.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age30_dynasty', age: 30,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 30 · Laying Your Family Cornerstone',
      prompt: 'Standing firm at thirty with hard-won savings, what enduring pillar will anchor your next decade?',
      options: [
        { label: 'Build a seaside library for lifelong learning', hint: 'Wealth +3, Mind +2, Spirit +10', fx: { wealth: 3, iq: 2, mood: 10 }, setFlag: 'scholarClan', log: 'Salt air drifted past floor-to-ceiling shelves; you inscribed the family motto on page one.', kind: 'good' },
        {
          label: 'Stake your savings to seize #1 in your field!',
          hint: '[Luck 13+ Check] Own the sector or rebuild',
          fx: { iq: 2 },
          setFlag: 'careerForge',
          log: 'Refusing to play small at thirty, you pushed every chip straight onto your core arena!',
          kind: 'epic',
          check: {
            stat: 'luck',
            min: 13,
            passFx: { wealth: 4, luck: 3, mood: 12 },
            passText: '[Luck Check PASS] Timing aligned to perfection; you swept the top prize and shook the whole city!',
            failFx: { wealth: -2, vit: -1, mood: -6 },
            failText: '[Luck Check FAIL] A sudden regulatory shift sank the early bet, forcing a gritty rebuild.'
          }
        },
        { label: 'Buy a bluewater catamaran & sail the Pacific', hint: 'Health +3, Spirit +14, Charm +2', fx: { vit: 3, mood: 14, charm: 2 }, setFlag: 'oceanVoyager', log: 'Trade winds snapped white canvas taut as dolphins raced the bow.', kind: 'epic' }
      ]
    },
    {
      id: 'c_age60_legacy', age: 60,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 60 · Sealing the Family Relic',
      prompt: 'At sixty, you seal one treasured keepsake inside the Dynasty Vault for future generations of your lineage:',
      options: [
        { label: 'Seal your handwritten playbook of lessons', hint: 'Mind +3, Luck +3 · Bonus Fate Dust', fx: { iq: 3, luck: 3, mood: 10 }, setFlag: 'heirloomNotes', log: 'Inside the cover you wrote: "Walk steadily. Time always sides with honest craft."', kind: 'epic' },
        { label: 'Seal a solid gold pocket watch with crest', hint: 'Wealth +4, Spirit +10', fx: { wealth: 4, mood: 10 }, setFlag: 'heirloomGold', log: 'Its steady tick reminded every heir that an hour matters far more than gold.', kind: 'good' },
        { label: 'Seal a 30-year oak cask of honey wine', hint: 'Health +3, Spirit +14', fx: { vit: 3, mood: 14, charm: 2 }, setFlag: 'heirloomWine', log: 'Decades turned every bitter mile into warm, amber sweetness.', kind: 'good' }
      ]
    },
    {
      id: 'c_age42_secondact', age: 38,
      reqTrackNotList: ['xianxia', 'cosmos', 'symphony', 'archaeo'],
      title: 'Age 38 · The Midlife Second Arena',
      prompt: 'Halfway down the road, a fierce fire still burns inside. Where do you stake your next bold decade?',
      options: [
        { label: 'Double down on your core craft for Act II!', hint: 'Mind +3, Luck +3 · Track-faithful surge', fx: { iq: 3, luck: 3, mood: 12 }, setFlag: 'secondWind', log: 'Skipping noisy distractions, you sharpened your signature edge and crushed every rising challenger!', kind: 'epic' },
        { label: 'Found a generational trust & real-asset moat', hint: 'Wealth +4, Mind +2 · Empire foundation', fx: { wealth: 4, iq: 2, mood: 6 }, setFlag: 'wealthClan', log: 'Steady compounding and hard assets built a century fortress shielding your entire house.', kind: 'good' },
        { label: 'Drop corporate titles for a quiet rogue life', hint: 'Spirit +16, Health +3 · Unbound freedom', fx: { mood: 16, vit: 3, charm: 2 }, setFlag: 'humbleHearth', log: 'Handing back the corner badge freed you completely; the more elusive you grew, the higher your myth rose!', kind: 'epic' }
      ]
    },
    {
      id: 'c_age72_reunion', age: 72,
      reqTrackNotList: ['xianxia'],
      title: 'Age 72 · The Half-Century Reunion',
      prompt: 'Golden autumn leaves drift down as friends from your eighteen-year-old summer gather one more time:',
      options: [
        { label: 'Book the old teahouse & toast every thanks', hint: 'Spirit +16, Luck +3 · Zero regrets', fx: { mood: 16, luck: 3, vit: 2 }, setFlag: 'streetSage', log: 'Silver-haired kids laughed until tears rolled down, right back at eighteen.', kind: 'epic' },
        { label: 'Bring the next generation to pass the torch', hint: 'Wealth +3, Mind +2 · Passing the torch', fx: { wealth: 3, iq: 2, mood: 12 }, setFlag: 'heirloomNotes', log: 'Seeing bright sparks in younger eyes told you the story was only getting better.', kind: 'good' },
        { label: 'Sail north to catch the 50-year aurora pact', hint: 'Charm +2, Spirit +18 · Timeless romance', fx: { charm: 2, mood: 18, vit: 2 }, setFlag: 'auroraDone', log: 'Emerald ribbons danced across Arctic stars; wonder never had an expiration date.', kind: 'secret' }
      ]
    }
  ];

  // 34 Events (100% 1-to-1 structural parity with CN!)
  var EXTRA_EVENTS = [
    { min: 26, max: 58, reqTrack: 'symphony', text: '[Symphony] Stepping in at Salzburg on two hours notice, your finale drew a rain of white roses!', fx: { charm: 4, luck: 3, mood: 14 }, kind: 'secret' },
    { min: 30, max: 66, reqTrack: 'symphony', text: '[Symphony] Your vinyl box set sold out worldwide in ten minutes; critics called it spun moonlight.', fx: { wealth: 4, charm: 3, mood: 12 }, kind: 'epic' },
    { min: 36, max: 85, reqTrack: 'symphony', text: '[Symphony] Writing Winter Nocturne in an alpine cabin gave pianists worldwide a new classic.', fx: { iq: 3, mood: 14, luck: 2 }, kind: 'secret' },
    { min: 28, max: 58, reqTrack: 'archaeo', text: '[Relics] Beneath wind-carved cliffs you uncovered an untouched gilt bronze tally, electrifying the dig!', fx: { iq: 3, luck: 4, mood: 14 }, kind: 'secret' },
    { min: 33, max: 68, reqTrack: 'archaeo', text: '[Relics] Star sightings at your desert camp pinpointed a lost Silk Road caravan oasis.', fx: { vit: 3, iq: 3, mood: 12 }, kind: 'epic' },
    { min: 40, max: 85, reqTrack: 'archaeo', text: '[Relics] Your forensic archive helped repatriate three priceless ancient bronzes home.', fx: { charm: 4, luck: 4, mood: 16 }, kind: 'secret' },
    { min: 35, max: 65, reqFlag: 'dragonVein', text: 'Ten years of quiet groundwork erupted at once, propelling your reputation and fortune skyward.', fx: { wealth: 5, luck: 4, iq: 2, mood: 12 }, kind: 'secret' },
    { min: 20, max: 55, reqFlag: 'teaMaster', text: 'Over one pot of rare mountain oolong, two bitter industry rivals laughed and signed peace.', fx: { charm: 3, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 22, max: 55, reqFlag: 'quantMind', text: 'During a flash market panic, your calm probability model returned triple digits.', fx: { wealth: 5, iq: 3, mood: 8 }, kind: 'epic' },
    { min: 18, max: 60, reqFlag: 'inkMaster', text: 'Your calligraphy scroll fetched a record bid at charity auction, funding two rural schools.', fx: { charm: 3, luck: 4, mood: 12 }, kind: 'epic' },
    { min: 25, max: 65, reqFlag: 'seaCaptain', text: 'Rounding the Cape of Good Hope under twin rainbows gave you the proudest photo of your life.', fx: { vit: 4, mood: 14, charm: 2 }, kind: 'epic' },
    { min: 24, max: 58, reqFlag: 'gameComposer', text: 'Fans packed symphony halls in Tokyo and London for a live concert of your game scores.', fx: { charm: 3, wealth: 3, mood: 14 }, kind: 'epic' },
    { min: 24, max: 55, reqFlag: 'bakerDawn', text: 'At 5 AM your corner oven warmed the avenue with caramelized crust and neighborly smiles.', fx: { wealth: 2, mood: 12, vit: 2 }, kind: 'good' },
    { min: 22, max: 58, reqFlag: 'watchmaker', text: 'Your three-year handmade celestial tourbillon entered Geneva\'s permanent museum collection.', fx: { iq: 3, wealth: 4, charm: 2 }, kind: 'epic' },
    { min: 32, max: 68, reqFlag: 'oceanVoyager', text: 'Snorkeling turquoise lagoons with family felt wealthier than any penthouse.', fx: { mood: 14, vit: 2 }, kind: 'good' },
    { min: 32, max: 75, reqFlag: 'scholarClan', text: 'Weekend reading nights at your seaside library lit up an entire coastal town.', fx: { mood: 12, iq: 2, luck: 2 }, kind: 'good' },
    { min: 35, max: 78, reqFlag: 'wealthClan', text: 'Two decades of disciplined trust compounding now fund clean-ocean initiatives worldwide.', fx: { wealth: 5, luck: 3, mood: 10 }, kind: 'epic' },
    { min: 16, max: 45, reqFlag: 'lensPoet', text: 'Your rain-soaked commuter portrait won Photo of the Year and touched millions online.', fx: { charm: 3, mood: 10, luck: 2 }, kind: 'epic' },
    { min: 18, max: 60, reqFlag: 'chessFox', text: 'At a deadlocked negotiation, your quiet double-fork proposal won smiles and signatures.', fx: { iq: 2, wealth: 3, luck: 2 }, kind: 'good' },
    { min: 20, max: 65, reqFlag: 'herbalist', text: 'An alpine herbal infusion healed a nagging ailment and added decades of spring to your step.', fx: { vit: 4, mood: 8 }, kind: 'good' },
    { min: 16, max: 52, reqFlag: 'vinylEar', text: 'You rescued an uncataloged master tape at a flea market, thrilling European classical archivists.', fx: { charm: 2, luck: 2, mood: 10 }, kind: 'epic' },
    { min: 18, max: 55, reqFlag: 'starGazer', text: 'On a freezing observatory shift you logged a new comet arc; astronomers named it after you!', fx: { iq: 3, luck: 3, mood: 12 }, kind: 'epic' },
    { min: 30, max: 72, reqFlag: 'musicMentor', text: 'A violinist from your rural youth camp won a conservatory seat and wrote thanking you for lighting her path.', fx: { luck: 3, mood: 14, charm: 2 }, kind: 'epic' },
    { min: 32, max: 70, reqFlag: 'craftMogul', text: 'Your Silk Road bronze astrolabe tabletop edition won International Design Gold in Paris and Tokyo.', fx: { wealth: 4, charm: 2, mood: 10 }, kind: 'epic' },
    { min: 32, max: 64, reqTrack: 'symphony', text: '[Symphony] Rehearsing Movement III on a rainy Prague evening brought tears to the principal cellist.', fx: { charm: 3, iq: 2, mood: 12 }, kind: 'epic' },
    { min: 35, max: 66, reqTrack: 'archaeo', text: '[Relics] Piecing together weathered limestone fragments restored a lost frontier poem from two millennia ago.', fx: { iq: 3, vit: 2, mood: 12 }, kind: 'epic' },
    // +8 NEW HIGH-PUNCH SYNERGY & TRACK SHUANGWEN DRAMA EVENTS
    { min: 20, max: 55, reqFlag: 'dynastyBlood', text: 'Your ancestral bloodline opened hidden doors: retired clan elders backed your venture and froze rivals in their tracks!', fx: { wealth: 4, charm: 3, luck: 2, mood: 10 }, kind: 'secret' },
    { min: 22, max: 60, reqFlag: 'sageHeart', text: 'Your anonymous disaster rebuild finished ahead of schedule; ten thousand grateful lanterns lit the night in your honor!', fx: { luck: 5, mood: 16, charm: 2 }, kind: 'secret' },
    { min: 22, max: 56, reqFlag: 'violinSoul', text: 'When a saboteur snapped your E-string backstage, you blazed through the cadenza on three strings to a roaring ovation!', fx: { charm: 5, luck: 3, mood: 14 }, kind: 'secret' },
    { min: 25, max: 58, reqFlag: 'desertHawk', text: 'A black sandstorm trapped an international expedition; reading stars and dunes, you guided every soul out alive!', fx: { vit: 4, luck: 4, charm: 2, mood: 12 }, kind: 'epic' },
    { min: 30, max: 68, reqTrack: 'symphony', text: '[Symphony] A haughty critic mocked your roots until your improvised variation brought him to his feet apologizing!', fx: { charm: 5, iq: 3, mood: 15 }, kind: 'secret' },
    { min: 30, max: 68, reqTrack: 'archaeo', text: '[Relics] Relic smugglers tried raiding your bronze vault; you outsmarted them with ancient tunnels and handed them to police!', fx: { vit: 4, luck: 4, iq: 2, mood: 14 }, kind: 'secret' },
    { min: 34, max: 70, reqFlag: 'seaCaptain', text: 'A once-in-a-century gale tore across the ocean regatta; steering solo through 30-foot swells, you stole the gold cup!', fx: { vit: 4, charm: 3, wealth: 3, mood: 14 }, kind: 'epic' },
    { min: 45, max: 75, reqFlag: 'dragonVein', text: 'Second Phoenix Surge! Your sleeper empire dwarfed old skeptics who once slammed doors in your face!', fx: { wealth: 6, luck: 4, charm: 3, mood: 16 }, kind: 'secret' }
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
    { id: 'e_relic_guardian', name: 'Guardian of Lost Worlds', tier: 'SSR', stamp: 'GUARDIAN', epitaph: 'Twenty years of sandstorms paid off: you returned a vanished kingdom intact to humanity.', hint: 'Preserve the desert citadel on the Relics track' },
    { id: 'e_cipher_master', name: 'Chronicle Cipher Master', tier: 'SSR', stamp: 'DECIPHERED', epitaph: 'Your mind bridged two millennia, unlocking ancient star math that stunned modern science.', hint: 'Decode the bronze astrolabe on the Relics track' },
    { id: 'e_dynasty_supreme', name: 'Century Dynasty Founder', tier: 'SSR', stamp: 'DYNASTY', epitaph: 'Across generations your house stood tall, passing wisdom and courage down an unbroken line.', hint: 'Reach Generation 3+ with 30,000+ Legend Power' },
    { id: 'e_street_maestro', name: 'Maestro of the Streets', tier: 'S', stamp: 'MAESTRO', epitaph: 'Thirty thousand strangers singing beneath harbor stars outshone every gilded trophy.', hint: 'Choose the open-air street concert on the Symphony track' },
    { id: 'e_game_composer', name: 'Symphonic Game Auteur', tier: 'S', stamp: 'COMPOSER', epitaph: 'Players forget boss patterns, yet your title-screen cello theme stays in their hearts forever.', hint: 'Fuse symphonic scores into indie games at Age 25' },
    { id: 'e_museum_dean', name: 'Keeper of Living History', tier: 'S', stamp: 'CURATOR', epitaph: 'You taught ancient bronze and silk to speak again to a restless new century.', hint: 'Become Chief Curator on the Silk Road scroll fork' },
    { id: 'e_adventure_icon', name: 'Horizon Explorer Icon', tier: 'S', stamp: 'EXPLORER', epitaph: 'Your documentary handed a whole generation the courage to chase distant horizons.', hint: 'Film your expedition epic at Age 50' },
    { id: 'e_ocean_captain', name: 'Master of Seven Seas', tier: 'S', stamp: 'CAPTAIN', epitaph: 'White canvas over three oceans: your compass always pointed straight toward open freedom.', hint: 'Sail the oceans with high Health & Spirit' },
    { id: 'e_music_dean', name: 'Conservatory Laureate', tier: 'A', stamp: 'MENTOR', epitaph: 'Half a century later, soloists on every continent still bow with your phrasing.', hint: 'Found the International Youth Conservatory' },
    { id: 'e_scholar_clan', name: 'Seaside House of Letters', tier: 'A', stamp: 'SCHOLARS', epitaph: 'Fortunes rise and ebb like tides, yet a shelf of honest books lasts five generations.', hint: 'Build the seaside library home & finish with high Mind' },
    { id: 'e_tea_sage', name: 'Cloud-Mist Tea Sage', tier: 'A', stamp: 'TEA SAGE', epitaph: 'One fragrant pour dissolved bitter rivalries and left serenity in every cup.', hint: 'Hold Mountain Tea Master with high Spirit' },
    { id: 'e_ink_legend', name: 'Master of Living Ink', tier: 'A', stamp: 'CALLIGRAPHER', epitaph: 'Bold brushwork worth a fortune, quietly turned into sunlit rural classrooms.', hint: 'Hold Master Calligrapher with high Charm' },
    { id: 'e_quant_emperor', name: 'Silent Market Architect', tier: 'A', stamp: 'QUANT KING', epitaph: 'Where others heard chaos, you heard pure geometry and compounded serenely.', hint: 'Hold Quant Strategist with high Wealth' },
    { id: 'e_dawn_baker', name: 'Heart of Morning Street', tier: 'B', stamp: 'ARTISAN', epitaph: 'Your 5 AM hearth glow warmed more souls than every neon billboard downtown.', hint: 'Hold 5 AM Sourdough Baker and live happily' },
    { id: 'e_heirloom_keeper', name: 'Vault Chronicle Keeper', tier: 'B', stamp: 'HEIRLOOM', epitaph: 'You sealed a lifetime of handwritten craft and passed the key smiling to the next generation.', hint: 'Seal your handwritten notebooks at Age 60 and live past 65' }
  ];

  for (var t = 0; t < EXTRA_TALENTS.length; t++) C.TALENTS.push(EXTRA_TALENTS[t]);
  for (var ch = 0; ch < EXTRA_CHOICES.length; ch++) C.CHOICES.push(EXTRA_CHOICES[ch]);
  for (var ev = 0; ev < EXTRA_EVENTS.length; ev++) C.EVENTS.push(EXTRA_EVENTS[ev]);
  for (var fl = 0; fl < EXTRA_FILLERS.length; fl++) C.FILLER_POOL.push(EXTRA_FILLERS[fl]);
  for (var en = 0; en < EXTRA_ENDINGS.length; en++) C.ENDINGS.push(EXTRA_ENDINGS[en]);

  // ==================== 12 NAMED FATE CARD SYNERGY COMBOS ====================
  var SYNERGIES = [
    {
      id: 'syn_sword_immortal',
      name: 'Lotus Sword Dao',
      badge: 'Immortal Frame',
      cardIds: ['immortal_root', 'iron_body'],
      bonusStats: { vit: 4, luck: 3 },
      scoreMult: 0.25,
      desc: 'Arcane Lotus Core + Iron Constitution: Health +4, Luck +3, Legend Power +25%',
      logText: '[SYNERGY: Lotus Sword Dao] Spirit core and iron frame fused; even heavenly lightning bends before you!'
    },
    {
      id: 'syn_star_architect',
      name: 'Deep-Space Sovereign',
      badge: 'Starship Mind',
      cardIds: ['star_blood', 'code_saint'],
      bonusStats: { iq: 5, luck: 2 },
      scoreMult: 0.24,
      desc: 'Starborn Mind + Zero-Bug Architect: Mind +5, Luck +2, Legend Power +24%',
      logText: '[SYNERGY: Deep-Space Sovereign] Cosmic intuition met zero-bug code, birthing humanity\'s first warp starship!'
    },
    {
      id: 'syn_capital_god',
      name: 'Oracle Capital',
      badge: 'Market Oracle',
      cardIds: ['future_mem', 'quant_mind'],
      bonusStats: { wealth: 5, iq: 3 },
      scoreMult: 0.22,
      desc: 'Decade of Hindsight + Quant Strategist: Wealth +5, Mind +3, Legend Power +22%',
      logText: '[SYNERGY: Oracle Capital] Ten years of foresight paired with quant math turned every market wave into gold!'
    },
    {
      id: 'syn_indie_titan',
      name: 'Indie Forge Pact',
      badge: 'Auteur Fuel',
      cardIds: ['indie_soul', 'coffee_alch'],
      bonusStats: { iq: 3, charm: 2, luck: 2 },
      scoreMult: 0.18,
      desc: 'Auteur Game Soul + Pour-Over Alchemist: Mind +3, Charm +2, Luck +2, Legend Power +18%',
      logText: '[SYNERGY: Indie Forge Pact] Midnight espresso fueled pure creative fire; every indie title hit like lightning!'
    },
    {
      id: 'syn_golden_dynasty',
      name: 'Imperial Bloodline',
      badge: 'Dynasty Crown',
      cardIds: ['siheyuan', 'dynasty_blood'],
      bonusStats: { wealth: 5, charm: 3, luck: 2 },
      scoreMult: 0.22,
      desc: 'Old-Money Estate + Dynasty Bloodline: Wealth +5, Charm +3, Luck +2, Legend Power +22%',
      logText: '[SYNERGY: Imperial Bloodline] Born atop a century house, every door on earth swung wide at your arrival!'
    },
    {
      id: 'syn_symphony_crown',
      name: 'Vienna Crown',
      badge: 'Golden Baton',
      cardIds: ['symphony_ear', 'violin_soul'],
      bonusStats: { charm: 5, iq: 2, luck: 2 },
      scoreMult: 0.24,
      desc: 'Absolute Pitch Prodigy + Stradivarius Hands: Charm +5, Mind +2, Luck +2, Legend Power +24%',
      logText: '[SYNERGY: Vienna Crown] Perfect pitch met virtuoso hands, bringing every concert hall on earth to its feet!'
    },
    {
      id: 'syn_desert_emperor',
      name: 'Silk Road Legend',
      badge: 'Relic Sovereign',
      cardIds: ['relic_compass', 'desert_hawk'],
      bonusStats: { vit: 3, luck: 4, iq: 2 },
      scoreMult: 0.22,
      desc: 'Bronze Relic Compass + Desert Star-Seeker: Health +3, Luck +4, Mind +2, Legend Power +22%',
      logText: '[SYNERGY: Silk Road Legend] Compass and hawk eye locked onto vanished empires buried beneath the dunes!'
    },
    {
      id: 'syn_fate_defier',
      name: 'Fate Rewriter',
      badge: 'Time & Fortune',
      cardIds: ['golden_koi', 'time_watch'],
      bonusStats: { luck: 5, vit: 2, iq: 2 },
      scoreMult: 0.25,
      desc: 'Golden Clover Aura + Heirloom Timepiece: Luck +5, Health +2, Mind +2, Legend Power +25%',
      logText: '[SYNERGY: Fate Rewriter] Rewound time and golden luck shattered every curse fate tried to throw at you!'
    },
    {
      id: 'syn_dragon_phoenix',
      name: 'Dragon & Phoenix',
      badge: 'Twin Ascent',
      cardIds: ['dragon_vein', 'phoenix_grit'],
      bonusStats: { wealth: 3, vit: 3, luck: 3 },
      scoreMult: 0.20,
      desc: 'Late-Blooming Phoenix + Phoenix Comeback: Wealth +3, Health +3, Luck +3, Legend Power +20%',
      logText: '[SYNERGY: Dragon & Phoenix] Every setback forged double firepower; your midlife comeback shook the skyline!'
    },
    {
      id: 'syn_hearth_sovereign',
      name: 'Starred Hearth',
      badge: 'Culinary Crown',
      cardIds: ['chef_blood', 'baker_dawn'],
      bonusStats: { charm: 3, vit: 3, wealth: 2 },
      scoreMult: 0.16,
      desc: 'Three-Star Palate + 5 AM Sourdough Baker: Charm +3, Health +3, Wealth +2, Legend Power +16%',
      logText: '[SYNERGY: Starred Hearth] Dawn crusts and master broths turned your corner bistro into a global pilgrimage!'
    },
    {
      id: 'syn_ink_and_tea',
      name: 'Ink & Oolong',
      badge: 'Eastern Sage',
      cardIds: ['tea_master', 'ink_callig'],
      bonusStats: { charm: 4, iq: 2, luck: 2 },
      scoreMult: 0.16,
      desc: 'Mountain Tea Master + Master Calligrapher: Charm +4, Mind +2, Luck +2, Legend Power +16%',
      logText: '[SYNERGY: Ink & Oolong] Fragrant oolong and bold brushwork charmed titans into lining up at your studio!'
    },
    {
      id: 'syn_chill_emperor',
      name: 'Cozy Sovereign',
      badge: 'Zen Monarch',
      cardIds: ['cat_whisper', 'slacker_zen'],
      bonusStats: { luck: 3, vit: 2, charm: 2 },
      scoreMult: 0.14,
      desc: 'Feline Sovereign + Zero-Burnout Zen: Luck +3, Health +2, Charm +2, Legend Power +14%',
      logText: '[SYNERGY: Cozy Sovereign] Escorted by cats with zero burnout, you cruised past every stressed rival!'
    }
  ];

  // ==================== 5 ASCENSION / TRIBULATION REALMS ====================
  var TRIBULATIONS = [
    {
      id: 'trib_0',
      level: 0,
      name: 'Mortal Realm',
      shortName: 'Tier 0',
      unlockRuns: 0,
      statPenalty: 0,
      eventRiskMult: 1.0,
      scoreMult: 1.0,
      dustMult: 1.0,
      desc: 'Standard century balance. Zero stat penalty. Ideal for exploring tracks & synergies.'
    },
    {
      id: 'trib_1',
      level: 1,
      name: 'Tribulation I: Headwind',
      shortName: 'Tier I',
      unlockRuns: 1,
      statPenalty: -1,
      eventRiskMult: 1.15,
      scoreMult: 1.18,
      dustMult: 1.25,
      desc: 'All stats -1 · Check risk +15% · Legend Power x1.18 · Fate Dust x1.25'
    },
    {
      id: 'trib_2',
      level: 2,
      name: 'Tribulation II: Gauntlet',
      shortName: 'Tier II',
      unlockRuns: 3,
      statPenalty: -1,
      eventRiskMult: 1.30,
      scoreMult: 1.38,
      dustMult: 1.55,
      desc: 'All stats -1 · Check risk +30% · Legend Power x1.38 · Fate Dust x1.55'
    },
    {
      id: 'trib_3',
      level: 3,
      name: 'Tribulation III: Tempest',
      shortName: 'Tier III',
      unlockRuns: 6,
      statPenalty: -2,
      eventRiskMult: 1.45,
      scoreMult: 1.60,
      dustMult: 1.85,
      desc: 'All stats -2 · Check risk +45% · Legend Power x1.60 · Fate Dust x1.85'
    },
    {
      id: 'trib_4',
      level: 4,
      name: 'Tribulation V: Celestial',
      shortName: 'Tier V',
      unlockRuns: 10,
      statPenalty: -3,
      eventRiskMult: 1.60,
      scoreMult: 1.85,
      dustMult: 2.20,
      desc: 'All stats -3 · Check risk +60% · Legend Power x1.85 · Fate Dust x2.20'
    }
  ];

  // ==================== 6 ANCESTRAL RELICS (LV.10!) ====================
  var HEIRLOOM_MAX_LEVEL = 10;
  var HEIRLOOMS = [
    { id: 'chronicle', maxLv: 10, baseCost: 70,  stepCost: 95,  name: 'Gilded Chronicle', desc: '+1 Starting Birth Stat Point per level (up to 30 pts at Lv.10)' },
    { id: 'abacus',    maxLv: 10, baseCost: 75,  stepCost: 105, name: 'Jade Abacus',      desc: '+1 Starting Wealth & +15% Fate Dust earned per level (up to +150%)' },
    { id: 'compass',   maxLv: 10, baseCost: 85,  stepCost: 115, name: 'Astral Compass',   desc: '+1 Free Sandbox Reroll & higher Gold SSR Fate Card drop rate per level' },
    { id: 'cauldron',  maxLv: 10, baseCost: 75,  stepCost: 100, name: 'Elixir Cauldron',  desc: '+1 Starting Health & stronger late-life longevity & check grit per level' },
    { id: 'study',     maxLv: 10, baseCost: 80,  stepCost: 110, name: 'Rosewood Study',   desc: '+1 Starting Mind per level (+1 Charm at Lv.3, Lv.6 & Lv.9)' },
    { id: 'casket',    maxLv: 10, baseCost: 100, stepCost: 135, name: 'Fate Casket',      desc: '+1 Starting Luck per level; Lv.3 lets you carry 2 Fate Cards on Reincarnation!' }
  ];

  // ==================== 24 CLAIMABLE DYNASTY BOUNTIES (18 CORE + 6 PRESTIGE) ====================
  var BOUNTIES = [
    { id: 'lb_run1',   dust: 60,  target: 1,     stat: 'runs',           name: 'First Turning',      desc: 'Complete 1 full lifetime' },
    { id: 'lb_run5',   dust: 130, target: 5,     stat: 'runs',           name: 'Five Generations',   desc: 'Guide 5 generations of your dynasty' },
    { id: 'lb_run15',  dust: 260, target: 15,    stat: 'runs',           name: 'Fifteen Legacies',   desc: 'Guide 15 generations of your dynasty' },
    { id: 'lb_end3',   dust: 80,  target: 3,     stat: 'endings',        name: 'First Triumphs',     desc: 'Unlock 3 distinct endings in the Codex' },
    { id: 'lb_end10',  dust: 180, target: 10,    stat: 'endings',        name: 'Ten Destinies',      desc: 'Unlock 10 distinct endings' },
    { id: 'lb_end20',  dust: 320, target: 20,    stat: 'endings',        name: 'Half the Chronicle', desc: 'Unlock 20 distinct endings' },
    { id: 'lb_end30',  dust: 520, target: 30,    stat: 'endings',        name: 'Thirty Legends',     desc: 'Unlock 30 distinct legendary endings (30/44)' },
    { id: 'lb_end40',  dust: 900, target: 40,    stat: 'endings',        name: 'Legend Collector',   desc: 'Unlock 40 distinct legendary endings (40/44)' },
    { id: 'lb_tal15',  dust: 90,  target: 15,    stat: 'talents',        name: 'Card Hunter',        desc: 'Collect 15 Destiny Fate Cards' },
    { id: 'lb_tal35',  dust: 200, target: 35,    stat: 'talents',        name: 'Star Archivist',     desc: 'Collect 35 Destiny Fate Cards' },
    { id: 'lb_tal60',  dust: 480, target: 60,    stat: 'talents',        name: 'Full Card Vault',    desc: 'Collect all 60 Destiny Fate Cards (60/60)' },
    { id: 'lb_ssr1',   dust: 120, target: 1,     stat: 'ssrCount',       name: 'First Legend',       desc: 'Unlock any 1 SSR ending' },
    { id: 'lb_ssr5',   dust: 320, target: 5,     stat: 'ssrCount',       name: 'Fivefold Myth',      desc: 'Unlock 5 distinct SSR endings' },
    { id: 'lb_sc12k',  dust: 160, target: 22000, stat: 'bestScore',      name: '22K Powerhouse',     desc: 'Reach 22,000 Legend Power in one life' },
    { id: 'lb_sc18k',  dust: 340, target: 32000, stat: 'bestScore',      name: '32K Sovereign',      desc: 'Reach 32,000 Legend Power in one life' },
    { id: 'lb_daily1', dust: 100, target: 1,     stat: 'dailyWins',      name: 'Daily Clash Debut',  desc: 'Finish 1 Daily Clash lifetime' },
    { id: 'lb_daily3', dust: 220, target: 3,     stat: 'dailyStreak',    name: 'Three-Day Bond',     desc: 'Reach a 3-day consecutive Daily Clash streak' },
    { id: 'lb_hl5',    dust: 140, target: 5,     stat: 'heirloomLv',     name: 'Relic Awakening',    desc: 'Reach 5 total Ancestral Relic levels' },
    { id: 'lb_hl18',   dust: 380, target: 18,    stat: 'heirloomLv',     name: 'Immortal House',     desc: 'Reach 18 total Ancestral Relic levels' },
    { id: 'lb_syn3',   dust: 220, target: 3,     stat: 'synergies',      name: 'Fate Resonator',     desc: 'Trigger 3 distinct Fate Card Synergies' },
    { id: 'lb_syn6',   dust: 450, target: 6,     stat: 'synergies',      name: 'Sixfold Synergy',    desc: 'Trigger 6 distinct Fate Card Synergies' },
    { id: 'lb_trib3',  dust: 420, target: 3,     stat: 'maxTribulation', name: 'Tempest Breaker',    desc: 'Clear Tribulation III: Tempest' },
    { id: 'lb_trib5',  dust: 780, target: 4,     stat: 'maxTribulation', name: 'Celestial Defier',   desc: 'Clear Tribulation V: Celestial' },
    { id: 'lb_hlmax',  dust: 650, target: 10,    stat: 'maxHeirloomLv',  name: 'Apex Relic',         desc: 'Refine any Ancestral Relic to Max Lv.10' }
  ];

  var DYNASTY_RANKS = [
    { minGen: 1,  name: 'Humble Spark' },
    { minGen: 3,  name: 'Rising Force' },
    { minGen: 6,  name: 'Realm Titan' },
    { minGen: 10, name: 'Century Clan' },
    { minGen: 16, name: 'Imperial House' },
    { minGen: 25, name: 'Celestial Dynasty' }
  ];

  var DYNASTY_PACK = {
    HEIRLOOM_MAX_LEVEL: HEIRLOOM_MAX_LEVEL,
    HEIRLOOMS: HEIRLOOMS,
    BOUNTIES: BOUNTIES,
    RANKS: DYNASTY_RANKS,
    SYNERGIES: SYNERGIES,
    TRIBULATIONS: TRIBULATIONS,
    ui: {
      dustFmt: function (n) { return 'Dust ' + n; },
      genFmt: function (g, rank) { return 'Gen ' + g + ' · ' + rank; },
      dailyStreakFmt: function (n) { return n + 'd Streak'; },
      tabDynasty: 'Relics',
      heirloomHead: '6 Ancestral Relics (Lv.10 Permanent Dynasty Boosts)',
      bountyHead: '24 Dynasty Bounties (Claim Fate Dust)',
      synergyHead: 'Active Fate Synergies',
      tribulationHead: 'Tribulation Realm',
      upgradeFmt: function (c) { return 'Refine ' + c; },
      maxLabel: 'MAX',
      claimFmt: function (d) { return 'Claim +' + d; },
      claimLockedFmt: function (d) { return '+' + d + ' Dust'; },
      claimedLabel: 'Claimed',
      dailyFairNote: 'Daily Clash is globally fair (Relic boosts & Tribulations apply in Free Sandbox)',
      dailyHookOpenFmt: function (st) {
        return 'Daily Clash: Open (+80 Dust) · ' + st + 'd Streak · Day 3 +150 / Day 7 +350 Chest';
      },
      dailyHookDoneFmt: function (st) {
        var to3 = st < 3 ? (3 - st) : 0;
        var to7 = 7 - (st % 7 || 7);
        var nextTip = to3 > 0 ? (to3 + 'd to +150 Chest') : (to7 + 'd to +350 Chest');
        return 'Daily Clash: Cleared ✓ · ' + st + 'd Streak · ' + nextTip;
      },
      lackDust: 'Need more Fate Dust! Finish a life or claim Bounties.',
      dustEarnedFmt: function (d, total, dailyBonus, chestBonus, isSpeedSkip) {
        if (isSpeedSkip) return 'Early speedrun grants no daily or repeat Dust (Vault: ' + total + ')';
        if (chestBonus > 0) return 'Earned +' + d + ' Dust (incl. Daily Streak Chest +' + chestBonus + ') · Vault: ' + total;
        if (dailyBonus > 0) return 'Earned +' + d + ' Dust (incl. Daily Clash Clear +' + dailyBonus + ') · Vault: ' + total;
        return 'Earned +' + d + ' Fate Dust (Vault: ' + total + ')';
      },
      inheritMultiTitle: function (n) { return 'Reincarnation Gift · Carry up to ' + n + ' Fate Cards'; },
      inheritConfirm: 'Reincarnate with Selected →'
    }
  };

  C.DYNASTY = DYNASTY_PACK;
  global.LIFE_DYNASTY = DYNASTY_PACK;
})(window);
