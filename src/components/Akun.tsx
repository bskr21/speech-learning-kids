import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Bubu, Kiko } from './Karakter'
import { useAkses } from '../lib/AksesProvider'
import { keluar, loginGoogle, simulasi, tersedia } from '../lib/layanan'
import { PilihAkun } from '../simulasi/rak'
import { keluarga } from '../simulasi/keluarga'

export default function Akun({ untukBeli = false, pesanan }: { untukBeli?: boolean, pesanan?: string }) {
  const [params, setParams] = useSearchParams()
  const { akses, cobaLagi, kedaluwarsa } = useAkses()
  const [status, setStatus] = useState<'awal' | 'keluar' | 'gagal'>('awal')
  const email = akses.status === 'siap' ? akses.email : undefined

  async function keluarAkun(ujiHabis: boolean) {
    if (params.has('login')) {
      const baru = new URLSearchParams(params)
      baru.delete('login')
      setParams(baru, { replace: true })
    }
    setStatus('keluar')
    try {
      await keluar()
      cobaLagi(!ujiHabis)
      setStatus('awal')
    } catch { setStatus('gagal') }
  }

  return <section aria-labelledby="akun" className="akun">
    {!untukBeli && <div className="bukit-akun" aria-hidden="true"><Kiko senang /><Bubu /></div>}
    <h2 id="akun">{email ? 'Akun aktif' : 'Akun orang tua'}</h2>
    {keluarga ? <p>Versi keluarga. Semua cerita bisa dimainkan tanpa internet.</p>
      : !tersedia ? <p>Login belum tersedia. Dua cerita gratis bisa dimainkan tanpa akun.</p>
      : akses.status === 'memuat' ? <p role="status">Memeriksa akun…</p>
      : akses.status === 'gagal' ? <>
        <p role="alert">Akun belum bisa dibuka. Cek internet Anda.</p>
        <button className="tombol" onClick={() => cobaLagi()}>Coba lagi</button>
      </> : <>
        {kedaluwarsa && <p role="alert">Sesi habis. Silakan masuk kembali.</p>}
        {!kedaluwarsa && params.get('login') === 'batal' && <p role="status">Login dibatalkan.</p>}
        {!kedaluwarsa && params.get('login') === 'gagal' && <p role="alert">Gagal masuk. Silakan coba lagi.</p>}
        {email ? <strong className="wrap-anywhere">{email}</strong> : <p>Sudah pernah beli? Masuk dengan akun Google yang dipakai saat membeli.</p>}
        {status === 'keluar' ? <p role="status">Sedang keluar…</p> :
          <div className="flex flex-wrap items-center justify-center gap-4">
            {simulasi ? <PilihAkun ganti={!!email} /> :
              <a className={email ? 'tombol polos' : 'tombol'} href={loginGoogle(params, !!email, untukBeli, pesanan)}>
                {email ? 'Ganti akun' : 'Masuk dengan Google'}
              </a>}
            {email && <button className="min-h-11 cursor-pointer font-bold underline" onClick={() => keluarAkun(false)}>Keluar</button>}
          </div>}
        {email && status === 'gagal' && <p role="alert">Gagal keluar. Cek internet Anda dan coba lagi.</p>}
        {simulasi && email && <button className="min-h-11 cursor-pointer underline" disabled={status === 'keluar'} onClick={() => keluarAkun(true)}>Coba saat sesi habis</button>}
      </>}
    {simulasi && <small className="font-bold">Versi uji · Pakai akun contoh tanpa membayar</small>}
  </section>
}
