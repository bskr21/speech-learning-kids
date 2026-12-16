import { useEffect, useEffectEvent, useState } from 'react'
import { hurufKetik, langkahKetik, perintah } from '../lib/ketik'
import { lanskap, useLanskap } from '../lib/layar'
import { aksi, tingkat, type Aksi } from '../data/aksi'
import { usePengaturan } from '../lib/settings'
import type { Nada } from '../lib/nada'
import { Adegan } from './Adegan'

interface JalurProps {
  tuntas: string[]
  pilih: (gerak: Aksi) => void
}

export function PetaAksi({ tuntas, pilih }: JalurProps) {
  const { tampil } = usePengaturan()
  const jumlah = aksi.filter(a => tuntas.includes(a.kata)).length
  return (
    <section className="jalur kartu" aria-labelledby="jalur">
      <div className="pengantar">
        <h2 className="judul-bab" id="jalur">Jalur Aksi</h2>
        <p>Ketik setiap huruf untuk membantu Kiko dan Bubu.</p>
        <strong>{jumlah}/{aksi.length} aksi</strong>
      </div>
      <button className="tombol mb-4" onClick={() => pilih(aksi[0])}>Mulai dari batu tidur →</button>
      <div className="tingkat">
        {tingkat.map((nama, i) => (
          <div key={nama}>
            <h3>{i + 1} · {nama}</h3>
            <div className="daftar-aksi">
              {aksi.filter(a => a.level === i + 1).map(a => (
                <button key={a.kata} onClick={() => pilih(a)}>
                  {tampil(perintah(a))}
                  {tuntas.includes(a.kata) && <span aria-label="selesai"> ✓</span>}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

interface TantanganProps {
  gerak: Aksi
  nada: Nada
  hadiah: (kata: string) => void
  bunyi: (n: number) => void
  lanjut: () => void
}

const baris = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']

export function Tantangan({ gerak, nada, hadiah, bunyi, lanjut }: TantanganProps) {
  const { p, tampil } = usePengaturan()
  const mendatar = useLanskap()
  const [jumlah, setJumlah] = useState(0)
  const [salah, setSalah] = useState('')
  const [jeda, setJeda] = useState(false)
  const [tersembunyi, setTersembunyi] = useState(document.hidden)
  const aktif = mendatar && !jeda && !tersembunyi
  const { kata, posisi, selesai, target, kali, putaran, progres } = langkahKetik(gerak, jumlah)

  function ketik(h: string) {
    if (!aktif || !lanskap() || document.hidden || selesai) return
    if (h !== target) {
      setSalah(h)
      return
    }
    setSalah('')
    setJumlah(jumlah + 1)
    const lengkap = langkahKetik(gerak, jumlah + 1).selesai
    if (lengkap) hadiah(gerak.kata)
    else bunyi(jumlah)
    if (p.suara && gerak.kata === 'menyeberang') nada.efek('papan')
    if (p.suara && gerak.kata === 'dorong' && (posisi + 1 === kata.length)) nada.efek('batu')
  }

  const tekan = useEffectEvent((e: KeyboardEvent) => {
    const h = hurufKetik(e)
    if (h) ketik(h)
  })
  const latar = useEffectEvent(() => {
    if (document.hidden) nada.tutup()
    setTersembunyi(document.hidden)
  })
  const pindah = useEffectEvent(lanjut)

  useEffect(() => {
    const tombol = (e: KeyboardEvent) => tekan(e)
    const visibilitas = () => latar()
    window.addEventListener('keydown', tombol)
    document.addEventListener('visibilitychange', visibilitas)
    return () => {
      window.removeEventListener('keydown', tombol)
      document.removeEventListener('visibilitychange', visibilitas)
    }
  }, [])

  useEffect(() => {
    if (!aktif || !selesai) return
    const timer = window.setTimeout(() => pindah(), 2300)
    return () => window.clearTimeout(timer)
  }, [aktif, selesai])

  useEffect(() => {
    if (!aktif || !p.suara) return
    const timer = window.setInterval(() => nada.efek('burung'), 5100)
    return () => window.clearInterval(timer)
  }, [aktif, p.suara, nada])

  const pesan = selesai ? gerak.hasil : salah ? `Coba huruf ${tampil(target)}, ya!` : gerak.misi.replace('PUSH', tampil('push'))
  return (
    <section className={`tantangan ${aktif ? '' : 'jeda'}`} aria-label="Petualangan mengetik">
      <Adegan gerak={gerak} progres={progres} jumlah={jumlah} kata={tampil(kata)} />
      <div className={selesai ? 'ucapan sukses' : 'ucapan'}>
        <p role="status">{pesan}</p>
        <div className="ejaan" role="group" aria-label={`Ketik ${tampil(kata)}`}>
          {[...kata].map((h, i) =>
            <span key={i} className={i < posisi ? 'masuk' : i === posisi ? 'ditunggu' : ''}>
              {tampil(h)}
            </span>)}
        </div>
        {kali > 1 && <div className="dorongan" aria-label={`Dorongan ${putaran} dari ${kali}`}>
          {[1, 2, 3].map(n => <span key={n} className={n < putaran || selesai ? 'penuh' : n === putaran ? 'kini' : ''}>{n}</span>)}
        </div>}
      </div>
      <button className="kendali-jeda" aria-label={jeda ? 'Teruskan' : 'Jeda'} aria-pressed={jeda}
        onClick={() => { nada.tutup(); setJeda(!jeda) }}>{jeda ? '▶' : 'Ⅱ'}</button>
      {jeda && <div className="istirahat"><button className="tombol" onClick={() => setJeda(false)}>▶ Lanjut bermain</button></div>}
      <div className="papan-ketik" role="group" aria-label="Papan ketik">
        <p className="sr-only" aria-live="polite">{selesai ? gerak.hasil : `Huruf berikutnya ${tampil(target)}`}</p>
        {baris.map(teks =>
          <div key={teks}>
            {[...teks].map(h =>
              <button key={h} disabled={!aktif || selesai} onClick={() => ketik(h)}
                className={h === target ? 'cari' : h === salah ? 'keliru' : ''}>
                {tampil(h)}
              </button>)}
          </div>)}
      </div>
    </section>
  )
}
