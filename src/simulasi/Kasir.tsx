import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { semuaCerita } from '../data/cerita'
import { useAkses } from '../lib/AksesProvider'
import { idValid, rutePesanan, type StatusPesanan } from '../lib/statusPesanan'
import type { Ringkasan } from '../lib/pesanan'
import { pilihanPesanan } from '../lib/layanan'
import { rupiah } from '../lib/penawaran'

export default function Kasir() {
  const { akses } = useAkses()
  const { id } = useParams()
  const akun = akses.status === 'siap' ? akses.idAkun : undefined
  if (akses.status !== 'memuat' && !akun && idValid(id)) return <Navigate replace to={rutePesanan + id} />
  return <div className="orang-tua mx-auto max-w-xl">
    <title>Kasir uji · Petualangan Kata</title>
    <h1>Kasir uji</h1>
    <p className="my-4">Simulasi saja. Tidak ada tagihan dan cerita belum dibuka.</p>
    {akun && idValid(id) ? <Pesanan key={akun + ':' + id} akun={akun} id={id} />
      : <p>{akses.status === 'memuat' ? 'Memeriksa akun…' : 'Masuk kembali dengan akun yang membuat pesanan.'}</p>}
  </div>
}

function Pesanan({ akun, id }: { akun: string, id: string }) {
  const tujuan = rutePesanan + id
  const url = '/api/uji?aksi=kasir&id=' + encodeURIComponent(id)
  const [isi, setIsi] = useState<Ringkasan>()
  const [pesan, setPesan] = useState('')
  const [sibuk, setSibuk] = useState(false)
  const buka = useNavigate()
  useEffect(() => {
    const controller = new AbortController()
    fetch(url, { cache: 'no-store', signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]) })
      .then(async res => {
        if (controller.signal.aborted) return
        if (res.status === 409) return buka(tujuan, { replace: true })
        const data = await res.json()
        if (!res.ok || data.id !== id || data.idAkun !== akun || !Array.isArray(data.cerita)) throw new Error()
        if (!controller.signal.aborted) setIsi(data)
      }).catch(() => {
        if (!controller.signal.aborted) setPesan('Pesanan tidak tersedia. Cek akun dan koneksi Anda.')
      })
    return () => controller.abort()
  }, [akun, url, buka, tujuan])

  async function selesaikan(hasil: StatusPesanan) {
    setSibuk(true)
    try {
      await fetch(url + '&hasil=' + hasil, {
        method: 'POST', headers: { 'X-Simulasi': '1', 'Content-Type': 'application/json' },
        body: JSON.stringify({ idAkun: akun }), signal: AbortSignal.timeout(12000),
      })
    } catch {
      // Jika respons hilang, baca status sebelum mengizinkan percobaan lain.
    }
    buka(tujuan, { replace: true })
  }

  return <div className="kartu space-y-3 p-5">
    <Link className="inline-block py-3 font-bold underline" replace to={tujuan}>Cek status</Link>
    {pesan && <p role="alert">{pesan}</p>}
    {!isi && !pesan && <p role="status">Memeriksa pesanan…</p>}
    {isi && <>
      <h2 className="wrap-anywhere">Pesanan {id}</h2>
      <p>{semuaCerita.filter(c => isi.cerita.includes(c.nomor)).map(c => c.judul).join(', ')}</p>
      {isi.audio && <p>Kustom nama untuk 1 nama lengkap dan 1 nama panggilan. Setelah pembayaran, isi keduanya di Atur Nama Sapaan.</p>}
      <p className="total">{isi.cerita.length ? isi.bulan + ' bulan untuk cerita' : 'Total'} <strong>{rupiah(isi.total)}</strong></p>
      <div className="flex flex-wrap gap-4">
        <button className="tombol" disabled={sibuk} onClick={() => selesaikan('berhasil')}>Simulasikan pembayaran berhasil</button>
        <button className="tombol polos" disabled={sibuk} onClick={() => selesaikan('menunggu')}>Notifikasi terlambat (15 detik)</button>
        <button className="tombol polos" disabled={sibuk} onClick={() => selesaikan('kedaluwarsa')}>Kedaluwarsa</button>
        <button className="tombol polos" disabled={sibuk} onClick={() => selesaikan('dikembalikan')}>Dana dikembalikan</button>
        <button className="tombol polos" disabled={sibuk} onClick={() => selesaikan('gagal')}>Batalkan pesanan uji (gagal)</button>
      </div>
    </>}
    <Link className="inline-block py-4 font-bold underline" replace to={isi ? pilihanPesanan(isi) : '/orang-tua/paket'}>Pilih cerita baru</Link>
  </div>
}
