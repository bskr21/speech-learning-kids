import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { hurufKetik, langkahKetik, perintah } from '../lib/ketik'
import { lanskap, useLanskap } from '../lib/layar'
import { aksi, tingkat, type Aksi } from '../data/aksi'
import { klip, type Klip } from '../data/suara'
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
const semangat = ['coba', 'hampir', 'semangat', 'pelan', 'bisa'] as const
const pujian = ['hore', 'hebat', 'asyik', 'keren'] as const
const huruf = (h: string): h is Klip => h.length === 1 && h in klip

export function Tantangan({ gerak, nada, hadiah, bunyi, lanjut }: TantanganProps) {
  const { p, tampil } = usePengaturan()
  const mendatar = useLanskap()
  const [jumlah, setJumlah] = useState(0)
  const [salah, setSalah] = useState(0)
  const [petunjuk, setPetunjuk] = useState(false)
  const disapa = useRef(false)
  const responsTerakhir = useRef(-Infinity)
  const [jeda, setJeda] = useState(false)
  const [tersembunyi, setTersembunyi] = useState(document.hidden)
  const aktif = mendatar && !jeda && !tersembunyi
  const { kata, posisi, selesai, target, kali, putaran, progres } = langkahKetik(gerak, jumlah)

  function ketik(h: string) {
    if (!aktif || !lanskap() || document.hidden || selesai || !huruf(h)) return
    setPetunjuk(false)
    if (h !== target) {
      const sekarang = performance.now()
      if (sekarang - responsTerakhir.current > 1200) {
        if (p.suara) nada.ucap(semangat[salah % semangat.length])
        responsTerakhir.current = sekarang
        setSalah(salah + 1)
      }
      return
    }
    responsTerakhir.current = -Infinity
    setSalah(0)
    setJumlah(jumlah + 1)
    const lengkap = langkahKetik(gerak, jumlah + 1).selesai
    if (p.suara) {
      const nomor = aksi.indexOf(gerak)
      if (lengkap) nada.ucap(h, nomor === aksi.length - 1 ? 'menang' : pujian[nomor % pujian.length])
      else if (posisi + 1 === kata.length) nada.ucap(h, putaran === 1 ? 'dua' : 'satu')
      else nada.ucap(h)
    }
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
    // Pertahankan waktu animasi dan tunggu pujian, dengan batas jika audio macet.
    const batas = performance.now() + 8000
    function cek() {
      if (nada.pemandu.berbicara && performance.now() < batas) timer = window.setTimeout(cek, 100)
      else pindah()
    }
    let timer = window.setTimeout(cek, 2300)
    return () => window.clearTimeout(timer)
  }, [aktif, selesai, nada])

  function ulangi() {
    if (putaran > 1) nada.ucap(putaran === 2 ? 'dua' : 'satu')
    else nada.ucap(gerak.kata)
  }
  const pandu = useEffectEvent(() => {
    if (selesai) return
    if (gerak.kata === 'dorong' && !disapa.current && !jumlah) nada.ucap('sapa', gerak.kata)
    else ulangi()
    disapa.current = true
  })

  useEffect(() => {
    if (!aktif || !p.suara) return
    const mulai = window.setTimeout(() => pandu(), 0)
    const timer = window.setInterval(() => nada.efek('burung'), 5100)
    return () => {
      window.clearTimeout(mulai)
      window.clearInterval(timer)
      nada.pemandu.diam()
    }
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
                className={petunjuk && h === target ? 'cari' : ''}>
                {tampil(h)}
              </button>)}
          </div>)}
        {p.suara && <button className="bantuan ulang" disabled={!aktif || selesai}
          aria-label="Ulangi panduan" onClick={ulangi}>
          <span aria-hidden="true">↻</span> Ulangi
        </button>}
        <button className="bantuan petunjuk-ketik" disabled={!aktif || selesai}
          aria-pressed={petunjuk} onClick={() => {
            setPetunjuk(true)
            if (p.suara && huruf(target)) nada.ucap(target)
          }}>
          <span aria-hidden="true">💡</span> Petunjuk
        </button>
      </div>
    </section>
  )
}
