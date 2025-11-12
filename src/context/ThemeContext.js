import React, { createContext, useState, useContext, useEffect } from 'react';
import { Appearance } from 'react-native'; // Cihazın temasını okumak için
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_KEY = '@HydroMate_theme';

// 1. Context'i oluştur
const ThemeContext = createContext();

// 2. Sağlayıcı (Provider) bileşenini oluştur
export function ThemeProvider({ children }) {
  const systemTheme = Appearance.getColorScheme();
  const [theme, setTheme] = useState(systemTheme);

  // Uygulama açıldığında kayıtlı temayı yükle
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const storedTheme = await AsyncStorage.getItem(THEME_KEY);
        if (storedTheme !== null) {
          setTheme(storedTheme);
        }
      } catch (e) {
        console.error('Failed to load theme.', e);
      }
    };
    loadTheme();
  }, []);

  // Temayı değiştiren ve kaydeden fonksiyon
  const toggleTheme = async () => {
    try {
      const newTheme = theme === 'light' ? 'dark' : 'light';
      setTheme(newTheme);
      await AsyncStorage.setItem(THEME_KEY, newTheme);
    } catch (e) {
      console.error('Failed to save theme.', e);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Context'i kolayca kullanmak için bir "custom hook"
export const useTheme = () => {
  return useContext(ThemeContext);
};