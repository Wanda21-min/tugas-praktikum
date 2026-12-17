import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

// Komponen kartu untuk satu kontak (Kasus B: Relasi).
// Data satu kontak diterima lewat props, beserta status penanda
// kontak penting dan fungsi untuk mengubahnya.
export default function KartuKontak({
  kontak,
  penting,
  onTekan,
  onTekanPenting,
}) {
  return (
    <Pressable style={styles.kartu} onPress={onTekan}>
      <Image source={{ uri: kontak.image }} style={styles.foto} />
      <View style={styles.teks}>
        <Text style={styles.nama} numberOfLines={1}>
          {`${kontak.firstName} ${kontak.lastName}`}
        </Text>
        <Text style={styles.jabatan} numberOfLines={1}>
          {kontak.company.title}
        </Text>
        <Text style={styles.perusahaan} numberOfLines={1}>
          {kontak.company.name}
        </Text>
        <View style={styles.barisKota}>
          <Ionicons name="location-outline" size={14} color={WARNA.utama} />
          <Text style={styles.kota}>{kontak.address.city}</Text>
        </View>
      </View>
      <Pressable
        style={styles.tombolPenanda}
        onPress={onTekanPenting}
        hitSlop={8}
      >
        <Ionicons
          name={penting ? 'star' : 'star-outline'}
          size={24}
          color={penting ? WARNA.bintang : WARNA.teksRedup}
        />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kartu: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: WARNA.garis,
    padding: 16,
    marginBottom: 12,
  },
  foto: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: WARNA.latarGambar,
  },
  teks: {
    flex: 1,
    marginLeft: 16,
  },
  nama: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  jabatan: {
    fontSize: 14,
    color: WARNA.utama,
    marginTop: 2,
  },
  perusahaan: {
    fontSize: 13,
    color: WARNA.teksRedup,
    marginTop: 2,
  },
  barisKota: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  kota: {
    fontSize: 13,
    color: WARNA.teksRedup,
    marginLeft: 4,
  },
  tombolPenanda: {
    marginLeft: 8,
    padding: 4,
  },
});
