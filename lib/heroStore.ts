import { create } from 'zustand';

interface HeroState {
  showContent: boolean;
  setShowContent: (show: boolean) => void;
}

export const useHeroStore = create<HeroState>((set) => ({
  showContent: false,
  setShowContent: (show) => set({ showContent: show }),
}));
