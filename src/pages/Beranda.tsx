import { Link } from 'react-router-dom'
import { BerburuKue, Bintang, Layang, Paus } from '../components/Sampul'
import { judulCerita } from '../data/cerita'
import { aksi } from '../data/aksi'
import { bacaProgres, progresCerita } from '../lib/progres'
import './beranda.css'

const cerita = [
  { judul: judulCerita, langit: '#56c9fa', dasar: '#115a52', Gambar: BerburuKue },
  { judul: 'Layangan Merah', langit: '#ff9873', dasar: '#802f53', Gambar: Layang },
  { judul: 'Paus Kecil', langit: '#57dcd9', dasar: '#164981', Gambar: Paus },
  { judul: 'Bintang Jatuh', langit: '#45358d', dasar: '#36245e', Gambar: Bintang },
]

export default function Beranda() {
  const { jumlah, berikut } = progresCerita(bacaProgres())
  const lanjut = jumlah > 0 && berikut
  return (
    <section className="bioskop">
      <title>Pilih cerita · Petualangan Kata</title>
      <h1>Pilih cerita, Ken!</h1>
      <ul className="film">
        {cerita.map(({ judul, langit, dasar, Gambar }, i) => (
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
            {i === 0 ? (
              <Link to={lanjut ? '/main#' + lanjut.kata : '/main#ketik'} className="main-cerita">
                <span aria-hidden="true">▶</span>
                {!berikut ? 'Main lagi' : lanjut ? 'Lanjut' : 'Main'}
                <span className="sr-only"> {judul}</span>
                <span className="jumlah">{jumlah}/{aksi.length} aksi</span>
              </Link>
            ) : <p>Segera hadir</p>}
          </li>
        ))}
      </ul>
      <p className="cara">Ketuk {judulCerita}, lalu mainkan dengan layar mendatar.</p>
    </section>
  )
}
