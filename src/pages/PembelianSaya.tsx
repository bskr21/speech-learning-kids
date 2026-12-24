import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Akun from '../components/Akun'
import { Pembelian } from '../components/CeritaOrangTua'
import { Bantuan as MintaBantuan, Kembali, label } from '../components/Navigasi'
import { semuaCerita } from '../data/cerita'
import { useAkses } from '../lib/AksesProvider'
import type { Akses } from '../lib/akses'
import { simulasi, tersedia } from '../lib/layanan'
import { muatPembelian, tanggal, type Transaksi } from '../lib/pembelian'
import { rupiah } from '../lib/penawaran'
import { namaStatus, rutePesanan } from '../lib/statusPesanan'
import './orang-tua.css'

const sapaan = {
  baru: 'Siap diatur', diproses: 'Sedang dibuat', siap: 'Siap digunakan', gagal: 'Perlu dicoba lagi',
}

export function Bukti({ item }: { item: Transaksi }) {
  const [params] = useSearchParams()
  const buka = params.get('bukti') === item.id
  const ringkasan = useRef<HTMLElement>(null)
  useEffect(() => {
    if (buka && ringkasan.current) {
      ringkasan.current.focus({ preventScroll: true })
      ringkasan.current.scrollIntoView({ block: 'center' })
    }
  }, [buka])
  const judul = semuaCerita.filter(c => item.cerita.includes(c.nomor)).map(c => c.judul)
  if (item.audio) judul.push('Kustom nama sapaan')
  return <details open={buka} className="border-t border-dashed border-tinta/40">
    <summary ref={ringkasan} className="cursor-pointer py-3">
      <strong>{tanggal(item.dibuat)} · {namaStatus[item.status]}</strong>
      <p className="mt-1">{judul.join(', ')}</p>
      <div className="mt-2 flex flex-wrap justify-between gap-x-4 font-extrabold">
        <span>{rupiah(item.total)}</span>
        <span className="underline">{item.dibayar ? 'Bukti pembayaran' : 'Rincian pesanan'}</span>
      </div>
    </summary>
    <div className="mb-4 space-y-1 rounded-xl bg-white p-4">
      {simulasi && <strong>Simulasi tanpa tagihan</strong>}
      <p>Nomor pesanan <strong className="wrap-anywhere">{item.id}</strong></p>
      {item.dibayar && <p>Dibayar {tanggal(item.dibayar)} · {rupiah(item.total)}</p>}
      {item.hingga && <p>Masa main sampai {tanggal(item.hingga)}</p>}
      {item.status === 'dikembalikan' && <p>Dana dikembalikan. Pesanan ini tidak lagi memberi akses.</p>}
      {item.status === 'menunggu' && <p>Sudah membayar? Cek status dulu agar tidak membayar dua kali.</p>}
      <Link className="inline-block py-3 font-extrabold underline" to={rutePesanan + item.id}>Cek status</Link>
    </div>
  </details>
}

type Pemilik = Extract<Akses, { status: 'siap' }>

function Nama({ akses }: { akses: Pemilik }) {
  return <section className="mt-4 border-t border-dashed border-tinta/40 pt-4">
    <h2>Nama sapaan</h2>
    {akses.audio ? <p>Kustom nama · {akses.sapaan?.digunakan === false ? 'Dinonaktifkan sementara' : sapaan[akses.audio]}</p> : <p>Kustom nama belum aktif.</p>}
    <Link className="tombol my-3" to={akses.audio ? '/orang-tua?bagian=nama#atur-nama' : '/orang-tua/paket#audio'}>{label.nama}</Link>
    {akses.hakNama === 'kedaluwarsa' && <p>Masa aktif nama di layar sudah habis.</p>}
  </section>
}

function Bantuan() {
  return <section className="space-y-2">
    <h2>Pembelian belum muncul?</h2>
    <p>Pilih <strong>Ganti akun</strong> dan gunakan akun Google saat membeli. Jika sudah membayar, jangan bayar lagi.</p>
    <p>Masih belum muncul? Pilih <strong>Masalah teknis</strong> dan sertakan nomor pesanan jika ada. Jangan tulis data anak.</p>
    <MintaBantuan />
  </section>
}

function Isi({ akses, akun }: { akses: Pemilik, akun: string }) {
  const { cobaLagi, segarkan } = useAkses()
  const [hasil, setHasil] = useState<Transaksi[] | 'sesi' | 'gagal'>()

  const judul = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    judul.current?.focus({ preventScroll: true })
    judul.current?.scrollIntoView({ block: 'nearest' })
  }, [])

  const sesiBerubah = hasil === 'sesi'
  useEffect(() => {
    if (sesiBerubah) return
    const controller = new AbortController()
    const { signal } = controller
    muatPembelian(akun, signal).then(data => {
      if (signal.aborted) return
      setHasil(data)
      if (data === 'sesi') segarkan()
    }, () => { if (!signal.aborted) setHasil('gagal') })
    return () => controller.abort()
  }, [akun, akses, segarkan, sesiBerubah])

  const riwayat = Array.isArray(hasil) ? hasil : undefined
  const milik = Object.values(akses.koleksi).includes('aktif')
  return <>
    <div className="kartu buku-keluarga">
      <Akun pembelian />
      <div className="min-w-0 p-5 sm:p-7">
        {sesiBerubah ? <p role="alert">Akun berubah. Periksa kembali akun Anda.</p> : <>
          <h2 tabIndex={-1} ref={judul}>{label.milik}</h2>
          <Pembelian akses={akses} transaksi={riwayat} />
          {milik && <Link className="inline-block py-3 font-extrabold underline" to="/?filter=milik">Lihat semua di Cerita saya</Link>}
          <Link className="block w-fit py-3 font-extrabold underline" to="/orang-tua?bagian=pilih">{label.pilih}</Link>
          {akses.pesananTerakhir && <Link className="inline-block py-3 font-extrabold underline" to={rutePesanan + akses.pesananTerakhir}>{label.status}</Link>}
          <Nama akses={akses} />
        </>}
      </div>
    </div>
    <p className="my-6"><strong>Pindah HP?</strong> Masuk dengan akun Google yang sama untuk membuka kembali pembelian. Bintang dan nama di layar hanya tersimpan di browser ini. Di HP baru, kumpulkan bintang dari awal dan isi lagi nama di layar.</p>
    <div className="grid items-start gap-6 md:grid-cols-[3fr_2fr]">
      <section className="kartu min-w-0 p-5 sm:p-7">
        <h2>Riwayat pembelian</h2>
        {!hasil && <p role="status">Memuat riwayat…</p>}
        {hasil === 'gagal' && <p role="alert">Riwayat belum bisa dimuat. Periksa koneksi internet Anda.</p>}
        {riwayat?.length === 0 && <p>Belum ada transaksi di akun ini.</p>}
        {riwayat?.map(item => <Bukti key={item.id} item={item} />)}
        {hasil && <button className="min-h-11 cursor-pointer font-extrabold underline" onClick={() => cobaLagi()}>
          {riwayat ? 'Perbarui pembelian' : 'Coba lagi'}
        </button>}
      </section>
      <Bantuan />
    </div>
  </>
}

export default function PembelianSaya() {
  const { akses, segarkan } = useAkses()
  // Dari halaman lain, tunggu sesi terbaru sebelum meminta riwayat milik akun.
  const [awal] = useState(akses)
  const periksa = akses === awal && akses.status === 'siap' && !!akses.idAkun
  useEffect(() => {
    if (periksa) segarkan()
  }, [periksa, segarkan])
  return <div className="orang-tua">
    <title>Pembelian saya · Petualangan Kata</title>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h1>{label.pembelian}</h1>
      <Kembali />
    </div>
    {periksa ? <p role="status">Memeriksa akun…</p> : akses.status === 'siap' && akses.idAkun
      ? <Isi key={akses.idAkun} akses={akses} akun={akses.idAkun} />
      : <div className="kartu buku-keluarga">
        <Akun pembelian />
        <div className="self-center p-6">
          {tersedia ? <>
            <h2>Buka lagi cerita Anda</h2>
            <p>Setelah masuk, pilih cerita untuk langsung bermain atau lihat bukti pembayaran di sini.</p>
            <MintaBantuan />
          </> : <>
            <h2>Riwayat pembelian</h2>
            <p>Riwayat dan pemulihan pembelian belum tersedia.</p>
            <Link className="tombol mt-4" to="/?filter=gratis">Main gratis</Link>
          </>}
        </div>
      </div>}
  </div>
}
