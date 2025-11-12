import React, { useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  ActivityIndicator, 
  Dimensions,
  Alert
} from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLast7DaysFormatted } from '../utils/dateHelpers';
import { useGoal } from '../context/GoalContext';
import { useTheme } from '../context/ThemeContext';  

const screenWidth = Dimensions.get('window').width;

const getStyles = (isDark) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? '#000000' : '#fff',  
    padding: 15,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: isDark ? '#000000' : '#fff',  
  },
  loadingText: {
    color: isDark ? '#FFFFFF' : '#000000',  
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: isDark ? '#0A84FF' : '#004080',  
    textAlign: 'center',
    marginBottom: 20,
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 25,
  },
  summaryBox: {
    backgroundColor: isDark ? '#1C1C1E' : '#f8f9fa', 
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '45%',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: isDark ? '#0A84FF' : '#007bff',  
  },
  summaryLabel: {
    fontSize: 14,
    color: isDark ? '#AAAAAA' : '#666',  
    marginTop: 5,
  },
  chartContainer: {
    alignItems: 'center',
    backgroundColor: isDark ? '#1C1C1E' : '#f8f9fa',  
    borderRadius: 16,
    paddingVertical: 10,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  noDataText: {
    padding: 20,
    color: isDark ? '#AAAAAA' : '#666',  
    fontSize: 16,
    textAlign: 'center',
  },
});

export default function StatsScreen() {
  const { isDark } = useTheme();  
  const styles = getStyles(isDark);  

  const [chartLabels, setChartLabels] = useState([]);
  const [chartValues, setChartValues] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [average, setAverage] = useState(0);
  const { dailyGoal } = useGoal();

  useFocusEffect(
    useCallback(() => {
      const loadStats = async () => {
        setIsLoading(true);
        setChartLabels([]);
        setChartValues([]);
        
        const { keys, labels } = getLast7DaysFormatted();
        
        try {
          const storedData = await AsyncStorage.multiGet(keys);
          let totalWater = 0;
          const dataForChart = storedData.map(([key, value]) => {
            const amount = value ? JSON.parse(value) : 0;
            totalWater += amount;
            return amount;
          });

          if (dataForChart.length > 0) {
            setChartLabels(labels);
            setChartValues(dataForChart);
          }
          setAverage(Math.round(totalWater / 7));
          
        } catch (e) {
          Alert.alert('Hata', 'İstatistikler yüklenirken bir sorun oluştu.');
        } finally {
          setIsLoading(false);
        }
      };
      loadStats();
    }, [])
  );
 
  const chartConfig = {
    backgroundColor: isDark ? '#1C1C1E' : '#f8f9fa',
    backgroundGradientFrom: isDark ? '#1C1C1E' : '#f8f9fa',
    backgroundGradientTo: isDark ? '#1C1C1E' : '#f8f9fa',
    decimalPlaces: 0,
    color: (opacity = 1) => isDark ? `rgba(10, 132, 255, ${opacity})` : `rgba(0, 123, 255, ${opacity})`,
    labelColor: (opacity = 1) => isDark ? `rgba(235, 235, 245, ${opacity})` : `rgba(50, 50, 50, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: isDark ? '#0A84FF' : '#007bff',
    },
  };

  const dataForChartKit = {
    labels: chartLabels,
    datasets: [{
      data: chartValues.length > 0 ? chartValues : [0],
    }],
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={isDark ? '#0A84FF' : '#007bff'} />
        <Text style={styles.loadingText}>İstatistikler Yükleniyor...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Son 7 Günlük Tüketim</Text>
      
      <View style={styles.summaryContainer}>
        {/* ... (Özet kutuları) ... */}
        <View style={styles.summaryBox}>
          <Text style={styles.summaryValue}>{average} ml</Text>
          <Text style={styles.summaryLabel}>Günlük Ortalama</Text>
        </View>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryValue}>{dailyGoal} ml</Text>
          <Text style={styles.summaryLabel}>Günlük Hedef</Text>
        </View>
      </View>

      <View style={styles.chartContainer}>
        {chartValues.length > 0 ? (
          <BarChart
            style={styles.chart}
            data={dataForChartKit}
            width={screenWidth - 30}
            height={250}
            yAxisLabel=""
            yAxisSuffix="ml"
            chartConfig={chartConfig} 
            verticalLabelRotation={0}
            fromZero={true}
          />
        ) : (
          <Text style={styles.noDataText}>Grafik için henüz veri yok.</Text>
        )}
      </View>
    </ScrollView>
  );
}