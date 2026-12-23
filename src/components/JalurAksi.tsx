import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { hurufKetik, langkahKetik, perintah } from '../lib/ketik'
import { lanskap, useLanskap } from '../lib/layar'
import { dialog as dialogBatu } from '../data/aksi'
import { hitungNada } from '../data/paus'
import { Teluk } from './Teluk'
import { Malam } from './Malam'
import { Konser } from './Konser'
import { nadaTetes } from '../data/konser'
import { RelKereta } from './Kereta'
import { SuratNaga } from './Naga'
import { diGua, punyaNaskahSuara, diKereta, diKonser, diLangit, diTeluk, layangan, type Cerita, type Gerak } from '../data/cerita'
import { dialogLayangan } from '../data/layangan'
import { Kebun } from './Kebun'
import { klip } from '../data/suara'
import { huruf, type Respons } from '../lib/panduan'
import { sapaAwal } from '../lib/nama'
import { Jeda } from './Jeda'
import { Perayaan } from './Perayaan'
import { useBacaan } from './useBacaan'
import { usePengaturan } from '../lib/settings'
import { labelMain, progresCerita } from '../lib/progres'
import type { FaseSuara } from '../lib/pemutarSapaan'
import type { Nada } from '../lib/nada'
import { Adegan, durasiLintasan } from './Adegan'

const dialog = { ...dialogBatu, ...dialogLayangan }

interface JalurProps {
  cerita: Cerita
  tuntas: string[]
  pilih: (gerak: Gerak) => void
}

export function PetaAksi({ cerita, tuntas, pilih }: JalurProps) {
  const { tampil } = usePengaturan()
  const { wilayah, aksi } = cerita
  const { jumlah, berikut } = progresCerita(tuntas, cerita)
  return (
    <section className="jalur kartu" aria-labelledby="jalur">
      <div className="pengantar">
        <h2 className="judul-bab" id="jalur">Peta misi</h2>
        <p>{cerita.tujuan}</p>
        <strong>{jumlah}/{aksi.length} misi</strong>
      </div>
      <button className="tombol mb-4" onClick={() => pilih(berikut ?? aksi[0])}>{labelMain({ jumlah, berikut })} <span aria-hidden="true">→</span></button>
      <div className="tingkat">
        {wilayah.map((nama, i) => (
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
  faseSuara: FaseSuara
  namaAnak?: string
  namaSapa?: string
  ulang: () => void
  cerita: Cerita
  gerak: Gerak
  nada: Nada
  hadiah: () => void
  bunyi: (n: number) => void
  lanjut: () => void
}

const baris = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']

export function Tantangan({ faseSuara, namaAnak, namaSapa, ulang, cerita, gerak, nada, hadiah, bunyi, lanjut }: TantanganProps) {
  const { p, tampil } = usePengaturan()
  const mendatar = useLanskap()
  const [jumlah, setJumlah] = useState(0)
  const [respons, setRespons] = useState<Respons>()
  const [petunjuk, setPetunjuk] = useState(false)
  const [putarUlang, putar] = useState(0)
  const [gagal, setGagal] = useState(false)
  useEffect(() => {
    nada.pemandu.laporGagal = setGagal
    return () => { nada.pemandu.laporGagal = undefined }
  }, [nada])
  const [urutan, setUrutan] = useState(0)
  const pengantar = gerak.pembuka[urutan]
  const { aksi } = cerita
  const laut = diTeluk(gerak)
  const malam = diLangit(gerak)
  const hujan = diKonser(gerak)
  const denting = hujan && gerak.kata === 'tetes' && urutan === 1
  const rel = diKereta(gerak)
  const gua = diGua(gerak)
  const bernaskah = punyaNaskahSuara(gerak)
  const instruksi = !bernaskah ? null : 'instruksi' in gerak ? gerak.instruksi : gerak.kata
  const lintasan = laut && gerak.kata === 'dengar' && urutan === 3
  const pesta = gerak === aksi.at(-1)
  const nomor = aksi.indexOf(gerak)
  const teksPembuka = typeof pengantar === 'object' ? pengantar.teks : dialog[pengantar]
  const pembuka = nomor === 0 && urutan === 0 ? sapaAwal(teksPembuka, namaSapa ?? namaAnak) : teksPembuka
  const [jeda, setJeda] = useState(false)
  const [tersembunyi, setTersembunyi] = useState(document.hidden)
  const aktif = mendatar && !jeda && !tersembunyi
  const { kata, posisi, selesai, target, progres } = langkahKetik(gerak, jumlah)

  const [merayakan, setMerayakan] = useState(false)
  const bagian = useBacaan(gerak, aktif && selesai && !merayakan, p.suara, nada, () => {
    if (pesta) setMerayakan(true)
    else lanjut()
  })

  const tokoh = typeof pengantar === 'object' ? pengantar.tokoh : bagian?.tokoh

  function ketik(h: string) {
    if (!aktif || !lanskap() || document.hidden || pengantar || selesai || !huruf(h)) return
    setPetunjuk(false)
    const jawaban = nada.panduan.ketik(h, target, kata[posisi + 1])
    setRespons(jawaban)
    const akhirKata = posisi + 1 === kata.length
    if (p.suara && bernaskah) nada.tanggapi(jawaban)
    if (h !== target) return
    setJumlah(jumlah + 1)
    if (akhirKata) hadiah()
    if (gua && (kata === 'ketuklah' || kata === 'jembatan')) {
      if (p.suara && !akhirKata) nada.efek('papan')
    } else if (rel) {
      if (!p.suara) return
      if (akhirKata && (kata === 'peluit' || kata === 'bulu')) nada.peluit(true)
      else if (akhirKata && (kata === 'bunyikan' || kata === 'berangkat')) nada.peluit(false)
      else if (kata === 'karcis' || kata === 'berangkat') nada.efek('papan')
      else bunyi(jumlah)
    } else if (hujan) {
      const not = nadaTetes(gerak.kata, jumlah + 1)
      if (p.suara && not !== null) nada.konser(not, nomor >= 6, nomor >= 7, pesta)
    } else if (laut && hitungNada(gerak.kata, jumlah+1) > hitungNada(gerak.kata, jumlah)) {
      if (p.suara) {
        nada.paus(hitungNada(gerak.kata, jumlah), kata === 'kanan')
        if (akhirKata && kata === 'nyanyi') nada.laguPaus(true, 1.1)
        if (akhirKata && kata === 'panggil') nada.paus(2, true)
      }
    } else if (!akhirKata) bunyi(jumlah)
    if (p.suara && gerak.kata === 'menyeberang') nada.efek('papan')
    if (p.suara && gerak.kata === 'dorong' && akhirKata) nada.efek('batu')
  }

  const tekan = useEffectEvent((e: KeyboardEvent) => {
    const h = hurufKetik(e)
    if (!h || !aktif || pengantar || selesai || !lanskap() || document.hidden) return
    // Saat mengeja, huruf seperti C milik permainan, bukan pintasan panel komentar.
    e.stopImmediatePropagation()
    ketik(h)
  })
  const latar = useEffectEvent(() => {
    if (document.hidden) nada.tutup()
    setTersembunyi(document.hidden)
  })
  const maju = useEffectEvent(() => setUrutan(urutan + 1))

  useEffect(() => {
    const tombol = (e: KeyboardEvent) => tekan(e)
    const visibilitas = () => latar()
    window.addEventListener('keydown', tombol, true)
    document.addEventListener('visibilitychange', visibilitas)
    return () => {
      window.removeEventListener('keydown', tombol, true)
      document.removeEventListener('visibilitychange', visibilitas)
    }
  }, [])

  const menyapa = faseSuara === 'sapaan'
  const tadiMenyapa = useRef(false)
  useEffect(() => {
    const usai = tadiMenyapa.current && !menyapa
    tadiMenyapa.current = menyapa
    if (!aktif || !pengantar || menyapa) return
    // Klip Paus Kecil meringkas pembuka langsung ke ajakan Kiko di dialog keempat.
    if (usai && faseSuara === 'narasi' && laut && nomor === 0 && urutan < 3) {
      setUrutan(3)
    } else if (usai && nomor === 0 && urutan === 0 && teksPembuka === dialog.sapa) {
      maju()
    }
  }, [aktif, menyapa, faseSuara, laut, nomor, urutan, teksPembuka, pengantar])

  useEffect(() => {
    if (!aktif || !pengantar || menyapa) return
    // Biarkan teks terbaca juga tanpa suara. Batasi waktu jika audio diblokir.
    const durasiSuara = p.suara && typeof pengantar === 'string' ? klip[pengantar][1] + 350 : 0
    const waktuBaca = Math.max(2500, pembuka.length * 82, durasiSuara)
    const durasi = Math.max(waktuBaca, lintasan || pengantar === 'kue' || pengantar === 'tujuanLayang' ? durasiLintasan : 0)
    const batas = performance.now() + durasi + 2000
    function cek() {
      if (nada.pemandu.berbicara && performance.now() < batas) timer = window.setTimeout(cek, 100)
      else maju()
    }
    let timer = window.setTimeout(cek, durasi)
    return () => window.clearTimeout(timer)
  }, [aktif, menyapa, nada, pengantar, pembuka, lintasan, putarUlang, p.suara])

  const pandu = useEffectEvent(() => {
    if (selesai) return
    if (denting) nada.konser(0)
    if (lintasan) nada.laguPaus(false)
    if (instruksi && typeof pengantar !== 'object') nada.ucap(pengantar ?? instruksi)
  })

  useEffect(() => {
    if (!aktif || !p.suara || merayakan || menyapa) return
    pandu()
    return () => nada.pemandu.diam()
  }, [aktif, menyapa, p.suara, nada, pengantar, merayakan, putarUlang])

  useEffect(() => {
    if (!aktif || !p.suara) return
    if (hujan || rel || gua) return
    if (malam) {
      if (!merayakan) return
      nada.mainkan(4)
      const denting = window.setTimeout(() => nada.mainkan(7), 650)
      return () => window.clearTimeout(denting)
    }
    if (laut) {
      if (!merayakan) return
      const duet = () => { nada.laguPaus(false); nada.laguPaus(true, 1.55) }
      duet()
      const timer = window.setInterval(duet, 4000)
      return () => window.clearInterval(timer)
    }
    if (pesta) return nada.musik(merayakan)
    const timer = window.setInterval(() => nada.efek('burung'), 5100)
    return () => window.clearInterval(timer)
  }, [aktif, p.suara, nada, pesta, merayakan, laut, malam, hujan, rel, gua])

  function pesan() {
    if (pengantar) return pembuka
    if (bagian) return bagian.teks
    if (selesai) return gerak.hasil
    if (respons) return respons.teks(tampil)
    const misi = gerak.misi.replace('DORONG', tampil('dorong'))
    return namaAnak ? `${namaAnak}, ${misi.charAt(0).toLowerCase()}${misi.slice(1)}` : misi
  }

  const balon = (
    <div className={pengantar || bagian?.tokoh ? 'ucapan dialog' : selesai ? 'ucapan sukses' : 'ucapan'}>
      <p role="status">{tokoh && <strong>{tokoh}</strong>}{pesan()}</p>
      {bagian?.kotak && <div className="ejaan bacaan" role="group" aria-label={bagian.kotak.join(' ')}>
        {bagian.kotak.map((teks, i) =>
          <span key={i} className={bagian.indeks === i ? 'dibaca' : 'masuk'}>{tampil(teks)}</span>)}
      </div>}
      {!pengantar && !selesai && <div className="ejaan" role="group" aria-label={`Ketik ${tampil(kata)}`}>
        {[...kata].map((h, i) =>
          <span key={i} className={i < posisi ? 'masuk' : i === posisi ? 'ditunggu' : ''}>
            {tampil(h)}
          </span>)}
      </div>}
    </div>
  )
  const permainan = merayakan ? <Perayaan nada={nada} aktif={aktif} cerita={cerita} /> : (
    <>
      {gua
        ? <SuratNaga kata={gerak.kata} jumlah={jumlah} tokoh={tokoh}>{balon}</SuratNaga>
        : rel
        ? <RelKereta kata={gerak.kata} jumlah={jumlah} tokoh={tokoh}>{balon}</RelKereta>
        : hujan
        ? <Konser kata={gerak.kata} jumlah={denting ? gerak.kata.length : jumlah} tokoh={tokoh}>{balon}</Konser>
        : malam
        ? <Malam kata={gerak.kata} jumlah={jumlah} urutan={urutan} bacaSuku={bagian?.sukuKata}
            tokoh={gerak.pembuka[urutan]?.tokoh}>{balon}</Malam>
        : laut
        ? <Teluk kata={gerak.kata} jumlah={jumlah} tokoh={gerak.pembuka[urutan]?.tokoh} lintasan={lintasan}>{balon}</Teluk>
        : 'suku' in gerak
        ? <Kebun kata={gerak.kata} progres={progres} tujuan={pengantar === 'tujuanLayang'}>{balon}</Kebun>
        : <Adegan gerak={gerak} progres={progres} jumlah={jumlah} kata={tampil(kata)} tujuan={pengantar === 'kue'}>{balon}</Adegan>}
      {pengantar || (pesta && selesai) ? (
        <div className="jalur-cerita">
          <div>
            <p>{pengantar === 'sapa' ? 'Kiko dan Bubu' :
              gua ? (selesai ? 'Ulang tahun Naga' : cerita.wilayah[Math.floor(nomor / 3)]) :
              rel ? (selesai ? 'Parade mainan' : cerita.wilayah[Math.floor(nomor / 3)]) :
              hujan ? (selesai ? 'Konser kebun' : cerita.wilayah[Math.floor(nomor / 3)]) :
              malam ? (selesai ? 'Salam selamat tidur' : cerita.wilayah[Math.floor(nomor / 3)]) :
              laut ? (selesai ? 'Hujan pelangi' : cerita.wilayah[Math.floor(nomor / 3)]) :
              cerita === layangan ? (selesai ? 'Pesta layangan' : pengantar === 'tujuanLayang' ? '9 misi menuju langit' : cerita.wilayah[Math.floor(nomor / 3)]) :
              pengantar === 'kue' ? `${aksi.length} misi menuju kue stroberi` :
              selesai ? 'Pesta kue stroberi' : 'Menuju kue stroberi'}</p>
            <ol aria-label="Perjalanan">
              {aksi.map((a, i) => <li key={a.kata} aria-current={i === nomor ? 'step' : undefined}>
                {i < nomor || selesai ? '✓' : i + 1}
              </li>)}
            </ol>
          </div>
          {pengantar && bernaskah && p.suara && (
            <button className="tombol polos" disabled={!aktif} aria-label="Ulangi suara" onClick={() => putar(n => n + 1)}>
              ↻ Ulangi
            </button>
          )}
          <button className="tombol" disabled={!aktif} onClick={() => pengantar ? setUrutan(urutan + 1) : setMerayakan(true)}>
            {pengantar ? 'Lanjut' : rel ? 'Parade' : hujan ? 'Konser' : malam ? 'Salam' : 'Pesta'} →
          </button>
        </div>
      ) : <div className="papan-ketik" role="group" aria-label="Keyboard">
        <p className="sr-only" aria-live="polite">{selesai ? gerak.hasil : `Huruf berikutnya ${tampil(target)}`}</p>
        {baris.map(teks =>
          <div key={teks}>
            {[...teks].map(h =>
              <button key={h} disabled={!aktif || selesai} onClick={() => ketik(h)}
                className={petunjuk && h === target ? 'cari' : ''}>
                {tampil(h)}
              </button>)}
          </div>)}
        {p.suara && instruksi && <button className="bantuan ulang" disabled={!aktif || selesai}
          aria-label="Ulangi panduan" onClick={() => nada.ucap(instruksi)}>
          <span aria-hidden="true">↻</span> Ulangi
        </button>}
        <button className="bantuan petunjuk-ketik" disabled={!aktif || selesai}
          aria-pressed={petunjuk} onClick={() => {
            setPetunjuk(true)
            if (p.suara && bernaskah && huruf(target)) nada.ucap(target)
          }}>
          <span aria-hidden="true">💡</span> Petunjuk
        </button>
      </div>}
    </>
  )

  return (
    <section className={`tantangan ${aktif ? '' : 'jeda'}`} aria-label="Petualangan mengetik">
      {permainan}
      {gagal && p.suara && !merayakan && <p role="status" className="gagal-suara">Suara belum tersedia. Ikuti teks, ya!</p>}
      <button className="kendali-jeda" aria-label="Jeda" aria-haspopup="dialog"
        onClick={() => { nada.tutup(); setJeda(true) }}>Ⅱ</button>
      {jeda && mendatar && <Jeda namaAnak={namaAnak} judul={`${cerita.judul} · Misi ${nomor + 1}`}
        lanjut={() => setJeda(false)} ulang={ulang} />}
    </section>
  )
}
