import { useEffect, useState } from 'react'
import { Bantuan, Kembali, label } from '../components/Navigasi'
import { Link, useParams } from 'react-router-dom'
import { Mainkan } from '../components/CeritaOrangTua'
import { namaStatus } from '../lib/statusPesanan'
import Akun from '../components/Akun'
import { Bubu } from '../components/Karakter'
import { cerita } from '../components/DaftarSampul'
import { useAkses } from '../lib/AksesProvider'
import { pilihanPesanan, simulasi, tersedia } from '../lib/layanan'
import { rupiah } from '../lib/penawaran'
import { bacaStatus, ruteKasir, type Pesanan } from '../lib/pesanan'
import './orang-tua.css'
import './paket.css'

const tampilan = {
  menunggu: ['Belum ada konfirmasi. Jika sudah membayar, jangan bayar lagi. Halaman ini akan mengecek otomatis.', '#fff0c0', 'M12 6v6l4 2'],
  berhasil: ['Pembayaran sudah dikonfirmasi. Gunakan akun Google yang sama saat berganti perangkat.', '#d9f4c6', 'M6 12l4 4 8-8'],
  gagal: ['Pesanan ini tidak membuka akses. Jika saldo sudah terpotong, hubungi bantuan sebelum membayar lagi.', '#ffdcd1', 'M8 8l8 8M8 16l8-8'],
  kedaluwarsa: ['Batas waktu pembayaran sudah lewat. Jangan gunakan lagi tautan pembayaran ini.', '#ffe1c2', 'M7 6h10L7 18h10z'],
  dikembalikan: ['Dana untuk pesanan ini sudah dikembalikan. Periksa rekening atau metode pembayaran yang Anda gunakan.', '#dae8ff', 'M10 7l-4 4 4 4M6 11h8q4 0 4 5'],
} as const

function Rincian({ isi }: { isi: Pesanan }) {
  const { akses } = useAkses()
  const [pesan, warna, ikon] = tampilan[isi.status]
  return <>
    <div className="flex items-center gap-3 p-5 sm:p-7" style={{ background: warna }}>
      <div>
        <h2 className="flex items-center gap-2">
          <svg className="size-8 shrink-0" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="11" fill="white" /><path d={ikon} />
          </svg>
          {namaStatus[isi.status]}
        </h2>
        <p>{pesan}</p>
      </div>
      <div className="hidden w-24 shrink-0 sm:block" aria-hidden="true"><Bubu /></div>
    </div>
    <div className="px-5 pt-5 sm:px-7">
      <p className="mb-3 flex flex-wrap justify-between gap-x-4">Nomor pesanan <strong className="wrap-anywhere">{isi.id}</strong></p>
      <ul className="space-y-2 font-extrabold">
        {cerita.filter(c => isi.cerita.includes(c.main.nomor)).map(({ main, Gambar, langit }) =>
          isi.status === 'berhasil' && akses.status === 'siap' && akses.koleksi[main.nomor] === 'aktif'
          ? <li key={main.nomor}><Mainkan cerita={main} akun={akses.idAkun} /></li>
          : <li className="flex items-center gap-3" key={main.nomor}>
            <svg className="w-14 shrink-0 rounded-xl" viewBox="0 0 260 210" style={{ background: langit }} aria-hidden="true"><Gambar /></svg>
            {main.judul} · {isi.bulan} bulan
          </li>)}
        {isi.audio && <li className="flex items-center gap-3">
          <span aria-hidden="true" className="grid h-11 w-14 shrink-0 place-items-center rounded-xl bg-[#eadbff] font-judul text-2xl">Aa</span>
          Kustom nama sapaan
        </li>}
      </ul>
      <p className="total">Total pesanan <strong>{rupiah(isi.total)}</strong></p>
    </div>
  </>
}

type Hasil = Pesanan | 'hilang' | 'sesi' | 'gangguan'

function Pemeriksaan({ akun, id }: { akun: string, id: string }) {
  const { akses, segarkan } = useAkses()
  const [hasil, setHasil] = useState<Hasil>()
  const [sibuk, setSibuk] = useState(true)
  const [putaran, setPutaran] = useState(0)

  useEffect(() => {
    let timer: number | undefined
    let permintaan: AbortController | undefined
    function hentikan() {
      window.clearTimeout(timer)
      permintaan?.abort()
    }
    async function cek() {
      hentikan()
      if (document.hidden) {
        setHasil(undefined)
        return
      }
      permintaan = new AbortController()
      const { signal } = permintaan
      setSibuk(true)
      const data = await bacaStatus(id, akun, signal).catch(() => 'gangguan' as const)
      if (signal.aborted) return
      setHasil(data)
      setSibuk(false)
      if (typeof data === 'object' && data.status === 'menunggu') {
        timer = window.setTimeout(cek, 5000)
      } else if (data !== 'gangguan') segarkan()
    }
    void cek()
    window.addEventListener('online', cek)
    window.addEventListener('focus', cek)
    document.addEventListener('visibilitychange', cek)
    window.addEventListener('pagehide', hentikan)
    window.addEventListener('pageshow', cek)
    return () => {
      hentikan()
      window.removeEventListener('online', cek)
      window.removeEventListener('focus', cek)
      document.removeEventListener('visibilitychange', cek)
      window.removeEventListener('pagehide', hentikan)
      window.removeEventListener('pageshow', cek)
    }
  }, [akun, id, putaran, segarkan])

  const isi = typeof hasil === 'object' ? hasil : undefined
  const lunas = isi?.status === 'berhasil'
  const adaNama = lunas && isi.audio && akses.status === 'siap' && akses.audio
  return <>
    <div role="status" aria-atomic="true">
      {isi ? <Rincian isi={isi} /> : <p className="p-5 font-bold">
        {hasil === 'hilang' ? 'Pesanan tidak tersedia. Pastikan Anda memakai akun yang digunakan saat membeli.'
          : hasil === 'sesi' ? 'Sesi habis. Masuk kembali untuk melihat pesanan.'
          : hasil === 'gangguan' ? 'Status belum bisa diperiksa. Cek koneksi internet dan coba lagi. Jangan bayar ulang.'
          : 'Memeriksa pesanan…'}
      </p>}
    </div>
    <div className="flex flex-wrap justify-center gap-4 p-5 pb-7">
      {adaNama && <Link className="tombol" to="/orang-tua?bagian=nama#atur-nama">{label.nama}</Link>}
      {lunas && <Link className="tombol polos" to={'/orang-tua/pembelian?bukti=' + id}>Bukti pembayaran</Link>}
      {isi && (isi.status === 'gagal' || isi.status === 'kedaluwarsa') &&
        <Link className="tombol polos" to={pilihanPesanan(isi)}>{label.pilih}</Link>}
      {isi?.bisaLanjut && <Link className="tombol polos" to={ruteKasir + id}>Buka kasir uji</Link>}
      <button className={'tombol ' + (lunas ? 'polos' : '')} aria-disabled={sibuk}
        onClick={() => { if (!sibuk) setPutaran(n => n + 1) }}>
        {sibuk ? 'Memeriksa…' : 'Cek status'}
      </button>
    </div>
    {(hasil === 'hilang' || hasil === 'sesi') && <Akun untukBeli pesanan={id} />}
  </>
}

export default function StatusPesanan() {
  const { id = '' } = useParams()
  const { akses } = useAkses()
  const akun = akses.status === 'siap' ? akses.idAkun : undefined
  return <div className="orang-tua mx-auto max-w-xl">
    <title>Status pesanan · Petualangan Kata</title>
    <h1 className="text-center">Status pesanan</h1>
    {simulasi && <p className="mt-1 text-center font-bold">Simulasi tanpa tagihan</p>}
    <div className="kartu mt-5 overflow-clip">
      {tersedia && akun ? <Pemeriksaan key={akun + ':' + id} akun={akun} id={id} />
        : <Akun untukBeli pesanan={id} />}
    </div>
    <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
      <Kembali />
      {akun && <Link className="py-3 font-extrabold underline" to="/orang-tua/pembelian">{label.pembelian}</Link>}
      <Bantuan />
    </div>
  </div>
}
