import { keluarga } from '../simulasi/keluarga'
import { rekaman } from '../lib/audio'
import { SampulNaga } from '../components/Naga'
import { SampulKereta } from '../components/Kereta'
import { SampulKonser } from '../components/Konser'
import { useRef, useState } from 'react'
import { aksesCerita, infoCerita, type Akses } from '../lib/akses'
import { useAkses } from '../lib/AksesProvider'
import { Link } from 'react-router-dom'
import { BerburuKue, Bintang, Layang, Paus } from '../components/Sampul'
import { batuTidur, layangan, paus, bintang, kereta, konser, surat, punyaNaskahSuara, type Cerita } from '../data/cerita'
import { bacaProgres, progresCerita, ruteLanjut } from '../lib/progres'
import './beranda.css'

const cerita = [
  { main: batuTidur, langit: '#56c9fa', dasar: '#115a52', Gambar: BerburuKue },
  { main: layangan, langit: '#ff9873', dasar: '#802f53', Gambar: Layang },
  { main: paus, langit: '#57dcd9', dasar: '#164981', Gambar: Paus },
  { main: bintang, langit: '#292361', dasar: '#36245e', Gambar: Bintang },
  { main: kereta, langit: '#ffbd78', dasar: '#912e42', Gambar: SampulKereta },
  { main: konser, langit: '#65d4ed', dasar: '#09535b', Gambar: SampulKonser },
  { main: surat, langit: '#d996ff', dasar: '#573075', Gambar: SampulNaga },
]

function Panduan({ cerita }: { cerita: Cerita }) {
  const suara = rekaman && cerita.aksi.every(punyaNaskahSuara)
  return (
    <span className="panduan-cerita" id={`panduan-${cerita.nomor}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {suara ? <path d="M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14" />
          : <path d="M3 4h18v13H10l-5 4v-4H3z M7 9h10 M7 13h6" />}
      </svg>
      {suara ? 'Panduan suara' : 'Panduan teks'}
    </span>
  )
}

type Status = ReturnType<typeof aksesCerita>

function Mainkan({ cerita, hak }: { cerita: Cerita, hak: Status }) {
  const { jumlah, berikut } = progresCerita(bacaProgres(cerita), cerita)
  const lanjut = jumlah > 0 && berikut
  const terkunci = hak === 'terkunci' || hak === 'kedaluwarsa'
  const tujuan = terkunci ? infoCerita(cerita) : ruteLanjut(cerita, { jumlah, berikut })
  return (
    <Link to={tujuan} className={terkunci ? 'main-cerita terkunci' : 'main-cerita'}
      aria-describedby={`panduan-${cerita.nomor} akses-${cerita.nomor}`}>
      <span className="aksi-rak">
        {terkunci ? (
          <svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <rect x="4" y="10" width="16" height="12" rx="3" /><path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v4" />
          </svg>
        ) : <span aria-hidden="true">▶</span>}
        {terkunci ? 'Terkunci' : !berikut ? 'Main lagi' : lanjut ? 'Lanjut' : 'Main'}
        <span className="sr-only"> {cerita.judul}{terkunci ? ', info untuk orang tua' : ''}</span>
      </span>
      <span className="jumlah"><span aria-hidden="true">★</span> {jumlah}/{cerita.aksi.length} misi</span>
    </Link>
  )
}

export default function Beranda() {
  return <Rak {...useAkses()} />
}

const pilihan = ['Semua', 'Main gratis', 'Cerita saya'] as const

export function Rak({ akses, cobaLagi }: { akses: Akses, cobaLagi: () => void }) {
  const [filter, setFilter] = useState<typeof pilihan[number]>('Semua')
  const pilihanAktif = useRef<HTMLButtonElement>(null)
  const semua = cerita.map(item => ({ ...item, hak: aksesCerita(item.main, akses) } as const))
  const daftar = semua.filter(({ hak }) =>
    filter === 'Semua' || (filter === 'Main gratis' ? hak === 'gratis' : hak === 'dimiliki'))
  const habis = semua.some(({ hak }) => hak === 'kedaluwarsa')
  return (
    <section className="bioskop">
      <title>Pilih cerita · Petualangan Kata</title>
      <h1>{keluarga ? `Pilih cerita, ${keluarga.panggilan}!` : 'Pilih cerita'}</h1>
      <div role="group" aria-label="Tampilkan cerita" className="pilihan-rak">
        {pilihan.map(nama => (
          <button key={nama} ref={filter === nama ? pilihanAktif : null}
            aria-pressed={filter === nama} onClick={() => setFilter(nama)}>{nama}</button>
        ))}
      </div>
      <div role="status" className="kabar-rak">
        {akses.status === 'memuat' ? 'Sebentar, kami sedang mengecek ceritamu…'
          : akses.status === 'gagal' ? 'Cerita yang dibeli belum muncul. Kamu tetap bisa main gratis.'
          : habis && filter !== 'Main gratis' ? 'Masa main beberapa cerita sudah habis. Bintangmu tetap tersimpan di sini.'
          : !daftar.length ? 'Belum ada cerita yang dibeli di sini. Yuk, main gratis!'
          : <span className="sr-only">{daftar.length} cerita ditampilkan.</span>}
      </div>
      {akses.status === 'gagal' && <button className="tombol mb-5" onClick={() => {
        pilihanAktif.current?.focus()
        cobaLagi()
      }}>Coba lagi</button>}
      {!!daftar.length && <ul className="film">
        {daftar.map(item => <Sampul key={item.main.nomor} {...item} />)}
      </ul>}
      {!!daftar.length && <p className="cara">Pilih gambar cerita untuk bermain. Kalau pakai HP, putar ke samping, ya!</p>}
      <div className="bantuan-rak">
        <Link to="/orang-tua">Untuk orang tua</Link>
        <Link to="/orang-tua?pulihkan">Sudah pernah beli? <strong>Lihat cerita yang dibeli</strong></Link>
      </div>
      {import.meta.env.MODE === 'simulasi' && <p className="text-sm font-bold">Versi uji · Tanpa pembayaran</p>}
    </section>
  )
}

function Sampul({ main, langit, dasar, Gambar, hak }: typeof cerita[number] & { hak: Status }) {
  const i = main.nomor
  return (
    <li style={{ background: dasar }}>
      <svg viewBox="0 0 260 280" aria-hidden="true">
        <defs>
          <linearGradient id={`langit${i}`} x2="0" y2="1">
            <stop stopColor={langit} />
            <stop offset="1" stopColor={main === bintang ? '#c681da' : '#fff6c8'} />
          </linearGradient>
          <linearGradient id={`kabut${i}`} x2="0" y2="1">
            <stop stopColor={dasar} stopOpacity="0" />
            <stop offset="1" stopColor={dasar} />
          </linearGradient>
        </defs>
        <rect width="260" height="280" fill={`url(#langit${i})`} />
        <Gambar />
        <rect y="274" width="260" height="6" fill={dasar} />
        <rect y="185" width="260" height="90" fill={`url(#kabut${i})`} />
      </svg>
      <span id={`akses-${i}`} className={`nomor ${hak}`}>
        <span className="sr-only">Cerita </span>{i}
        {hak === 'gratis' ? ' · Gratis' : hak === 'dimiliki' ? ' · Milikmu' : hak === 'kedaluwarsa' ? ' · Berakhir' : ''}
      </span>
      <h2 className={main.judul.length > 14 ? 'judul-panjang' : undefined}>{main.judul}</h2>
      <Panduan cerita={main} />
      <Mainkan cerita={main} hak={hak} />
    </li>
  )
}
