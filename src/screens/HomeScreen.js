import React, { useState, useRef } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Video, ResizeMode } from 'expo-av';
import { Timer } from '../components/Timer';
import { useFocus } from '../context/FocusContext';
import { ShopModal } from '../components/ShopModal';
import { SessionCompleteModal } from '../components/SessionCompleteModal';
import { ShoppingBag } from 'lucide-react-native';
import { getItemById } from '../data/shopItems';

export const HomeScreen = () => {
    const { sessionStats, showSummary, setShowSummary, isFocusing, isSad, equippedItems } = useFocus();
    const [shopVisible, setShopVisible] = useState(false);
    const viewRef = useRef();

    // Get equipped item details
    const wallpaper = getItemById(equippedItems?.wallpaper);
    const decorLeft = getItemById(equippedItems?.decor_left);
    const decorTop = getItemById(equippedItems?.decor_top);
    const decorBottom = getItemById(equippedItems?.decor_bottom);

    const backgroundColor = wallpaper ? wallpaper.value : '#F5F5DC'; // Default Sage/Cream

    // Helper to render a video with visibility logic
    const renderVideo = (source, isVisible) => (
        <Video
            source={source}
            style={[styles.petVideo, { opacity: isVisible ? 1 : 0 }]}
            resizeMode={ResizeMode.COVER}
            shouldPlay={isVisible}
            isLooping
            isMuted={true}
            usePoster={true}
        />
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor }]} ref={viewRef} collapsable={false}>
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Text style={styles.coinText}>🪙 {sessionStats.coins}</Text>
                </View>
                <TouchableOpacity onPress={() => setShopVisible(true)} style={styles.shopButton}>
                    <ShoppingBag color="#556B2F" size={24} />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                {/* Framed Pet Video (Circle, No Border) */}
                <View style={styles.frameContainer}>

                    {/* Decor: Top (Lamp) */}
                    {decorTop && (
                        <View style={styles.decorTop}>
                            <Text style={{ fontSize: 40 }}>{decorTop.emoji}</Text>
                        </View>
                    )}

                    <View style={styles.frameCircle}>
                        {/* Decor: Bottom (Rug) - Behind Video */}
                        {decorBottom && (
                            <View style={styles.decorBottom}>
                                <Text style={{ fontSize: 50 }}>{decorBottom.emoji}</Text>
                            </View>
                        )}

                        {/* Base Layer: Static Image (Loads Instantly) */}
                        <Image
                            source={require('../../assets/bean-idle.png')}
                            style={styles.petVideo}
                            resizeMode="cover"
                        />

                        {/* Video Stack */}
                        {renderVideo(require('../../assets/bean_sad_animation.mp4'), isSad)}
                        {renderVideo(require('../../assets/bean_knitting_animation.mp4'), !isSad && isFocusing)}
                        {renderVideo(require('../../assets/bean_happy_animation.mp4'), !isSad && !isFocusing && showSummary)}
                        {renderVideo(require('../../assets/bean_idle_animation.mp4'), !isSad && !isFocusing && !showSummary)}
                    </View>

                    {/* Decor: Left (Plant) */}
                    {decorLeft && (
                        <View style={styles.decorLeft}>
                            <Text style={{ fontSize: 40 }}>{decorLeft.emoji}</Text>
                        </View>
                    )}

                    <Text style={[styles.petName, { color: wallpaper?.id === 'wall_midnight' ? '#FFF' : '#556B2F' }]}>
                        Flip to Focus
                    </Text>
                </View>

                <Timer />
            </View>

            <ShopModal visible={shopVisible} onClose={() => setShopVisible(false)} />
            <SessionCompleteModal
                visible={showSummary}
                onClose={() => setShowSummary(false)}
                viewRef={viewRef}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5DC', // Cream/Beige
    },
    header: {
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    coinText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#556B2F', // Dark Olive Green
    },
    shopButton: {
        padding: 10,
        backgroundColor: '#FFF',
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -50, // Offset for header
    },
    frameContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    frameCircle: {
        width: 220,
        height: 220,
        borderRadius: 110, // Perfect circle
        backgroundColor: '#FFF', // Background for the video
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        // Shadow for depth (floating effect)
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 10,
        overflow: 'hidden',
    },
    petVideo: {
        width: '100%',
        height: '100%',
        position: 'absolute', // Stack them on top of each other
    },
    petName: {
        fontSize: 16,
        color: '#556B2F',
        fontWeight: '600',
    },
    decorTop: {
        position: 'absolute',
        top: -40,
        right: -20,
        zIndex: 10,
    },
    decorLeft: {
        position: 'absolute',
        bottom: 20,
        left: -30,
        zIndex: 10,
    },
    decorBottom: {
        position: 'absolute',
        bottom: 0,
        alignSelf: 'center',
        zIndex: -1, // Behind the video
        opacity: 0.8,
    },
});
