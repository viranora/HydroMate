/**
 * Verilen bir tarih (Date objesi) için depolama anahtarı (key) oluşturur.
 * @param {Date} date - Anahtar oluşturulacak tarih
 * @returns {string} - Örn: @HydroMate_currentWater_2025-11-12
 */
const getStorageKey = (date) => {
  // .toISOString() -> 2025-11-12T07:30:00.000Z
  // .split('T')[0] -> 2025-11-12 (YYYY-MM-DD formatı)
  const dateString = date.toISOString().split('T')[0]; 
  return `@HydroMate_currentWater_${dateString}`;
};

/**
 * Bugünkü tarih için depolama anahtarı (key) döndürür.
 * @returns {string}
 */
export const getTodayKey = () => {
  return getStorageKey(new Date());
};

/**
 * Son 7 günün depolama anahtarlarını ve grafik etiketlerini döndürür.
 * Hem StatsScreen hem de HomeScreen (ileride) kullanabilir.
 * @returns {{keys: string[], labels: string[]}}
 */
export const getLast7DaysFormatted = () => {
  const keys = [];   // Depolama anahtarları (örn: ..._2025-11-12)
  const labels = []; // Grafik etiketleri (örn: 'Pzt', 'Sal')
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    // setDate, tarihi değiştirir. i=0 ise bugün, i=1 ise dün...
    date.setDate(today.getDate() - i); 

    keys.push(getStorageKey(date));
    
    // Grafikte 'Pzt', 'Sal' gibi kısa etiketler için
    const label = date.toLocaleDateString('tr-TR', { weekday: 'short' });
    labels.push(label);
  }

  // Grafiğin soldan sağa (eskiden yeniye) doğru akması için dizileri ters çeviriyoruz.
  // [bugün, dün, ...] -> [..., dün, bugün]
  return {
    keys: keys.reverse(),
    labels: labels.reverse(),
  };
};