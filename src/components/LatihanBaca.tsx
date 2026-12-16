import { useState } from 'react'
import { cocokAksi, namaHuruf, pilihanHuruf } from '../data/aksi'
import { usePengaturan } from '../lib/settings'
import { dukungMikrofon, dukungSuara, ucapkan } from '../lib/speech'
import { useMikrofon } from '../lib/useMikrofon'

interface Props {
  kata: string
  eja: boolean
  setEja?: (eja: boolean) => void
  diam: () => void
  bunyi: (pos: number) => void
  benar: () => void
}

export function LatihanBaca({ kata, eja, setEja, diam, bunyi, benar }: Props) {
  const { p, tampil } = usePengaturan()
  const [pos, setPos] = useState(0)
  const [pesan, setPesan] = useState('')
  const mic = useMikrofon(diam)
  const huruf = kata.replaceAll('-', '')
  const sasaran = eja ? huruf[pos] : kata
  const [opsi, setOpsi] = useState(() => pilihanHuruf(huruf, 0))
  const petunjuk = eja ? `Huruf ${pos + 1} dari ${huruf.length} · ${tampil(sasaran)}` : 'Baca kata ini'

  function siap() {
    mic.berhenti()
    window.speechSynthesis?.cancel()
    setPesan('')
  }

  function jawab() {
    siap()
    if (!eja || pos + 1 === huruf.length) return benar()
    setPos(pos + 1)
    setOpsi(pilihanHuruf(huruf, pos + 1))
    bunyi(pos)
  }

  function dengar() {
    setPesan('')
    mic.mulai(hasil => cocokAksi(sasaran, hasil), jawab, setPesan, setPesan)
  }

  return (
    <div className="latihan">
      <div className="petunjuk">
        {setEja &&
          <div className="mode" role="group" aria-label="Cara membaca">
            {[false, true].map(pilihEja =>
              <button key={String(pilihEja)} aria-pressed={pilihEja} onClick={() => { siap(); setEja(pilihEja) }}>
                {pilihEja ? 'Eja huruf' : 'Baca kata'}
              </button>)}
          </div>}
        <h2 id="kata" tabIndex={-1} autoFocus className="perintah" aria-label={tampil(kata)}>
          {eja ? [...kata].map((h, i) => {
            if (h === '-') return <span key={i} aria-hidden="true">-</span>
            const indeks = i - (kata.slice(0, i).match(/-/g)?.length ?? 0)
            return (
              <span key={i} aria-hidden="true" className={indeks < pos ? 'tepat' : indeks === pos ? 'sekarang' : ''}>
                {tampil(h)}
              </span>
            )
          }) : tampil(kata)}
        </h2>
        <p role="status">{mic.aktif ? `Bubu mendengarkan… ${tampil(sasaran)}` : pesan || petunjuk}</p>
      </div>
      <div className="jawab">
        {dukungMikrofon() &&
          <button className={`tombol koral ${mic.aktif ? 'denyut' : ''}`} onClick={mic.aktif ? siap : dengar}>
            {mic.aktif ? 'Berhenti' : '🎤 Ucapkan'}
          </button>}
        {p.suara && dukungSuara() &&
          <button className="tombol polos" disabled={mic.aktif} onClick={() =>
            ucapkan(eja ? namaHuruf(sasaran) : kata, p.kecepatan)}>
            Dengarkan
          </button>}
        {eja ? (
          <div className="pilih-huruf" role="group" aria-label="Pilih huruf">
            {opsi.map((h,i) =>
              <button className="tombol" key={i} disabled={mic.aktif} onClick={() => {
                if (h === sasaran) jawab()
                else setPesan(`Coba lagi. Cari huruf ${tampil(sasaran)}.`)
              }}>{tampil(h)}</button>)}
          </div>
        ) : (
          <button className="tombol" disabled={mic.aktif} onClick={jawab}>✓ Aku sudah bilang</button>
        )}
      </div>
    </div>
  )
}
