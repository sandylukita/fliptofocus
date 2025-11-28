import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
    COINS: '@flip_focus_coins',
    INVENTORY: '@flip_focus_inventory',
    STREAK: '@flip_focus_streak',
    LAST_SESSION_DATE: '@flip_focus_last_session_date',
    STATS: '@flip_focus_stats',
    EQUIPPED: '@flip_focus_equipped',
};

export const Storage = {
    saveCoins: async (coins) => {
        try {
            await AsyncStorage.setItem(KEYS.COINS, JSON.stringify(coins));
        } catch (e) {
            console.error('Failed to save coins', e);
        }
    },

    loadCoins: async () => {
        try {
            const value = await AsyncStorage.getItem(KEYS.COINS);
            return value ? JSON.parse(value) : 0;
        } catch (e) {
            console.error('Failed to load coins', e);
            return 0;
        }
    },

    saveInventory: async (inventory) => {
        try {
            await AsyncStorage.setItem(KEYS.INVENTORY, JSON.stringify(inventory));
        } catch (e) {
            console.error('Failed to save inventory', e);
        }
    },

    loadInventory: async () => {
        try {
            const value = await AsyncStorage.getItem(KEYS.INVENTORY);
            return value ? JSON.parse(value) : [];
        } catch (e) {
            console.error('Failed to load inventory', e);
            return [];
        }
    },

    saveStats: async (stats) => {
        try {
            await AsyncStorage.setItem(KEYS.STATS, JSON.stringify(stats));
        } catch (e) {
            console.error('Failed to save stats', e);
        }
    },

    loadStats: async () => {
        try {
            const value = await AsyncStorage.getItem(KEYS.STATS);
            return value ? JSON.parse(value) : { successfulSessions: 0 };
        } catch (e) {
            console.error('Failed to load stats', e);
            return { successfulSessions: 0 };
        }
    },

    getStreak: async () => {
        try {
            const streak = await AsyncStorage.getItem(KEYS.STREAK);
            return streak ? JSON.parse(streak) : 0;
        } catch (e) {
            return 0;
        }
    },

    saveStreak: async (streak) => {
        try {
            await AsyncStorage.setItem(KEYS.STREAK, JSON.stringify(streak));
        } catch (e) {
            console.error('Failed to save streak', e);
        }
    },

    saveEquippedItems: async (items) => {
        try {
            await AsyncStorage.setItem(KEYS.EQUIPPED, JSON.stringify(items));
        } catch (e) {
            console.error('Failed to save equipped items', e);
        }
    },

    loadEquippedItems: async () => {
        try {
            const data = await AsyncStorage.getItem(KEYS.EQUIPPED);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            return null;
        }
    }
};
