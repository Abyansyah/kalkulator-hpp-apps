import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Share,
} from 'react-native';
import { simpanHasil } from '../utils/storage';

export default function HitungScreen({ navigation }) {
  const [namaProduk, setNamaProduk] = useState('');
  const [bahanBaku, setBahanBaku] = useState([{ nama: '', harga: '', jumlah: '', satuan: 'pcs' }]);
  const [tenagaKerja, setTenagaKerja] = useState('');
  const [overhead, setOverhead] = useState('');
  const [unitProduksi, setUnitProduksi] = useState('');
  const [targetMargin, setTargetMargin] = useState('30');
  const [hasil, setHasil] = useState(null);

  const SATUAN = ['pcs', 'kg', 'gr', 'liter', 'ml', 'lusin'];

  const formatRupiah = (angka) => 'Rp ' + Math.round(angka).toLocaleString('id-ID');

  const tambahBahan = () => {
    setBahanBaku([...bahanBaku, { nama: '', harga: '', jumlah: '', satuan: 'pcs' }]);
  };

  const hapusBahan = (index) => {
    if (bahanBaku.length === 1) return;
    setBahanBaku(bahanBaku.filter((_, i) => i !== index));
  };

  const updateBahan = (index, field, value) => {
    const baru = [...bahanBaku];
    baru[index][field] = value;
    setBahanBaku(baru);
  };

  const gantySatuan = (index) => {
    const baru = [...bahanBaku];
    const currentIndex = SATUAN.indexOf(baru[index].satuan);
    baru[index].satuan = SATUAN[(currentIndex + 1) % SATUAN.length];
    setBahanBaku(baru);
  };

  const hitung = () => {
    if (!namaProduk) {
      Alert.alert('Error', 'Nama produk harus diisi!');
      return;
    }
    if (!unitProduksi || Number(unitProduksi) === 0) {
      Alert.alert('Error', 'Jumlah unit produksi harus diisi!');
      return;
    }

    const totalBahan = bahanBaku.reduce((acc, b) => acc + Number(b.harga) * Number(b.jumlah), 0);
    const totalTK = Number(tenagaKerja) || 0;
    const totalOverhead = Number(overhead) || 0;
    const totalHPP = totalBahan + totalTK + totalOverhead;
    const hppPerUnit = totalHPP / Number(unitProduksi);
    const margin = Number(targetMargin) || 30;
    const saranHarga = hppPerUnit * (1 + margin / 100);

    // Persentase breakdown
    const pctBahan = totalHPP > 0 ? ((totalBahan / totalHPP) * 100).toFixed(1) : 0;
    const pctTK = totalHPP > 0 ? ((totalTK / totalHPP) * 100).toFixed(1) : 0;
    const pctOverhead = totalHPP > 0 ? ((totalOverhead / totalHPP) * 100).toFixed(1) : 0;

    const data = {
      namaProduk,
      bahanBaku,
      tenagaKerja,
      overhead,
      unitProduksi,
      targetMargin,
      totalBahan,
      totalTK,
      totalOverhead,
      totalHPP,
      hppPerUnit,
      saranHarga,
      pctBahan,
      pctTK,
      pctOverhead,
      margin,
    };

    setHasil(data);
  };

  const simpan = async () => {
    if (!hasil) return;
    const ok = await simpanHasil(hasil);
    if (ok) Alert.alert('Tersimpan!', 'Hasil HPP berhasil disimpan ke riwayat.');
    else Alert.alert('Gagal', 'Gagal menyimpan data.');
  };

  const share = async () => {
    if (!hasil) return;
    const teks =
      `📊 HASIL PERHITUNGAN HPP\n` +
      `Produk: ${hasil.namaProduk}\n` +
      `Tanggal: ${new Date().toLocaleDateString('id-ID')}\n\n` +
      `💰 BIAYA PRODUKSI\n` +
      `Bahan Baku: ${formatRupiah(hasil.totalBahan)} (${hasil.pctBahan}%)\n` +
      `Tenaga Kerja: ${formatRupiah(hasil.totalTK)} (${hasil.pctTK}%)\n` +
      `Overhead: ${formatRupiah(hasil.totalOverhead)} (${hasil.pctOverhead}%)\n\n` +
      `📦 HASIL\n` +
      `Total HPP: ${formatRupiah(hasil.totalHPP)}\n` +
      `HPP per Unit: ${formatRupiah(hasil.hppPerUnit)}\n` +
      `Saran Harga Jual: ${formatRupiah(hasil.saranHarga)} (margin ${hasil.margin}%)\n\n` +
      `Dihitung dengan Kalkulator HPP UMKM`;
    await Share.share({ message: teks });
  };

  const reset = () => {
    setNamaProduk('');
    setBahanBaku([{ nama: '', harga: '', jumlah: '', satuan: 'pcs' }]);
    setTenagaKerja('');
    setOverhead('');
    setUnitProduksi('');
    setTargetMargin('30');
    setHasil(null);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏷️ Nama Produk</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: Keripik Singkong"
          value={namaProduk}
          onChangeText={setNamaProduk}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📦 Bahan Baku</Text>
        <View style={styles.bahanHeader}>
          <Text style={[styles.bahanHeaderText, { flex: 3 }]}>Nama Bahan</Text>
          <Text style={[styles.bahanHeaderText, { flex: 2 }]}>Harga (Rp)</Text>
          <Text style={[styles.bahanHeaderText, { flex: 1 }]}>Qty</Text>
          <Text style={[styles.bahanHeaderText, { flex: 1 }]}>Satuan</Text>
        </View>
        {bahanBaku.map((b, i) => (
          <View key={i} style={styles.bahanRow}>
            <TextInput
              style={[styles.input, { flex: 3 }]}
              placeholder="Nama bahan"
              value={b.nama}
              onChangeText={(v) => updateBahan(i, 'nama', v)}
            />
            <TextInput
              style={[styles.input, { flex: 2 }]}
              placeholder="Harga"
              keyboardType="numeric"
              value={b.harga}
              onChangeText={(v) => updateBahan(i, 'harga', v)}
            />
            <TextInput
              style={[styles.input, { flex: 1.5 }]}
              placeholder="Qty"
              keyboardType="numeric"
              value={b.jumlah}
              onChangeText={(v) => updateBahan(i, 'jumlah', v)}
            />
            <TouchableOpacity style={styles.satuanBtn} onPress={() => gantySatuan(i)}>
              <Text style={styles.satuanText}>{b.satuan}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => hapusBahan(i)}>
              <Text style={styles.hapus}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.btnTambah} onPress={tambahBahan}>
          <Text style={styles.btnTambahText}>+ Tambah Bahan</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👷 Tenaga Kerja (Rp)</Text>
        <TextInput
          style={styles.input}
          placeholder="Total biaya tenaga kerja"
          keyboardType="numeric"
          value={tenagaKerja}
          onChangeText={setTenagaKerja}
        />

        <Text style={styles.sectionTitle}>⚡ Overhead (Rp)</Text>
        <TextInput
          style={styles.input}
          placeholder="Listrik, sewa, transportasi, dll"
          keyboardType="numeric"
          value={overhead}
          onChangeText={setOverhead}
        />

        <Text style={styles.sectionTitle}>📦 Jumlah Unit Produksi</Text>
        <TextInput
          style={styles.input}
          placeholder="Berapa unit yang diproduksi?"
          keyboardType="numeric"
          value={unitProduksi}
          onChangeText={setUnitProduksi}
        />

        <Text style={styles.sectionTitle}>💰 Target Margin Keuntungan (%)</Text>
        <View style={styles.marginRow}>
          {['10', '20', '30', '50'].map((m) => (
            <TouchableOpacity
              key={m}
              style={[styles.marginBtn, targetMargin === m && styles.marginBtnActive]}
              onPress={() => setTargetMargin(m)}
            >
              <Text
                style={[styles.marginBtnText, targetMargin === m && styles.marginBtnTextActive]}
              >
                {m}%
              </Text>
            </TouchableOpacity>
          ))}
          <TextInput
            style={[styles.input, { flex: 1, marginBottom: 0 }]}
            placeholder="Custom"
            keyboardType="numeric"
            value={targetMargin}
            onChangeText={setTargetMargin}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.btnHitung} onPress={hitung}>
        <Text style={styles.btnHitungText}>🧮 Hitung HPP</Text>
      </TouchableOpacity>

      {hasil && (
        <View style={styles.hasilBox}>
          <Text style={styles.hasilJudul}>📊 Hasil: {hasil.namaProduk}</Text>

          <Text style={styles.subJudul}>Komposisi Biaya</Text>
          <View style={styles.barContainer}>
            <View
              style={[styles.bar, { flex: Number(hasil.pctBahan), backgroundColor: '#1a237e' }]}
            />
            <View style={[styles.bar, { flex: Number(hasil.pctTK), backgroundColor: '#1565c0' }]} />
            <View
              style={[styles.bar, { flex: Number(hasil.pctOverhead), backgroundColor: '#42a5f5' }]}
            />
          </View>
          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: '#1a237e' }]} />
              <Text style={styles.legendText}>Bahan {hasil.pctBahan}%</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: '#1565c0' }]} />
              <Text style={styles.legendText}>TK {hasil.pctTK}%</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: '#42a5f5' }]} />
              <Text style={styles.legendText}>Overhead {hasil.pctOverhead}%</Text>
            </View>
          </View>

          <View style={styles.hasilRow}>
            <Text style={styles.hasilLabel}>Total Biaya Bahan</Text>
            <Text style={styles.hasilValue}>{formatRupiah(hasil.totalBahan)}</Text>
          </View>
          <View style={styles.hasilRow}>
            <Text style={styles.hasilLabel}>Tenaga Kerja</Text>
            <Text style={styles.hasilValue}>{formatRupiah(hasil.totalTK)}</Text>
          </View>
          <View style={styles.hasilRow}>
            <Text style={styles.hasilLabel}>Overhead</Text>
            <Text style={styles.hasilValue}>{formatRupiah(hasil.totalOverhead)}</Text>
          </View>
          <View style={[styles.hasilRow, styles.hasilTotal]}>
            <Text style={styles.hasilLabelBold}>Total HPP</Text>
            <Text style={styles.hasilValueBold}>{formatRupiah(hasil.totalHPP)}</Text>
          </View>
          <View style={styles.hasilRow}>
            <Text style={styles.hasilLabel}>HPP per Unit</Text>
            <Text style={styles.hasilValue}>{formatRupiah(hasil.hppPerUnit)}</Text>
          </View>
          <View style={[styles.hasilRow, styles.saranBox]}>
            <Text style={styles.hasilLabelBold}>💡 Saran Harga Jual</Text>
            <Text style={[styles.hasilValueBold, { color: '#2e7d32' }]}>
              {formatRupiah(hasil.saranHarga)}
            </Text>
          </View>
          <Text style={styles.note}>*Margin {hasil.margin}% dari HPP per unit</Text>

          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.btnSimpan} onPress={simpan}>
              <Text style={styles.btnSimpanText}>💾 Simpan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnShare} onPress={share}>
              <Text style={styles.btnShareText}>📤 Share</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnReset} onPress={reset}>
              <Text style={styles.btnResetText}>🔄 Reset</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  section: { backgroundColor: '#fff', margin: 12, borderRadius: 12, padding: 16, elevation: 2 },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: '#333', marginTop: 10, marginBottom: 6 },
  bahanRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fafafa',
    marginBottom: 8,
    fontSize: 13,
  },
  hapus: { color: 'red', fontSize: 18, paddingHorizontal: 4 },
  satuanBtn: { backgroundColor: '#e3f2fd', borderRadius: 6, padding: 8, marginBottom: 8 },
  satuanText: { color: '#1a237e', fontSize: 12, fontWeight: '600' },
  btnTambah: {
    borderWidth: 1,
    borderColor: '#1a237e',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  btnTambahText: { color: '#1a237e', fontWeight: '600' },
  marginRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  marginBtn: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10 },
  marginBtnActive: { backgroundColor: '#1a237e', borderColor: '#1a237e' },
  marginBtnText: { color: '#555', fontWeight: '600' },
  marginBtnTextActive: { color: '#fff' },
  btnHitung: {
    backgroundColor: '#1a237e',
    margin: 12,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  btnHitungText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  hasilBox: {
    backgroundColor: '#fff',
    margin: 12,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    marginBottom: 40,
  },
  hasilJudul: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#1a237e' },
  subJudul: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 8 },
  barContainer: {
    flexDirection: 'row',
    height: 16,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
  },
  bar: { height: '100%' },
  legendRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 12, color: '#555' },
  hasilRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  hasilTotal: { borderTopWidth: 1, borderColor: '#ddd', paddingTop: 8, marginTop: 4 },
  hasilLabel: { color: '#555', fontSize: 14 },
  hasilValue: { color: '#333', fontSize: 14, fontWeight: '500' },
  hasilLabelBold: { color: '#333', fontSize: 14, fontWeight: 'bold' },
  hasilValueBold: { color: '#333', fontSize: 14, fontWeight: 'bold' },
  saranBox: { backgroundColor: '#e8f5e9', borderRadius: 8, padding: 8, marginTop: 4 },
  note: { fontSize: 11, color: '#999', marginTop: 4, fontStyle: 'italic' },
  actionRow: { flexDirection: 'row', gap: 8, marginTop: 16 },
  btnSimpan: {
    flex: 1,
    backgroundColor: '#1a237e',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  btnSimpanText: { color: '#fff', fontWeight: '600' },
  btnShare: {
    flex: 1,
    backgroundColor: '#43a047',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  btnShareText: { color: '#fff', fontWeight: '600' },
  btnReset: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  btnResetText: { color: '#555', fontWeight: '600' },
  bahanHeader: { flexDirection: 'row', gap: 4, marginBottom: 4 },
  bahanHeaderText: { fontSize: 11, color: '#999', fontWeight: '600' },
});
