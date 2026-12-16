import { Link } from 'react-router-dom'
import { Panggung } from '../components/Panggung'
import { Bubu, Kiko } from '../components/Karakter'

const langkah = [
  { n: 1, judul: 'Temukan rintangan', teks: 'Ada kue stroberi di puncak bukit! Bantu Kiko dan Bubu membuka jalan.', ikon: '👀' },
  { n: 2, judul: 'Ketik hurufnya', teks: 'Ketik satu per satu. Kalau sulit menemukan huruf, tekan Petunjuk.', ikon: '⌨️' },
  { n: 3, judul: 'Raih bintang', teks: 'Selesaikan rintangan untuk meraih bintang dan melanjutkan perjalanan.', ikon: '⭐' },
]

export default function Beranda() {
  return (
    <>
      <title>Petualangan Kata: belajar mengetik untuk anak</title>
      <section className="grid items-center gap-6 py-6 md:grid-cols-2 md:py-12">
        <div className="muncul">
          <h1 className="font-judul text-4xl font-extrabold leading-tight sm:text-5xl">
            Ayo mengetik bersama <span className="text-koral-tua">Kiko</span> dan <span className="text-daun-tua">Bubu</span>!
          </h1>
          <p className="mt-4 text-xl">
            Dorong batu tidur, lompati balok, lalu bangun jembatan. Putar layar ke posisi mendatar dan ketik hurufnya satu per satu!
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/main#ketik" className="tombol text-2xl">▶ Main</Link>
            <Link to="/orang-tua" className="tombol polos">Untuk orang tua</Link>
          </div>
        </div>
        <div className="kartu sampul"><Panggung level={3} pesta senang /></div>
      </section>

      <section aria-labelledby="cara" className="py-6">
        <h2 id="cara" className="font-judul text-3xl font-extrabold">Cara bermain</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {langkah.map((l) => (
            <li key={l.n} className="kartu p-5">
              <div className="text-4xl" aria-hidden>{l.ikon}</div>
              <h3 className="mt-2 font-judul text-xl font-extrabold">{l.n}. {l.judul}</h3>
              <p className="mt-1 text-lg">{l.teks}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="kenal" className="py-6">
        <h2 id="kenal" className="font-judul text-3xl font-extrabold">Kenalan dulu</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="kartu flex items-center gap-4 p-5">
            <Kiko className="w-24 shrink-0" senang />
            <p className="text-lg"><strong>Kiko</strong> si kancil kecil. Ia suka berlari dan selalu penasaran dengan kata baru.</p>
          </div>
          <div className="kartu flex items-center gap-4 p-5">
            <Bubu className="w-24 shrink-0" />
            <p className="text-lg"><strong>Bubu</strong> si burung hantu pemandu. Ia sabar menunggu dan memberi semangat.</p>
          </div>
        </div>
      </section>
    </>
  )
}
