import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import StatsScreen from '../screens/StatsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { useTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();

const DarkTheme = {
  tabBar: {
    backgroundColor: '#1C1C1E',
    activeTintColor: '#0A84FF', 
    inactiveTintColor: '#8E8E93', 
  },
  header: {
    backgroundColor: '#1C1C1E',
    titleColor: '#FFFFFF',
  },
};

const LightTheme = {
  tabBar: {
    backgroundColor: '#FFFFFF',  
    activeTintColor: '#007bff',  
    inactiveTintColor: '#8E8E93',  
  },
  header: {
    backgroundColor: '#FFFFFF',
    titleColor: '#000000',
  },
};

export default function TabNavigator() {
  const { isDark } = useTheme(); 
  const theme = isDark ? DarkTheme : LightTheme;  

  return (
    <Tab.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        // --- Tema Ayarları ---
        headerStyle: {
          backgroundColor: theme.header.backgroundColor,
        },
        headerTintColor: theme.header.titleColor,
        tabBarStyle: {
          backgroundColor: theme.tabBar.backgroundColor,
        },
        tabBarActiveTintColor: theme.tabBar.activeTintColor,
        tabBarInactiveTintColor: theme.tabBar.inactiveTintColor,
        // ---------------------
      }}
    >
      <Tab.Screen 
        name="Ana Ekran" 
        component={HomeScreen} 
      />
      <Tab.Screen 
        name="İstatistikler" 
        component={StatsScreen} 
      />
      <Tab.Screen 
        name="Ayarlar" 
        component={SettingsScreen} 
      />
    </Tab.Navigator>
  );
}