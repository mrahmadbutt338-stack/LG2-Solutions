import { create } from 'zustand';

interface IntroState {
  introFinished: boolean;
  setIntroFinished: (status: boolean) => void;
  loaderFinished: boolean;
  setLoaderFinished: (status: boolean) => void;
}

export const useIntroStore = create<IntroState>((set) => ({
  introFinished: false,
  setIntroFinished: (status) => set({ introFinished: status }),
  loaderFinished: false,
  setLoaderFinished: (status) => set({ loaderFinished: status }),
}));
