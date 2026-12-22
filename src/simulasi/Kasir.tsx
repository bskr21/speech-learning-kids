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

  async function batal() {
    setSibuk(true)
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'X-Simulasi': '1' }, signal: AbortSignal.timeout(12000) })
      if (res.status !== 204) throw new Error()
      buka('/orang-tua/paket', { replace: true })
    } catch {
      setPesan('Pesanan belum dibatalkan. Coba lagi.')
      setSibuk(false)
    }
  }

  return <div className="kartu space-y-3 p-5">
    {pesan && <p role="alert">{pesan}</p>}
    {!isi && !pesan && <p role="status">Memeriksa pesanan…</p>}
    {isi && <>
      <h2>Pesanan {id}</h2>
      <p>{semuaCerita.filter(c => isi.cerita.includes(c.nomor)).map(c => c.judul).join(', ')}</p>
      {isi.termasukNama && <p>Termasuk nama panggilan di layar.</p>}
      <p className="total">{isi.bulan} bulan <strong>{rupiah(isi.total)}</strong></p>
      <button className="tombol polos" disabled={sibuk} onClick={batal}>Batalkan pesanan uji</button>
    </>}
  </div>
}
