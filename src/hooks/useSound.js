import { useState, useEffect } from 'react';
import { Audio } from 'expo-av';

export const useSound = () => {
    const [sounds, setSounds] = useState({});

    // Initialize Audio Mode
    useEffect(() => {
        const initAudio = async () => {
            try {
                await Audio.setAudioModeAsync({
                    playsInSilentModeIOS: true,
                    staysActiveInBackground: false,
                    shouldDuckAndroid: true,
                    playThroughEarpieceAndroid: false,
                });
            } catch (e) {
                console.log('Error setting audio mode:', e);
            }
        };
        initAudio();

        return () => {
            Object.values(sounds).forEach(async (sound) => {
                try {
                    await sound.unloadAsync();
                } catch (e) { }
            });
        };
    }, []);

    const playSound = async (soundName) => {
        try {
            let soundFile;
            switch (soundName) {
                case 'start':
                    soundFile = require('../../assets/sounds/start.mp3');
                    break;
                case 'fail':
                    soundFile = require('../../assets/sounds/fail.mp3');
                    break;
                case 'success':
                    soundFile = require('../../assets/sounds/success.mp3');
                    break;
                case 'buy':
                    soundFile = require('../../assets/sounds/buy.mp3');
                    break;
                default:
                    return;
            }

            const { sound } = await Audio.Sound.createAsync(soundFile);
            setSounds((prev) => ({ ...prev, [soundName]: sound }));
            await sound.playAsync();

            // Unload sound after playback to free memory
            sound.setOnPlaybackStatusUpdate(async (status) => {
                if (status.didJustFinish) {
                    await sound.unloadAsync();
                }
            });

        } catch (error) {
            console.log('Error playing sound:', error);
        }
    };

    return playSound;
};
