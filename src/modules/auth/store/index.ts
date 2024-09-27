import { create } from "zustand"

type AuthView =
  | "sign-in-email"
  | "sign-up-email"
  | "sign-up-detail"
  | "forgot-password"
  | "forgot-password-message"
  | "sign-in-phone"
  | "sign-in-otp"
  | "forgot-password-email"

interface IAuthModalStore {
  isModalOpened: boolean
  currentView: AuthView
  setIsModalOpened: (isModalOpened: boolean) => void
  setCurrentView: (view: AuthView) => void
}

export const useAuthModalStore = create<IAuthModalStore>((set) => ({
  isModalOpened: false,
  currentView: "sign-in-phone",
  setIsModalOpened: (isModalOpened) => set({ isModalOpened }),
  setCurrentView: (view) => set({ currentView: view, isModalOpened: true }),
}))

export type AuthModalView =
  | "sign-in-email"
  | "sign-up-email"
  | "forgot-password-email"
// ... other existing views ...
