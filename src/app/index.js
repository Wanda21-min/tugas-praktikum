import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { WARNA } from '@/constants/warna';
import { DAFTAR_KONTAK } from '@/data/kontak';
import KartuKontak from '@/components/KartuKontak';

// Beranda aplikasi Relasi (Kasus B): daftar kartu kontak satu kolom.
export default function Beranda() {
  // Tantangan nilai tambah: urutkan kontak berdasarkan nama depan (A sampai Z).
  const kontakTerurut = [...DAFTAR_KONTAK].sort((a, b) =>
    a.firstName.localeCompare(b.firstName)
  );

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <Text style={styles.sapaan}>Halo! 👋</Text>
      <Text style={styles.judul}>Daftar Kontak</Text>
      <Text style={styles.keterangan}>
        {kontakTerurut.length} kontak tersimpan, terurut A sampai Z.
      </Text>
      <View style={styles.daftar}>
        {kontakTerurut.map((kontak) => (
          <KartuKontak key={kontak.id} kontak={kontak} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.latar,
  },
  isi: {
    padding: 20,
    paddingBottom: 32,
  },
  sapaan: {
    fontSize: 16,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 28,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 4,
  },
  keterangan: {
    fontSize: 14,
    color: WARNA.teksRedup,
    marginTop: 6,
    marginBottom: 20,
  },
  daftar: {
    flexDirection: 'column',
  },
});
