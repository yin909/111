import type { Match, Tournament, Map, InventoryItem, Friend, GameMode } from '@/types';

export const activeMatches: Match[] = [
  {
    id: '1',
    mapId: 'mirage',
    status: 'active',
    teamAScore: 11,
    teamBScore: 9,
    teamAName: 'VANGUARD ELITE',
    teamBName: 'PHANTOM SQUAD',
    teamAAvatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=esports%20team%20logo%20cyberpunk%20red&image_size=square',
    teamBAvatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=esports%20team%20logo%20cyberpunk%20black&image_size=square',
    startTime: '2024-12-20T14:00:00Z',
  },
  {
    id: '2',
    mapId: 'inferno',
    status: 'active',
    teamAScore: 1,
    teamBScore: 1,
    teamAName: 'CIPHER SQUAD',
    teamBName: 'VENOM',
    teamAAvatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=esports%20team%20logo%20cyberpunk%20blue&image_size=square',
    teamBAvatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=esports%20team%20logo%20cyberpunk%20green&image_size=square',
    startTime: '2024-12-20T14:30:00Z',
  },
  {
    id: '3',
    mapId: 'dust2',
    status: 'active',
    teamAScore: 15,
    teamBScore: 15,
    teamAName: 'NEXUS',
    teamBName: 'DARK MATTER',
    teamAAvatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=esports%20team%20logo%20cyberpunk%20purple&image_size=square',
    teamBAvatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=esports%20team%20logo%20cyberpunk%20dark&image_size=square',
    startTime: '2024-12-20T13:00:00Z',
  },
];

export const tournaments: Tournament[] = [
  {
    id: '1',
    name: 'VANGUARD MASTERS 2024 FINALS',
    description: '顶尖战队已在雷克雅未克就位，见证传奇诞生，赢取专属 Vanguard 武器涂层。',
    bannerUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20esports%20tournament%20banner%20dark%20cyberpunk%20style%20with%20player%20and%20arena&image_size=landscape_16_9',
    status: 'active',
    startDate: '2024-12-20',
    endDate: '2024-12-22',
  },
  {
    id: '2',
    name: 'ELITE SERIES WINTER',
    description: '冬季精英系列赛，争夺高额奖金池',
    bannerUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=winter%20esports%20tournament%20banner%20blue%20theme&image_size=landscape_16_9',
    status: 'upcoming',
    startDate: '2024-12-25',
    endDate: '2024-12-30',
  },
];

export const maps: Map[] = [
  {
    id: 'mirage',
    name: 'MIRAGE',
    thumbnailUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20Mirage%20map%20overview%20dark%20theme&image_size=landscape_4_3',
  },
  {
    id: 'inferno',
    name: 'INFERNO',
    thumbnailUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20Inferno%20map%20overview%20dark%20theme&image_size=landscape_4_3',
  },
  {
    id: 'dust2',
    name: 'DUST II',
    thumbnailUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20Dust2%20map%20overview%20dark%20theme&image_size=landscape_4_3',
  },
  {
    id: 'nuke',
    name: 'NUKE',
    thumbnailUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20Nuke%20map%20overview%20dark%20theme&image_size=landscape_4_3',
  },
  {
    id: 'overpass',
    name: 'OVERPASS',
    thumbnailUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20Overpass%20map%20overview%20dark%20theme&image_size=landscape_4_3',
  },
  {
    id: 'anubis',
    name: 'ANUBIS',
    thumbnailUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20Anubis%20map%20overview%20dark%20theme&image_size=landscape_4_3',
  },
];

export const gameModes: GameMode[] = [
  { id: 'competitive', name: '竞技模式', description: '5v5 竞技对战', icon: 'trophy' },
  { id: 'casual', name: '休闲模式', description: '轻松娱乐对战', icon: 'gamepad-2' },
  { id: 'wingman', name: '搭档模式', description: '2v2 对战', icon: 'users' },
  { id: 'deathmatch', name: '死亡竞赛', description: '快速击杀', icon: 'crosshair' },
];

export const inventoryItems: InventoryItem[] = [
  {
    id: '1',
    itemName: 'AWP | Dragon Lore',
    itemRarity: 'Legendary',
    itemImage: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20AWP%20Dragon%20Lore%20skin%20weapon&image_size=square',
    itemValue: 2800,
  },
  {
    id: '2',
    itemName: 'M4A4 | Howl',
    itemRarity: 'Legendary',
    itemImage: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20M4A4%20Howl%20skin%20weapon&image_size=square',
    itemValue: 1500,
  },
  {
    id: '3',
    itemName: 'Karambit | Case Hardened',
    itemRarity: 'Epic',
    itemImage: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20Karambit%20Case%20Hardened%20knife%20skin&image_size=square',
    itemValue: 850,
  },
  {
    id: '4',
    itemName: 'AK-47 | Fire Serpent',
    itemRarity: 'Legendary',
    itemImage: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20AK47%20Fire%20Serpent%20skin%20weapon&image_size=square',
    itemValue: 1200,
  },
];

export const friends: Friend[] = [
  {
    id: '2',
    username: 'GHOST_RUNNER',
    avatarUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=gamer%20avatar%20male%20cyberpunk&image_size=square',
    status: 'online',
  },
  {
    id: '3',
    username: 'CIPHER_X',
    avatarUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=gamer%20avatar%20female%20cyberpunk&image_size=square',
    status: 'online',
  },
  {
    id: '4',
    username: 'SHADOW_WOLF',
    avatarUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=gamer%20avatar%20wolf%20mask%20cyberpunk&image_size=square',
    status: 'away',
  },
  {
    id: '5',
    username: 'NEON_BLADE',
    avatarUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=gamer%20avatar%20neon%20style%20cyberpunk&image_size=square',
    status: 'offline',
  },
];

export const newsArticles = [
  {
    id: '1',
    title: 'VANGUARD 2024年度锦标赛即将开启',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20tournament%20announcement%20dark%20theme&image_size=landscape_4_3',
    date: '2024-12-15',
  },
  {
    id: '2',
    title: '新地图 ANUBIS 正式上线',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20new%20map%20Anubis%20dark%20theme&image_size=landscape_4_3',
    date: '2024-12-10',
  },
  {
    id: '3',
    title: '职业选手排名更新：OPERATOR_79 登顶',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20pro%20player%20ranking%20dark%20theme&image_size=landscape_4_3',
    date: '2024-12-08',
  },
  {
    id: '4',
    title: '社区更新：全新武器皮肤上线',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=CSGO%20new%20weapon%20skins%20showcase%20dark%20theme&image_size=landscape_4_3',
    date: '2024-12-05',
  },
];

export const matchHistory = [
  {
    id: 'm1',
    date: '2024-12-19',
    map: 'Mirage',
    result: 'WIN',
    score: '16-12',
    kills: 28,
    deaths: 15,
    assists: 8,
  },
  {
    id: 'm2',
    date: '2024-12-19',
    map: 'Inferno',
    result: 'LOSS',
    score: '14-16',
    kills: 22,
    deaths: 18,
    assists: 5,
  },
  {
    id: 'm3',
    date: '2024-12-18',
    map: 'Dust II',
    result: 'WIN',
    score: '16-8',
    kills: 31,
    deaths: 12,
    assists: 10,
  },
  {
    id: 'm4',
    date: '2024-12-18',
    map: 'Nuke',
    result: 'WIN',
    score: '16-10',
    kills: 25,
    deaths: 14,
    assists: 7,
  },
];

export const tournamentMatches = [
  { id: 't1', teamA: 'VANGUARD', teamB: 'PHANTOM', scoreA: 13, scoreB: 11, status: 'completed' },
  { id: 't2', teamA: 'CIPHER', teamB: 'VENOM', scoreA: 0, scoreB: 0, status: 'live' },
  { id: 't3', teamA: 'NEXUS', teamB: 'DARK', scoreA: 0, scoreB: 0, status: 'upcoming' },
  { id: 't4', teamA: 'ELITE', teamB: 'REBELS', scoreA: 0, scoreB: 0, status: 'upcoming' },
];
