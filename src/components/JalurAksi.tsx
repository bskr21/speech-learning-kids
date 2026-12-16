import { useEffect, useEffectEvent, useState } from 'react'
import { hurufKetik, langkahKetik, perintah } from '../lib/ketik'
import { lanskap, useLanskap } from '../lib/layar'
import { aksi, dialog, wilayahAksi, type Aksi } from '../data/aksi'
import { klip } from '../data/suara'
import { huruf, panduan } from '../lib/bacaan'
import { useBacaan } from './useBacaan'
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

export function Tantangan({ gerak, nada, hadiah, bunyi, lanjut }: TantanganProps) {
  const { p, tampil } = usePengaturan()
  const mendatar = useLanskap()
  const [jumlah, setJumlah] = useState(0)
  const [respons, setRespons] = useState<{ h: string, benar: boolean }>()
  const [membaca, setMembaca] = useState(false)
  const [petunjuk, setPetunjuk] = useState(false)
  const [urutan, setUrutan] = useState(0)
  const pengantar = gerak.pembuka[urutan]
  const pesta = gerak.kata === 'menari'
  const nomor = aksi.indexOf(gerak)
  const [jeda, setJeda] = useState(false)
  const [tersembunyi, setTersembunyi] = useState(document.hidden)
  const aktif = mendatar && !jeda && !tersembunyi
  const { kata, posisi, selesai, target, kali, putaran, progres } = langkahKetik(gerak, jumlah)

  const bagian = useBacaan(gerak, aktif && membaca, p.suara, nada, () => {
    if (selesai) return lanjut()
    setMembaca(false)
    setRespons(undefined)
    if (p.suara && huruf(target)) nada.ucap(putaran === 2 ? 'dua' : 'satu', 'ayoCari', target)
  })

  function ketik(h: string) {
    if (!aktif || !lanskap() || document.hidden || pengantar || selesai || !huruf(h)) return
    // Pada dua dorongan awal, anak boleh langsung mulai mengetik lagi.
    if (membaca) setMembaca(false)
    setPetunjuk(false)
    setRespons({ h, benar: h === target })
    const akhirKata = posisi + 1 === kata.length
    if (p.suara) nada.ucap(...panduan(h, target, akhirKata ? '' : kata[posisi + 1], posisi))
    if (h !== target) return
    setJumlah(jumlah + 1)
    if (akhirKata) setMembaca(true)
    const lengkap = akhirKata && putaran === kali
    if (lengkap) hadiah()
    else bunyi(jumlah)
    if (p.suara && gerak.kata === 'menyeberang') nada.efek('papan')
    if (p.suara && gerak.kata === 'dorong' && akhirKata) nada.efek('batu')
  }

  const tekan = useEffectEvent((e: KeyboardEvent) => {
    const h = hurufKetik(e)
    if (h) ketik(h)
  })
  const latar = useEffectEvent(() => {
    if (document.hidden) nada.tutup()
    setTersembunyi(document.hidden)
  })
  const maju = useEffectEvent(() => setUrutan(urutan + 1))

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
    if (!aktif || !pengantar) return
    // Biarkan teks terbaca juga tanpa suara. Batasi waktu jika audio diblokir.
    const durasi = klip[pengantar][1] + 300
    const batas = performance.now() + durasi + 2000
    function cek() {
      if (nada.pemandu.berbicara && performance.now() < batas) timer = window.setTimeout(cek, 100)
      else maju()
    }
    let timer = window.setTimeout(cek, durasi)
    return () => window.clearTimeout(timer)
  }, [aktif, nada, pengantar])

  function ulangi() {
    if (putaran > 1) nada.ucap(putaran === 2 ? 'dua' : 'satu')
    else nada.ucap(gerak.kata)
  }
  const pandu = useEffectEvent(() => {
    if (membaca) return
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

  function pesan() {
    if (pengantar) return dialog[pengantar]
    if (bagian) return bagian.teks
    if (membaca) return selesai ? gerak.hasil : 'Berhasil!'
    if (!respons) return gerak.misi.replace('DORONG', tampil('dorong'))
    const h = tampil(respons.h)
    const cari = tampil(target)
    if (!respons.benar) return `Wah, itu huruf ${h}. Ayo cari huruf ${cari}!`
    return posisi % 2
      ? `${h}, mantap! Sekarang cari huruf ${cari}.`
      : `${h}, betul! Selanjutnya huruf ${cari}.`
  }

  return (
    <section className={`tantangan ${aktif ? '' : 'jeda'}`} aria-label="Petualangan mengetik">
      <Adegan gerak={gerak} progres={progres} jumlah={jumlah} kata={tampil(kata)} tujuan={pengantar === 'kue'} />
      <div className={pengantar ? 'ucapan dialog' : membaca ? 'ucapan sukses' : 'ucapan'}>
        <p role="status">{pesan()}</p>
        {bagian?.kotak && <div className="ejaan bacaan" role="group" aria-label={bagian.kotak.join(' ')}>
          {bagian.kotak.map((teks, i) =>
            <span key={i} className={bagian.indeks === i ? 'dibaca' : 'masuk'}>{tampil(teks)}</span>)}
        </div>}
        {!pengantar && !membaca && <div className="ejaan" role="group" aria-label={`Ketik ${tampil(kata)}`}>
          {[...kata].map((h, i) =>
            <span key={i} className={i < posisi ? 'masuk' : i === posisi ? 'ditunggu' : ''}>
              {tampil(h)}
            </span>)}
        </div>}
        {!pengantar && !membaca && kali > 1 && <div className="dorongan" aria-label={`Dorongan ${putaran} dari ${kali}`}>
          {[1, 2, 3].map(n => <span key={n} className={n < putaran ? 'penuh' : n === putaran ? 'kini' : ''}>{n}</span>)}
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
        {p.suara && <button className="bantuan ulang" disabled={!aktif || membaca}
          aria-label="Ulangi panduan" onClick={ulangi}>
          <span aria-hidden="true">↻</span> Ulangi
        </button>}
        <button className="bantuan petunjuk-ketik" disabled={!aktif || membaca}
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
