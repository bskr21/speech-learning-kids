import { Link } from 'react-router-dom'
import { BerburuKue, Bintang, Layang, Paus } from '../components/Sampul'
import { batuTidur, layangan, paus, type Cerita } from '../data/cerita'
import { bacaProgres, progresCerita } from '../lib/progres'
import './beranda.css'

const cerita = [
  { judul: batuTidur.judul, main: batuTidur, langit: '#56c9fa', dasar: '#115a52', Gambar: BerburuKue },
  { judul: layangan.judul, main: layangan, langit: '#ff9873', dasar: '#802f53', Gambar: Layang },
  { judul: paus.judul, main: paus, langit: '#57dcd9', dasar: '#164981', Gambar: Paus },
  { judul: 'Bintang Jatuh', langit: '#45358d', dasar: '#36245e', Gambar: Bintang },
]

function Mainkan({ cerita }: { cerita: Cerita }) {
  const { jumlah, berikut } = progresCerita(bacaProgres(cerita), cerita)
  const lanjut = jumlah > 0 && berikut
  return (
    <Link to={cerita.rute + '#' + (lanjut ? lanjut.kata : 'ketik')} className="main-cerita">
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
        {cerita.map(({ judul, main, langit, dasar, Gambar }, i) => (
          <li key={judul} style={{ background: dasar }}>
            <svg viewBox="0 0 260 280" aria-hidden="true">
              <defs>
                <linearGradient id={`langit${i}`} x2="0" y2="1">
                  <stop stopColor={langit} />
                  <stop offset="1" stopColor={i === 3 ? '#fa94c4' : '#fff6c8'} />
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
            <span className="nomor">Cerita {i + 1}</span>
            <h2>{judul}</h2>
            {main ? <Mainkan cerita={main} /> : <p>Segera hadir</p>}
          </li>
        ))}
      </ul>
      <p className="cara">Ketuk gambar cerita, lalu mainkan dengan layar mendatar.</p>
    </section>
  )
}
