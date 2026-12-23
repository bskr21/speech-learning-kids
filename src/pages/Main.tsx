import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import SuaraNama from '../components/SuaraNama'
import type { FaseSuara } from '../lib/pemutarSapaan'
import { rekaman } from '../lib/audio'
import { keluarga } from '../simulasi/keluarga'
import { namaLokal } from '../lib/nama'
import { bisaMain, infoCerita } from '../lib/akses'
import { useAkses } from '../lib/AksesProvider'
import { Kembali, label } from '../components/Navigasi'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { PetaAksi, Tantangan } from '../components/JalurAksi'
import { semuaCerita, paus, kereta, konser, type Cerita } from '../data/cerita'
import { useLanskap } from '../lib/layar'
import { Nada } from '../lib/nada'
import { bacaProgres, kataTerkini, progresCerita, tuntaskan } from '../lib/progres'
import { usePengaturan } from '../lib/settings'
import './main.css'
import '../components/jalur.css'

export default function Main({ cerita }: { cerita: Cerita }) {
  const { akses } = useAkses()
  const akun = akses.status === 'siap' ? akses.idAkun : undefined
  if (bisaMain(cerita, akses)) return <Permainan key={akun} cerita={cerita} akun={akun} />
  if (akses.status === 'memuat') return <p role="status">Sebentar, kami sedang mengecek ceritamu…</p>
  return <Navigate replace to={akses.status === 'gagal' ? '/' : infoCerita(cerita)} />
}

function Permainan({ cerita, akun }: { cerita: Cerita, akun?: string }) {
  const { akses } = useAkses()
  const { aksi, judul: nama, rute } = cerita
  const judulCerita = `Cerita ${cerita.nomor} · ${nama}`
  const { p, set } = usePengaturan()
  const [selesai, setSelesai] = useState(() => bacaProgres(cerita, akun))
  const { jumlah } = progresCerita(selesai, cerita)
  const sapaan = akses.status === 'siap' ? akses.sapaan : undefined
  const gunakanNama = sapaan?.digunakan ?? true
  const namaAnak = keluarga ? keluarga.panggilan : gunakanNama ? namaLokal(akses) : undefined
  const [faseSuara, ubahFase] = useState<FaseSuara>('diam')
  const [ulangan, ulang] = useState(0)
  const [nada] = useState(() => new Nada())
  const judul = useRef<HTMLHeadingElement>(null)
  const mendatar = useLanskap()
  const { hash } = useLocation()
  const navigasi = useNavigate()
  const kata = kataTerkini(hash.slice(1), cerita)
  const indeks = kata === 'ketik' ? 0 : aksi.findIndex(a => kata === a.kata)
  const gerak = aksi[indeks]

  useLayoutEffect(() => {
    if (!mendatar || !gerak) nada.tutup()
  }, [mendatar, gerak, nada])

  useEffect(() => () => nada.tutup(), [nada])

  useLayoutEffect(() => {
    judul.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [gerak, ulangan, mendatar])

  return (
    <BatasLayar mendatar={mendatar || !gerak}>
      <title>{judulCerita}</title>
      <div className="baris-atas">
        {gerak
          ? <button className="tombol polos" onClick={() => navigasi(rute, { replace: true })}><span aria-hidden="true">←</span> {label.peta}</button>
          : <Kembali replace />}
        <h1 tabIndex={-1} ref={judul} className="font-judul font-extrabold">
          {gerak ? `${nama} · ${indeks + 1}/${aksi.length}` : judulCerita}
        </h1>
        <div className="alat">
          <span className="skor"><span aria-hidden="true">★</span> {jumlah}<span className="sr-only"> bintang</span></span>
          <button
            type="button"
            className="tombol polos kapital"
            aria-label="Huruf besar"
            aria-pressed={p.kapital === 'KAPITAL'}
            onClick={() => set({ kapital: p.kapital === 'KAPITAL' ? 'kecil' : 'KAPITAL' })}
          >
            {p.kapital === 'KAPITAL' ? 'ABC' : 'abc'}
          </button>
          {!keluarga && (mendatar || !gerak) &&
            <SuaraNama cerita={cerita} pembuka={!gerak || indeks === 0} ubahFase={ubahFase}
              key={[cerita.nomor, kata, ulangan].join(':')} />}
          {rekaman && <button className="tombol polos" aria-label="Suara permainan" aria-pressed={p.suara}
            onClick={() => {
              if (p.suara) nada.tutup()
              else nada.mainkan(2, 5)
              set({ suara: !p.suara })
            }}>
            <span aria-hidden="true">{p.suara ? '🔊' : '🔇'}</span>
          </button>}
        </div>
      </div>

      {gerak ? (
        <Tantangan faseSuara={faseSuara} cerita={cerita} key={gerak.kata + ulangan} gerak={gerak} nada={nada}
          namaAnak={namaAnak} namaSapa={keluarga?.nama} ulang={() => ulang(n => n + 1)}
          lanjut={() => navigasi(aksi[indeks + 1] ? rute + '#' + aksi[indeks + 1].kata : rute, { replace: true })}
          hadiah={() => {
            setSelesai(tuntaskan(selesai, gerak.kata, cerita, akun))
            if (p.suara && ![paus, kereta, konser].includes(cerita)) nada.mainkan(2, 4, 5, 7)
          }}
          bunyi={n => { if (p.suara) nada.mainkan(n % 6 + 1) }} />
      ) : (
        <>
          <nav className="mb-4 flex flex-wrap gap-3 font-bold" aria-label={label.peta}>
            {semuaCerita.filter(c => bisaMain(c, akses)).map(c => <Link key={c.rute} to={c.rute} replace
              aria-current={cerita === c ? 'page' : undefined}
              className="rounded-full px-4 py-3 underline aria-[current=page]:bg-surya">{c.judul}</Link>)}
          </nav>
          {namaAnak && <p className="mb-3 text-xl font-bold">Ayo main, {namaAnak}!</p>}
          <PetaAksi cerita={cerita} tuntas={selesai} pilih={a => navigasi(rute + '#' + a.kata, { replace: true })} />
        </>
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
          <p>Putar HP ke samping atau perbesar layar. Kamu bisa lanjut dari sini.</p>
          <div className="mt-4"><Kembali replace /></div>
        </section>
      )}
      <div className="permainan" hidden={!mendatar}>
        {children}
      </div>
    </>
  )
}
