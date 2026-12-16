import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { PetaAksi, Tantangan } from '../components/JalurAksi'
import { aksi, type Aksi } from '../data/aksi'
import { useLanskap } from '../lib/layar'
import { Lentera, Panggung } from '../components/Panggung'
import { Ronde, type Mode } from '../components/Ronde'
import { LEVEL, type Kata } from '../data/kata'
import { berikutnya, raihBintang, sisa, tahap, wilayah, type Tahap } from '../data/tahap'
import { Nada } from '../lib/nada'
import { bacaProgres, simpanProgres, type Progres } from '../lib/progres'
import { usePengaturan } from '../lib/settings'
import { dukungSuara, ucapkan } from '../lib/speech'
import './main.css'
import '../components/jalur.css'

type Layar =
  | { jenis: 'peta' }
  | { jenis: 'aksi'; gerak: Aksi }
  | { jenis: 'cerita'; bab: Tahap }
  | { jenis: 'main'; bab: Tahap; soal: Kata[] }
  | { jenis: 'hasil'; bab: Tahap; lewati: Kata[]; jumlah: number }

const akhir = 'Enam lentera menyala! Kiko menari, Bubu bernyanyi, dan seluruh bukit berkilau. Terima kasih sudah membawa cahaya ke pesta!'

export default function Main() {
  const { p, set, tampil } = usePengaturan()
  const [progres, setProgres] = useState(bacaProgres)
  const [layar, setLayar] = useState<Layar>(() => window.location.hash === '#ketik'
    ? { jenis: 'aksi', gerak: aksi[0] } : { jenis: 'peta' })
  const [mode, setMode] = useState<Mode>('eja')
  const [nada] = useState(() => new Nada())
  const judul = useRef<HTMLHeadingElement>(null)
  const awal = useRef(layar)
  const tujuan = berikutnya(progres)
  const bab = 'bab' in layar ? layar.bab : null
  const mendatar = useLanskap()
  const nomor = layar.jenis === 'aksi' ? aksi.indexOf(layar.gerak) + 1 : 0
  const hasil = layar.jenis === 'hasil'
  const tertunda = hasil && layar.lewati.length > 0
  const pesta = hasil && !tertunda && !tujuan

  function diam() {
    window.speechSynthesis?.cancel()
    nada.tutup()
  }

  useLayoutEffect(() => {
    if (!mendatar) {
      window.speechSynthesis?.cancel()
      nada.tutup()
    }
  }, [mendatar, nada])

  useEffect(() => () => {
    window.speechSynthesis?.cancel()
    nada.tutup()
  }, [nada])

  useLayoutEffect(() => {
    if (layar === awal.current) return
    judul.current?.focus({ preventScroll: true })
    judul.current?.scrollIntoView({ block: 'nearest' })
    if (layar.jenis !== 'peta') window.scrollTo(0, 0)
  }, [layar])

  function buka(baru: Layar) {
    window.speechSynthesis?.cancel()
    setLayar(baru)
    if (p.suara) {
      if (baru.jenis === 'aksi' && layar.jenis === 'peta') nada.mainkan(1, 4)
      if (baru.jenis === 'cerita') nada.mainkan(0, 2, 4)
      if (baru.jenis === 'hasil' && !baru.lewati.length) nada.mainkan(2, 4, 5, 6, 5, 7)
    }
  }

  function bunyi(n: number) {
    if (p.suara) nada.mainkan(n % 6 + 1)
  }

  function hadiah(kata: string, ...not: number[]) {
    const baru = raihBintang(progres, kata)
    simpanProgres(baru)
    setProgres(baru)
    if (p.suara) nada.mainkan(...not)
  }

  function mulai(bab: Tahap, soal: Kata[]) {
    buka({ jenis: 'main', bab, soal: soal.length ? soal : bab.kata })
  }

  const teks = tertunda
    ? `Masih ada ${layar.lewati.length} kata. Yuk, coba lagi bersama Bubu!`
    : pesta ? akhir : hasil ? layar.bab.akhir : bab?.awal

  function aksiCerita() {
    if (layar.jenis === 'cerita') {
      const belum = sisa(layar.bab, progres)
      return <button className="tombol" onClick={() => mulai(layar.bab, belum)}>
        {belum.length === 0 ? 'Main lagi' : 'Mulai'} →
      </button>
    }
    if (layar.jenis !== 'hasil') return null
    if (layar.lewati.length) {
      return <button className="tombol" onClick={() => mulai(layar.bab, layar.lewati)}>Coba lagi</button>
    }
    if (tujuan) {
      return <button className="tombol" onClick={() => buka({ jenis: 'cerita', bab: tujuan })}>Ke tahap {tujuan.id + 1} →</button>
    }
    return <button className="tombol" onClick={() => buka({ jenis: 'peta' })}>Lihat koleksi</button>
  }

  return (
    <BatasLayar mendatar={mendatar}>
      <title>Main · Petualangan Kata</title>
      <div className="baris-atas">
        {layar.jenis !== 'peta' && <button className="tombol polos" onClick={() => buka({ jenis: 'peta' })}>← Peta</button>}
        <h1 tabIndex={-1} ref={judul} className="font-judul font-extrabold">
          {layar.jenis === 'aksi'
            ? `Jalur Aksi · ${nomor}/${aksi.length}`
            : bab ? `${bab.id + 1}. ${bab.nama}` : 'Pesta Lentera'}
        </h1>
        <div className="alat">
          <span className="skor"><span aria-hidden="true">★</span> {progres.bintang}<span className="sr-only"> bintang</span></span>
          <button
            type="button"
            className="tombol polos"
            aria-label="Huruf kapital"
            aria-pressed={p.kapital === 'KAPITAL'}
            onClick={() => set({ kapital: p.kapital === 'KAPITAL' ? 'kecil' : 'KAPITAL' })}
          >
            {p.kapital === 'KAPITAL' ? 'ABC' : 'abc'}
          </button>
          <button className="tombol polos" aria-label="Suara permainan" aria-pressed={p.suara}
            onClick={() => {
              if (p.suara) diam()
              else nada.mainkan(2, 5)
              set({ suara: !p.suara })
            }}>
            <span aria-hidden="true">{p.suara ? '🔊' : '🔇'}</span>
          </button>
        </div>
      </div>

      {layar.jenis === 'peta' ? (
        <>
          <PetaAksi tuntas={progres.selesai} pilih={gerak => buka({ jenis: 'aksi', gerak })} />
          <Peta progres={progres} pilih={bab => buka({ jenis: 'cerita', bab })} />
        </>
      ) : layar.jenis === 'aksi' ? (
        <Tantangan key={layar.gerak.kata} gerak={layar.gerak} nada={nada}
          lanjut={() => buka(aksi[nomor] ? { jenis: 'aksi', gerak: aksi[nomor] } : { jenis: 'peta' })}
          hadiah={kata => hadiah(kata, 2, 4, 5, 7)}
          bunyi={bunyi} />
      ) : layar.jenis === 'main' ? (
        <Ronde bab={layar.bab} soal={layar.soal} mode={mode} setMode={setMode} diam={diam} bunyi={bunyi}
          benar={(kata, langkah) => hadiah(kata, langkah, langkah + 2)}
          selesai={lewati => buka({ jenis: 'hasil', bab: layar.bab, lewati, jumlah: layar.soal.length - lewati.length })}
        />
      ) : (
        <section className="kartu cerita muncul">
          <Panggung level={layar.bab.level} senang={hasil} pesta={pesta} />
          <div className="isi-cerita">
            {!pesta && <Lentera id={layar.bab.id} nyala={hasil && !tertunda} besar />}
            <p className="font-bold">
              {hasil ? `★ ${layar.jumlah} bintang diraih` : `Tahap ${layar.bab.id + 1} dari 6 · ${wilayah[layar.bab.level - 1]}`}
            </p>
            <h2 className="judul-bab">
              {pesta ? 'Pesta dimulai!' : tertunda ? 'Ayo berlatih lagi!' : `Lentera ${layar.bab.stiker}${hasil ? ' menyala!' : ''}`}
            </h2>
            <p className="narasi">{teks}</p>
            {tertunda && <p className="mt-2 font-bold">{layar.lewati.map(k => tampil(k.kata)).join(' · ')}</p>}
            <div className="aksi">
              {aksiCerita()}
              {p.suara && dukungSuara() && teks &&
                <button className="tombol polos" onClick={() => ucapkan(teks, p.kecepatan)}>Dengarkan cerita</button>}
              {hasil && <button className="tombol polos" onClick={() => mulai(layar.bab, layar.bab.kata)}>Ulangi tahap</button>}
            </div>
          </div>
        </section>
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

function Peta({ progres, pilih }: { progres: Progres; pilih: (bab: Tahap) => void }) {
  const tujuan = berikutnya(progres)
  const jumlah = tahap.filter(bab => !sisa(bab, progres).length).length
  return (
    <section aria-label="Pilih tahap">
      <div className="pengantar">
        <p>{tujuan ? 'Bantu Kiko dan Bubu menyalakan enam lentera dengan kata-katamu!' : 'Semua lentera menyala! Pilih tahap untuk bermain lagi.'}</p>
        <strong>{jumlah}/6 lentera</strong>
      </div>
      <div className="peta">
        {LEVEL.map(({ id, nama, deskripsi }) => (
          <section key={id} className="kartu wilayah">
            <Panggung level={id} />
            <div className="isi-wilayah">
              <p>{nama} · {deskripsi}</p>
              <h2 className="judul-bab">{wilayah[id - 1]}</h2>
              {tahap.filter(bab => bab.level === id).map(bab => {
                const hitung = bab.kata.length - sisa(bab, progres).length
                const tuntas = hitung === bab.kata.length
                return (
                  <button key={bab.id} className="tahap" aria-current={tujuan === bab ? 'step' : undefined} onClick={() => pilih(bab)}>
                    <Lentera id={bab.id} nyala={tuntas} />
                    <span>
                      <strong>{bab.id + 1}. {bab.nama}</strong>
                      <span className="block">{tuntas ? `✓ Lentera ${bab.stiker}` : `${hitung}/5 kata${tujuan === bab ? hitung ? ' · Lanjut' : ' · Mulai' : ''}`}</span>
                    </span>
                    <span className="panah" aria-hidden="true">›</span>
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}
