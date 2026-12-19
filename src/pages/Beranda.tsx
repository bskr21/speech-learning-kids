import { SampulNaga } from '../components/Naga'
import { SampulKereta } from '../components/Kereta'
import { SampulKonser } from '../components/Konser'
import { Link } from 'react-router-dom'
import { BerburuKue, Bintang, Layang, Paus } from '../components/Sampul'
import { batuTidur, layangan, paus, bintang, kereta, konser, surat, punyaRekaman, type Cerita } from '../data/cerita'
import { bacaProgres, progresCerita } from '../lib/progres'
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
  const suara = cerita.aksi.every(punyaRekaman)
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

function Mainkan({ cerita }: { cerita: Cerita }) {
  const { jumlah, berikut } = progresCerita(bacaProgres(cerita), cerita)
  const lanjut = jumlah > 0 && berikut
  return (
    <Link to={cerita.rute + '#' + (lanjut ? lanjut.kata : 'ketik')} className={berikut ? 'main-cerita' : 'main-cerita tamat'}
      aria-describedby={`panduan-${cerita.nomor}`}>
      <span aria-hidden="true">▶</span>
      {!berikut ? 'Main lagi' : lanjut ? 'Lanjut' : 'Main'}
      <span className="sr-only"> {cerita.judul}</span>
      <span className="jumlah">{jumlah}/{cerita.aksi.length} aksi</span>
    </Link>
  )
}

export default function Beranda() {
  return (
    <section className="bioskop">
      <title>Pilih cerita · Petualangan Kata</title>
      <h1>Pilih cerita, Ken!</h1>
      <ul className="film">
        {cerita.map(({ main, langit, dasar, Gambar }, i) => (
          <li key={main.rute} style={{ background: dasar }}>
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
            <span className="nomor">Cerita {main.nomor}</span>
            <h2 className={main.judul.length > 14 ? 'judul-panjang' : undefined}>{main.judul}</h2>
            <Panduan cerita={main} />
            <Mainkan cerita={main} />
          </li>
        ))}
      </ul>
      <p className="cara">Ketuk gambar cerita, lalu mainkan dengan layar mendatar.</p>
    </section>
  )
}
