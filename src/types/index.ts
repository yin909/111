export interface User {
  id: string;
  username: string;
  avatarUrl: string;
  level: number;
  rank: number;
  winRate: number;
  totalMatches: number;
  created_at: string;
}

export interface Match {
  id: string;
  tournamentId?: string;
  mapId: string;
  status: 'pending' | 'active' | 'completed';
  teamAScore: number;
  teamBScore: number;
  teamAName: string;
  teamBName: string;
  teamAAvatar: string;
  teamBAvatar: string;
  startTime: string;
  endTime?: string;
}

export interface Tournament {
  id: string;
  name: string;
  description: string;
  bannerUrl: string;
  status: 'upcoming' | 'active' | 'completed';
  startDate: string;
  endDate: string;
}

export interface Map {
  id: string;
  name: string;
  thumbnailUrl: string;
}

export interface InventoryItem {
  id: string;
  itemName: string;
  itemRarity: string;
  itemImage: string;
  itemValue: number;
}

export interface Friend {
  id: string;
  username: string;
  avatarUrl: string;
  status: 'online' | 'offline' | 'away';
}

export interface GameMode {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export type MatchmakingStatus = 'idle' | 'searching' | 'found';

export interface GameState {
  currentUser: User | null;
  currentPage: string;
  matchmakingStatus: MatchmakingStatus;
  selectedGameMode: string;
  selectedMap: string;
  isModalOpen: boolean;
  modalContent: 'live' | 'match' | 'item' | 'news' | null;
}
