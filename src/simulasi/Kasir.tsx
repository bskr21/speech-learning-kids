import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { semuaCerita } from '../data/cerita'
import { useAkses } from '../lib/AksesProvider'
import type { Ringkasan } from '../lib/pesanan'
import { rupiah } from '../lib/penawaran'

export default function Kasir() {
  const { akses } = useAkses()
  const { id } = useParams()
  const akun = akses.status === 'siap' ? akses.idAkun : undefined
  return <div className="orang-tua mx-auto max-w-xl">
    <title>Kasir uji · Petualangan Kata</title>
    <h1>Kasir uji</h1>
    <p className="my-4">Simulasi saja. Tidak ada tagihan dan cerita belum dibuka.</p>
    {akun && id ? <Pesanan key={akun + ':' + id} akun={akun} id={id} />
      : <p>{akses.status === 'memuat' ? 'Memeriksa akun…' : 'Masuk kembali dengan akun yang membuat pesanan.'}</p>}
    <Link className="inline-block py-4 font-bold underline" to="/orang-tua/paket">Kembali ke pilihan cerita</Link>
  </div>
}

function Pesanan({ akun, id }: { akun: string, id: string }) {
  const { cobaLagi } = useAkses()
  const url = '/api/uji?aksi=kasir&id=' + encodeURIComponent(id)
  const [isi, setIsi] = useState<Ringkasan>()
  const [pesan, setPesan] = useState('')
  const [sibuk, setSibuk] = useState(false)
  const buka = useNavigate()
  useEffect(() => {
    const controller = new AbortController()
    fetch(url, { cache: 'no-store', signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]) })
      .then(async res => {
        const data = await res.json()
        if (!res.ok || data.idAkun !== akun || !Array.isArray(data.cerita)) throw new Error()
        if (!controller.signal.aborted) setIsi(data)
      }).catch(() => {
        if (!controller.signal.aborted) setPesan('Pesanan tidak tersedia. Cek akun dan koneksi Anda.')
      })
    return () => controller.abort()
  }, [akun, url])

  async function selesaikan(lunas: boolean) {
    setSibuk(true)
    try {
      const res = await fetch(url + (lunas ? '&lunas=1' : ''), {
        method: 'POST', headers: { 'X-Simulasi': '1', 'Content-Type': 'application/json' },
        body: JSON.stringify({ idAkun: akun }), signal: AbortSignal.timeout(12000),
      })
      if (res.status !== 204) throw new Error()
      if (lunas) cobaLagi()
      buka(lunas && isi?.audio ? '/orang-tua?bagian=nama#atur-nama' : '/orang-tua/paket', { replace: true })
    } catch {
      setPesan('Cek koneksi dan muat ulang untuk melihat pesanan.')
      setSibuk(false)
    }
  }

  return <div className="kartu space-y-3 p-5">
    {pesan && <p role="alert">{pesan}</p>}
    {!isi && !pesan && <p role="status">Memeriksa pesanan…</p>}
    {isi && <>
      <h2>Pesanan {id}</h2>
      <p>{semuaCerita.filter(c => isi.cerita.includes(c.nomor)).map(c => c.judul).join(', ')}</p>
      {isi.audio && <p>Kustom nama untuk 1 nama lengkap dan 1 nama panggilan. Setelah pembayaran, isi keduanya di Atur Nama Sapaan.</p>}
      <p className="total">{isi.cerita.length ? isi.bulan + ' bulan untuk cerita' : 'Total'} <strong>{rupiah(isi.total)}</strong></p>
      <div className="flex flex-wrap gap-4">
        <button className="tombol" disabled={sibuk} onClick={() => selesaikan(true)}>Simulasikan pembayaran berhasil</button>
        <button className="tombol polos" disabled={sibuk} onClick={() => selesaikan(false)}>Batalkan pesanan uji</button>
      </div>
    </>}
  </div>
}
