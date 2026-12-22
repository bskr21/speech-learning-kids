import { useEffect, useRef, useState } from 'react'
import { klipNama } from '../lib/audioNama'
import netral from '../assets/sapaan-netral.mp3'

export default function SuaraNama({ gunakanNama }: { gunakanNama: boolean }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [main, setMain] = useState(false)
  const [gagal, setGagal] = useState(false)
  useEffect(() => {
    const klip = audio.current!
    const diam = () => klip.pause()
    const jeda = (e: FocusEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('dialog')) diam()
    }
    document.addEventListener('focusin', jeda)
    document.addEventListener('visibilitychange', diam)
    window.addEventListener('blur', diam)
    return () => {
      diam()
      document.removeEventListener('focusin', jeda)
      document.removeEventListener('visibilitychange', diam)
      window.removeEventListener('blur', diam)
    }
  }, [])
  return <>
    <audio ref={audio} src={gunakanNama ? klipNama : netral} preload="none" onPlay={() => setMain(true)} onPause={() => setMain(false)} />
    <button type="button" className="tombol polos" aria-label={main ? 'Hentikan sapaan' : gunakanNama ? 'Putar sapaan nama' : 'Putar sapaan tanpa nama'}
      onClick={() => {
        const klip = audio.current!
        setGagal(false)
        if (!klip.paused) klip.pause()
        else {
          klip.currentTime = 0
          klip.play().catch(() => { setMain(false); setGagal(true) })
        }
      }}>
      <span aria-hidden="true">{main ? '⏹' : '🔊'}</span>
    </button>
    {gagal && <span role="status">Suara belum bisa diputar.</span>}
  </>
}
