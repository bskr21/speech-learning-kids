import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { hurufKetik, langkahKetik, perintah } from '../lib/ketik'
import { lanskap, useLanskap } from '../lib/layar'
import { aksi, dialog, wilayahAksi, type Aksi } from '../data/aksi'
import { klip, type Klip } from '../data/suara'
import { usePengaturan } from '../lib/settings'
import { progresCerita } from '../lib/progres'
import type { Nada } from '../lib/nada'
import { Adegan } from './Adegan'

interface JalurProps {
  tuntas: string[]
  pilih: (gerak: Aksi) => void
}

export function PetaAksi({ tuntas, pilih }: JalurProps) {
  const { tampil } = usePengaturan()
  const { jumlah, berikut } = progresCerita(tuntas)
  return (
    <section className="jalur kartu" aria-labelledby="jalur">
      <div className="pengantar">
        <h2 className="judul-bab" id="jalur">Peta aksi</h2>
        <p>Bantu Kiko dan Bubu mencapai pesta kue stroberi.</p>
        <strong>{jumlah}/{aksi.length} aksi</strong>
      </div>
      <button className="tombol mb-4" onClick={() => pilih(berikut ?? aksi[0])}>{!berikut ? 'Main lagi' : jumlah ? 'Lanjut bermain' : 'Mulai bermain'} →</button>
      <div className="tingkat">
        {wilayahAksi.map((nama, i) => (
          <div key={nama}>
            <h3>{i + 1} · {nama}</h3>
            <div className="daftar-aksi">
              {aksi.slice(i * 3, i * 3 + 3).map(a => (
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
  hadiah: () => void
  bunyi: (n: number) => void
  lanjut: () => void
}

const baris = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
const pujian = ['hore', 'hebat', 'asyik', 'keren'] as const
const huruf = (h: string): h is Klip => h.length === 1 && h in klip

export function Tantangan({ gerak, nada, hadiah, bunyi, lanjut }: TantanganProps) {
  const { p, tampil } = usePengaturan()
  const mendatar = useLanskap()
  const [jumlah, setJumlah] = useState(0)
  const [salah, setSalah] = useState(0)
  const [petunjuk, setPetunjuk] = useState(false)
  const [urutan, setUrutan] = useState(0)
  const pengantar = gerak.pembuka[urutan]
  const pesta = gerak.kata === 'menari'
  const nomor = aksi.indexOf(gerak)
  const responsTerakhir = useRef(-Infinity)
  const [jeda, setJeda] = useState(false)
  const [tersembunyi, setTersembunyi] = useState(document.hidden)
  const aktif = mendatar && !jeda && !tersembunyi
  const { kata, posisi, selesai, target, kali, putaran, progres } = langkahKetik(gerak, jumlah)

  function ketik(h: string) {
    if (!aktif || !lanskap() || document.hidden || pengantar || selesai || !huruf(h)) return
    setPetunjuk(false)
    if (h !== target) {
      setSalah(salah + 1)
      if (!p.suara || !huruf(target)) return
      if (salah === 0) nada.ucap('coba')
      else if (salah === 1 || performance.now() - responsTerakhir.current > 3000) {
        nada.ucap(salah === 1 ? 'ingat' : 'cari', target)
        responsTerakhir.current = performance.now()
      }
      return
    }
    setSalah(0)
    setJumlah(jumlah + 1)
    const lengkap = langkahKetik(gerak, jumlah + 1).selesai
    if (p.suara) {
      if (lengkap) nada.ucap(h, pesta ? 'akhir' : pujian[nomor % pujian.length])
      else if (posisi + 1 === kata.length) nada.ucap(h, putaran === 1 ? 'dua' : 'satu')
      else if (salah > 1) nada.ucap(h, 'semangat')
      else nada.ucap(h)
    }
    if (lengkap) hadiah()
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
  const maju = useEffectEvent(() => {
    if (pengantar) setUrutan(urutan + 1)
    else lanjut()
  })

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
    if (!aktif || (!pengantar && !selesai)) return
    // Biarkan teks terbaca juga tanpa suara. Batasi waktu jika audio diblokir.
    const durasi = pengantar ? klip[pengantar][1] + 300 : pesta ? 5400 : 2300
    const batas = performance.now() + (pengantar ? durasi + 2000 : 11000)
    function cek() {
      if (nada.pemandu.berbicara && performance.now() < batas) timer = window.setTimeout(cek, 100)
      else maju()
    }
    let timer = window.setTimeout(cek, durasi)
    return () => window.clearTimeout(timer)
  }, [aktif, selesai, nada, pengantar, pesta])

  function ulangi() {
    if (putaran > 1) nada.ucap(putaran === 2 ? 'dua' : 'satu')
    else nada.ucap(gerak.kata)
  }
  const pandu = useEffectEvent(() => {
    if (selesai) return
    if (pengantar) nada.ucap(pengantar)
    else ulangi()
  })

  useEffect(() => {
    if (!aktif || !p.suara) return
    pandu()
    return () => nada.pemandu.diam()
  }, [aktif, p.suara, nada, pengantar])

  useEffect(() => {
    if (!aktif || !p.suara) return
    if (pesta) return nada.musik()
    const timer = window.setInterval(() => nada.efek('burung'), 5100)
    return () => window.clearInterval(timer)
  }, [aktif, p.suara, nada, pesta])

  const pesan = pengantar ? dialog[pengantar] : selesai ? gerak.hasil
    : salah > 1 ? `Ingat, Ken. Tekan huruf ${tampil(target)}!`
    : salah ? 'Yuk, coba lagi!' : gerak.misi.replace('DORONG', tampil('dorong'))
  return (
    <section className={`tantangan ${aktif ? '' : 'jeda'}`} aria-label="Petualangan mengetik">
      <Adegan gerak={gerak} progres={progres} jumlah={jumlah} kata={tampil(kata)} tujuan={pengantar === 'kue'} />
      <div className={pengantar ? 'ucapan dialog' : selesai ? 'ucapan sukses' : 'ucapan'}>
        <p role="status">{pesan}</p>
        {!pengantar && <div className="ejaan" role="group" aria-label={`Ketik ${tampil(kata)}`}>
          {[...kata].map((h, i) =>
            <span key={i} className={i < posisi ? 'masuk' : i === posisi ? 'ditunggu' : ''}>
              {tampil(h)}
            </span>)}
        </div>}
        {!pengantar && kali > 1 && <div className="dorongan" aria-label={`Dorongan ${putaran} dari ${kali}`}>
          {[1, 2, 3].map(n => <span key={n} className={n < putaran || selesai ? 'penuh' : n === putaran ? 'kini' : ''}>{n}</span>)}
        </div>}
      </div>
      <button className="kendali-jeda" aria-label={jeda ? 'Teruskan' : 'Jeda'} aria-pressed={jeda}
        onClick={() => { nada.tutup(); setJeda(!jeda) }}>{jeda ? '▶' : 'Ⅱ'}</button>
      {jeda && <div className="istirahat"><button className="tombol" onClick={() => setJeda(false)}>▶ Lanjut bermain</button></div>}
      {pengantar || (pesta && selesai) ? (
        <div className="jalur-cerita">
          <div>
            <p>{pengantar === 'sapa' ? 'Kiko dan Bubu' : selesai ? 'Pesta kue stroberi' : 'Menuju kue stroberi'}</p>
            <ol aria-label="Perjalanan">
              {aksi.map((a, i) => <li key={a.kata} aria-current={i === nomor ? 'step' : undefined}>
                {i < nomor || selesai ? '✓' : i + 1}
              </li>)}
            </ol>
          </div>
          <button className="tombol" disabled={!aktif} onClick={() => pengantar ? setUrutan(urutan + 1) : lanjut()}>
            {pengantar ? 'Lanjut' : 'Peta'} →
          </button>
        </div>
      ) : <div className="papan-ketik" role="group" aria-label="Papan ketik">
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
      </div>}
    </section>
  )
}
