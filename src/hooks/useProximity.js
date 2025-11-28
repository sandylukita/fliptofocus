import { useState, useEffect } from 'react';
import { Accelerometer } from 'expo-sensors';

// Hook to detect if phone is face down using Accelerometer

export const useProximity = () => {
    const [isFaceDown, setIsFaceDown] = useState(false);

    useEffect(() => {
        let subscription;

        const subscribe = async () => {
            const isAvailable = await Accelerometer.isAvailableAsync();
            if (isAvailable) {
                Accelerometer.setUpdateInterval(500);

                subscription = Accelerometer.addListener(({ x, y, z }) => {
                    const isFlat = Math.abs(x) < 0.5 && Math.abs(y) < 0.5;
                    const isInverted = z > 0.7; // Face down logic
                    setIsFaceDown(isFlat && isInverted);
                });
            }
        };

        subscribe();

        return () => {
            if (subscription) subscription.remove();
        };
    }, []);

    return isFaceDown;
};
