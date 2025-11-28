import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Share } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { Share2, X } from 'lucide-react-native';

export const SessionCompleteModal = ({ visible, onClose, stats, viewRef }) => {

    const handleShare = async () => {
        try {
            const uri = await captureRef(viewRef, {
                format: 'png',
                quality: 0.8,
            });

            await Sharing.shareAsync(uri);
        } catch (error) {
            console.error('Sharing failed', error);
        }
    };

    return (
        <Modal visible={visible} animationType="fade" transparent={true}>
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <Text style={styles.title}>Session Complete! 🎉</Text>
                    <Text style={styles.stats}>
                        You focused for 25 minutes!
                    </Text>
                    <Text style={styles.reward}>
                        +35 Coins 🪙
                    </Text>

                    <View style={styles.buttons}>
                        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
                            <Share2 color="#FFF" size={20} />
                            <Text style={styles.buttonText}>Share Snapshot</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                            <Text style={styles.closeText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        backgroundColor: '#FFF8DC', // Cornsilk (Warm Cream)
        padding: 30,
        borderRadius: 20,
        alignItems: 'center',
        width: '85%',
        // Add subtle shadow/border
        borderWidth: 2,
        borderColor: '#556B2F',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#556B2F',
        marginBottom: 10,
        textAlign: 'center',
    },
    stats: {
        fontSize: 16,
        color: '#556B2F',
        marginBottom: 5,
        textAlign: 'center',
    },
    reward: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#DAA520',
        marginBottom: 25,
        textAlign: 'center',
    },
    buttons: {
        flexDirection: 'column', // Stack buttons vertically
        gap: 12,
        width: '100%',
    },
    shareButton: {
        backgroundColor: '#556B2F', // Sage Green
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 25,
        gap: 8,
        width: '100%',
    },
    closeButton: {
        paddingVertical: 12,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    closeText: {
        color: '#8B4513', // Saddle Brown
        fontSize: 16,
        fontWeight: '600',
    },
});
