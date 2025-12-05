import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const useUserStore = create((set) => ({
  user: null,
  isLoading: true,

  setUser: (user) => set({ user }),

  loadUser: async () => {
    try {
      const userData = await AsyncStorage.getItem("user");
      if (userData) {
        set({ user: JSON.parse(userData), isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      console.error("Failed to load user:", error);
      set({ isLoading: false });
    }
  },

  login: async (user) => {
    try {
      await AsyncStorage.setItem("user", JSON.stringify(user));
      set({ user });
    } catch (error) {
      console.error("Failed to save user:", error);
    }
  },

  logout: async () => {
    try {
      await AsyncStorage.removeItem("user");
      set({ user: null });
    } catch (error) {
      console.error("Failed to logout:", error);
    }
  },
}));
