import type { Akses } from './akses'

export function validasiNama(teks: string, jenis: 'lengkap' | 'panggilan' = 'panggilan') {
  const nama = teks.normalize().trim()
  const batas = jenis === 'lengkap' ? 80 : 16
  if (!nama) return { salah: 'Isi nama ' + jenis + ' dulu.' }
  if ([...nama].length > batas) return { salah: 'Gunakan paling banyak ' + batas + ' karakter.' }
  if (!/^\p{L}[\p{L}\p{M} '’-]*$/u.test(nama)) return { salah: 'Awali dengan huruf. Gunakan huruf, spasi, tanda petik atau tanda hubung.' }
  return { nama }
}

export function ubahNama(akses: Akses, teks: string | null) {
  if (akses.status !== 'siap' || akses.hakNama !== 'aktif' || !akses.idAkun ||
      (akses.berlakuHingga !== undefined && akses.berlakuHingga <= Date.now())) return 'Silakan masuk kembali.'
  const kunci = 'pk:nama:' + akses.idAkun
  try {
    if (teks === null) localStorage.removeItem(kunci)
    else {
      const hasil = validasiNama(teks)
      if (!hasil.nama) return hasil.salah
      localStorage.setItem(kunci, hasil.nama)
    }
  } catch { return 'Nama belum berubah. Izinkan browser menyimpan data, lalu coba lagi.' }
}

export function namaLokal(akses: Akses) {
  if (akses.status !== 'siap' || akses.hakNama !== 'aktif' || !akses.idAkun) return
  try {
    return validasiNama(localStorage.getItem('pk:nama:' + akses.idAkun) ?? '').nama
  } catch { /* Penyimpanan dibatasi. Lanjutkan dengan sapaan umum. */ }
}

export function sapaAwal(teks: string, nama?: string) {
  if (!nama) return teks
  const salam = `Hai, ${nama}!`
  return teks.startsWith('Hai!') ? salam + teks.slice(4) : `${salam} ${teks}`
}
