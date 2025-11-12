import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './src/navigation/TabNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GoalProvider } from './src/context/GoalContext';
import { ThemeProvider } from './src/context/ThemeContext'; // Eklendi
import { StatusBar } from 'expo-status-bar'; // Eklendi

export default function App() {
  return (
    <SafeAreaProvider>
      <GoalProvider>
        <ThemeProvider> 
          <StatusBar style="auto" /> 

          <NavigationContainer>
            <TabNavigator />
          </NavigationContainer>

        </ThemeProvider>
      </GoalProvider>
    </SafeAreaProvider>
  );
}