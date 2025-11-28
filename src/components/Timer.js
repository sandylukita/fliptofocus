import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useFocus } from '../context/FocusContext';

export const Timer = () => {
    const { timer, isFocusing } = useFocus();

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <View style={styles.container}>
            <Text style={styles.timerText}>{formatTime(timer)}</Text>
            <Text style={styles.statusText}>
                {isFocusing ? 'Focusing...' : 'Flip phone to start'}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    timerText: {
        fontSize: 64,
        fontWeight: 'bold',
        color: '#4A4A4A',
        fontVariant: ['tabular-nums'],
    },
    statusText: {
        fontSize: 18,
        color: '#888',
        marginTop: 10,
    },
});
