import { useEffect, useRef, useState } from 'react'
import { klipNama } from '../lib/audioNama'

export default function SuaraNama() {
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
    <audio ref={audio} src={klipNama} preload="none" onPlay={() => setMain(true)} onPause={() => setMain(false)} />
    <button type="button" className="tombol polos" aria-label={main ? 'Hentikan sapaan' : 'Putar sapaan nama'}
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
