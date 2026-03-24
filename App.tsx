import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import AppNavigator from './src/navigation/AppNavigator';
import useNetworkStatus from './src/hooks/useNetworkStatus';
import NetworkPopup from './src/components/NetworkPopup';

import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  const isConnected = useNetworkStatus();
  

   return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <NetworkPopup isConnected={isConnected} />
        <AppNavigator />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}