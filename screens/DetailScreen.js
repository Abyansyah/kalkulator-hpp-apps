import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Share } from 'react-native';

export default function DetailScreen({ route }) {
  const { data } = route.params;

  const formatRupiah = (angka) => 'Rp ' + Math.round(angka).toLocaleString('id-ID');

  const share = async () => {
    const teks =
      `📊 HASIL PERHITUNGAN HPP\n` +
      `Produk: ${data.namaProduk}\n` +
      `Tanggal: ${data.tanggal}\n\n` +
      `💰 BIAYA PRODUKSI\n` +
      `Bahan Baku: ${formatRupiah(data.totalBahan)} (${data.pctBahan}%)\n` +
      `Tenaga Kerja: ${formatRupiah(data.totalTK)} (${data.pctTK}%)\n` +
      `Overhead: ${formatRupiah(data.totalOverhead)} (${data.pctOverhead}%)\n\n` +
      `📦 HASIL\n` +
      `Total HPP: ${formatRupiah(data.totalHPP)}\n` +
      `HPP per Unit: ${formatRupiah(data.hppPerUnit)}\n` +
      `Saran Harga Jual: ${formatRupiah(data.saranHarga)} (margin ${data.margin}%)\n\n` +
      `Dihitung dengan Kalkulator HPP UMKM`;
    await Share.share({ message: teks });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerCard}>
        <Text style={styles.namaProduk}>{data.namaProduk}</Text>
        <Text style={styles.tanggal}>📅 {data.tanggal}</Text>
        <Text style={styles.unitText}>📦 {data.unitProduksi} unit diproduksi</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Komposisi Biaya</Text>
        <View style={styles.barContainer}>
          <View style={[styles.bar, { flex: Number(data.pctBahan), backgroundColor: '#1a237e' }]} />
          <View style={[styles.bar, { flex: Number(data.pctTK), backgroundColor: '#1565c0' }]} />
          <View
            style={[styles.bar, { flex: Number(data.pctOverhead), backgroundColor: '#42a5f5' }]}
          />
        </View>
        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: '#1a237e' }]} />
            <Text style={styles.legendText}>Bahan {data.pctBahan}%</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: '#1565c0' }]} />
            <Text style={styles.legendText}>TK {data.pctTK}%</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: '#42a5f5' }]} />
            <Text style={styles.legendText}>Overhead {data.pctOverhead}%</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📦 Detail Bahan Baku</Text>
        {data.bahanBaku.map((b, i) => (
          <View key={i} style={styles.bahanRow}>
            <Text style={styles.bahanNama}>{b.nama || '-'}</Text>
            <Text style={styles.bahanDetail}>
              {b.jumlah} {b.satuan} × {formatRupiah(b.harga)}
            </Text>
            <Text style={styles.bahanTotal}>
              {formatRupiah(Number(b.harga) * Number(b.jumlah))}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💰 Ringkasan Biaya</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Total Bahan Baku</Text>
          <Text style={styles.value}>{formatRupiah(data.totalBahan)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Tenaga Kerja</Text>
          <Text style={styles.value}>{formatRupiah(data.totalTK)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Overhead</Text>
          <Text style={styles.value}>{formatRupiah(data.totalOverhead)}</Text>
        </View>
        <View style={[styles.row, styles.totalRow]}>
          <Text style={styles.labelBold}>Total HPP</Text>
          <Text style={styles.valueBold}>{formatRupiah(data.totalHPP)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>HPP per Unit</Text>
          <Text style={styles.value}>{formatRupiah(data.hppPerUnit)}</Text>
        </View>
      </View>

      <View style={styles.saranCard}>
        <Text style={styles.saranLabel}>💡 Saran Harga Jual</Text>
        <Text style={styles.saranValue}>{formatRupiah(data.saranHarga)}</Text>
        <Text style={styles.saranNote}>Margin {data.margin}% dari HPP per unit</Text>
      </View>

      <TouchableOpacity style={styles.btnShare} onPress={share}>
        <Text style={styles.btnShareText}>📤 Share Hasil</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  headerCard: { backgroundColor: '#1a237e', padding: 20, margin: 12, borderRadius: 12 },
  namaProduk: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 6 },
  tanggal: { fontSize: 13, color: '#90caf9', marginBottom: 4 },
  unitText: { fontSize: 13, color: '#90caf9' },
  section: {
    backgroundColor: '#fff',
    margin: 12,
    marginTop: 0,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#333', marginBottom: 12 },
  barContainer: {
    flexDirection: 'row',
    height: 16,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
  },
  bar: { height: '100%' },
  legendRow: { flexDirection: 'row', gap: 12 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 12, color: '#555' },
  bahanRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
  },
  bahanNama: { flex: 2, fontSize: 13, color: '#333', fontWeight: '500' },
  bahanDetail: { flex: 2, fontSize: 12, color: '#999', textAlign: 'center' },
  bahanTotal: { flex: 1, fontSize: 13, color: '#333', textAlign: 'right', fontWeight: '600' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  totalRow: { borderTopWidth: 1, borderColor: '#ddd', paddingTop: 8, marginTop: 4 },
  label: { fontSize: 14, color: '#555' },
  value: { fontSize: 14, color: '#333', fontWeight: '500' },
  labelBold: { fontSize: 14, color: '#333', fontWeight: 'bold' },
  valueBold: { fontSize: 14, color: '#333', fontWeight: 'bold' },
  saranCard: {
    backgroundColor: '#e8f5e9',
    margin: 12,
    marginTop: 0,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  saranLabel: { fontSize: 14, color: '#2e7d32', fontWeight: '600', marginBottom: 6 },
  saranValue: { fontSize: 24, color: '#2e7d32', fontWeight: 'bold', marginBottom: 4 },
  saranNote: { fontSize: 12, color: '#66bb6a' },
  btnShare: {
    backgroundColor: '#43a047',
    margin: 12,
    marginTop: 0,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 40,
  },
  btnShareText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
