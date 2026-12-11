// Portfolio of published Playzo games. To add a game, add an entry here and put
// its image in public/games/. `platform` must match one of the PLATFORMS ids.
// Use `fit: 'icon'` for square store icons so they are shown whole, not cropped.

export const PLATFORMS = [
  { id: 'all', label: 'All' },
  { id: 'android', label: 'Android' },
  { id: 'ios', label: 'iOS' },
  { id: 'steam', label: 'Steam' },
  { id: 'poki', label: 'Poki' },
  { id: 'crazygames', label: 'CrazyGames' },
  { id: 'meta', label: 'Meta Quest' },
];

export const games = [
  // Meta Quest
  {
    title: 'Blockora',
    platform: 'meta',
    tag: 'VR Puzzle',
    description:
      'Grab, merge and blast! Place colourful number blocks, combine matching numbers and clear rows in a satisfying VR puzzle.',
    image: 'games/blockora.webp',
    imagePosition: '20% center',
    url: 'https://www.meta.com/experiences/blockora/1490487064139181/',
    cta: 'Get on Meta Quest',
  },

  // Poki
  {
    title: 'Tank Fury',
    platform: 'poki',
    tag: 'Action',
    description: 'Aim, fire and blast enemy tanks off their islands in this explosive voxel artillery battle.',
    image: 'games/tank-fury.jpg',
    url: 'https://poki.com/en/g/tank-fury',
    cta: 'Play on Poki',
  },
  {
    title: 'Shred A Billion Papers',
    platform: 'poki',
    tag: 'Idle',
    description: 'Feed the shredder, upgrade your machines and shred your way to a billion papers.',
    image: 'games/shred-a-billion-papers.jpg',
    url: 'https://poki.com/en/g/shred-a-billion-papers',
    cta: 'Play on Poki',
  },

  // CrazyGames
  {
    title: 'Railway Empire',
    platform: 'crazygames',
    tag: 'Idle Management',
    description: 'Start with a single train coach and grow it into a thriving passenger railway empire.',
    image: 'games/railway-empire.jpg',
    url: 'https://www.crazygames.com/game/railway-empire',
    cta: 'Play on CrazyGames',
  },
  {
    title: 'Boom Arena',
    platform: 'crazygames',
    tag: 'Arena',
    description:
      'Dodge, throw and survive! Outsmart your rivals in explosive battles and be the last bomber standing.',
    image: 'games/boom-arena.jpg',
    url: 'https://www.crazygames.com/game/boom-arena-lmj',
    cta: 'Play on CrazyGames',
  },

  // Android (Google Play)
  {
    title: 'Shoe Strike!',
    platform: 'android',
    tag: 'Casual',
    description: 'Guide your flying sneaker through the office and knock the angry boss down.',
    image: 'games/shoe-strike.jpg',
    fit: 'icon',
    url: 'https://play.google.com/store/apps/details?id=com.genigames.office.boss.aim.sneaker',
    cta: 'Get it on Google Play',
  },
  {
    title: 'Monster Truck Evolution',
    platform: 'android',
    tag: 'Arcade',
    description: 'Upgrade your monster truck, pull and release the slingshot, and reach the destination.',
    image: 'games/monster-truck-evolution.jpg',
    fit: 'icon',
    url: 'https://play.google.com/store/apps/details?id=com.genigames.monster.truck.evolution.slingshot',
    cta: 'Get it on Google Play',
  },
  {
    title: 'Stone Throw Evolution',
    platform: 'android',
    tag: 'Action',
    description: 'Launch powerful stones, evolve your projectiles and destroy enemy castles!',
    image: 'games/stone-throw-evolution.jpg',
    fit: 'icon',
    url: 'https://play.google.com/store/apps/details?id=com.genigames.castle.destroy.stone.evolution',
    cta: 'Get it on Google Play',
  },
  {
    title: 'Coin Sort',
    platform: 'android',
    tag: 'Puzzle',
    description: 'Match and sort coins in an addictive colour-matching puzzle game.',
    image: 'games/coin-sort.jpg',
    fit: 'icon',
    url: 'https://play.google.com/store/apps/details?id=com.MoodGames.CoinSort',
    cta: 'Get it on Google Play',
  },

  // iOS (App Store)
  {
    title: 'Drink Jam',
    platform: 'ios',
    tag: 'Puzzle',
    description: 'Fill the trucks with the right bottles and test your strategic thinking in this colourful puzzle.',
    image: 'games/drink-jam.jpg',
    fit: 'icon',
    url: 'https://apps.apple.com/sa/app/drink-jam/id6511225198',
    cta: 'Download on the App Store',
  },
  {
    title: 'Warrior Run!',
    platform: 'ios',
    tag: 'Runner',
    description: 'Run through history from the Stone Age to Sparta, Rome and beyond, and crush your enemies.',
    image: 'games/warrior-run.jpg',
    fit: 'icon',
    url: 'https://apps.apple.com/sa/app/warrior-run/id6503250137',
    cta: 'Download on the App Store',
  },
  {
    title: 'Airline Empire!',
    platform: 'ios',
    tag: 'Idle Management',
    description: 'Collect passengers, board the planes and manage your very own airline.',
    image: 'games/airline-empire.jpg',
    fit: 'icon',
    url: 'https://apps.apple.com/sa/app/airline-empire/id1637081488',
    cta: 'Download on the App Store',
  },
  {
    title: 'Dragon Car Challenge',
    platform: 'ios',
    tag: 'Racing',
    description: 'Upgrade your car and finish the race by climbing the stairs.',
    image: 'games/dragon-car-challenge.jpg',
    fit: 'icon',
    url: 'https://apps.apple.com/sa/app/dragon-car-challenge/id1629007386',
    cta: 'Download on the App Store',
  },

  // Steam
  {
    title: 'Shoes Store Simulator',
    platform: 'steam',
    tag: 'Simulation',
    description:
      'Order shoes, stock the shelves, serve customers, hire staff and grow the best shoe store in town.',
    image: 'games/shoes-store-simulator.jpg',
    url: 'https://store.steampowered.com/app/3319250/Shoes_Store_Simulator/',
    cta: 'View on Steam',
  },
];
