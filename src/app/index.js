import { useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { ambilDaftarKontak } from '@/lib/api';
import KartuKontak from '@/components/KartuKontak';

// Beranda aplikasi Relasi (Kasus B): daftar kontak dengan pencarian
// berdasarkan nama lengkap dan penanda kontak penting.
export default function Beranda() {
  const router = useRouter();
  const [daftarKontak, setDaftarKontak] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [penting, setPenting] = useState([]);
  const [kataKunci, setKataKunci] = useState('');
  const [urutanTerbalik, setUrutanTerbalik] = useState(false);

  async function muatKontak() {
    setMemuat(true);
    setPesanError('');
    try {
      const data = await ambilDaftarKontak();
      setDaftarKontak(data);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatKontak();
  }, []);

  function ubahPenting(id) {
    if (penting.includes(id)) {
      setPenting(penting.filter((idPenting) => idPenting !== id));
    } else {
      setPenting([...penting, id]);
    }
  }

  // Kontak terurut berdasarkan nama depan, A sampai Z atau Z sampai A
  // (tantangan nilai tambah: tombol membalik urutan).
  const kontakTerurut = [...daftarKontak].sort((a, b) =>
    urutanTerbalik
      ? b.firstName.localeCompare(a.firstName)
      : a.firstName.localeCompare(b.firstName)
  );

  // Pencarian berdasarkan nama lengkap (nama depan + nama belakang).
  const kontakTampil = kontakTerurut.filter((kontak) =>
    `${kontak.firstName} ${kontak.lastName}`
      .toLowerCase()
      .includes(kataKunci.toLowerCase())
  );

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatKontak} />;
  }

  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo! 👋</Text>
        <Text style={styles.judul}>Daftar Kontak</Text>

        <View style={styles.kotakCari}>
          <Ionicons name="search" size={20} color={WARNA.teksRedup} />
          <TextInput
            style={styles.inputCari}
            placeholder="Cari kontak..."
            placeholderTextColor={WARNA.teksRedup}
            value={kataKunci}
            onChangeText={setKataKunci}
          />
          {kataKunci !== '' && (
            <Pressable onPress={() => setKataKunci('')} hitSlop={8}>
              <Ionicons name="close-circle" size={20} color={WARNA.teksRedup} />
            </Pressable>
          )}
        </View>

        <View style={styles.barisKeterangan}>
          <Text style={styles.jumlah}>
            {kontakTampil.length} kontak ditemukan
          </Text>
          <Pressable
            style={styles.tombolUrutan}
            onPress={() => setUrutanTerbalik(!urutanTerbalik)}
            hitSlop={8}
          >
            <Ionicons
              name="swap-vertical"
              size={16}
              color={WARNA.utama}
            />
            <Text style={styles.teksUrutan}>
              {urutanTerbalik ? 'Z–A' : 'A–Z'}
            </Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={kontakTampil}
        keyExtractor={(kontak) => kontak.id.toString()}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => (
          <KartuKontak
            kontak={item}
            penting={penting.includes(item.id)}
            onTekan={() => router.push(`/kontak/${item.id}`)}
            onTekanPenting={() => ubahPenting(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.kosong}>
            <Ionicons name="search-outline" size={56} color={WARNA.garis} />
            <Text style={styles.judulKosong}>Kontak tidak ditemukan</Text>
            <Text style={styles.teksKosong}>
              Coba kata kunci lain, misalnya "emma" atau "brown".
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.latar,
  },
  kepala: {
    paddingHorizontal: 20,
    paddingTop: 20,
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
    marginBottom: 16,
  },
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
  },
  inputCari: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: WARNA.teks,
  },
  barisKeterangan: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 12,
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  tombolUrutan: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: WARNA.utamaMuda,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  teksUrutan: {
    fontSize: 13,
    fontWeight: 'bold',
    color: WARNA.utama,
  },
  isiDaftar: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  kosong: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 12,
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
    marginTop: 4,
  },
});
