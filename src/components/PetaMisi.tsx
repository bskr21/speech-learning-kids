import { useRef, type ReactNode, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import type { Cerita } from '../data/cerita'
import { bisaMain } from '../lib/akses'
import { useAkses } from '../lib/AksesProvider'
import { perintah } from '../lib/ketik'
import { bacaProgres, labelMain, progresCerita, ruteLanjut } from '../lib/progres'
import { usePengaturan } from '../lib/settings'
import { keluarga } from '../simulasi/keluarga'
import { cerita } from './DaftarSampul'
import { Kembali, label } from './Navigasi'
import SuaraNama from './SuaraNama'
import './peta.css'

function IkonPeta() {
  return <svg className="ikon-peta" aria-hidden="true" viewBox="0 0 108 90" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round">
    <path fill="#ffedac" d="m4 78 9-48 27-11 27 10 29-11 8 49-33 15-33-14z" />
    <path fill="#acd975" stroke="none" d="m9 72 4-24q19 0 27-21l-2 40zm54 4q3-23 37-28l2 18-31 14z" />
    <path fill="#82dbff" stroke="none" d="M19 30q7 28 36 17t46 10l1 8q-21-17-42-9T14 36l1-4Z" />
    <path d="m40 20-2 47m29-37 4 50" opacity=".4" />
    <path d="M23 58q16-29 26-6t30-12" strokeLinecap="round" strokeDasharray="2 7" />
    <circle cx="23" cy="58" r="5" fill="#ffd550" />
    <path fill="#ff7566" d="M79 47S61 32 61 20a18 18 0 1 1 36 0c0 12-18 27-18 27Z" />
    <circle cx="79" cy="20" r="7" fill="#fffaf0" />
  </svg>
}

function Segmen({ main, tuntas }: { main: Cerita, tuntas: string[] }) {
  const { tampil } = usePengaturan()
  return <ol className="segmen-peta">
    {main.wilayah.map((nama, i) => (
      <li key={nama}>
        <h3><span>{i + 1}</span> {nama}</h3>
        <div className="kata-peta">
          {main.aksi.slice(i * 3, i * 3 + 3).map(aksi => {
            const selesai = tuntas.includes(aksi.kata)
            return <Link key={aksi.kata} to={main.rute + '#' + aksi.kata} state={{ dariPeta: true }}>
              {tampil(perintah(aksi))}
              <span className="sr-only"> · {main.judul}{selesai && ', selesai'}</span>
              {selesai && <span aria-hidden="true" className="tanda-tuntas">✓</span>}
            </Link>
          })}
        </div>
      </li>
    ))}
  </ol>
}

interface BarisProps {
  sampul: typeof cerita[number]
  tuntas: string[]
  giliran: RefObject<(() => void) | null>
}

function BarisCerita({ sampul, tuntas, giliran }: BarisProps) {
  const { main, Gambar, langit, dasar } = sampul
  const progres = progresCerita(tuntas, main)
  const id = 'peta-' + main.nomor
  return <section className="cerita-peta kartu" aria-labelledby={id}>
    <div className="judul-peta">
      <div>
        <h2 id={id} tabIndex={-1}>{main.judul}</h2>
        <p>{main.tujuan}</p>
      </div>
      {!keluarga && <div className="suara-peta">
        <SuaraNama cerita={main} pembuka giliran={giliran} />
      </div>}
    </div>
    <div className="sampul-peta">
      <div style={{ background: dasar }}>
        <svg aria-hidden="true" viewBox="0 0 260 228" style={{ background: langit }}><Gambar /></svg>
        <p><span aria-hidden="true">★</span> {progres.jumlah}/{main.aksi.length} misi</p>
      </div>
      <Link className="tombol" to={ruteLanjut(main, progres)} state={{ dariPeta: true }}>
        <span aria-hidden="true">▶</span>{labelMain(progres)}<span className="sr-only"> {main.judul}</span>
      </Link>
    </div>
    <Segmen main={main} tuntas={tuntas} />
  </section>
}

interface PetaProps {
  aktif: Cerita
  selesai: string[]
  namaAnak?: string
  alat: ReactNode
}

export default function PetaMisi({ aktif, selesai, namaAnak, alat }: PetaProps) {
  const { akses, cobaLagi } = useAkses()
  const giliran = useRef<(() => void) | null>(null)
  const akun = akses.status === 'siap' ? akses.idAkun : undefined
  const terbuka = cerita.filter(({ main }) => bisaMain(main, akses))

  return <div className="peta-misi">
    <title>Peta misi · Petualangan Kata</title>
    <div className="kepala-peta">
      <IkonPeta />
      <h1 id="peta" tabIndex={-1}>{label.peta}</h1>
      <div className="alat">{alat}<Kembali replace /></div>
      <p>{namaAnak && <>Hai, <bdi>{namaAnak}</bdi>! </>}Pilih kata untuk mengulang bagian cerita yang kamu mau.</p>
    </div>
    {akses.status === 'memuat' && <p role="status">Memeriksa cerita yang bisa dimainkan…</p>}
    {akses.status === 'gagal' && <p role="alert">Cerita lain belum bisa dimuat. Kamu tetap bisa main gratis.{' '}
      <button className="font-bold underline min-h-11" onClick={() => cobaLagi()}>Coba lagi</button>
    </p>}
    {terbuka.map(sampul => <BarisCerita key={sampul.main.nomor} sampul={sampul} giliran={giliran}
      tuntas={sampul.main === aktif ? selesai : bacaProgres(sampul.main, akun)} />)}
  </div>
}
