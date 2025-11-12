import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Varsayılan hedef
const DEFAULT_GOAL = 2500;
const GOAL_KEY = '@HydroMate_dailyGoal';

// 1. Context'i oluştur
const GoalContext = createContext();

// 2. Sağlayıcı (Provider) bileşenini oluştur
export function GoalProvider({ children }) {
  const [dailyGoal, setDailyGoal] = useState(DEFAULT_GOAL);

  // Uygulama açıldığında kayıtlı hedefi yükle
  useEffect(() => {
    const loadGoal = async () => {
      try {
        const storedGoal = await AsyncStorage.getItem(GOAL_KEY);
        if (storedGoal !== null) {
          setDailyGoal(JSON.parse(storedGoal));
        }
      } catch (e) {
        console.error('Failed to load goal.', e);
      }
    };
    loadGoal();
  }, []);

  // Hedefi güncelleyen ve kaydeden fonksiyon
  const saveGoal = async (newGoal) => {
    try {
      if (isNaN(newGoal) || newGoal <= 0) {
        return; // Geçersiz hedefi kaydetme
      }
      setDailyGoal(newGoal);
      await AsyncStorage.setItem(GOAL_KEY, JSON.stringify(newGoal));
    } catch (e) {
      console.error('Failed to save goal.', e);
    }
  };

  return (
    <GoalContext.Provider value={{ dailyGoal, setDailyGoal: saveGoal }}>
      {children}
    </GoalContext.Provider>
  );
}

// 3. Context'i kolayca kullanmak için bir "custom hook"
export const useGoal = () => {
  return useContext(GoalContext);
};