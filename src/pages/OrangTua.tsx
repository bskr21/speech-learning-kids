import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Akun from '../components/Akun'
import Masukan from '../components/Masukan'
import { semuaCerita, type Cerita } from '../data/cerita'
import { useAkses } from '../lib/AksesProvider'
import { aksesCerita } from '../lib/akses'
import { ruteLanjut } from '../lib/progres'
import { namaLokal } from '../lib/nama'
import './orang-tua.css'

const menu = [
  ['paket', 'Buka cerita', 'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14'],
  ['nama', 'Atur nama', 'M3 21l5-1L21 7l-4-4L4 16z M14 6l4 4'],
  ['pembelian', 'Pembelian saya', 'M5 2h14v20l-4-2-3 2-3-2-4 2z M9 8h6M9 13h4'],
  ['masukan', 'Beri masukan', 'M3 4h18v13H10l-5 4v-4H3z M8 9h8M8 13h4'],
]

function Konfirmasi() {
  const [dewasa, setDewasa] = useState(false)
  return <div className="mt-2">
    <label className="flex min-h-11 cursor-pointer items-center gap-3 font-bold">
      <input type="checkbox" className="size-5 shrink-0 accent-tinta" checked={dewasa} onChange={e => setDewasa(e.target.checked)} />
      Saya orang tua atau wali.
    </label>
    {dewasa && <p role="status">Konfirmasi diterima. Pembayaran belum dibuka. Tidak ada tagihan.</p>}
  </div>
}

function Rincian({ bagian, cerita }: { bagian: string, cerita?: Cerita }) {
  const { akses } = useAkses()
  const milik = semuaCerita.filter(c => aksesCerita(c, akses) === 'dimiliki')
  const paket = semuaCerita.filter(c => aksesCerita(c, akses) !== 'gratis')
  const akun = akses.status === 'siap' && akses.email
  if (akses.status === 'memuat') return <p>Memeriksa hak akses…</p>
  if (akses.status !== 'siap') return <p>Hak akses belum dapat diperiksa.</p>
  const nama = namaLokal(akses)
  if (bagian === 'nama') return <>
    <p>{akses.hakNama === 'aktif'
      ? nama ? <>Sapaan saat bermain <strong>“Hai, {nama}!”</strong></> : 'Hak nama aktif. Sapaan masih umum.'
      : 'Contoh sapaan di layar dengan paket nama “Hai, Awan!”'}</p>
    <p>Nama panggilan hanya tersimpan di peramban ini. Fitur untuk mengubah nama belum tersedia.</p>
  </>
  if (bagian === 'pembelian') return <>
    <p>{!akun ? 'Masuk dengan akun Google yang dipakai saat membeli.'
      : milik.length ? 'Cerita aktif di akun ini' : 'Belum ada cerita berbayar yang aktif. Periksa akun Anda.'}</p>
    {milik.map(c => <Link className="block py-2 font-bold underline" key={c.nomor} to={ruteLanjut(c)}>{c.judul}</Link>)}
    {akun && <p>Nama di layar {akses.hakNama === 'aktif' ? 'aktif' : 'tidak aktif'}. Riwayat pembayaran belum tersedia.</p>}
    <p>Bintang dan nama tidak ikut pindah ke perangkat baru.</p>
    <Link className="inline-flex min-h-11 items-center font-bold underline" to="/">Ke rak cerita</Link>
  </>
  const hak = cerita && aksesCerita(cerita, akses)
  return <>
    {cerita && <p><strong>{cerita.judul}</strong>{' '}
      {hak === 'kedaluwarsa' ? 'sudah berakhir.' : hak === 'terkunci' ? 'masih terkunci.' :
        <Link className="underline" to={ruteLanjut(cerita)}>Main sekarang</Link>}</p>}
    <p>Paket keluarga berisi {paket.length} cerita dengan panduan teks.</p>
    <ul className="list-disc pl-5">{paket.map(c => <li key={c.nomor}>{c.judul}
      {aksesCerita(c, akses) === 'dimiliki' ? ' · Aktif' : aksesCerita(c, akses) === 'kedaluwarsa' && ' · Berakhir'}</li>)}</ul>
    {milik.length < paket.length && (akun ? <Konfirmasi key={akses.idAkun} /> :
      <p>Orang tua perlu masuk dan memberikan konfirmasi sebelum membeli. Pembayaran belum dibuka.</p>)}
  </>
}

function Pilihan({ cerita }: { cerita?: Cerita }) {
  const [params, setParams] = useSearchParams()
  const aktif = params.get('bagian') ?? (params.has('pulihkan') ? 'pembelian' : cerita ? 'paket' : '')
  return <section className="pilihan-keluarga" aria-label="Pilihan keluarga">
    {menu.map(([id, label, path]) => {
      const buka = aktif === id
      const ikon = <svg aria-hidden="true" viewBox="0 0 24 24"><path d={path} /></svg>
      if (id === 'masukan') return <a className="baris" href="#masukan" key={id} onClick={event => {
        event.preventDefault()
        document.getElementById(id)?.focus()
      }}>{ikon}{label}<span aria-hidden="true">↓</span></a>
      return <div key={id}>
        <button className="baris" aria-expanded={buka} aria-controls={id} onClick={() => {
          const baru = new URLSearchParams(params)
          baru.set('bagian', buka ? '' : id)
          setParams(baru, { replace: true, preventScrollReset: true })
        }}>{ikon}{label}<span aria-hidden="true">{buka ? '−' : '+'}</span></button>
        <div id={id} className="space-y-2 px-2 pb-4" hidden={!buka}>
          {buka && <Rincian bagian={id} cerita={cerita} />}
        </div>
      </div>
    })}
  </section>
}

const faq = [
  ['Pembelian belum muncul?', 'Coba Ganti akun, lalu pilih akun Google yang dipakai saat membeli. Periksa kembali Pembelian saya.'],
  ['Untuk usia berapa?', 'Dirancang untuk anak usia 3–8 tahun. Kata dipilih dari yang pendek dan sehari-hari.'],
  ['Apakah ini terapi wicara?', 'Bukan. Ini game belajar yang menyenangkan. Jika Anda khawatir dengan perkembangan bicara anak, hubungi terapis wicara atau dokter anak.'],
  ['Bagaimana kalau anak kesulitan?', 'Pilih Petunjuk untuk menyorot satu huruf. Salah ketik tidak mengurangi progres.'],
  ['Mengapa ada pilihan HURUF KAPITAL?', 'Sebagian anak yang baru belajar membaca lebih mudah mengenali huruf kapital. Anda bisa mengubahnya di Pengaturan.'],
  ['Apakah suara anak direkam?', 'Tidak. Anak cukup mengetik di layar atau pada papan ketik fisik.'],
]

export default function OrangTua() {
  const { akses } = useAkses()
  const [params] = useSearchParams()
  const cerita = semuaCerita.find(c => String(c.nomor) === params.get('cerita'))
  return <div className="orang-tua">
    <title>Untuk orang tua · Petualangan Kata</title>
    <div className="mb-4 flex flex-wrap items-center justify-between">
      <h1>Untuk orang tua</h1>
      <Link to="/" className="inline-flex min-h-11 items-center font-bold underline">← Kembali ke rak</Link>
    </div>
    <div className="kartu buku-keluarga">
      <Akun key={akses.status === 'siap' ? akses.idAkun : akses.status} />
      <Pilihan cerita={cerita} />
    </div>
    <div className="mt-7 grid items-start gap-6 md:grid-cols-[3fr_2fr]">
      <Masukan awal={cerita?.nomor} />
      <section aria-labelledby="bantuan" className="py-3">
        <h2 id="bantuan">Bantuan orang tua</h2>
        <p className="mb-4">Pilih cerita bersama, putar layar mendatar, lalu ajak anak mencari huruf satu per satu. Pilih misi dari peta untuk mengulang latihan.</p>
        {faq.map(([q, a]) => <details key={q} className="border-t border-tinta/30 py-1">
          <summary className="min-h-11 cursor-pointer py-3 font-extrabold">{q}</summary>
          <p className="pb-3">{a}</p>
        </details>)}
        <p className="mt-4">Masih perlu bantuan? Pilih <strong>Masalah teknis</strong> di formulir masukan.</p>
      </section>
    </div>
  </div>
}
