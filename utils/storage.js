import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'hpp_history';

export const simpanHasil = async (data) => {
  try {
    const existing = await getHistory();
    const baru = [
      { ...data, id: Date.now(), tanggal: new Date().toLocaleDateString('id-ID') },
      ...existing,
    ];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(baru));
    return true;
  } catch (e) {
    return false;
  }
};

export const getHistory = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

export const hapusHistory = async (id) => {
  try {
    const existing = await getHistory();
    const filtered = existing.filter((item) => item.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (e) {
    return false;
  }
};

export const hapusSemua = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (e) {
    return false;
  }
};
