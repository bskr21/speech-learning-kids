import type { HakKeluarga } from './akses'

// Angka untuk uji keluarga. Server menghitung ulang dari konfigurasi yang sama.
export const penawaran = {
  judul: [3, 4, 5, 6, 7],
  hargaSatuan: 10_000,
  bulan: 12,
  namaSaatLengkap: true,
}

export function rincian(akun: HakKeluarga, diminta: number[]) {
  const belumAktif = penawaran.judul.filter(id => akun.koleksi[id] !== 'aktif')
  const cerita = belumAktif.filter(id => diminta.includes(id))
  const termasukNama = penawaran.namaSaatLengkap && akun.hakNama !== 'aktif' &&
    cerita.length > 0 && cerita.length === belumAktif.length
  return {
    cerita, termasukNama, bulan: penawaran.bulan,
    total: cerita.length * penawaran.hargaSatuan,
  }
}

export const rupiah = (angka: number) => 'Rp' + angka.toLocaleString('id-ID')
