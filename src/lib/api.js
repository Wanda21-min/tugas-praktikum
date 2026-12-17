// Semua kode yang berhubungan dengan API dikumpulkan di file ini.
const ALAMAT_API = 'https://dummyjson.com';

// Mengambil daftar kontak dari API.
export async function ambilDaftarKontak() {
  const respons = await fetch(`${ALAMAT_API}/users`);
  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }
  const data = await respons.json();
  return data.users;
}

// Mengambil detail satu kontak berdasarkan id-nya.
export async function ambilDetailKontak(id) {
  const respons = await fetch(`${ALAMAT_API}/users/${id}`);
  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }
  return await respons.json();
}
