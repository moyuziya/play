(function (root) {
  'use strict';

  var FISHES = [
    {
      id: 'silver_mackerel',
      stageNum: 1,
      name: 'Slick Mackerel',
      epithet: 'Number One Slippery Troublemaker',
      traitShort: 'Sharp eyes, dodges lazy straight chops',
      counterHint: 'Rough up the wood with extra chops, or slice scallions to lure it closer',
      tameShort: 'Spare fish; chop 3 scallions/veggies',
      tameHint: 'Ignore the fish and chop 3 neat stacks of scallions to win its trust',
      loreTitle: 'Fish Ledger 01: Dockside Houdini',
      loreStory: 'Just a common market mackerel that slipped past seven seasoned cooks in seven nights. It swore it was not running from the pot, only staying awake to watch the swaying yellow bulb over Old Chen\'s alley counter.',
      releaseQuote: 'Deal, Old Chen. Your lamp is warm, so I will guard the night shift.',
      quips: {
        dodge: ['Missed by a mile!', 'That chop needs ten more years!', 'Nice swing at pure oxygen!'],
        ignored: ['Hey, eyes over here! Scallions?!', 'Done chasing me? Let me peek.', 'Wait, that scallion smells good...'],
        taunt: ['Right here, aim for the forehead!', 'The board is filing a complaint!', 'Serving sawdust tonight, chef?'],
        spicy: ['Whoa, chili oil! Tail on fire!', 'Steering wheel is gone, abort!', 'Too hot, too hot!'],
        frozen: ['Achoo! Who threw ice on wood?!', 'Tail fin locked solid!', 'My scales are shivering!'],
        hit: ['Sneaky backhand chop!', 'Alright, Old Chen still has it!', 'Clean cuts, respect!'],
        tamed: ['Fresh scallions? Truce accepted.', 'Spared by a blade master, classy.', 'Save me the window spot in the tank!']
      }
    },
    {
      id: 'oily_loach',
      stageNum: 2,
      name: 'Greased Loach King',
      epithet: 'Midnight Drift Champion',
      traitShort: 'Slick slime coat sends it drifting across smooth wood',
      counterHint: 'Slice lemon to strip slime, scatter coarse salt, or carve deep wood grooves',
      tameShort: 'Slice lemon first, then veggies or Bamboo pat',
      tameHint: 'Slice fresh lemon to rinse away its slime, then chop garnishes or tap gently with Bamboo Heart',
      loreTitle: 'Fish Ledger 02: Gutter Drifter',
      loreStory: 'Before the alley was repaved, this loach lived in a mechanic shop drain, wearing motor oil like armor just to survive. Once scrubbed clean with lemon, it turned out to be a gentle soul who loved late-night radio dramas.',
      releaseQuote: 'Squeaky clean at last! If anyone skips their tab, I will trip them.',
      quips: {
        dodge: ['Hydroplaning out of reach!', 'Built-in grease, stay mad!', 'Drift king leaves your blade in dust!'],
        ignored: ['Hold on, why are you cutting lemons?', 'Smells weirdly refreshing over there.', 'Stop ignoring the star of the board!'],
        taunt: ['Eight hundred chops and zero traction!', 'Smooth wood equals free ice rink!', 'Catch air, chef!'],
        spicy: ['Chili juice in my eyes!', 'Over-drifted straight into the rim!', 'Spicy grease is illegal!'],
        frozen: ['My slime coat froze stiff!', 'Where are the brakes on this thing?!', 'Tail stuck in frost!'],
        hit: ['No, the lemon broke my drift shield!', 'Rough wood hurts the belly!', 'Okay, veteran move!'],
        tamed: ['Citrus fresh! Not a drop of grime left.', 'Feels nice to shine without hiding.', 'Point me toward that backyard tank!']
      }
    },
    {
      id: 'golden_carp',
      stageNum: 3,
      name: 'Spotlight Gold Carp',
      epithet: 'Most Dramatic Scales in the Alley',
      traitShort: 'Bolts when chased, creeps under your blade when ignored',
      counterHint: 'Stop chasing! Chop veggies calmly or fake sleep until its ego brings it over',
      tameShort: 'Never chase fish; chop 4-flavor platter',
      tameHint: 'Never chase or swing at the fish; chop a full four-flavor garnish platter for its royal tasting',
      loreTitle: 'Fish Ledger 03: Former Window Star',
      loreStory: 'Guests praised its gilded scales in a teahouse lobby tank for three whole years until the shutters came down for good. It darts beneath the cleaver only because it misses hearing someone call it dazzling.',
      releaseQuote: 'Sharp eye, Old Chen. Front-and-center glass in your backyard belongs to me.',
      quips: {
        dodge: ['Watch the gold leaf, peasant!', 'Autographs after dinner service!', 'Too slow to touch perfection!'],
        ignored: ['Hello?! I am literally glowing!', 'Why are you staring at garlic?!', 'Asleep? Let me photobomb your knife!'],
        taunt: ['Best silhouette on this block.', 'Keep chopping, you are my stagehand.', 'Cue the warm spotlight, please!'],
        spicy: ['My gold shimmer is turning crimson!', 'Chili fumes ruin my complexion!', 'Tears are smudging the gloss!'],
        frozen: ['No ice near the cheekbones!', 'Frozen mid-pose, unfair!', 'Turn down the AC!'],
        hit: ['Gasp, my good side!', 'Reverse psychology? Dirty trick!', 'Fine, you stole the scene!'],
        tamed: ['Knife work worthy of a five-star critic.', 'You finally called me dazzling.', 'I will charm every midnight customer!']
      }
    },
    {
      id: 'puffer_king',
      stageNum: 4,
      name: 'Grumpy Puffer Blimp',
      epithet: 'Hair-Trigger Spiky Balloon',
      traitShort: 'Senses blade wind and inflates into a spiky ball that bounces chops',
      counterHint: 'Fake sleep until it deflates, or shock it with smashed garlic or a heavy cleaver',
      tameShort: 'Fake Sleep 3 times to calm it down',
      tameHint: 'Hold still and fake sleep three times to calm it down without hitting its spikes',
      loreTitle: 'Fish Ledger 04: Soft Heart in Spikes',
      loreStory: 'Bullied by bigger fish since minnowhood, it learned to puff into a prickly fortress at the slightest breeze. Leave the knife quiet for two heartbeats and it sighs back into a squishy little dumpling.',
      releaseQuote: 'Hmph. I am not softened up, the alley breeze is just nice tonight.',
      quips: {
        dodge: ['Boing! Enjoy the wrist recoil!', 'Spike dome up, try again!', 'Don\'t poke the balloon!'],
        ignored: ['Wait, you actually put the knife down?', 'Pffft, okay, relaxing a tiny bit.', 'Snoring? I will just float closer...'],
        taunt: ['Swing harder, bounce higher!', 'Eighteen layers of pure attitude!', 'Your arm tired yet?'],
        spicy: ['Pffft! Chili popped my puff!', 'Spikes wilted from the heat!', 'Sneezed all my air out!'],
        frozen: ['Frozen mid-puff! Rude!', 'Turned into a spiky snowball!', 'Too cold to stay mad!'],
        hit: ['Hey, you caught me deflated!', 'That garlic shockwave rattled my soul!', 'Alright, you read my temper!'],
        tamed: ['Phew, dropping the spikes feels good.', 'Stay gentle and I stay round.', 'Save me a quiet corner in the backyard tank.']
      }
    },
    {
      id: 'rainbow_dancer',
      stageNum: 5,
      name: 'Disco Diva Rainbow Fish',
      epithet: 'Red-Skirt Plaza Dance Royalty',
      traitShort: 'Dons a ruffled crimson skirt and red flower for a mocking Music! dance',
      counterHint: 'Strike during its 0.85s freeze pose, or interrupt with chili or garlic for 7s SUPER FEVER',
      tameShort: 'Watch 3 full red-skirt dances intact',
      tameHint: 'Never interrupt its groove; let it finish three full dance sets in peace',
      loreTitle: 'Fish Ledger 05: Alleyway Lead Dancer',
      loreStory: 'Every dusk it watched the plaza dance troupe through a market pail, crafting a ruffled skirt from red ribbon and tucking a fallen blossom on its crown. Life is short, it said; at least let me lead one dance before the pan.',
      releaseQuote: 'Old Chen, cue the speakers at eight tomorrow! Red skirt is on the house!',
      quips: {
        dodge: ['Off beat, chef! Take it from the top!', 'Spin, twirl, miss!', 'Is this tango too smooth for you?'],
        ignored: ['Not watching my footwork? Cue the solo!', 'Drop the beat, whole alley eyes on me!', 'Veggies cannot out-shimmy this skirt!'],
        taunt: ['Music! Red skirt spinning, bow down!', 'Flower pinned, watch three twirls!', 'Hands numb yet? Keep up!'],
        spicy: ['Missed my cue! Hot oil on the dance floor!', 'My rhythm is ruined!', 'Who spilled chili on stage?!'],
        frozen: ['Disco freeze-frame, literally!', 'Skating off the beat!', 'Frost on my red flower!'],
        hit: ['Busted on the final pose!', 'You sliced straight through my tempo!', 'Super Fever?! Spare the ruffles!'],
        tamed: ['You actually watched the whole routine!', 'Nobody laughed, you kept the beat!', 'Backyard tank turns into a disco tonight!']
      }
    },
    {
      id: 'leek_bass',
      stageNum: 6,
      name: 'Scallion-Fencer Bass',
      epithet: 'Honorable Duelist with a Green Foil',
      traitShort: 'Wields a board scallion like a rapier to parry frontal cleaver strikes',
      counterHint: 'Slice from the flank to sever the scallion, or smash garlic to disarm it',
      tameShort: 'Garlic-smash sword unharmed, then slice ginger',
      tameHint: 'Disarm its scallion blade with Garlic Smash without wounding the fish, then slice fresh ginger in salute',
      loreTitle: 'Fish Ledger 06: Back-Alley Swordsman',
      loreStory: 'Raised in a washbasin beneath an open-air kung-fu cinema screen, this bass swore every blade deserved a worthy rival. Its sword is only a two-buck scallion, yet its stance never once slouched.',
      releaseQuote: 'Fine steel, Old Chen. Keep the scallion for your wok; I await a rematch out back!',
      quips: {
        dodge: ['En garde! Thirteen Scallion Thrusts!', 'Clang! Parried clean!', 'Steel meets stalk, zero openings!'],
        ignored: ['Chopping herbs instead of dueling?', 'Is this the legendary no-blade style?', 'Hmph, allow me to test your guard!'],
        taunt: ['One scallion stops three hundred chops.', 'Midnight Cleaver? Overrated!', 'Taste the green-tip lunge!'],
        spicy: ['Dishonorable chili smoke!', 'My eyes water, stance broken!', 'Chili oil on my hilt?!'],
        frozen: ['My scallion froze into an icicle!', 'Too cold for a proper lunge!', 'Grip is slipping!'],
        hit: ['My blade snapped! Wicked side angle!', 'Well fought, true master of steel!', 'Clean victory, no excuses!'],
        tamed: ['Disarmed with mercy, a true gentleman.', 'Ginger tea settles every duel.', 'Your backyard tank shall be my dojo!']
      }
    },
    {
      id: 'shadow_hairtail',
      stageNum: 7,
      name: 'Shades Phantom Hairtail',
      epithet: 'Coolest Silver Agent on the Strip',
      traitShort: 'Retro sunglasses and twin silver afterimages bait your chops',
      counterHint: 'Slice ginger or spill soy sauce so ink footprints reveal the real body',
      tameShort: 'Expose clones with ginger/soy, stay calm',
      tameHint: 'Expose all decoys with ginger and soy, then hold still until it lowers its shades',
      loreTitle: 'Fish Ledger 07: Neon Illusionist',
      loreStory: 'Its mirror-bright scales always split into three reflections under alley neon. Once it scored a tiny pair of plastic shades, it finally felt like the action hero who never looks back at explosions.',
      releaseQuote: 'Hard to see straight behind dark lenses. Your warm alley bulb looks better anyway.',
      quips: {
        dodge: ['Chopped a hologram, slick huh?', 'Three ribbons, pick the real one!', 'Shades stay on, stress stays off!'],
        ignored: ['Ginger? That scent fogs my lenses!', 'Hey, watch the soy sauce on my chrome!', 'Sleeping? Agents never bite... okay, one peek.'],
        taunt: ['You just sliced pure moonlight.', 'Too slow to catch my slipstream.', 'Careful, my shades might blind you!'],
        spicy: ['Chili steam fogged the sunglasses!', 'Clones crashed into each other!', 'Cool persona officially ruined!'],
        frozen: ['Afterimages froze into popsicles!', 'Half a beat late, cover blown!', 'Who left the freezer open?!'],
        hit: ['Darn soy footprints sold me out!', 'Ginger zing shattered the clones!', 'Shades dropped, you got me!'],
        tamed: ['Without the shades, you look pretty kind.', 'Acting cool all night is exhausting.', 'Mind if I polish my glasses by your tank?']
      }
    },
    {
      id: 'umbrella_grouper',
      stageNum: 8,
      name: 'Parasol Splash Grouper',
      epithet: 'Rain-Alley Gent with a Paper Umbrella',
      traitShort: 'Blocks vertical chops with a mini parasol and splashes away board gouges',
      counterHint: 'Swipe horizontally or angle slashes past the canopy, or chill its splash with ice and salt',
      tameShort: 'Keep umbrella intact; scatter salt & chop veggies',
      tameHint: 'Scatter coarse salt and chop veggies to win it over, or gently strip its parasol with Bamboo Heart',
      loreTitle: 'Fish Ledger 08: Rain-Shelter Wanderer',
      loreStory: 'Old Chen\'s awning always leaked during summer storms, and this grouper once weathered a downpour beneath a forgotten paper parasol. It carries the canopy everywhere so it never feels stranded in the rain again.',
      releaseQuote: 'Patched the awning? Then I can fold my parasol and listen to rain out back.',
      quips: {
        dodge: ['Paper canopy beats straight chops!', 'Splash! Goodbye, wood grooves!', 'Strolling through rain, untouched!'],
        ignored: ['Scattering salt? Gritty under my fins.', 'Chopping ice? Wait, my water might freeze!', 'Patient cook, I see.'],
        taunt: ['All those hard-earned gouges, washed clean!', 'Vertical chop? My bamboo ribs laugh!', 'Rainwash erases brute force!'],
        spicy: ['Chili droplets stained my silk canopy!', 'My splash turned into hot broth!', 'Why does this rain burn?!'],
        frozen: ['My water jet froze mid-air!', 'Parasol handle iced to the board!', 'Oh dear, lost my footing!'],
        hit: ['A side-angle sweep! Clever wrist!', 'Frozen water broke my guard!', 'Bravo, unpredictable blade work!'],
        tamed: ['Thank you for leaving my parasol unharmed.', 'With a dry roof, nobody wants to roam.', 'Rain and warm lamps out back sound lovely.']
      }
    },
    {
      id: 'pot_armor_mantis',
      stageNum: 9,
      name: 'Wok-Lid Iron Tank',
      epithet: 'Helmeted Bully of the Seafood Row',
      traitShort: 'Mini iron pot-lid deflects light chops and charges across the board',
      counterHint: 'Shatter or knock off the lid with Heavy Bone Cleaver or smashed garlic',
      tameShort: 'Garlic-smash iron lid off, then chop garnishes',
      tameHint: 'Pop both layers of its iron lid off with Garlic Smash without hurting the fish, then chop garlic dip',
      loreTitle: 'Fish Ledger 09: Heavy-Metal Veteran',
      loreStory: 'It survived three bustling summer seasons behind a grill stall under a dented mini pot-lid. Bracing like iron for years made it forget how fast and light swimming feels without armor.',
      releaseQuote: 'Feels ten pounds lighter without that lid! I will stand guard by your tank!',
      quips: {
        dodge: ['CLANG! Sparks off the iron lid!', 'Iron charge, clear the lane!', 'Light chops tickle my helmet!'],
        ignored: ['Smashing garlic? My helmet is rattling!', 'Keep that heavy bone blade off my dome!', 'Quiet cook? Let me ram-check you!'],
        taunt: ['Hit dead center, see whose wrist quits first!', 'Pure cast iron, zero dents!', 'Three summers under this lid!'],
        spicy: ['Chili fumes under the visor!', 'Blind charge, where is the edge?!', 'Red smoke inside my helmet!'],
        frozen: ['Helmet froze straight to my forehead!', 'Charge turned into a curling stone!', 'Iron conducts cold way too well!'],
        hit: ['CLANG! There flies my prized pot-lid!', 'Brutal armor break!', 'Okay, you cracked the shell!'],
        tamed: ['No helmet, no tension. Feels great!', 'Top-shelf garlic dip, we are pals now!', 'Nobody messes with your alley stall on my watch!']
      }
    },
    {
      id: 'sichuan_koi',
      stageNum: 10,
      name: 'Chili-Turbo Crimson Koi',
      epithet: 'Hotpot-Powered Speed Demon',
      traitShort: 'Reverse rule! Chili boosts its speed; only ice and dark vinegar slow it down',
      counterHint: 'Do NOT feed it chili! Chill its tail with ice cubes and dark soy vinegar',
      tameShort: 'No chili! Cool with ice + scallions/soy',
      tameHint: 'No chili! Cool its fiery temper with crushed ice and dark soy, then chop crisp scallions to tame it',
      loreTitle: 'Fish Ledger 10: Hotpot Alley Native',
      loreStory: 'Born in a live tank next to a roaring peppercorn hotpot kitchen, it grew up loud, fiery, and unstoppable. Secretly its stomach ached every midnight for one cool sip of iced vinegar.',
      releaseQuote: 'Ahh, iced vinegar hits the spot! Old Chen really knows how to cool a temper.',
      quips: {
        dodge: ['Chili?! Thanks for the nitro boost!', 'Hotter means faster, eat my wake!', 'Red-oil turbo online!'],
        ignored: ['Wait, ice cubes? Keep those off my tail!', 'Dark vinegar?! My one weakness!', 'Easy with the frosty stuff, chef!'],
        taunt: ['Slice more peppers, I will hit Mach two!', 'Mild spice is just breakfast!', 'Catch a comet if you can!'],
        spicy: ['YES! Red pepper rocket fuel!', 'Turbo lap! Best buffet ever!', 'Spice only makes me stronger!'],
        frozen: ['Gah! Ice snuffed my flame!', 'Tail frozen, turbo offline!', 'Iced vinegar is totally unfair!'],
        hit: ['Frozen out of my own heat!', 'Crisp, cold, surgical chop!', 'Fair play, you read the reverse rule!'],
        tamed: ['Three years of heartburn cooled in one sip.', 'Turns out cruising slow feels pretty nice.', 'Drop an extra ice cube in the backyard tank!']
      }
    },
    {
      id: 'chameleon_mandarin',
      stageNum: 11,
      name: 'Four-Act Phantom Mandarin',
      epithet: 'Quick-Change Star Switching Scripts Every 8s',
      traitShort: 'Cycles Disco Skirt, Shades Clones, Paper Parasol, and Scallion Foil every 8s',
      counterHint: 'Counter the active act: ginger for clones, garlic for dance, side-cut for parasol',
      tameShort: 'Spare fish; chop veggies to applaud each role',
      tameHint: 'Never wound the fish; chop garnishes during each act to applaud all four costumes for a peaceful encore',
      loreTitle: 'Fish Ledger 11: Ghost of the Old Theater',
      loreStory: 'When the alley opera house closed, this mandarin fish memorized every costume and cue in the repertoire. It keeps switching acts because it fears that once it stops, nobody on the street will remember stage lights.',
      releaseQuote: 'A true star finally found its audience! The backyard tank is my new stage!',
      quips: {
        dodge: ['Scene change! Act Two: Rain Parasol!', 'Shades into crimson ruffles, seamless!', 'Scallion blade drawn, keep up!'],
        ignored: ['No applause? Switching costumes!', 'Chopping herbs as percussion? Clever!', 'Napping during my solo?! Rude!'],
        taunt: ['Music! Four signature acts, one legend!', 'New script every eight seconds, guess next!', 'Can Old Chen survive the encore?'],
        spicy: ['Chili stain on my finest silk!', 'Cracked my high note, too hot!', 'Pepper was NOT in the script!'],
        frozen: ['Footwork frozen mid-encore!', 'Shades and parasol iced over!', 'Cold crowd, literally!'],
        hit: ['Countered every single act!', 'You saw through all four costumes!', 'Curtain call! What a show!'],
        tamed: ['Rare to meet someone who knows all four acts.', 'The theater fell, yet your lamp stayed bright.', 'Opening night in the backyard tank starts at dusk!']
      }
    },
    {
      id: 'destiny_koi',
      stageNum: 12,
      name: 'Homebound Destiny Koi',
      epithet: 'An Old Friend Returning After Thirty Years',
      traitShort: 'Three-phase finale: tide wash, quick-change arts, and a Golden Waltz showdown',
      counterHint: 'Combine board gouges and nine-flavor traps; strike the Golden Waltz freeze or fake sleep',
      tameShort: 'Chop 4 distinct flavors (scallion, garlic, ginger, lemon)',
      tameHint: 'Chop four distinct reunion flavors (scallion, garlic, ginger, lemon) to awaken the thirty-year promise',
      loreTitle: 'Fish Ledger 12: Promise of Thirty Years',
      loreStory: 'Thirty years ago on opening night, Old Chen netted a palm-sized red-and-white koi with starlight in its eyes and quietly set it free in the river. Now that the alley faces demolition, it led eleven stubborn fish back to keep his midnight lamp burning one last time.',
      releaseQuote: 'Thirty years ago you gave me the sea; tonight all twelve of us keep your light awake till dawn.',
      quips: {
        dodge: ['Thirty years later, your wrist is still steady!', 'Golden wave flash, show me your answer!', 'Bring out your finest midnight craft!'],
        ignored: ['Scallion, garlic, ginger, lemon... the old feast?', 'That warm alley scent never changed.', 'Rest your blade a heartbeat, old friend.'],
        taunt: ['Music! One Golden Waltz for the alley\'s last night!', 'Tide clears the board, let us duel anew!', 'Every lantern on the street is watching us!'],
        spicy: ['Fierce street-food spirit, brings tears to my eyes!', 'That spice wakes thirty years of memories!', 'Still the boldest stall on the block!'],
        frozen: ['Moonlight cold as ice, clear as glass!', 'A crisp river-freeze counter!', 'Even I slowed a half-step!'],
        hit: ['Magnificent! Still the Midnight Blade Legend!', 'No steel can sever a thirty-year bond!', 'Tonight, our promise is fulfilled!'],
        tamed: ['Mercy thirty years past returns as twelve warm lights.', 'No alley closes while friends gather under one bulb.', 'Come on, Old Chen, let us watch dawn from the backyard tank!']
      }
    }
  ];

  var KNIVES = [
    {
      id: 'iron_cleaver',
      name: 'Alley Iron Cleaver',
      shortName: 'Iron',
      tagline: 'Old Chen\'s faithful thirty-year workhorse',
      perkDesc: 'Balanced speed and bite; carves clean anti-slip grooves on every chop',
      cost: 0,
      unlockHint: 'Starter blade'
    },
    {
      id: 'heavy_bone',
      name: 'Heavy Bone Chopper',
      shortName: 'Bone',
      tagline: 'One thud rattles the whole counter',
      perkDesc: 'Double-wide deep gouges plus shockwave stun that knocks off iron pot-lids',
      cost: 220,
      unlockHint: 'Forge for 220 Coins'
    },
    {
      id: 'sashimi_willow',
      name: 'Willow Sashimi Blade',
      shortName: 'Willow',
      tagline: 'Silver flash, paper-thin ribbons',
      perkDesc: 'Ultra-fast swing recovery with bonus initial fillets and high Fever slice score',
      cost: 300,
      unlockHint: 'Forge for 300 Coins'
    },
    {
      id: 'nine_ring',
      name: 'Nine-Ring Broadblade',
      shortName: '9-Ring',
      tagline: 'Ringing steel scrambles smug reflexes',
      perkDesc: 'Chiming rings rattle fish prediction and sharply cut dodge reflexes',
      cost: 360,
      unlockHint: 'Forge for 360 Coins'
    },
    {
      id: 'garlic_smasher',
      name: 'Carbon Garlic Smasher',
      shortName: 'Garlic',
      tagline: 'Flat-palm slam shakes every garnish',
      perkDesc: 'Huge smash radius; garlic and chili bursts send wide shockwaves with boosted Fever score after stun kills',
      cost: 420,
      unlockHint: 'Forge for 420 Coins'
    },
    {
      id: 'twin_shears',
      name: 'Twin Cross-Shears',
      shortName: 'Shears',
      tagline: 'Two intersecting lines, zero exits',
      perkDesc: 'Every strike carves a crossed X-slash that stays active during Fever Slicing',
      cost: 500,
      unlockHint: 'Forge for 500 Coins'
    },
    {
      id: 'bamboo_heart',
      name: 'Bamboo Heart Blunt',
      shortName: 'Bamboo',
      tagline: 'Mercy in the wrist, friend in the tank',
      perkDesc: 'Tame helper blade: gentle forehead pats boost bond without wounding; pair with stage veggies to tame',
      cost: 0,
      unlockHint: 'Free story gift: peacefully tame your 1st fish'
    },
    {
      id: 'wok_spatula',
      name: 'Red-Hot Wok Cleaver',
      shortName: 'Wok',
      tagline: 'Carry wok-hei right onto the board',
      perkDesc: 'Chopping scallion, garlic, or chili ignites sizzling Aroma Fog with top-tier Fever multiplier',
      cost: 580,
      unlockHint: 'Forge for 580 Coins'
    }
  ];

  var BOARDS = [
    {
      id: 'camphor_wood',
      name: 'Aged Camphor Block',
      tagline: 'Chews deep, smells like warm timber',
      perkDesc: 'Soft aged grain holds deep permanent knife gouges with strong anti-slip traction',
      cost: 0
    },
    {
      id: 'bluestone_slab',
      name: 'River Bluestone Slab',
      tagline: 'Cool mineral sheen built for traps',
      perkDesc: 'Resists deep gouges, but doubles sticky drag from sea salt, lemon, and dark soy',
      cost: 180
    },
    {
      id: 'iron_hoop_stump',
      name: 'Iron-Hoop Butcher Stump',
      tagline: 'Banded timber booming like a street drum',
      perkDesc: 'Heavy chops and garlic smashes send radial shockwaves that stagger dodgers',
      cost: 320
    },
    {
      id: 'bamboo_drain',
      name: 'Slotted Bamboo Board',
      tagline: 'Drains splashes fast, holds red chili heat',
      perkDesc: 'Rapidly drains fish water-splashes while chili oil seeps wider through bamboo slots',
      cost: 480
    }
  ];

  var INGREDIENTS = [
    {
      id: 'scallion',
      name: 'Crisp Scallion',
      shortName: 'Scallion',
      shortEffect: 'Fragrant rings pique fish curiosity and lure it close',
      comboHint: 'Pairs with Red-Hot Wok Cleaver for Aroma Fog'
    },
    {
      id: 'garlic',
      name: 'Solo Garlic Clove',
      shortName: 'Garlic',
      shortEffect: 'Smashed zest makes fish sneeze and stun for 0.85s',
      comboHint: 'Carbon Garlic Smasher blasts half the board'
    },
    {
      id: 'ginger',
      name: 'Young Ginger Root',
      shortName: 'Ginger',
      shortEffect: 'Sharp zing shatters shadow clones and exposes real targets',
      comboHint: 'Hard counter to Shades Hairtail and Phantom Mandarin'
    },
    {
      id: 'chili',
      name: 'Bird-Eye Chili',
      shortName: 'Chili',
      shortEffect: 'Fiery puddle breaks dodge prediction and cancels disco dances',
      comboHint: 'Warning: Stage 10 Chili-Turbo Koi speeds up on spice!'
    },
    {
      id: 'lemon',
      name: 'Zesty Green Lemon',
      shortName: 'Lemon',
      shortEffect: 'Citrus juice strips oily slime shields and boosts grip',
      comboHint: 'Hard counter to Stage 2 Greased Loach King'
    },
    {
      id: 'salt',
      name: 'Coarse Sea Salt',
      shortName: 'Salt',
      shortEffect: 'Gritty salt patch spikes local friction against slick dashes',
      comboHint: 'Double traction on the River Bluestone Slab'
    },
    {
      id: 'ice',
      name: 'Crushed Ice Cube',
      shortName: 'Ice',
      shortEffect: 'Chills fish tails for heavy slow and freezes grouper splashes',
      comboHint: 'Hard counter to Stage 10 Chili-Turbo Crimson Koi'
    },
    {
      id: 'soy_dish',
      name: 'Dark Soy Vinegar',
      shortName: 'Soy',
      shortEffect: 'Inky puddle leaves wet tracks exposing clones and slowing glides',
      comboHint: 'Stack with Young Ginger to shut down illusions'
    },
    {
      id: 'tomato',
      name: 'Juicy Red Tomato',
      shortName: 'Tomato',
      shortEffect: 'Halves cleanly then dices into wedges, splashing sweet juice that slows dashes',
      comboHint: 'Multi-chop tactile favorite that also builds fish curiosity'
    }
  ];

  var INGREDIENTS_BY_ID = {};
  for (var ii = 0; ii < INGREDIENTS.length; ii++) {
    INGREDIENTS_BY_ID[INGREDIENTS[ii].id] = INGREDIENTS[ii];
  }

  var PERKS = [
    // sandpaper (8)
    { id: 'sp_deep_groove', archetype: 'sandpaper', rarity: 'common', name: 'Deep Grain Bite', desc: 'Each wood chop carves 35% deeper anti-slip roughness' },
    { id: 'sp_coarse_grain', archetype: 'sandpaper', rarity: 'common', name: 'Coarse Timber', desc: 'Board grooves slow dodging fish by an extra 30%' },
    { id: 'sp_splinter_wide', archetype: 'sandpaper', rarity: 'common', name: 'Wide Splinter Trench', desc: 'Every strike roughens a wider radius of wood cells' },
    { id: 'sp_salt_double', archetype: 'sandpaper', rarity: 'rare', name: 'Salted Grain', desc: 'Coarse salt locks into wood grooves for +55% drag' },
    { id: 'sp_wood_curse', archetype: 'sandpaper', rarity: 'rare', name: 'Splinter Hex', desc: 'Gouge depth grows 45% and total score increases 10%' },
    { id: 'sp_iron_edge', archetype: 'sandpaper', rarity: 'rare', name: 'Heavy Reach', desc: 'Blade length extends 12% and gouges bite 25% deeper' },
    { id: 'sp_wash_resist', archetype: 'sandpaper', rarity: 'common', name: 'Waterproof Grooves', desc: 'Fish water splashes wash away 55% less board roughness' },
    { id: 'sp_sandpaper_master', archetype: 'sandpaper', rarity: 'legend', name: '888-Chop Legend', desc: '+65% gouge depth, +45% friction slow, and +18% total score' },
    // aroma_stun (7)
    { id: 'ar_garlic_boom', archetype: 'aroma_stun', rarity: 'common', name: 'Loud Garlic Blast', desc: 'Smashed garlic stun radius widens by 35%' },
    { id: 'ar_long_sneeze', archetype: 'aroma_stun', rarity: 'common', name: 'Chain Sneeze', desc: 'Garlic sneeze stun lasts 35% longer' },
    { id: 'ar_scallion_lure', archetype: 'aroma_stun', rarity: 'common', name: 'Alley Scallion Scent', desc: 'Chopping scallions fills fish curiosity 40% faster' },
    { id: 'ar_chili_blaze', archetype: 'aroma_stun', rarity: 'rare', name: 'Sizzling Chili Oil', desc: 'Chili burn lasts 45% longer and adds +0.4s Fever time' },
    { id: 'ar_wok_fog', archetype: 'aroma_stun', rarity: 'rare', name: 'Midnight Wok-Hei', desc: 'Slicing garnishes auto-ignites Aroma Fog for +15% slow' },
    { id: 'ar_ginger_eye', archetype: 'aroma_stun', rarity: 'rare', name: 'Ginger Truesight', desc: 'Ginger reveal power rises 50% with +8% bonus score' },
    { id: 'ar_banquet_master', archetype: 'aroma_stun', rarity: 'legend', name: 'Eight-Flavor Shock', desc: 'Huge garlic stun radius & duration plus +18% Fever score' },
    // sleep_ambush (7)
    { id: 'sl_fast_snore', archetype: 'sleep_ambush', rarity: 'common', name: 'Power Nap Bait', desc: 'Fake-sleep ambush activates 22% sooner' },
    { id: 'sl_smug_bait', archetype: 'sleep_ambush', rarity: 'common', name: 'Loud Snore Lure', desc: 'Smug fish swim 35% faster to mock your sleeping blade' },
    { id: 'sl_quiet_blade', archetype: 'sleep_ambush', rarity: 'common', name: 'Velvet Wrist', desc: 'Blade windup drops 12% so ambushes land silently' },
    { id: 'sl_ambush_fever', archetype: 'sleep_ambush', rarity: 'rare', name: 'Angler Payday', desc: 'Wake-up strikes grant +0.7s Fever and +12% score' },
    { id: 'sl_dream_pierce', archetype: 'sleep_ambush', rarity: 'rare', name: 'Dream Pierce', desc: 'Wake-up chops pierce armor and spikes; +25% Tame gain' },
    { id: 'sl_fish_nap', archetype: 'sleep_ambush', rarity: 'rare', name: 'Midnight Lullaby', desc: 'Reduces fish dodge reflexes across the board by 16%' },
    { id: 'sl_angler_legend', archetype: 'sleep_ambush', rarity: 'legend', name: 'Stillness Cuts Steel', desc: 'Rapid fake sleep, +28% ambush score, and +0.9s Fever' },
    // thin_slice (7)
    { id: 'ts_hair_edge', archetype: 'thin_slice', rarity: 'common', name: 'Ivory Ribbon Cut', desc: 'Every Fever fillet pays 16% higher slice score' },
    { id: 'ts_rapid_wrist', archetype: 'thin_slice', rarity: 'common', name: 'Swift Wrist', desc: 'Swing windup and recovery both speed up by ~15%' },
    { id: 'ts_extra_sec', archetype: 'thin_slice', rarity: 'common', name: 'Overtime Slicing', desc: 'Base Fever Slicing lasts +0.6s longer' },
    { id: 'ts_twin_echo', archetype: 'thin_slice', rarity: 'rare', name: 'Twin Blade Echo', desc: '45% chance for a bonus Fever fillet plus +10% score' },
    { id: 'ts_long_blade', archetype: 'thin_slice', rarity: 'rare', name: 'Long Steel Sweep', desc: 'Cleaver cutting reach stretches 20% longer' },
    { id: 'ts_combo_heat', archetype: 'thin_slice', rarity: 'rare', name: 'Combo Tip Jar', desc: 'Combo score scales 18% faster with +12% Forge Coins' },
    { id: 'ts_sashimi_god', archetype: 'thin_slice', rarity: 'legend', name: 'Master Butcher Flow', desc: '+28% slice score, +0.9s Fever time, and +16% Fever multiplier' },
    // frost_lock (7)
    { id: 'fl_frost_shard', archetype: 'frost_lock', rarity: 'common', name: 'Deep Tail Freeze', desc: 'Crushed ice freezes fish tails 35% longer' },
    { id: 'fl_lemon_grip', archetype: 'frost_lock', rarity: 'common', name: 'Sharp Citrus Scrub', desc: 'Lemon slime-strip and traction boost jump 45%' },
    { id: 'fl_soy_anchor', archetype: 'frost_lock', rarity: 'common', name: 'Sticky Soy Anchor', desc: 'Dark soy puddles slow gliding fish 35% harder' },
    { id: 'fl_cold_steel', archetype: 'frost_lock', rarity: 'rare', name: 'Frost-Grip Handle', desc: 'Cuts ice blade drift by 75% and boosts Fever by 10%' },
    { id: 'fl_permafrost', archetype: 'frost_lock', rarity: 'rare', name: 'Permafrost Board', desc: 'All garnish stains last 40% longer with +12% frost slow' },
    { id: 'fl_counter_spicy', archetype: 'frost_lock', rarity: 'rare', name: 'Iced Tempo Break', desc: 'Dance-break Super Fever gains +20% bonus and +10% score' },
    { id: 'fl_glacier_lock', archetype: 'frost_lock', rarity: 'legend', name: 'Iced Vinegar Lockdown', desc: '+55% freeze time, +50% stain duration, and -20% fish dodge' }
  ];

  var ACHIEVEMENTS = [
    { id: 'ach_first_chop', name: 'First Thud', desc: 'Land your very first chop onto the camphor board', rewardCoins: 20, secret: false },
    { id: 'ach_first_blood', name: 'Opening Shift', desc: 'Land a clean lethal hit and claim your first win', rewardCoins: 30, secret: false },
    { id: 'ach_first_tame', name: 'Merciful Edge', desc: 'Peacefully tame your first demon fish for the Backyard Tank', rewardCoins: 60, secret: true },
    { id: 'ach_board_shredder', name: 'Board Shredder', desc: 'Carve at least 50 permanent gouges in a single round', rewardCoins: 45, secret: false },
    { id: 'ach_sleep_angler', name: 'Patient Angler', desc: 'Bait a smug fish with fake sleep and land a wake-up strike', rewardCoins: 50, secret: false },
    { id: 'ach_dance_breaker', name: 'Disco Buzzkill', desc: 'Interrupt a red-skirt dance for 7s Super Fever', rewardCoins: 80, secret: false },
    { id: 'ach_garlic_sneeze', name: 'Garlic Knockout', desc: 'Make fish sneeze with smashed garlic 3 times', rewardCoins: 35, secret: false },
    { id: 'ach_chili_chaos', name: 'Spice Panic', desc: 'Send fish scrambling on bird-eye chili oil 3 times', rewardCoins: 40, secret: false },
    { id: 'ach_lemon_master', name: 'Citrus Scrub', desc: 'Strip oily slime shields with fresh lemon 2 times', rewardCoins: 40, secret: false },
    { id: 'ach_salt_warden', name: 'Salt Warden', desc: 'Scatter coarse sea salt traction zones 3 times', rewardCoins: 40, secret: false },
    { id: 'ach_frost_keeper', name: 'Tail Freezer', desc: 'Chill fish tails with crushed ice 3 times', rewardCoins: 45, secret: false },
    { id: 'ach_ink_detective', name: 'Soy Detective', desc: 'Expose the real fish with dark soy vinegar while shadow clones are active 2 times', rewardCoins: 50, secret: false },
    { id: 'ach_wok_fog', name: 'Midnight Wok-Hei', desc: 'Ignite a sizzling full-board Aroma Fog combo', rewardCoins: 65, secret: false },
    { id: 'ach_fever_10', name: 'Swift Steel', desc: 'Slice at least 10 fillets in a single Fever window', rewardCoins: 45, secret: false },
    { id: 'ach_fever_20', name: 'Blurry Cleaver', desc: 'Slice 20 or more ivory-ring fillets in one Fever window', rewardCoins: 90, secret: false },
    { id: 'ach_one_shot', name: 'Single Strike Legend', desc: 'Take down a demon fish on your very first chop', rewardCoins: 75, secret: true },
    { id: 'ach_peaceful_chef', name: 'Gentle Master', desc: 'Complete a purely peaceful tame without wounding the fish', rewardCoins: 80, secret: true },
    { id: 'ach_stage_5', name: 'Disco Showstopper', desc: 'Clear Stage 5 Disco Diva Rainbow Fish', rewardCoins: 60, secret: false },
    { id: 'ach_stage_12', name: 'Thirty-Year Promise', desc: 'Clear Stage 12 Homebound Destiny Koi', rewardCoins: 150, secret: false },
    { id: 'ach_all_tamed', name: 'Twelve Under One Lamp', desc: 'Tame all 12 demon fish and unlock the Backyard Tank ending', rewardCoins: 260, secret: true },
    { id: 'ach_knives_3', name: 'Starter Roll', desc: 'Unlock at least 3 specialty knives in the Forge', rewardCoins: 50, secret: false },
    { id: 'ach_knives_8', name: 'Full Knife Roll', desc: 'Unlock all 8 specialty knives in the Forge', rewardCoins: 160, secret: false },
    { id: 'ach_boards_4', name: 'Four Blocks Strong', desc: 'Unlock all 4 specialty cutting boards', rewardCoins: 120, secret: false },
    { id: 'ach_rogue_wave_3', name: 'Late Shift Rookie', desc: 'Clear Wave 3 in Midnight Chef Roguelike', rewardCoins: 55, secret: false },
    { id: 'ach_rogue_wave_6', name: 'Midnight Regular', desc: 'Clear Wave 6 in Midnight Chef Roguelike', rewardCoins: 110, secret: false },
    { id: 'ach_rogue_wave_12', name: 'Sleepless Blade', desc: 'Clear Wave 12 in Midnight Chef Roguelike', rewardCoins: 220, secret: false },
    { id: 'ach_daily_clear', name: 'Daily Chop', desc: 'Complete a Daily Worldwide Sync run', rewardCoins: 70, secret: false },
    { id: 'ach_versus_chef', name: 'Iron-Wrist Chef', desc: 'Win an Asymmetric 1v1 round playing as Chef', rewardCoins: 60, secret: false },
    { id: 'ach_versus_fish', name: 'Peak Disrespect', desc: 'Win an Asymmetric 1v1 round playing as Demon Fish', rewardCoins: 60, secret: false },
    { id: 'ach_sandbox_mad', name: 'Board Mad Scientist', desc: 'Land 60 wild chops inside Free Board Lab', rewardCoins: 40, secret: true },
    { id: 'ach_armor_breaker', name: 'Pop the Lid', desc: 'Knock off Wok-Lid Iron Tank\'s metal helmet', rewardCoins: 55, secret: false },
    { id: 'ach_leek_disarm', name: 'Snapped Stalk', desc: 'Sever Scallion-Fencer Bass\'s green foil mid-duel', rewardCoins: 55, secret: false },
    { id: 'ach_umbrella_flank', name: 'Side-Door Slash', desc: 'Flank past the Parasol Grouper\'s paper canopy', rewardCoins: 55, secret: false },
    { id: 'ach_spicy_invert', name: 'Cool the Heat', desc: 'Cool Chili-Turbo Koi with crushed ice or dark soy while it is enraged by chili', rewardCoins: 65, secret: false },
    { id: 'ach_watch_dance', name: 'Rhythm Partner', desc: 'Let the Disco Diva finish 1 full dance routine without interrupting', rewardCoins: 55, secret: true },
    { id: 'ach_thousand_cuts', name: '888 Wood Cuts', desc: 'Carve 888 lifetime chops across the alley boards', rewardCoins: 140, secret: true }
  ];

  var POSTER_VERDICTS = {
    ZERO: {
      rank: 'NONE',
      title: 'Wood-Carving Enthusiast',
      roast: 'Zero fish harmed, one antique cutting board reduced to mulch.'
    },
    C: {
      rank: 'C',
      title: 'Prep-Table Apprentice',
      roast: 'Gorgeous scallion julienne; shame the fish stood there applauding.'
    },
    B: {
      rank: 'B',
      title: 'Alley Regular',
      roast: 'You read their tricks. Half a second faster and the street is yours.'
    },
    A: {
      rank: 'A',
      title: 'Midnight Wok Striker',
      roast: 'Sharp angles and spicy traps; even the Disco Diva dropped her flower.'
    },
    S: {
      rank: 'S',
      title: 'Alley Blade Legend',
      roast: 'Wood chips flying, clean strikes landing, fillets thin as lantern light.'
    },
    SS: {
      rank: 'SS',
      title: 'Mythic Night-Stall Master',
      roast: 'Nine flavors bent to your will; all twelve demon fish bow in silence.'
    },
    TAMED: {
      rank: 'ZEN',
      title: 'Keeper of the Warm Lamp',
      roast: 'The sharpest blade knows when to pause. Twelve spirits swim in peace.'
    }
  };

  var ENDINGS = {
    bladeMaster: {
      title: 'Blade Master Path: Legend of the Midnight Board',
      subtitle: 'All twelve demon fish salute the fastest wrist in the alley',
      lines: [
        'As the last wisp of wok steam fades into the four-AM breeze, the gouges across the old camphor block read like a map of every stubborn duel.',
        'All twelve unruly spirits drop their swagger. Even the Disco Diva Rainbow Fish tips her red blossom in genuine respect toward the hanging iron cleaver.',
        'Dawn peeks over the rooftops. Old Chen wipes his blade dry, hooks it beneath the yellow lamp, and grins at the quiet alley: same time tomorrow night!'
      ]
    },
    sanctuaryTrue: {
      title: 'Hidden True Ending: Twelve Lights Till Dawn',
      subtitle: 'Mercy kept for thirty years fills the backyard tank with friends',
      lines: [
        'Behind the wooden alley door, a lantern-lit glass aquarium glows softly under the moon. All twelve notorious fish glide side by side in easy harmony.',
        'The Rainbow Diva still wears her crimson skirt to entertain late-shift diners, the Grouper folds its parasol to listen to rain, and the thirty-year Destiny Koi presses gently against the warm glass beside Old Chen\'s silver hair.',
        'Old Chen sets down his Bamboo Heart blade and sprinkles fresh scallions over the water. Demolition notices come and go, yet while this bulb stays lit, nobody in the alley is ever alone.'
      ]
    }
  };

  var DFCLocale = {
    LANG: 'en',
    TITLE: 'Cleaver vs. Demon Fish',
    SUBTITLE: 'Midnight Alley Board · 12 Rogue Fish · 9-Flavor Chaos',
    STORY_INTRO: {
      chefName: 'Old Chen',
      stallName: 'Old Chen\'s Midnight Fish Stall',
      openingLine: '2:00 AM. Warm lamp swaying. The fish on the board just winked.'
    },
    HUD: {
      stage: 'Stage {n}',
      wave: 'Wave {n}',
      score: 'Score',
      coins: 'Coins',
      chops: 'Chops',
      pieces: 'Slices',
      gouges: 'Grit',
      tameGauge: 'Tame Bond',
      feverTitle: 'FEVER SLICING!',
      superFeverTitle: 'DANCE BREAK FEVER! x2',
      feverSec: '{s}s',
      feverStats: '{c} chop · {p} slice',
      sleepBait: 'Zzz Fake Sleep',
      danceBreak: 'STRIKE WINDOW!',
      aromaFog: 'AROMA FOG!',
      skipFever: 'Skip',
      feverFinishBanner: 'Cleaver Down · Tallying Your Haul...',
      resultWaitCue: 'Rest your hand to check the scorecard: buttons appearing...',
      perkWaitCue: 'Catch your breath before picking a perk...',
      starTargetShort: '★★★{score}',
      starReached: '★★★ CLEAR!',
      starNeedMore: '{diff} pts to 3★',
      tameGuidePrefix: 'Tame',
      stageGuideTitle: '3-Star & Tame Guide',
      stageEntryTip: '3★: {score}+ pts (2★: {twoScore}+) | Tame: {tame}',
      resultStarRuleNeed: '3★ Goal: {score}+ pts ({diff} short; use Super Fever x2, sharper knives, or Peaceful Tame)',
      resultStarRuleDoneTamed: '3★ Mastery! Peacefully tamed into your Backyard Tank!',
      resultStarRuleDoneScore: '3★ Mastery! Smashed the {score}+ pt high-score bar!',
      stageCardStar: '3★ {score}+ · 2★ {twoScore}+',
      pause: 'Pause',
      resume: 'Resume',
      soundOn: 'Audio On',
      soundOff: 'Muted',
      defeatTitle: 'Shift Time Up!',
      versionLabel: 'Build v1.4.0',
      checkUpdate: 'Check Updates',
      dailyStreakLabel: 'Streak',
      RARITY_LABELS: {
        common: 'House',
        rare: 'Signature',
        legend: 'Master'
      },
      ARCHETYPE_LABELS: {
        sandpaper: 'Sandpaper',
        aroma_stun: 'Aroma Stun',
        sleep_ambush: 'Sleep Trap',
        thin_slice: 'Thin Slice',
        frost_lock: 'Frost Lock'
      }
    },
    MODES: {
      story: {
        name: 'Story Theater',
        short: '12 Stages',
        desc: 'Old Chen vs 12 wild demon fish, plus a secret peaceful tame route'
      },
      roguelike: {
        name: 'Midnight Chef',
        short: 'Roguelike',
        desc: 'Timed wave gauntlet! 36 chef perks across 5 builds against duo and boss waves'
      },
      daily: {
        name: 'Daily Chop',
        short: 'Global Sync',
        desc: 'Same 3-stage gauntlet & modifier worldwide every day plus 3:4 scorecard'
      },
      versus: {
        name: '1v1 Showdown',
        short: 'Chef vs Fish',
        desc: 'One swings the cleaver, one plays the cheeky fish dodging and disco-taunting'
      },
      sandbox: {
        name: 'Board Lab',
        short: 'Free Sandbox',
        desc: 'Mix any fish, knife, board, and pile of garnishes for 888-chop experiments'
      }
    },
    BUTTONS: {
      play: 'CHOP NOW!',
      chop: 'Chop',
      smash: 'Garlic Smash',
      sleep: 'Fake Sleep',
      taunt: 'Disco Taunt',
      dash: 'Slip Dash',
      splash: 'Wash Gouges',
      nextStage: 'Next Fish',
      retry: 'Chop Again',
      workshop: 'Knife Forge',
      codex: 'Fish Ledger',
      sanctuary: 'Backyard Tank',
      achievements: 'Trophies',
      poster: 'Scorecard Poster',
      savePoster: 'Hold to Save Card',
      close: 'Close',
      back: 'Back to Board',
      equip: 'Equip',
      equipped: 'Equipped',
      buy: 'Forge',
      locked: 'Locked',
      start1v1: 'Start Duel',
      swapSides: 'Swap Roles',
      resetBoard: 'Fresh Board',
      spawnFish: 'Swap Fish',
      tameHint: 'Tame Clue',
      updateCheck: 'Version & Notes',
      continuePlay: 'Back to Stall',
      pickPerk: 'Take Perk',
      home: 'Alley Menu',
      dockSmash: 'Smash',
      dockSleep: 'Sleep',
      dockForge: 'Forge',
      dockTank: 'Tank',
      dockHub: 'Hub',
      sideActionsTitle: 'Actions',
      sideRetry: 'Retry',
      sidePoster: 'Poster',
      allModes: 'Modes',
      notEnoughCoins: 'Not enough coins',
      sharePoster: 'Share Poster',
      commentPhoto: 'Comment Photo',
      clearKey: 'Clear',
      cashOut: 'Cash Out',
      nextRound: 'Swap Sides'
    },
    HINTS: {
      firstTap: 'Tap board to chop!',
      cutBoard: 'Carve wood gouges to add friction and slow the fish!',
      ignoreBait: 'Ignore the fish and chop veggies to bait its ego closer!',
      sleepTrap: 'Hold still or tap Fake Sleep, then ambush when it peeks!',
      danceInterrupt: 'Hit the red-skirt freeze pose or use chili for 7s SUPER FEVER!',
      tameGuide: 'Spare the fish: chop favorite veggies or tap gently with Bamboo Heart!',
      desktopControls: 'Left-Click Chop · Right-Click/Space Smash · Q Fake Sleep · 1-8 Switch Knife',
      mobileControls: 'Tap to Chop · Tap Smash for Shockwave · Pause 3.8s to Fake Sleep',
      versusChef: 'Chef: chop wood, slice traps, and land one clean hit to enter Fever!',
      versusFish: 'Demon Fish: dodge strikes, splash gouges clean, and Disco Taunt to 100 pts or survive 45s!',
      aromaCombo: 'Sizzling Aroma Fog! Fish vision blurs and speed drops!'
    },
    VERSUS: {
      title: 'Asymmetric 1v1: Chef Cleaver vs. Demon Fish',
      subtitle: 'Two rounds with role swap. Who owns the midnight alley?',
      chefRole: 'Chef Cleaver',
      fishRole: 'Demon Fish',
      roundLabel: 'Round {r}/2',
      tauntScore: 'Taunt {n}/100',
      surviveTime: 'Timer {s}s',
      chefWin: 'Clean Strike! The Chef turns swagger into sashimi!',
      fishWin: 'Peak Disrespect! The Demon Fish broke the Chef\'s wrist!',
      matchDraw: 'Dead Even! Split the midnight skewers!',
      swapNotice: 'Roles Swapped! Time to strut on the cutting board!',
      onlineLobbyTitle: 'Midnight Live Duel Lobby',
      quickMatch: 'Quick Match',
      createRoom: 'Open Alley Room',
      localParty: 'Same-Screen 2P',
      emotes: [
        'Too slow, chef!',
        'Music! Skirt spin!',
        'Poor cutting board!',
        'Eat garlic shock!',
        'Slippery exit!',
        'Clean cut, respect!',
        'Rematch now!',
        'Extra scallions!'
      ],
      nicknames: [
        'Old Chen',
        'Midnight Cleaver',
        'Disco Diva Fish',
        'Garlic Smasher',
        'Patient Angler',
        'Drift Loach',
        'Wok-Lid Tank',
        'Citrus Scrub',
        '888 Wood Cuts',
        'Iced Vinegar',
        'Shades Hairtail',
        'Destiny Koi'
      ]
    },
    SANCTUARY: {
      title: 'Old Chen\'s Backyard Tank',
      subtitle: 'Every peacefully tamed fish moves in here beneath the warm lantern',
      emptyHint: 'Preview fish swimming · Tap Tame Guide below to learn how to welcome all 12 fish home, or tap water to sprinkle scallions!',
      collectedCount: '{n} / 12 Fish Tamed',
      visitHint: 'Tap Sprinkle Scallions or tap anywhere in the water to feed your fish!',
      feedBtn: 'Sprinkle Scallions',
      danceBtn: 'Play Disco Tune',
      codexBtn: 'Tame Guide',
      quoteLabel: 'Fish Ledger',
      trueEndingUnlocked: 'All 12 Reunited! Watch True Ending'
    },
    DAILY: {
      title: 'Daily Chop: Worldwide Sync',
      subtitle: 'Fresh 3-stage gauntlet and stall modifier synced daily for 3:4 scorecard flexing',
      seedLabel: 'Daily Board #{date}',
      streakLabel: 'Streak',
      stageProgress: 'Stage {cur} / 3',
      modifierLabel: 'Today\'s Stall Rule',
      modifiers: [
        { id: 'mod_slick', name: 'Damp Rainy Night', desc: 'Extra slick board; carve grooves or scatter coarse salt early' },
        { id: 'mod_spicy', name: 'Sichuan Chili Rush', desc: 'Loaded with chilies for wild control, just beware Stage 10 Koi' },
        { id: 'mod_fever', name: 'Midnight Overtime', desc: 'Fever Slicing lasts +2.0s longer for massive fillet stacks' },
        { id: 'mod_zen', name: 'Quiet Alley Breeze', desc: 'Fake Sleep triggers faster with boosted ambush payout' },
        { id: 'mod_feast', name: 'Nine-Flavor Spread', desc: 'All nine garnishes start on deck for wild chain combos' },
        { id: 'mod_dance', name: 'Disco Encore', desc: 'Fish love strutting in red skirts; snipe the pose for Super Fever' }
      ],
      submitPoster: 'Export Daily Scorecard',
      completedNote: 'Daily 3-stage run complete! Share your scorecard in the comments!'
    },
    SANDBOX: {
      title: 'Free Board Lab',
      subtitle: 'Zero-stress comedy lab: pick any fish, knife, board, and pile of garnishes',
      pickFish: 'Choose Fish',
      pickKnife: 'Choose Knife',
      pickBoard: 'Choose Board',
      dropIng: 'Drop Garnish',
      clearGouges: 'Sand Board',
      refillTable: 'Full 9-Flavor Set',
      chaosMode: 'Disco Dance Party'
    },
    FORGE: {
      masteryBtn: 'Mastery Lv.{lv}',
      masteryMax: 'Mastery MAX',
      freeGiftTag: 'Free 1st-Tame Gift',
      refundToast: 'Bamboo Heart is now a Free Story Gift (+450c refunded!)',
      masteryToast: 'Knife Mastery Lv.{lv}!'
    },
    UI: {
      hotkeyRow1: 'RMB/SPC Smash · Q Sleep',
      hotkeyRow2: 'R Retry · F Forge · G Tank · 1-8 Drop',
      noSleepDance: "Can't sleep while fish is dancing - hit freeze pose or chili!",
      garlicSmash: 'Garlic Smash!',
      sandboxPractice: 'Sandbox Practice',
      stageShort: 'S{n}',
      coinShort: 'C',
      gougeShort: 'G',
      inviteFallback: 'Join my Demon Fish room: #',
      waitingRoom: 'WAITING · ROOM #{code}',
      copyInviteBtn: 'Copy / Share Invite',
      hideKeypad: 'Hide Room Code Keypad ▲',
      showKeypad: 'Enter 4-Char Room Code ▼',
      disconnectToast: 'Opponent disconnected - switched to local mode.',
      onlineNoRestart: 'Cannot restart mid-match online!',
      inviteCopied: 'Invite copied: #{code}',
      selectInvite: 'Select invite text above · #{code}',
      roomCodeHint: 'Room #{code} (long-press invite text above)'
    },
    POSTER: {
      brand: 'Cleaver vs. Demon Fish',
      brandTag: 'Moyu AI Studio',
      searchCta: 'Play Cleaver vs. Demon Fish',
      savedOk: 'Scorecard saved! Share to flex your rank!',
      shareFallback: 'Scorecard ready: save image to share!',
      commentFallback: 'Save scorecard above, then post it in the comments!',
      noteChallenge: 'Post Challenge',
      benchLabel: 'VS BENCH',
      chopUnit: '{n} chops',
      chopSpeedUnit: '{n} · {cps}/s',
      plateUnit: '{n} plates',
      ratioUnit: '{r}x bench',
      debateLine: 'Cleared in {chops} chops, {slices} slices · Can you beat Top {top}%?',
      stampBlade: 'BLADE SEAL',
      stampTamed: 'MERCY SEAL',
      dateLabel: 'Night Shift',
      stageLabel: 'Challenge',
      chopLabel: 'Total Chops',
      sliceLabel: 'Fever Slices',
      tameLabel: 'Tank Friends',
      verdictLabel: 'Fish\'s Roast',
      footerNote: 'Tap to Chop · 12 Demon Fish & 9-Flavor Chaos',
      saveHint: 'Hold or screenshot this 3:4 Midnight Scorecard to flex your rank'
    },
    COMPARE: {
      beatHeadline: 'Outscored {pct}% of Night-Stall Benchmarks',
      topBadge: 'TOP {top}%',
      liveRankBadge: 'Live Rank #{rank}',
      tamedRare: 'Only {top}% of benchmarks tamed this fish',
      pbNew: 'NEW PB +{diff} pts',
      pbFirst: 'First Clear Recorded!',
      pbUp: '+{diff} pts over last run',
      pbClose: '{diff} pts shy of your PB',
      vsAvgWin: '{ratio}x Bench Avg (+{diff})',
      vsAvgLose: '{diff} pts below bench avg',
      kitchenFlex: '{cps} chop/s ({ratio}x chef pace) · Platter haul: {dishes}',
      tamedFlex: 'Zero-harm peaceful tame · Rare alley ending',
      nextGap: '+{gap} pts to crack Top {nextTop}%!',
      rulerAvg: 'Avg 50%',
      ruler3Star: '3★ 86%',
      rulerTop: 'Top 1%',
      hpLabel: 'HP',
      shareFlex: 'Flex Scorecard'
    },
    PERF_TIERS: {
      tamed_rare: { title: 'Rare Fish Whisperer', tag: 'Spared the blade and won a heart' },
      legend_1: { title: 'Phantom Blade Emperor', tag: 'Top 1% lightning wrists on the alley board' },
      god_5: { title: 'Midnight Street Cleaver God', tag: 'Left almost every night-stall chef in the dust' },
      master_15: { title: 'Alleyway Fast-Blade Master', tag: 'Razor rhythm sitting high in the elite bracket' },
      pro_35: { title: 'Seasoned Night-Stall Chef', tag: 'Solid steel; push one notch faster for Top 15%' },
      rookie_60: { title: 'Rising Stall Apprentice', tag: 'Cleared the stall median; try a Dance Break x2' },
      novice: { title: 'Outplayed by a Fish', tag: 'Below the stall benchmark; run it back now!' }
    },
    VERSION_MODAL: {
      version: '1.4.0',
      title: 'Midnight Stall Release Notes v1.4.0',
      notes: [
        'Rebuilt 12-stage combat feel, wood-gouge friction, and boss counter pacing; added Forge Knife Mastery upgrades and made Bamboo Heart a free 1st-tame story gift',
        'Upgraded 3D cleaver silhouette, bespoke late-stage boss props, Backyard Aquarium polish, and 3:4 share scorecards with honest night-stall benchmarks and live rank support',
        'Remastered clean single-source seamless BGM loops, balanced SFX loudness, lazy Blob audio loading, and added required music credits and age-rating disclosures'
      ],
      upToDate: 'You are on the latest v1.4.0 build (100% playable offline)',
      offlineSafeNote: 'Tuned for both portrait phones and widescreen desktops with auto-save',
      audioCredits: 'Music Credits: PeriTune (CC BY 4.0) · Kevin MacLeod (CC BY 3.0)',
      ageTip: 'Recommended Ages 8+',
      aiNote: 'Selected audio tracks assisted by AI tools and manually mastered'
    },
    FISHES: FISHES,
    KNIVES: KNIVES,
    BOARDS: BOARDS,
    INGREDIENTS: INGREDIENTS,
    INGREDIENTS_BY_ID: INGREDIENTS_BY_ID,
    PERKS: PERKS,
    ACHIEVEMENTS: ACHIEVEMENTS,
    POSTER_VERDICTS: POSTER_VERDICTS,
    ENDINGS: ENDINGS,
    RARITY_LABELS: {
      common: 'House',
      rare: 'Signature',
      legend: 'Master'
    },
    ARCHETYPE_LABELS: {
      sandpaper: 'Sandpaper',
      aroma_stun: 'Aroma Stun',
      sleep_ambush: 'Sleep Trap',
      thin_slice: 'Thin Slice',
      frost_lock: 'Frost Lock'
    }
  };

  root.DFCLocale = DFCLocale;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DFCLocale;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
