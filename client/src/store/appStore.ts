import { create } from "zustand";

type Lang = "en" | "hi" | "mr";

interface AppState {
  language: Lang;
  setLanguage: (lang: Lang) => void;
}

export const useAppStore = create<AppState>((set) => ({
  language: "en",
  setLanguage: (language) => set({ language }),
}));
