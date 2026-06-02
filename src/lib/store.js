import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      xp: 0,
      streak: 0,
      lastPlayedDate: null,
      completedLevels: [],
      unlockedWorlds: [0], // World 0 unlocked by default
      settings: {
        theme: 'light',
        reducedMotion: false,
      },

      completeLevel: (levelId, xpReward) => set((state) => {
        if (state.completedLevels.includes(levelId)) {
          return state; // Already completed, no double XP
        }

        const now = new Date();
        const todayStr = now.toDateString();
        let newStreak = state.streak;

        if (state.lastPlayedDate) {
          const lastPlayed = new Date(state.lastPlayedDate);
          const yesterday = new Date(now);
          yesterday.setDate(yesterday.getDate() - 1);

          if (lastPlayed.toDateString() === yesterday.toDateString()) {
            newStreak += 1;
          } else if (lastPlayed.toDateString() !== todayStr) {
            newStreak = 1; // Reset streak if missed a day
          }
        } else {
          newStreak = 1;
        }

        // Logic for unlocking worlds
        // Level ID format: "World.Level" e.g., "0.5"
        const [worldStr, levelStr] = levelId.split('.');
        const worldId = parseInt(worldStr, 10);
        const levelNum = parseInt(levelStr, 10);

        const newUnlockedWorlds = [...state.unlockedWorlds];

        // If completing the last level (5) of a world, unlock the next world
        if (levelNum === 5) {
           const nextWorld = worldId + 1;
           if (!newUnlockedWorlds.includes(nextWorld) && nextWorld <= 5) {
               newUnlockedWorlds.push(nextWorld);
           }
        }

        return {
          completedLevels: [...state.completedLevels, levelId],
          xp: state.xp + xpReward,
          streak: newStreak,
          lastPlayedDate: todayStr,
          unlockedWorlds: newUnlockedWorlds
        };
      }),

      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),

      resetProgress: () => set({
        xp: 0,
        streak: 0,
        lastPlayedDate: null,
        completedLevels: [],
        unlockedWorlds: [0],
      }),
    }),
    {
      name: 'bytelearn-storage', // name of the item in the storage (must be unique)
    }
  )
);
