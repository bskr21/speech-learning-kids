import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Bubu, Kiko } from '../components/Karakter'
import { DAFTAR_KATA, LEVEL, kataPerLevel, type Kata } from '../data/kata'
import { cocok } from '../lib/match'
import { bacaProgres, simpanProgres } from '../lib/progres'
import { usePengaturan } from '../lib/settings'
import { dengarkan, dukungMikrofon, dukungSuara, ucapkan, type Pendengar } from '../lib/speech'

type Mode = 'mic' | 'tombol' | 'gambar'
type Status = 'siap' | 'mendengar' | 'benar' | 'coba'
const PANJANG_RONDE = 5

const acak = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5)

export default function Main() {
  const { p, set, tampil } = usePengaturan()
  const [level, setLevel] = useState<1 | 2 | 3 | null>(null)
  const [progres, setProgres] = useState(bacaProgres)

  const pilihLevel = (l: 1 | 2 | 3) => setLevel(l)

  return (
    <div className="py-4">
      <title>Main · Petualangan Kata</title>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-judul text-3xl font-extrabold">Main</h1>
        <div className="flex items-center gap-3">
          <p className="text-lg font-bold" aria-label={`Total bintang: ${progres.bintang}`}>⭐ {progres.bintang}</p>
          <button
            type="button"
            className="tombol polos"
            aria-label="Huruf kapital"
            aria-pressed={p.kapital === 'KAPITAL'}
            onClick={() => set({ kapital: p.kapital === 'KAPITAL' ? 'kecil' : 'KAPITAL' })}
          >
            {p.kapital === 'KAPITAL' ? 'ABC' : 'abc'}
          </button>
        </div>
      </div>

      {level === null ? (
        <section aria-labelledby="pl" className="mt-4">
          <h2 id="pl" className="font-judul text-2xl font-extrabold">Pilih level</h2>
          <ul className="mt-3 grid gap-4 sm:grid-cols-3">
            {LEVEL.map((l) => {
              const kata = kataPerLevel(l.id)
              const sudah = kata.filter((k) => progres.selesai.includes(k.kata)).length
              return (
                <li key={l.id}>
                  <button type="button" className="kartu w-full p-5 text-left active:translate-y-1" onClick={() => pilihLevel(l.id)}>
                    <span className="font-judul text-2xl font-extrabold">{l.nama}</span>
                    <span className="mt-1 block text-lg">{l.deskripsi}</span>
                    <span className="mt-2 block text-lg font-bold">{sudah}/{kata.length} kata ✔</span>
                    <span className="mt-2 block text-2xl" aria-hidden>{kata.slice(0, 4).map((k) => k.gambar).join(' ')}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ) : (
        <Ronde
          key={level}
          level={level}
          tampil={tampil}
          kecepatan={p.kecepatan}
          suara={p.suara}
          onSelesaiKata={(k) =>
            setProgres((x) => {
              const baru = { selesai: x.selesai.includes(k) ? x.selesai : [...x.selesai, k], bintang: x.bintang + 1 }
              simpanProgres(baru)
              return baru
            })
          }
          onKeluar={() => setLevel(null)}
        />
      )}
    </div>
  )
}

function Ronde({
  level, tampil, kecepatan, suara, onSelesaiKata, onKeluar,
}: {
  level: 1 | 2 | 3
  tampil: (s: string) => string
  kecepatan: number
  suara: boolean
  onSelesaiKata: (k: string) => void
  onKeluar: () => void
}) {
  const [soal, setSoal] = useState<Kata[]>(() => acak(kataPerLevel(level)).slice(0, PANJANG_RONDE))
  const [i, setI] = useState(0)
  const [status, setStatus] = useState<Status>('siap')
  const [mode, setMode] = useState<Mode>(() => (dukungMikrofon() ? 'mic' : 'tombol'))
  const [pesan, setPesan] = useState('')
  const [salah, setSalah] = useState(0)
  const pendengar = useRef<Pendengar | null>(null)
  const selesai = i >= soal.length
  const kata = soal[i]

  useEffect(() => () => { pendengar.current?.stop(); window.speechSynthesis?.cancel() }, [])

  const pilihan = useMemo(() => {
    if (!kata) return []
    const lain = acak(DAFTAR_KATA.filter((k) => k.kata !== kata.kata)).slice(0, 2)
    return acak([kata, ...lain])
  }, [kata])

  const benar = useCallback(() => {
    setStatus('benar')
    setPesan('Hebat! Kamu berhasil!')
    onSelesaiKata(kata.kata)
  }, [kata, onSelesaiKata])

  const lanjut = () => { setI((n) => n + 1); setStatus('siap'); setPesan(''); setSalah(0) }
  const ulang = () => { setSoal(acak(kataPerLevel(level)).slice(0, PANJANG_RONDE)); setI(0); setStatus('siap'); setPesan(''); setSalah(0) }
  const gagal = (teks = 'Hampir! Coba lagi, ya.') => { setStatus('coba'); setPesan(teks); setSalah((n) => n + 1) }

  const mulaiMic = () => {
    if (status === 'mendengar') return
    setStatus('mendengar'); setPesan('Bubu mendengarkan…')
    let ketemu = false
    pendengar.current = dengarkan(
      (alt) => { if (cocok(kata.kata, kata.varian, alt)) { ketemu = true; benar() } },
      (galat) => {
        if (ketemu) return
        if (galat === 'not-allowed' || galat === 'service-not-allowed') {
          setMode('tombol'); setStatus('siap'); setPesan('Mikrofon tidak diizinkan. Pakai tombol "Aku sudah bilang" saja.')
        } else if (galat === 'no-speech') gagal('Bubu belum mendengar apa-apa. Coba lagi, ya.')
        else if (galat && galat !== 'aborted') { setMode('tombol'); setStatus('siap'); setPesan('Mikrofon sedang tidak bisa dipakai. Pakai tombol saja.') }
        else gagal()
      },
    )
    if (!pendengar.current) { setMode('tombol'); setStatus('siap'); setPesan('Mikrofon tidak tersedia di peramban ini.') }
  }

  if (selesai) {
    return (
      <section className="kartu muncul mx-auto mt-6 max-w-xl p-6 text-center" aria-live="polite">
        <Kiko className="mx-auto w-36 napas" senang />
        <h2 className="mt-2 font-judul text-3xl font-extrabold">Petualangan selesai! 🎉</h2>
        <p className="mt-2 text-xl">Kamu mengucapkan {soal.length} kata di {LEVEL[level - 1].nama}. Hebat sekali!</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button type="button" className="tombol" onClick={ulang}>Main lagi</button>
          <button type="button" className="tombol polos" onClick={onKeluar}>Pilih level</button>
        </div>
      </section>
    )
  }

  const modeLabel: Record<Mode, string> = { mic: '🎤 Mikrofon', tombol: '✔ Tombol', gambar: '🖼️ Pilih gambar' }
  return (
    <section aria-labelledby="kt" className="mt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" className="tombol polos" onClick={onKeluar}>← Level</button>
        <div role="progressbar" aria-valuemin={0} aria-valuemax={soal.length} aria-valuenow={i} aria-label="Kemajuan" className="flex gap-1 text-2xl">
          {soal.map((_, n) => <span key={n} aria-hidden>{n < i ? '⭐' : n === i ? '🦌' : '·'}</span>)}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Cara menjawab">
        {(['mic', 'tombol', 'gambar'] as Mode[]).filter((m) => m !== 'mic' || dukungMikrofon()).map((m) => (
          <button key={m} type="button" className="tombol polos" aria-pressed={mode === m} onClick={() => { setMode(m); setStatus('siap'); setPesan('') }}>
            {modeLabel[m]}
          </button>
        ))}
      </div>

      <div className="kartu mt-4 grid items-center gap-4 p-5 sm:grid-cols-[auto_1fr] sm:p-8">
        <div className="flex items-end justify-center gap-2">
          <Kiko className={`w-28 sm:w-36 ${status === 'benar' ? 'napas' : ''}`} senang={status === 'benar'} />
          <Bubu className="w-20 sm:w-24" />
        </div>
        <div className="text-center sm:text-left">
          {mode !== 'gambar' && <div className="text-7xl sm:text-8xl" aria-hidden>{kata.gambar}</div>}
          <h2 id="kt" className="font-judul text-5xl font-extrabold sm:text-7xl">
            {mode === 'gambar' ? `Mana ${tampil(kata.kata)}?` : tampil(kata.kata)}
          </h2>
          {suara && dukungSuara() && (
            <button type="button" className="tombol polos mt-3" onClick={() => ucapkan(kata.kata, kecepatan)}>
              🔊 Dengarkan
            </button>
          )}
        </div>
      </div>

      <p role="status" aria-live="polite" className="mt-3 min-h-8 text-center text-xl font-bold">{pesan}</p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        {status === 'benar' ? (
          <button type="button" className="tombol text-2xl muncul" onClick={lanjut} autoFocus>Lanjut →</button>
        ) : mode === 'mic' ? (
          <button type="button" className={`tombol koral text-2xl ${status === 'mendengar' ? 'denyut' : ''}`} onClick={mulaiMic} disabled={status === 'mendengar'}>
            🎤 {status === 'mendengar' ? 'Mendengarkan…' : 'Ucapkan'}
          </button>
        ) : mode === 'tombol' ? (
          <button type="button" className="tombol text-2xl" onClick={benar}>✔ Aku sudah bilang</button>
        ) : (
          <ul className="grid w-full max-w-xl grid-cols-3 gap-3">
            {pilihan.map((o) => (
              <li key={o.kata}>
                <button
                  type="button"
                  className="kartu flex w-full flex-col items-center p-3 text-5xl active:translate-y-1"
                  aria-label={tampil(o.kata)}
                  onClick={() => (o.kata === kata.kata ? benar() : gagal('Bukan yang itu. Coba lagi, ya.'))}
                >
                  <span aria-hidden>{o.gambar}</span>
                  <span className="mt-1 text-base font-bold">{tampil(o.kata)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {status !== 'benar' && salah >= 2 && (
          <button type="button" className="tombol polos" onClick={lanjut}>Lewati</button>
        )}
      </div>
    </section>
  )
}
