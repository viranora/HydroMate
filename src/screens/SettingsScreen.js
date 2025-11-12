import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  Keyboard,
  ScrollView,
  TouchableWithoutFeedback,
  Switch, 
} from 'react-native';
import { useGoal } from '../context/GoalContext';
import { useTheme } from '../context/ThemeContext';  

// Stilleri dinamik hale getiriyoruz
const getStyles = (isDark) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? '#000000' : '#fff',  
  },
  scrollContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: isDark ? '#0A84FF' : '#004080',  
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? '#333' : '#eee',  
    paddingBottom: 5,
  },
  label: {
    fontSize: 16,
    color: isDark ? '#E5E5E7' : '#333',  
    marginBottom: 10,
    marginTop: 5,
  },
  input: {
    backgroundColor: isDark ? '#1C1C1E' : '#f0f0f0',  
    color: isDark ? '#FFFFFF' : '#000000',  
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    marginBottom: 15,
    width: '100%',
  },
  // Hesaplayıcı Bölümü
  calculatorContainer: {
    marginBottom: 30,
    padding: 15,
    backgroundColor: isDark ? '#1C1C1E' : '#f8f9fa',  
    borderRadius: 10,
  },
  activitySelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  activityButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007bff',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  activityButtonActive: {
    backgroundColor: '#007bff',
  },
  activityText: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: '600',
  },
  activityTextActive: {
    color: '#ffffff',
  },
  calculateButton: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  // Sonuç ve Uygulama Butonu
  suggestionBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: isDark ? 'rgba(40, 167, 69, 0.2)' : 'rgba(40, 167, 69, 0.1)',  
    borderRadius: 10,
    alignItems: 'center',
  },
  suggestionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: isDark ? '#28a745' : '#155724',  
    marginBottom: 10,
  },
  applyButton: {
    backgroundColor: '#17a2b8',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    width: '100%',
  },
  // Manuel Bölüm
  manualContainer: {
    padding: 15,
    backgroundColor: isDark ? '#1C1C1E' : '#f8f9fa',  
    borderRadius: 10,
    marginBottom: 30,
  },
  saveButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // --- Tema Ayarları Bölümü ---
  themeContainer: {
    padding: 15,
    backgroundColor: isDark ? '#1C1C1E' : '#f8f9fa',  
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  themeText: {
    fontSize: 18,
    color: isDark ? '#FFFFFF' : '#000000',  
    fontWeight: '600',
  },
});


export default function SettingsScreen() {
  const { dailyGoal, setDailyGoal } = useGoal();
  const { isDark, toggleTheme } = useTheme();
  const styles = getStyles(isDark); 

  const [inputGoal, setInputGoal] = useState(dailyGoal.toString());
  const [weight, setWeight] = useState('');
  const [activityLevel, setActivityLevel] = useState('low');
  const [suggestedGoal, setSuggestedGoal] = useState(null);

  useEffect(() => {
    setInputGoal(dailyGoal.toString());
  }, [dailyGoal]);

  const handleSaveGoal = () => {
    const newGoal = parseInt(inputGoal, 10);
    if (!isNaN(newGoal) && newGoal > 0) {
      setDailyGoal(newGoal);
      Alert.alert('Başarılı', `Yeni günlük hedef: ${newGoal} ml`);
      Keyboard.dismiss();
    } else {
      Alert.alert('Hata', 'Lütfen geçerli bir sayı girin.');
    }
  };

  const handleCalculateSuggestion = () => {
    const kg = parseFloat(weight);
    if (isNaN(kg) || kg <= 0) {
      Alert.alert('Hata', 'Lütfen geçerli bir kilo girin.');
      return;
    }
    let calculatedGoal = kg * 35;
    switch (activityLevel) {
      case 'medium':
        calculatedGoal += 500;
        break;
      case 'high':
        calculatedGoal += 1000;
        break;
      default:
        break;
    }
    const finalGoal = Math.round(calculatedGoal);
    setSuggestedGoal(finalGoal);
    Keyboard.dismiss();
  };

  const handleApplySuggestion = () => {
    if (suggestedGoal) {
      setDailyGoal(suggestedGoal);
      setInputGoal(suggestedGoal.toString());
      setSuggestedGoal(null);
      Alert.alert('Uygulandı', `Yeni hedefiniz ${suggestedGoal} ml olarak ayarlandı.`);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        
        {/* --- Tema Ayarları --- */}
        <View style={styles.calculatorContainer}>
          <Text style={styles.sectionTitle}>Görünüm</Text>
          <View style={styles.themeContainer}>
            <Text style={styles.themeText}>Koyu Mod</Text>
            <Switch
              trackColor={{ false: '#767577', true: '#0A84FF' }}
              thumbColor={isDark ? '#f4f3f4' : '#f4f3f4'}
              ios_backgroundColor="#3e3e40"
              onValueChange={toggleTheme} // Değiştiriciyi çağır
              value={isDark} // Değeri context'ten al
            />
          </View>
        </View>

        {/* --- Hedef Hesaplayıcı --- */}
        <View style={styles.calculatorContainer}>
          <Text style={styles.sectionTitle}>Günlük Hedef Hesaplayıcı</Text>
          <Text style={styles.label}>Kilonuz (kg)</Text>
          <TextInput
            style={styles.input}
            value={weight}
            onChangeText={setWeight}
            keyboardType="numeric"
            placeholder="Örn: 70"
            placeholderTextColor={isDark ? '#888' : '#aaa'}
          />
          <Text style={styles.label}>Aktivite Seviyeniz</Text>
          <View style={styles.activitySelector}>
             <TouchableOpacity
              style={[styles.activityButton, activityLevel === 'low' && styles.activityButtonActive]}
              onPress={() => setActivityLevel('low')}>
              <Text style={[styles.activityText, activityLevel === 'low' && styles.activityTextActive]}>Düşük</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.activityButton, activityLevel === 'medium' && styles.activityButtonActive]}
              onPress={() => setActivityLevel('medium')}>
              <Text style={[styles.activityText, activityLevel === 'medium' && styles.activityTextActive]}>Orta</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.activityButton, activityLevel === 'high' && styles.activityButtonActive]}
              onPress={() => setActivityLevel('high')}>
              <Text style={[styles.activityText, activityLevel === 'high' && styles.activityTextActive]}>Yüksek</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.calculateButton} onPress={handleCalculateSuggestion}>
            <Text style={styles.saveButtonText}>Hesapla</Text>
          </TouchableOpacity>
          {suggestedGoal && (
            <View style={styles.suggestionBox}>
              <Text style={styles.suggestionText}>Önerilen Günlük Hedef: {suggestedGoal} ml</Text>
              <TouchableOpacity style={styles.applyButton} onPress={handleApplySuggestion}>
                <Text style={styles.saveButtonText}>Bu Hedefi Uygula</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* --- Manuel Hedef --- */}
        <View style={styles.manualContainer}>
          <Text style={styles.sectionTitle}>Manuel Hedef</Text>
          <Text style={styles.label}>Günlük Su Hedefi (ml)</Text>
          <TextInput
            style={styles.input}
            value={inputGoal}
            onChangeText={setInputGoal}
            keyboardType="numeric"
            placeholder="Örn: 2500"
            placeholderTextColor={isDark ? '#888' : '#aaa'}
          />
          <TouchableOpacity style={styles.saveButton} onPress={handleSaveGoal}>
            <Text style={styles.saveButtonText}>Kaydet</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </TouchableWithoutFeedback>
  );
}