import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useGoal } from '../context/GoalContext';
import { useTheme } from '../context/ThemeContext';  
import { getTodayKey } from '../utils/dateHelpers';

// Stilleri dinamik olarak (temaya göre) oluşturan fonksiyon
const getStyles = (isDark) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? '#000000' : '#FFFFFF',  
  },
  scrollContainer: {
    padding: 16,
  },
  statusContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 40,
  },
  statusText: {
    fontSize: 22,
    color: isDark ? '#AAAAAA' : '#666', 
  },
  waterAmountText: {
    fontSize: 52,
    fontWeight: '300',
    color: isDark ? '#0A84FF' : '#004080',  
    marginTop: 10,
  },
  unitText: {
    fontSize: 26,
    fontWeight: '300',
    color: isDark ? '#AAAAAA' : '#666', 
  },
  buttonContainer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  buttonLabel: {
    fontSize: 16,
    color: isDark ? '#AAAAAA' : '#555',  
    marginBottom: 10,
    marginTop: 15,
  },
  waterButton: {
    backgroundColor: isDark ? 'rgba(10, 132, 255, 0.2)' : 'rgba(0, 123, 255, 0.1)',  
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 15,
    width: '90%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: isDark ? 'rgba(10, 132, 255, 0.5)' : 'rgba(0, 123, 255, 0.3)',  
  },
  buttonText: {
    color: isDark ? '#0A84FF' : '#007bff', 
    fontSize: 18,
    fontWeight: '600',
  },
  customInputContainer: {
    flexDirection: 'row',
    width: '90%',
    marginBottom: 15,
  },
  textInput: {
    flex: 1,
    backgroundColor: isDark ? '#1C1C1E' : '#f0f0f0',  
    color: isDark ? '#FFFFFF' : '#000000', 
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    marginRight: 10,
  },
  customAddButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  customAddButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: isDark ? 'rgba(255, 69, 58, 0.2)' : 'rgba(220, 53, 69, 0.1)', 
    borderColor: isDark ? 'rgba(255, 69, 58, 0.5)' : 'rgba(220, 53, 69, 0.3)', 
  },
  resetButtonText: {
    color: isDark ? '#FF453A' : '#dc3545', 
    fontSize: 16,
    fontWeight: '600',
  },
});


export default function HomeScreen() {
  const { isDark } = useTheme(); 
  const styles = getStyles(isDark); 

  const [currentWater, setCurrentWater] = useState(0);
  const [customAmount, setCustomAmount] = useState('');
  const { dailyGoal } = useGoal();

  // Veri yükleme
  useEffect(() => {
    const loadWater = async () => {
      try {
        const key = getTodayKey();
        const storedWater = await AsyncStorage.getItem(key);
        if (storedWater !== null) {
          setCurrentWater(JSON.parse(storedWater));
        }
      } catch (e) {
        Alert.alert('Hata', 'Veri yüklenirken bir sorun oluştu.');
      }
    };
    loadWater();
  }, []); 

  // Su ekleme
  const handleAddWater = async (amount) => {
    try {
      const newAmount = currentWater + amount;
      if (newAmount > 15000) { 
        Alert.alert('Limit', 'Günlük limit aşıldı.');
        return;
      }
      setCurrentWater(newAmount);
      const key = getTodayKey();
      await AsyncStorage.setItem(key, JSON.stringify(newAmount));
    } catch (e) {
      Alert.alert('Hata', 'Veri kaydedilirken bir sorun oluştu.');
    }
  };

  // Manuel ekleme
  const handleAddCustomAmount = () => {
    const amount = parseInt(customAmount, 10);
    if (!isNaN(amount) && amount > 0) {
      handleAddWater(amount);
      setCustomAmount(''); 
      Keyboard.dismiss(); 
    } else {
      Alert.alert('Hata', 'Lütfen geçerli bir miktar girin.');
    }
  };

  // Sıfırlama
  const handleReset = async () => {
    try {
      setCurrentWater(0);
      const key = getTodayKey();
      await AsyncStorage.removeItem(key); // Hafızadan sil
    } catch (e) {
      Alert.alert('Hata', 'Veri sıfırlanırken bir sorun oluştu.');
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          
          {/* İlerleme Durumu Alanı */}
          <View style={styles.statusContainer}>
            <Text style={styles.statusText}>Bugünkü Tüketim</Text>
            <Text style={styles.waterAmountText}>
              {currentWater}
              <Text style={styles.unitText}> / {dailyGoal} ml</Text>
            </Text>
          </View>

          {/* Buton Alanı */}
          <View style={styles.buttonContainer}>
            <Text style={styles.buttonLabel}>Hızlı Ekle:</Text>
            
            <TouchableOpacity
              style={styles.waterButton}
              onPress={() => handleAddWater(200)}
            >
              <Text style={styles.buttonText}>+200 ml (Bardak)</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.waterButton}
              onPress={() => handleAddWater(500)}
            >
              <Text style={styles.buttonText}>+500 ml (Şişe)</Text>
            </TouchableOpacity>

            {/* Manuel Ekleme Alanı */}
            <Text style={styles.buttonLabel}>Özel Miktar Ekle (ml):</Text>
            <View style={styles.customInputContainer}>
              <TextInput
                style={styles.textInput}
                value={customAmount}
                onChangeText={setCustomAmount}
                keyboardType="numeric"
                placeholder="Örn: 350"
                placeholderTextColor={isDark ? '#888' : '#aaa'} // Tema
              />
              <TouchableOpacity
                style={styles.customAddButton}
                onPress={handleAddCustomAmount}
              >
                <Text style={styles.customAddButtonText}>Ekle</Text>
              </TouchableOpacity>
            </View>
            
            {/* Sıfırlama Butonu */}
            <TouchableOpacity
              style={[styles.waterButton, styles.resetButton]}
              onPress={handleReset}
            >
              <Text style={styles.resetButtonText}>Sıfırla</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}