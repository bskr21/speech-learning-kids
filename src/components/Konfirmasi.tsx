import { label } from './Navigasi'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAkses } from '../lib/AksesProvider'
import { buatPesanan, type Ringkasan } from '../lib/pesanan'

export default function Konfirmasi({ isi, idAkun, email }: { isi: Ringkasan, idAkun: string, email: string }) {
  const [setuju, setSetuju] = useState(false)
  const [sibuk, setSibuk] = useState(false)
  const [gagal, setGagal] = useState(false)
  const [tertunda, setTertunda] = useState('')
  const kunci = useRef('')
  const aktif = useRef<AbortController | null>(null)
  const { cobaLagi, segarkan } = useAkses()
  const buka = useNavigate()
  useEffect(() => () => aktif.current?.abort(), [])

  async function pesan() {
    if (!setuju || aktif.current) return
    const controller = new AbortController()
    aktif.current = controller
    setSibuk(true)
    setGagal(false)
    try {
      kunci.current ||= crypto.randomUUID()
      const hasil = await buatPesanan(idAkun, isi, kunci.current, controller.signal)
      if (controller.signal.aborted) return
      if (!hasil) cobaLagi()
      else {
        segarkan()
        if (hasil.tertunda) setTertunda(hasil.tujuan)
        else buka(hasil.tujuan)
      }
    } catch {
      if (!controller.signal.aborted) setGagal(true)
    } finally {
      aktif.current = null
      setSibuk(false)
    }
  }

  if (tertunda) return <div role="status">
    <p>Masih ada pesanan yang menunggu. Cek statusnya sebelum membuat pesanan baru.</p>
    <Link className="tombol mt-3" to={tertunda}>{label.status}</Link>
  </div>
  return <>
    <label className="flex min-h-11 cursor-pointer items-start gap-3 font-bold">
      <input type="checkbox" className="mt-1 size-5 shrink-0 accent-tinta" checked={setuju} disabled={sibuk}
        onChange={e => setSetuju(e.target.checked)} />
      <span className="wrap-anywhere">Saya orang tua atau wali. Pilihan ini untuk akun <strong>{email}</strong>.</span>
    </label>
    <button type="button" disabled={!setuju || sibuk} onClick={pesan} className="tombol w-full">
      {sibuk ? 'Membuat pesanan…' : gagal ? 'Coba lagi' : 'Lanjut ke kasir uji'}
    </button>
    {gagal && <p role="alert">Pesanan belum bisa diperiksa. Cek koneksi dan coba lagi.</p>}
  </>
}
