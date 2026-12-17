import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { PetaAksi, Tantangan } from '../components/JalurAksi'
import { judulCerita } from '../data/cerita'
import { aksi } from '../data/aksi'
import { useLanskap } from '../lib/layar'
import { Nada } from '../lib/nada'
import { bacaProgres, progresCerita, tuntaskan } from '../lib/progres'
import { usePengaturan } from '../lib/settings'
import './main.css'
import '../components/jalur.css'

export default function Main() {
  const judulHalaman = `Cerita 1 · ${judulCerita}`
  const { p, set } = usePengaturan()
  const [selesai, setSelesai] = useState(bacaProgres)
  const { jumlah } = progresCerita(selesai)
  const [nada] = useState(() => new Nada())
  const judul = useRef<HTMLHeadingElement>(null)
  const mendatar = useLanskap()
  const { hash } = useLocation()
  const navigasi = useNavigate()
  const indeks = hash === '#ketik' ? 0 : aksi.findIndex(a => hash === '#' + a.kata)
  const gerak = aksi[indeks]

  useLayoutEffect(() => {
    if (!mendatar || !gerak) nada.tutup()
  }, [mendatar, gerak, nada])

  useEffect(() => () => nada.tutup(), [nada])

  useLayoutEffect(() => {
    judul.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [gerak])

  return (
    <BatasLayar mendatar={mendatar || !gerak}>
      <title>{judulHalaman}</title>
      <div className="baris-atas">
        {gerak
          ? <button className="tombol polos" onClick={() => navigasi('/main', { replace: true })}>← Peta</button>
          : <Link className="tombol polos" to="/">← Pilih cerita</Link>}
        <h1 tabIndex={-1} ref={judul} className="font-judul font-extrabold">
          {gerak ? `${judulCerita} · ${indeks + 1}/${aksi.length}` : judulHalaman}
        </h1>
        <div className="alat">
          <span className="skor"><span aria-hidden="true">★</span> {jumlah}<span className="sr-only"> bintang</span></span>
          <button
            type="button"
            className="tombol polos kapital"
            aria-label="Huruf kapital"
            aria-pressed={p.kapital === 'KAPITAL'}
            onClick={() => set({ kapital: p.kapital === 'KAPITAL' ? 'kecil' : 'KAPITAL' })}
          >
            {p.kapital === 'KAPITAL' ? 'ABC' : 'abc'}
          </button>
          <button className="tombol polos" aria-label="Suara permainan" aria-pressed={p.suara}
            onClick={() => {
              if (p.suara) nada.tutup()
              else nada.mainkan(2, 5)
              set({ suara: !p.suara })
            }}>
            <span aria-hidden="true">{p.suara ? '🔊' : '🔇'}</span>
          </button>
        </div>
      </div>

      {gerak ? (
        <Tantangan key={gerak.kata} gerak={gerak} nada={nada}
          lanjut={() => navigasi(aksi[indeks + 1] ? '/main#' + aksi[indeks + 1].kata : '/main', { replace: true })}
          hadiah={() => {
            setSelesai(tuntaskan(selesai, gerak.kata))
            if (p.suara) nada.mainkan(2, 4, 5, 7)
          }}
          bunyi={n => { if (p.suara) nada.mainkan(n % 6 + 1) }} />
      ) : (
        <PetaAksi tuntas={selesai} pilih={a => navigasi('/main#' + a.kata)} />
      )}
    </BatasLayar>
  )
}

function BatasLayar({ mendatar, children }: { mendatar: boolean; children: ReactNode }) {
  return (
    <>
      {!mendatar && (
        <section className="putar-layar kartu" role="status">
          <svg viewBox="0 0 100 80" width="100" fill="none" stroke="currentColor" strokeWidth="5" aria-hidden="true">
            <rect x="9" y="27" width="82" height="46" rx="8" fill="#ffd550" />
            <path d="M78 45v10M23 19Q44 -6 70 15M70 2V16H56" />
          </svg>
          <h1 className="judul-bab">Putar layar untuk bermain</h1>
          <p>Gunakan posisi mendatar atau perlebar jendela. Permainan akan dilanjutkan dari sini.</p>
        </section>
      )}
      <div className="permainan" hidden={!mendatar}>
        {children}
      </div>
    </>
  )
}
