import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FocusProvider } from './src/context/FocusContext';
import { HomeScreen } from './src/screens/HomeScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <FocusProvider>
        <StatusBar style="auto" />
        <HomeScreen />
      </FocusProvider>
    </SafeAreaProvider>
  );
}
