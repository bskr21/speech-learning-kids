import { useEffect, useEffectEvent, useState } from 'react'
import { cocokAksi, namaHuruf, pilihanHuruf } from '../data/aksi'
import { usePengaturan } from '../lib/settings'
import { dukungMikrofon, dukungSuara, ucapkan } from '../lib/speech'
import { hurufKetik } from '../lib/ketik'
import { lanskap } from '../lib/layar'
import { useMikrofon } from '../lib/useMikrofon'

interface Props {
  kata: string
  diam: () => void
  bunyi: (pos: number) => void
  benar: () => void
}

export function LatihanBaca({ kata, diam, bunyi, benar }: Props) {
  const { p, tampil } = usePengaturan()
  const [pos, setPos] = useState(0)
  const [pesan, setPesan] = useState('')
  const mic = useMikrofon(diam)
  const huruf = kata.replaceAll('-', '')
  const sasaran = huruf[pos]
  const [opsi, setOpsi] = useState(() => pilihanHuruf(huruf, 0))
  const petunjuk = `Huruf ${pos + 1} dari ${huruf.length} · ${tampil(sasaran)}`

  function siap() {
    mic.berhenti()
    window.speechSynthesis?.cancel()
    setPesan('')
  }

  function jawab() {
    siap()
    if (pos + 1 === huruf.length) return benar()
    setPos(pos + 1)
    setOpsi(pilihanHuruf(huruf, pos + 1))
    bunyi(pos)
  }

  function pilih(h: string) {
    if (h === sasaran) jawab()
    else setPesan(`Coba lagi. Cari huruf ${tampil(sasaran)}.`)
  }

  const ketik = useEffectEvent((e: KeyboardEvent) => {
    const h = hurufKetik(e)
    if (h && !mic.aktif && lanskap() && !document.hidden) pilih(h)
  })
  useEffect(() => {
    const tekan = (e: KeyboardEvent) => ketik(e)
    window.addEventListener('keydown', tekan)
    return () => window.removeEventListener('keydown', tekan)
  }, [])

  function dengar() {
    setPesan('')
    mic.mulai(hasil => cocokAksi(sasaran, hasil), jawab, setPesan, setPesan)
  }

  return (
    <div className="latihan">
      <div className="petunjuk">
        <h2 id="kata" tabIndex={-1} autoFocus className="perintah" aria-label={tampil(kata)}>
          {[...kata].map((h, i) => {
            if (h === '-') return <span key={i} aria-hidden="true">-</span>
            const indeks = i - (kata.slice(0, i).match(/-/g)?.length ?? 0)
            return (
              <span key={i} aria-hidden="true" className={indeks < pos ? 'tepat' : indeks === pos ? 'sekarang' : ''}>
                {tampil(h)}
              </span>
            )
          })}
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
            ucapkan(namaHuruf(sasaran), p.kecepatan)}>
            Dengarkan
          </button>}
        <div className="pilih-huruf" role="group" aria-label="Pilih huruf">
          {opsi.map((h,i) =>
            <button className="tombol" key={i} disabled={mic.aktif} onClick={() => pilih(h)}>
              {tampil(h)}
            </button>)}
        </div>
      </div>
    </div>
  )
}
