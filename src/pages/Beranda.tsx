import { cerita } from '../components/DaftarSampul'
import { punyaNaskahSuara, type Cerita } from '../data/cerita'
import { tersedia } from '../lib/layanan'
import { keluarga } from '../simulasi/keluarga'
import { rekaman } from '../lib/audio'
import { useRef } from 'react'
import { aksesCerita, infoCerita, type Akses } from '../lib/akses'
import { useAkses } from '../lib/AksesProvider'
import { label } from '../components/Navigasi'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { labelMain, progresLokal, ruteLanjut } from '../lib/progres'
import './beranda.css'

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

function Mainkan({ cerita, hak, akun }: { cerita: Cerita, hak: Status, akun?: string }) {
  const { jumlah, berikut } = progresLokal(cerita, akun)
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
        {terkunci ? 'Terkunci' : labelMain({ jumlah, berikut })}
        <span className="sr-only"> {cerita.judul}{terkunci ? ', info untuk orang tua' : ''}</span>
      </span>
      <span className="jumlah"><span aria-hidden="true">★</span> {jumlah}/{cerita.aksi.length} misi</span>
    </Link>
  )
}

export default function Beranda() {
  return <Rak {...useAkses()} />
}

const pilihan = [['semua', 'Semua'], ['gratis', 'Main gratis'], ['milik', label.milik]] as const

export function Rak({ akses, cobaLagi }: { akses: Akses, cobaLagi: () => void }) {
  const { state } = useLocation()
  const [params, setParams] = useSearchParams()
  const nilai = params.get('filter') ?? (state?.milik ? 'milik' : 'semua')
  const filter = pilihan.find(([id]) => id === nilai)?.[0] ?? 'semua'
  const pilihanAktif = useRef<HTMLButtonElement>(null)
  const semua = cerita.map(item => ({ ...item, hak: aksesCerita(item.main, akses) } as const))
  const daftar = semua.filter(({ hak }) =>
    filter === 'semua' || (filter === 'gratis' ? hak === 'gratis' : hak === 'dimiliki'))
  const habis = semua.some(({ hak }) => hak === 'kedaluwarsa')
  return (
    <section className="bioskop">
      <title>Daftar cerita · Petualangan Kata</title>
      <h1>{keluarga ? `Pilih cerita, ${keluarga.panggilan}!` : label.daftar}</h1>
      <div role="group" aria-label="Tampilkan cerita" className="pilihan-rak">
        {pilihan.map(([id, nama]) => (
          <button key={nama} ref={filter === id ? pilihanAktif : null}
            aria-pressed={filter === id} onClick={() => setParams(id === 'semua' ? {} : { filter: id }, { replace: true })}>{nama}</button>
        ))}
      </div>
      <div role="status" className="kabar-rak">
        {akses.status === 'memuat' ? 'Sebentar, kami sedang mengecek ceritamu…'
          : akses.status === 'gagal' ? 'Cerita yang dibeli belum muncul. Kamu tetap bisa main gratis.'
          : habis && filter !== 'gratis' ? 'Masa main beberapa cerita sudah habis. Bintangmu tetap tersimpan di sini.'
          : !daftar.length ? akses.status === 'siap' && akses.idAkun ? 'Belum ada cerita aktif di akun ini. Yuk, main gratis!'
            : tersedia ? 'Masuk dengan akun Google yang dipakai saat membeli untuk melihat Cerita saya.'
            : 'Belum ada cerita milikmu di sini. Pilih Main gratis untuk bermain!'
          : <span className="sr-only">{daftar.length} cerita ditampilkan.</span>}
      </div>
      {akses.status === 'gagal' && <button className="tombol mb-5" onClick={() => {
        pilihanAktif.current?.focus()
        cobaLagi()
      }}>Coba lagi</button>}
      {!!daftar.length && <ul className="film">
        {daftar.map(item => <Sampul akun={akses.status === 'siap' ? akses.idAkun : undefined} key={item.main.nomor} {...item} />)}
      </ul>}
      {!!daftar.length && <p className="cara">Pilih gambar cerita untuk bermain. Kalau pakai HP, putar ke samping, ya!</p>}
      <div className="bantuan-rak">
        <Link to="/orang-tua">{label.orangTua}</Link>
        {!keluarga && <Link to="/orang-tua/pembelian">{tersedia && 'Sudah pernah beli? '}<strong>{!tersedia || (akses.status === 'siap' && akses.idAkun) ? label.pembelian : 'Masuk dengan Google'}</strong></Link>}
      </div>
      {import.meta.env.MODE === 'simulasi' && <p className="text-sm font-bold">Versi uji · Tanpa pembayaran</p>}
    </section>
  )
}

function Sampul({ main, langit, dasar, Gambar, hak, akun }: typeof cerita[number] & { hak: Status, akun?: string }) {
  const i = main.nomor
  return (
    <li style={{ background: dasar }}>
      <svg viewBox="0 0 260 280" aria-hidden="true">
        <defs>
          <linearGradient id={`langit${i}`} x2="0" y2="1">
            <stop stopColor={langit} />
            <stop offset="1" stopColor={main.nomor === 4 ? '#c681da' : '#fff6c8'} />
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
      <Mainkan cerita={main} hak={hak} akun={akun} />
    </li>
  )
}
