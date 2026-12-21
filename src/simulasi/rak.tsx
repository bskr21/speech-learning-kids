import { useState } from 'react'
import type { Koleksi } from '../lib/akses'

// Hanya di build --mode simulasi. Pilihan uji berlaku di tab ini saja.
const kunci = 'simulasi:rak'
const paket = [3, 4, 5, 6, 7]

export async function muatSimulasi(signal: AbortSignal): Promise<Koleksi> {
  await new Promise(resolve => setTimeout(resolve, 350))
  signal.throwIfAborted()
  const pilihan = sessionStorage.getItem(kunci)
  if (pilihan === 'gagal') {
    sessionStorage.setItem(kunci, 'aktif')
    throw new Error('Simulasi koneksi terputus')
  }
  if (pilihan === 'aktif' || pilihan === 'kedaluwarsa') {
    return Object.fromEntries(paket.map(n => [n, pilihan]))
  }
  return {}
}

export function SimulasiRak() {
  const [awal] = useState(() => {
    try { return sessionStorage.getItem(kunci) ?? 'tamu' } catch { return 'tamu' }
  })
  const [gagal, setGagal] = useState(false)
  return (
    <form className="mt-4 flex flex-wrap items-center gap-3" onSubmit={e => {
      e.preventDefault()
      try {
        sessionStorage.setItem(kunci, String(new FormData(e.currentTarget).get('akun')))
        window.location.assign('/')
      } catch { setGagal(true) }
    }}>
      <label htmlFor="akun" className="font-bold">Simulasi akses</label>
      <select defaultValue={awal} id="akun" name="akun" className="min-h-12 max-w-full rounded-xl border-2 bg-white px-2">
        <option value="tamu">Tamu</option>
        <option value="aktif">Paket aktif</option>
        <option value="kedaluwarsa">Paket kedaluwarsa</option>
        <option value="gagal">Gagal sekali, lalu aktif</option>
      </select>
      <button className="tombol">Coba di rak</button>
      {gagal && <p role="alert">Izinkan penyimpanan sesi untuk mencoba simulasi.</p>}
    </form>
  )
}
