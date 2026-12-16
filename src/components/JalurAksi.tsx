import { useState } from 'react'
import { aksi, tingkat, type Aksi } from '../data/aksi'
import { usePengaturan } from '../lib/settings'
import { dukungSuara, ucapkan } from '../lib/speech'
import { LatihanBaca } from './LatihanBaca'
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
        <p>Ucapkan atau eja kata untuk menggerakkan Kiko dan Bubu.</p>
        <strong>{jumlah}/{aksi.length} aksi</strong>
      </div>
      <div className="tingkat">
        {tingkat.map((nama, i) => (
          <div key={nama}>
            <h3>{i + 1} · {nama}</h3>
            <div className="daftar-aksi">
              {aksi.filter(a => a.level === i + 1).map(a => (
                <button key={a.kata} onClick={() => pilih(a)}>
                  {tampil(a.kata)}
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

interface TantanganProps extends JalurProps {
  gerak: Aksi
  diam: () => void
  hadiah: (kata: string) => void
  bunyi: (n: number) => void
  kembali: () => void
}

export function Tantangan({ gerak, tuntas, pilih, diam, hadiah, bunyi, kembali }: TantanganProps) {
  const { p, tampil } = usePengaturan()
  const [eja, setEja] = useState(false)
  const [berhasil, setBerhasil] = useState(false)
  const [ulang, setUlang] = useState(0)
  const { kata } = gerak
  const belum = aksi.filter(a => !tuntas.includes(a.kata))
  const berikut = belum.find(a => aksi.indexOf(a) > aksi.indexOf(gerak)) ?? belum[0]

  function lanjut() {
    if (!berikut) return kembali()
    setBerhasil(false)
    pilih(berikut)
  }

  return (
    <section className="tantangan kartu" aria-label="Latihan kata aksi">
      <div className="arena">
        <Adegan key={kata + ulang} gerak={gerak} berhasil={berhasil} />
        {!berhasil && <p className="misi">{gerak.misi}</p>}
      </div>
      {berhasil ? (
        <div className="latihan">
          <div className="petunjuk">
            <strong>{berikut ? '★ Hebat! Kamu dapat satu bintang!' : '★ Semua aksi berhasil!'}</strong>
            <h2 className="perintah">{tampil(kata)}</h2>
            <p role="status">{gerak.hasil}</p>
          </div>
          <div className="jawab">
            <button className="tombol" autoFocus onClick={lanjut}>{berikut ? 'Lanjut →' : 'Kembali ke peta'}</button>
            <button className="tombol polos" onClick={() => { setUlang(ulang + 1); bunyi(4) }}>Ulangi gerakan</button>
            {p.suara && dukungSuara() &&
              <button className="tombol polos" onClick={() => ucapkan(kata, p.kecepatan)}>Dengar kata</button>}
          </div>
        </div>
      ) : (
        <LatihanBaca kata={kata} eja={eja} setEja={setEja} diam={diam} bunyi={bunyi}
          benar={() => { setBerhasil(true); hadiah(kata) }} />
      )}
    </section>
  )
}
