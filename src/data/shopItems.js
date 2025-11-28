export const SHOP_ITEMS = [
    // Wallpapers
    { id: 'wall_sage', name: 'Sage Green', type: 'wallpaper', price: 0, value: '#F5F5DC', emoji: '🌿' },
    { id: 'wall_midnight', name: 'Midnight', type: 'wallpaper', price: 0, value: '#1A1A2E', emoji: '🌙' },
    { id: 'wall_sunset', name: 'Sunset', type: 'wallpaper', price: 0, value: '#FFDAB9', emoji: '🌅' },
    { id: 'wall_lavender', name: 'Lavender', type: 'wallpaper', price: 0, value: '#E6E6FA', emoji: '🪻' },

    // Decor
    { id: 'decor_plant', name: 'Plant', type: 'decor_left', price: 0, icon: 'flower', emoji: '🪴' },
    { id: 'decor_lamp', name: 'Lamp', type: 'decor_top', price: 0, icon: 'lamp', emoji: '💡' },
    { id: 'decor_rug', name: 'Rug', type: 'decor_bottom', price: 0, icon: 'rug', emoji: '🧶' },
];

export const getItemById = (id) => SHOP_ITEMS.find(item => item.id === id);
