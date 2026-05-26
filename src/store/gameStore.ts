import { create } from 'zustand';
import type { User, MatchmakingStatus, GameState } from '@/types';

interface GameStore extends GameState {
  setCurrentUser: (user: User | null) => void;
  setCurrentPage: (page: string) => void;
  setMatchmakingStatus: (status: MatchmakingStatus) => void;
  setSelectedGameMode: (mode: string) => void;
  setSelectedMap: (map: string) => void;
  openModal: (content: 'live' | 'match' | 'item' | 'news') => void;
  closeModal: () => void;
}

const defaultUser: User = {
  id: '1',
  username: 'OPERATOR_79',
  avatarUrl: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=professional%20gamer%20avatar%20portrait%20cyberpunk%20style&image_size=square',
  level: 48,
  rank: 2481,
  winRate: 64.2,
  totalMatches: 184,
  created_at: '2024-01-15',
};

export const useGameStore = create<GameStore>((set) => ({
  currentUser: defaultUser,
  currentPage: 'home',
  matchmakingStatus: 'idle',
  selectedGameMode: 'competitive',
  selectedMap: '',
  isModalOpen: false,
  modalContent: null,

  setCurrentUser: (user) => set({ currentUser: user }),
  setCurrentPage: (page) => set({ currentPage: page }),
  setMatchmakingStatus: (status) => set({ matchmakingStatus: status }),
  setSelectedGameMode: (mode) => set({ selectedGameMode: mode }),
  setSelectedMap: (map) => set({ selectedMap: map }),
  openModal: (content) => set({ isModalOpen: true, modalContent: content }),
  closeModal: () => set({ isModalOpen: false, modalContent: null }),
}));
