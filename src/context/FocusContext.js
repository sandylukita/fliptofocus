import React, { createContext, useState, useEffect, useContext } from 'react';
import { useProximity } from '../hooks/useProximity';
import { useSound } from '../hooks/useSound';
import * as Haptics from 'expo-haptics';
import { Storage } from '../utils/storage';

export const FocusContext = createContext();

export const useFocus = () => useContext(FocusContext);

export const FocusProvider = ({ children }) => {
    const isFaceDown = useProximity();
    const playSound = useSound();
    const [isFocusing, setIsFocusing] = useState(false);
    const [timer, setTimer] = useState(25 * 60); // 25 minutes in seconds
    const [focusMode, setFocusMode] = useState('POMODORO'); // 'POMODORO' | 'BREAK'
    const [sessionStats, setSessionStats] = useState({ coins: 0, successfulSessions: 0 });
    const [inventory, setInventory] = useState([]);
    const [equippedItems, setEquippedItems] = useState({ head: null, neck: null, background: null });
    const [isPremium, setIsPremium] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [showSummary, setShowSummary] = useState(false);
    const [lastSessionCoins, setLastSessionCoins] = useState(0);
    const [streak, setStreak] = useState(0);
    const [isSad, setIsSad] = useState(false);

    // Load data on mount
    useEffect(() => {
        const loadData = async () => {
            const coins = await Storage.loadCoins();
            const stats = await Storage.loadStats();
            const inv = await Storage.loadInventory();
            const equipped = await Storage.loadEquippedItems();
            const savedStreak = await Storage.getStreak();

            setSessionStats({
                coins,
                successfulSessions: stats.successfulSessions || 0
            });
            setInventory(inv);
            setEquippedItems(equipped || { head: null, neck: null, background: null });
            setStreak(savedStreak);
            setIsLoading(false);
        };
        loadData();
    }, []);

    // Effect to handle Flip Logic
    useEffect(() => {
        if (isLoading) return;

        if (isFaceDown) {
            if (!isFocusing) {
                startSession();
            }
        } else {
            if (isFocusing) {
                failSession();
            }
        }
    }, [isFaceDown, isLoading]);

    // Timer Logic
    useEffect(() => {
        let interval;
        if (isFocusing && timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else if (timer === 0 && isFocusing) {
            completeSession();
        }

        return () => clearInterval(interval);
    }, [isFocusing, timer]);

    const startSession = () => {
        setIsSad(false); // Clear sad state
        setIsFocusing(true);
        playSound('start');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    };

    const failSession = () => {
        setIsFocusing(false);
        playSound('fail');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

        // Trigger Sad State (Persist until next session)
        setIsSad(true);
    };

    const completeSession = async () => {
        setIsFocusing(false);
        playSound('success');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

        // Calculate rewards
        let earnedCoins = 25 + 10; // 1 coin/min + 10 bonus

        // Simple Streak Logic
        const newStreak = streak + 1;
        if (newStreak % 3 === 0) {
            earnedCoins += 50; // Bonus for 3-streak
        }

        const newStats = {
            coins: sessionStats.coins + earnedCoins,
            successfulSessions: sessionStats.successfulSessions + 1
        };

        setSessionStats(newStats);
        setTimer(25 * 60);
        setLastSessionCoins(earnedCoins);
        setStreak(newStreak);
        setShowSummary(true);

        // Persist
        await Storage.saveCoins(newStats.coins);
        await Storage.saveStats({ successfulSessions: newStats.successfulSessions });
        await Storage.saveStreak(newStreak);
    };

    const buyItem = async (item) => {
        if (sessionStats.coins >= item.price) {
            const newCoins = sessionStats.coins - item.price;
            const newInventory = [...inventory, item.id];

            setSessionStats(prev => ({ ...prev, coins: newCoins }));
            setInventory(newInventory);

            await Storage.saveCoins(newCoins);
            await Storage.saveInventory(newInventory);
            return true;
        }
        return false;
    };

    const equipItem = async (item) => {
        // If already equipped, unequip it
        if (equippedItems[item.category] === item.id) {
            const newEquipped = { ...equippedItems, [item.category]: null };
            setEquippedItems(newEquipped);
            await Storage.saveEquippedItems(newEquipped);
            return;
        }

        // Equip new item
        const newEquipped = { ...equippedItems, [item.category]: item.id };
        setEquippedItems(newEquipped);
        await Storage.saveEquippedItems(newEquipped);
    };

    const togglePremium = () => {
        setIsPremium(!isPremium);
        // In real app, this would check receipt or trigger purchase flow
    };

    return (
        <FocusContext.Provider value={{
            isFocusing,
            timer,
            isFaceDown,
            sessionStats,
            inventory,
            equippedItems,
            isPremium,
            startSession,
            failSession,
            buyItem,
            equipItem,
            togglePremium,
            showSummary,
            setShowSummary,
            lastSessionCoins,
            streak,
            isSad
        }}>
            {children}
        </FocusContext.Provider>
    );
};
