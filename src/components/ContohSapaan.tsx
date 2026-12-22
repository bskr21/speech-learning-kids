import { useRef, useState } from 'react'
import { aksiPaus } from '../data/paus'
import biasa from '../assets/sapaan.mp3'
import kustom from '../assets/sapaan-kustom.mp3'

const dialog = aksiPaus[0].pembuka
const contoh = [
  { label: 'Tanpa nama', suara: biasa, teks: dialog[0].teks + ' ' + dialog[3].teks },
  { label: 'Kenzra dan Ken', suara: kustom, teks: 'Hai, Kenzra! Aku Kiko, dan ini temanku Bubu. Mau ikut, Ken?' },
]

export default function ContohSapaan() {
  const pemutar = useRef<HTMLAudioElement>(null)
  const putaran = useRef(0)
  const [aktif, setAktif] = useState<string>()
  const [gagal, setGagal] = useState(false)

  function putar(suara: string) {
    const klip = pemutar.current!
    const nomor = ++putaran.current
    klip.pause()
    setGagal(false)
    if (aktif === suara) {
      setAktif(undefined)
      return
    }
    klip.src = suara
    setAktif(suara)
    klip.play().catch(() => {
      if (putaran.current !== nomor) return
      setAktif(undefined)
      setGagal(true)
    })
  }

  return <div>
    <h2>Contoh nama sapaan di dalam cerita</h2>
    <p>Dengarkan gratis. Memutar contoh tidak menambah pesanan.</p>
    <div className="pilih-sapaan" role="group" aria-label="Dengarkan contoh sapaan">
      {contoh.map(({ label, suara }) => <button key={label} type="button"
        aria-label={(aktif === suara ? 'Hentikan contoh ' : 'Putar contoh ') + label}
        aria-pressed={aktif === suara} onClick={() => putar(suara)}>
        <span aria-hidden="true">{aktif === suara ? '■' : '▶'}</span>{label}
      </button>)}
    </div>
    <audio ref={pemutar} onEnded={() => setAktif(undefined)} />
    {gagal && <p role="alert">Suara belum bisa diputar. Baca teksnya di bawah.</p>}
    <details><summary className="cursor-pointer py-2 font-bold underline">Teks contoh suara</summary>
      {contoh.map(({ label, teks }) => <p key={label} className="mb-2"><strong>{label}</strong> · “{teks}”</p>)}
    </details>
  </div>
}
