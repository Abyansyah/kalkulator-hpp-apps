import { useState, useCallback } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getHistory, hapusHistory, hapusSemua } from '../utils/storage';

export default function HistoryScreen({ navigation }) {
  const [history, setHistory] = useState([]);

  const loadHistory = async () => {
    const data = await getHistory();
    setHistory(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const formatRupiah = (angka) => 'Rp ' + Math.round(angka).toLocaleString('id-ID');

  const konfirmasiHapus = (id) => {
    Alert.alert('Hapus', 'Yakin ingin menghapus data ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          await hapusHistory(id);
          loadHistory();
        },
      },
    ]);
  };

  const hapusSemuaData = () => {
    Alert.alert('Hapus Semua', 'Yakin ingin menghapus semua riwayat?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus Semua',
        style: 'destructive',
        onPress: async () => {
          await hapusSemua();
          loadHistory();
        },
      },
    ]);
  };

  if (history.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>📭</Text>
        <Text style={styles.emptyText}>Belum ada riwayat perhitungan</Text>
        <Text style={styles.emptySubText}>Hasil HPP yang disimpan akan muncul di sini</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{history.length} riwayat tersimpan</Text>
        <TouchableOpacity onPress={hapusSemuaData}>
          <Text style={styles.hapusSemuaText}>Hapus Semua</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detail', { data: item })}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardNama}>{item.namaProduk}</Text>
              <Text style={styles.cardTanggal}>{item.tanggal}</Text>
            </View>
            <View style={styles.cardBody}>
              <View style={styles.cardInfo}>
                <Text style={styles.cardLabel}>HPP/Unit</Text>
                <Text style={styles.cardValue}>{formatRupiah(item.hppPerUnit)}</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardLabel}>Harga Jual</Text>
                <Text style={[styles.cardValue, { color: '#2e7d32' }]}>
                  {formatRupiah(item.saranHarga)}
                </Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardLabel}>Margin</Text>
                <Text style={styles.cardValue}>{item.margin}%</Text>
              </View>
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.cardUnit}>{item.unitProduksi} unit diproduksi</Text>
              <TouchableOpacity onPress={() => konfirmasiHapus(item.id)}>
                <Text style={styles.hapusText}>🗑️ Hapus</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  emptyIcon: { fontSize: 60, marginBottom: 16 },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  emptySubText: { fontSize: 14, color: '#999', textAlign: 'center' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  headerText: { fontSize: 14, color: '#555' },
  hapusSemuaText: { fontSize: 14, color: 'red', fontWeight: '600' },
  card: {
    backgroundColor: '#fff',
    margin: 12,
    marginBottom: 0,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  cardNama: { fontSize: 16, fontWeight: 'bold', color: '#1a237e' },
  cardTanggal: { fontSize: 12, color: '#999' },
  cardBody: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  cardInfo: { alignItems: 'center' },
  cardLabel: { fontSize: 11, color: '#999', marginBottom: 4 },
  cardValue: { fontSize: 14, fontWeight: '600', color: '#333' },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#eee',
    paddingTop: 10,
  },
  cardUnit: { fontSize: 12, color: '#999' },
  hapusText: { fontSize: 13, color: 'red' },
});
