import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useFocus } from '../context/FocusContext';
import { useSound } from '../hooks/useSound';
import { X, ShoppingBag } from 'lucide-react-native';
import { SHOP_ITEMS } from '../data/shopItems';

export const ShopModal = ({ visible, onClose }) => {
    const { sessionStats, inventory, buyItem, equipItem, equippedItems } = useFocus();
    const playSound = useSound();

    const handleAction = async (item) => {
        if (!inventory.includes(item.id) && item.price > 0) {
            const success = await buyItem(item);
            if (success) {
                playSound('buy');
                Alert.alert('Success', `You bought ${item.name}!`);
            } else {
                Alert.alert('Not enough coins', 'Keep focusing to earn more!');
            }
            return;
        }
        await equipItem(item);
    };

    const getButtonText = (item) => {
        const isOwned = inventory.includes(item.id) || item.price === 0;
        const isEquipped = equippedItems[item.type] === item.id || (item.type === 'wallpaper' && equippedItems.wallpaper === item.value);

        if (!isOwned) return `${item.price} 🪙`;
        if (isEquipped) return 'Unequip';
        return 'Equip';
    };

    return (
        <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>Cozy Shop</Text>
                    <TouchableOpacity onPress={onClose}>
                        <X color="#556B2F" size={24} />
                    </TouchableOpacity>
                </View>

                <View style={styles.coinsDisplay}>
                    <Text style={styles.coinsText}>Balance: {sessionStats.coins} 🪙</Text>
                </View>

                <ScrollView contentContainerStyle={styles.itemsGrid}>
                    {SHOP_ITEMS.map((item) => {
                        const isOwned = inventory.includes(item.id) || item.price === 0;
                        const isEquipped = equippedItems[item.type] === item.id || (item.type === 'wallpaper' && equippedItems.wallpaper === item.value);

                        return (
                            <View key={item.id} style={[styles.itemCard, isOwned && styles.itemOwned]}>
                                <Text style={styles.itemEmoji}>{item.emoji}</Text>
                                <Text style={styles.itemName}>{item.name}</Text>
                                <TouchableOpacity
                                    style={[
                                        styles.buyButton,
                                        isOwned && styles.ownedButton,
                                        isEquipped && styles.equippedButton
                                    ]}
                                    onPress={() => handleAction(item)}
                                >
                                    <Text style={styles.buttonText}>{getButtonText(item)}</Text>
                                </TouchableOpacity>
                            </View>
                        );
                    })}
                </ScrollView>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5DC',
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        marginTop: 40, // Safe area
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#556B2F',
    },
    coinsDisplay: {
        backgroundColor: '#FFF8DC',
        padding: 15,
        borderRadius: 12,
        marginBottom: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#DAA520',
    },
    coinsText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#DAA520',
    },
    itemsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingBottom: 40,
    },
    itemCard: {
        width: '48%',
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 15,
        marginBottom: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    itemOwned: {
        backgroundColor: '#F0F8FF', // Light Alice Blue for owned
        borderColor: '#556B2F',
        borderWidth: 1,
    },
    itemEmoji: {
        fontSize: 40,
        marginBottom: 10,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 10,
        color: '#333',
        textAlign: 'center',
    },
    buyButton: {
        backgroundColor: '#556B2F',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 20,
        width: '100%',
        alignItems: 'center',
    },
    ownedButton: {
        backgroundColor: '#DAA520', // Gold for Equip
    },
    equippedButton: {
        backgroundColor: '#8B4513', // Brown for Unequip
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
});
