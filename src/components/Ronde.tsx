import { useEffect, useRef, useState } from 'react'
import { DAFTAR_KATA, type Kata } from '../data/kata'
import type { Tahap } from '../data/tahap'
import { cocok } from '../lib/match'
import { usePengaturan } from '../lib/settings'
import { dengarkan, dukungMikrofon, dukungSuara, ucapkan, type Pendengar } from '../lib/speech'
import { Panggung } from './Panggung'

const label = { mic: 'Mikrofon', tombol: 'Tombol', gambar: 'Pilih gambar' }
export type Mode = keyof typeof label
const modeJawab: Mode[] = ['mic', 'tombol', 'gambar']
type Status = 'siap' | 'mendengar' | 'benar'

interface Props {
  bab: Tahap
  soal: Kata[]
  mode: Mode
  setMode: (mode: Mode) => void
  diam: () => void
  benar: (kata: string, langkah: number) => void
  selesai: (lewati: Kata[]) => void
}

function pilihanGambar(kata: Kata) {
  const lain = DAFTAR_KATA.filter(k => k !== kata)
  const ambil = () => lain.splice(Math.floor(Math.random() * lain.length), 1)[0]
  const opsi = [ambil(), ambil()]
  opsi.splice(Math.floor(Math.random() * 3), 0, kata)
  return opsi
}

export function Ronde({ bab, soal, mode, setMode, diam, benar, selesai }: Props) {
  const { p, tampil } = usePengaturan()
  const [pilihan] = useState(() => soal.map(pilihanGambar))
  const [i, setI] = useState(0)
  const [status, setStatus] = useState<Status>('siap')
  const [pesan, setPesan] = useState('')
  const [salah, setSalah] = useState(0)
  const [lewati, setLewati] = useState<Kata[]>([])
  const pendengar = useRef<Pendengar | null>(null)
  const judul = useRef<HTMLHeadingElement>(null)
  const kata = soal[i]
  const berhasil = status === 'benar'
  const aktif = status === 'mendengar'
  const langkah = bab.kata.length - soal.length + i - lewati.length + Number(berhasil)
  const terakhir = i === soal.length - 1

  useEffect(() => {
    judul.current?.focus({ preventScroll: true })
    return () => pendengar.current?.stop()
  }, [i])

  function hentikan() {
    pendengar.current?.stop()
    pendengar.current = null
    setStatus('siap')
    setPesan('')
  }

  function lanjut() {
    const daftar = berhasil ? lewati : [...lewati, kata]
    hentikan()
    window.speechSynthesis?.cancel()
    if (terakhir) return selesai(daftar)
    setLewati(daftar)
    setI(i + 1)
    setSalah(0)
  }

  function berhasilJawab() {
    hentikan()
    window.speechSynthesis?.cancel()
    setStatus('benar')
    setPesan(kata.kalimat)
    benar(kata.kata, langkah + 1)
  }

  function gagal(teks: string) {
    setStatus('siap')
    setPesan(teks)
    setSalah(n => n + 1)
  }

  function mulaiMic() {
    diam()
    setStatus('mendengar')
    setPesan('Bubu mendengarkan…')
    const cadangan = (teks: string) => {
      setMode('tombol')
      setStatus('siap')
      setPesan(teks)
    }
    pendengar.current = dengarkan(
      alternatif => {
        if (cocok(kata.kata, kata.varian, alternatif)) berhasilJawab()
      },
      galat => {
        pendengar.current = null
        if (galat === 'not-allowed' || galat === 'service-not-allowed') {
          cadangan('Mikrofon tidak diizinkan. Pakai tombol, ya.')
        } else if (galat === 'no-speech') gagal('Bubu belum mendengar. Yuk, coba lagi!')
        else if (galat) cadangan('Mikrofon tidak tersedia. Pakai tombol, ya.')
        else gagal('Hampir! Ucapkan pelan-pelan, ya.')
      },
    )
    if (!pendengar.current) cadangan('Mikrofon tidak tersedia. Pakai tombol, ya.')
  }

  return (
    <section className="kartu ronde" aria-labelledby="kata">
      <Panggung level={bab.level} langkah={langkah} senang={berhasil} />
      <div className="isi-ronde">
        <div className="kontrol">
          <div role="progressbar" aria-label="Cahaya lentera" aria-valuemin={0} aria-valuemax={5} aria-valuenow={langkah}>
            ★ {langkah}/5
          </div>
          <div className="mode" role="group" aria-label="Cara menjawab">
            {modeJawab.filter(m => m !== 'mic' || dukungMikrofon()).map(m =>
              <button key={m} aria-pressed={m === mode} disabled={berhasil} onClick={() => { hentikan(); setMode(m) }}>
                {label[m]}
              </button>)}
          </div>
        </div>
        <div className="soal muncul" key={i}>
          {(mode !== 'gambar' || berhasil) && <span aria-hidden="true" className="gambar">{kata.gambar}</span>}
          <div>
            <p>{berhasil ? 'Kamu dapat satu bintang!' : mode === 'gambar' ? 'Mana gambarnya?' : 'Ayo ucapkan'}</p>
            <h2 id="kata" tabIndex={-1} ref={judul}>{tampil(kata.kata)}</h2>
          </div>
        </div>
        <p role="status" className="pesan">{berhasil && p.kapital === 'KAPITAL' ? tampil(pesan) : pesan}</p>
        <div className="aksi">
          {berhasil ? (
            <button className="tombol" onClick={lanjut} autoFocus>{terakhir ? 'Lihat hasil' : 'Lanjut'} →</button>
          ) : mode === 'mic' ? (
            <button className={`tombol koral ${aktif ? 'denyut' : ''}`} onClick={aktif ? hentikan : mulaiMic}>
              {aktif ? 'Berhenti' : '🎤 Ucapkan'}
            </button>
          ) : mode === 'tombol' ? (
            <button className="tombol" onClick={berhasilJawab}>✓ Aku sudah bilang</button>
          ) : (
            <div className="pilihan">
              {pilihan[i].map(o => (
                <button className="kartu" key={o.kata} onClick={() =>
                  o === kata ? berhasilJawab() : gagal('Coba gambar lain, ya.')}>
                  <span className="gambar" aria-hidden="true">{o.gambar}</span>
                  {tampil(o.kata)}
                </button>
              ))}
            </div>
          )}
          {p.suara && dukungSuara() &&
            <button className="tombol polos" disabled={aktif}
              onClick={() => ucapkan(berhasil ? kata.kalimat : kata.kata, p.kecepatan)}>
              {berhasil ? 'Dengar kalimat' : 'Dengarkan'}
            </button>}
          {!berhasil && !aktif && salah >= 2 &&
            <button className="tombol polos" onClick={lanjut}>Lewati</button>}
        </div>
      </div>
    </section>
  )
}
