import type { HakKeluarga } from './akses'

// Angka untuk uji keluarga. Server menghitung ulang dari konfigurasi yang sama.
export const penawaran = {
  judul: [3, 4, 5, 6, 7],
  hargaSatuan: 15_000,
  bulan: 12,
  hargaAudio: 50_000,
}

export function rincian(akun: HakKeluarga, diminta: number[], pilihAudio = false) {
  const belumAktif = penawaran.judul.filter(id => akun.koleksi[id] !== 'aktif')
  const cerita = belumAktif.filter(id => diminta.includes(id))
  const audio = pilihAudio && !akun.audio
  return {
    cerita, audio, bulan: penawaran.bulan,
    total: cerita.length * penawaran.hargaSatuan + (audio ? penawaran.hargaAudio : 0),
  }
}

export const rupiah = (angka: number) => 'Rp' + angka.toLocaleString('id-ID')
