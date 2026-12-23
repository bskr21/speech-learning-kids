import { useLayoutEffect, useRef, useState } from 'react'
import type { Cerita } from '../data/cerita'
import { layananAudio } from '../lib/audioNama'
import { useAkses } from '../lib/AksesProvider'
import { pemilikSapaan, putarSapaan, type FaseSuara } from '../lib/pemutarSapaan'

interface Props {
  cerita: Cerita
  pembuka: boolean
  ubahFase: (fase: FaseSuara) => void
}

export default function SuaraNama({ cerita, pembuka, ubahFase }: Props) {
  const { akses } = useAkses()
  const pemilik = layananAudio ? pemilikSapaan(cerita, akses) : undefined
  const putaran = useRef<{ controller: AbortController, id?: string } | null>(null)
  const [main, setMain] = useState(false)
  const [gagal, setGagal] = useState(false)

  function diam() {
    putaran.current?.controller.abort()
    putaran.current = null
    setMain(false)
    ubahFase('diam')
  }

  // Permainan yang sudah memakai salam umum tetap berjalan saat status menjadi siap.
  useLayoutEffect(() => {
    const id = putaran.current?.id
    if (id && id !== pemilik?.idSapaan) diam()
  }, [pemilik?.idSapaan])

  useLayoutEffect(() => {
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

  async function putar() {
    if (putaran.current) return diam()
    const controller = new AbortController()
    putaran.current = { controller, id: pemilik?.idSapaan }
    setMain(true)
    ubahFase('sapaan')
    setGagal(false)
    try {
      await putarSapaan(pemilik, cerita, pembuka, controller.signal, ubahFase)
    } catch {
      if (!controller.signal.aborted) setGagal(true)
    } finally {
      if (putaran.current?.controller === controller) diam()
    }
  }

  return <>
    <button type="button" className="tombol polos" aria-label={main ? 'Hentikan sapaan' : pemilik ? 'Putar sapaan nama' : 'Putar sapaan tanpa nama'}
      onClick={putar}>
      <span aria-hidden="true">{main ? '⏹' : '🔊'}</span>
    </button>
    {gagal && <span role="status">Ikuti teks, ya!</span>}
  </>
}
