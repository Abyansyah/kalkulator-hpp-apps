import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';

export default function HomeScreen({ navigation }) {
  const fitur = [
    {
      icon: '🧮',
      judul: 'Hitung HPP',
      desc: 'Hitung Harga Pokok Produksi produk UMKM kamu',
      screen: 'Hitung',
    },
    {
      icon: '📋',
      judul: 'Riwayat',
      desc: 'Lihat hasil perhitungan yang sudah disimpan',
      screen: 'Riwayat',
    },
  ];

  const tips = [
    '💡 HPP = Bahan Baku + Tenaga Kerja + Overhead',
    '💡 Margin ideal UMKM biasanya 20-40%',
    '💡 Jangan lupa hitung biaya kemasan & pengiriman di overhead',
    '💡 Review HPP setiap bulan karena harga bahan bisa berubah',
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroIcon}>🏪</Text>
        <Text style={styles.heroJudul}>Kalkulator HPP UMKM</Text>
        <Text style={styles.heroSubjudul}>
          Bantu UMKM menentukan harga jual yang tepat dan menguntungkan
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Menu Utama</Text>
      <View style={styles.menuRow}>
        {fitur.map((f, i) => (
          <TouchableOpacity
            key={i}
            style={styles.menuCard}
            onPress={() => navigation.navigate(f.screen)}
          >
            <Text style={styles.menuIcon}>{f.icon}</Text>
            <Text style={styles.menuJudul}>{f.judul}</Text>
            <Text style={styles.menuDesc}>{f.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Tips UMKM</Text>
      <View style={styles.tipsCard}>
        {tips.map((tip, i) => (
          <Text key={i} style={styles.tipText}>
            {tip}
          </Text>
        ))}
      </View>

      <Text style={styles.footer}>Dibuat untuk membantu UMKM Indonesia 🇮🇩</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  hero: { backgroundColor: '#1a237e', padding: 30, alignItems: 'center' },
  heroIcon: { fontSize: 50, marginBottom: 10 },
  heroJudul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  heroSubjudul: { fontSize: 13, color: '#90caf9', textAlign: 'center', lineHeight: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#333', margin: 16, marginBottom: 8 },
  menuRow: { flexDirection: 'row', gap: 12, paddingHorizontal: 16 },
  menuCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
  },
  menuIcon: { fontSize: 32, marginBottom: 8 },
  menuJudul: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1a237e',
    marginBottom: 4,
    textAlign: 'center',
  },
  menuDesc: { fontSize: 11, color: '#999', textAlign: 'center', lineHeight: 16 },
  tipsCard: {
    backgroundColor: '#fff',
    margin: 16,
    marginTop: 0,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    gap: 10,
  },
  tipText: { fontSize: 13, color: '#555', lineHeight: 20 },
  footer: { textAlign: 'center', color: '#999', fontSize: 12, margin: 20 },
});
