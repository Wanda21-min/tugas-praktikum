import { useEffect, useState } from 'react';
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDetailKontak } from '@/lib/api';

export default function DetailKontak() {
  const { id } = useLocalSearchParams();
  const [kontak, setKontak] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatDetail() {
    setMemuat(true);
    setPesanError('');
    try {
      const data = await ambilDetailKontak(id);
      setKontak(data);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatDetail();
  }, [id]);

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatDetail} />;
  }

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <View style={styles.kepala}>
        <Image source={{ uri: kontak.image }} style={styles.foto} />
        <Text style={styles.nama}>
          {`${kontak.firstName} ${kontak.lastName}`}
        </Text>
        <Text style={styles.jabatan}>{kontak.company.title}</Text>
      </View>

      <View style={styles.barisTombol}>
        <Pressable
          style={styles.tombol}
          onPress={() => Linking.openURL(`tel:${kontak.phone}`)}
        >
          <Ionicons name="call" size={18} color="#FFFFFF" />
          <Text style={styles.teksTombol}>Telepon</Text>
        </Pressable>
        <Pressable
          style={[styles.tombol, styles.tombolEmail]}
          onPress={() => Linking.openURL(`mailto:${kontak.email}`)}
        >
          <Ionicons name="mail" size={18} color={WARNA.utama} />
          <Text style={[styles.teksTombol, styles.teksTombolEmail]}>
            Email
          </Text>
        </Pressable>
      </View>

      <View style={styles.panel}>
        <Text style={styles.subjudul}>Informasi Kontak</Text>
        <BarisInfo label="Umur" nilai={`${kontak.age} tahun`} />
        <BarisInfo label="Email" nilai={kontak.email} />
        <BarisInfo label="Telepon" nilai={kontak.phone} />
        <BarisInfo label="Jabatan" nilai={kontak.company.title} />
        <BarisInfo label="Departemen" nilai={kontak.company.department} />
        <BarisInfo label="Perusahaan" nilai={kontak.company.name} />
        <BarisInfo label="Universitas" nilai={kontak.university} />
        <BarisInfo
          label="Alamat"
          nilai={`${kontak.address.city}, ${kontak.address.country}`}
        />
      </View>
    </ScrollView>
  );
}

// Komponen kecil untuk satu baris informasi (label di kiri, nilai di kanan).
function BarisInfo({ label, nilai }) {
  return (
    <View style={styles.barisInfo}>
      <Text style={styles.labelInfo}>{label}</Text>
      <Text style={styles.nilaiInfo}>{nilai}</Text>
    </View>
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
  kepala: {
    alignItems: 'center',
    marginTop: 8,
  },
  foto: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: WARNA.latarGambar,
  },
  nama: {
    fontSize: 24,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 16,
    textAlign: 'center',
  },
  jabatan: {
    fontSize: 15,
    color: WARNA.utama,
    marginTop: 4,
  },
  barisTombol: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  tombol: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: WARNA.utama,
    paddingVertical: 12,
    borderRadius: 12,
  },
  tombolEmail: {
    backgroundColor: WARNA.utamaMuda,
  },
  teksTombol: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  teksTombolEmail: {
    color: WARNA.utama,
  },
  panel: {
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: WARNA.garis,
    padding: 20,
    marginTop: 20,
  },
  subjudul: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginBottom: 4,
  },
  barisInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: WARNA.garis,
  },
  labelInfo: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  nilaiInfo: {
    fontSize: 14,
    fontWeight: '600',
    color: WARNA.teks,
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: 16,
  },
});
