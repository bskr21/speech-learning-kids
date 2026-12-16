import { useLayoutEffect, useRef, useState } from 'react'
import { dengarkan, type Pendengar } from './speech'
import { lanskap, useLanskap } from './layar'

export function useMikrofon(diam: () => void) {
  const [aktif, setAktif] = useState(false)
  const sesi = useRef<Pendengar | null>(null)
  const mendatar = useLanskap()

  function berhenti() {
    sesi.current?.stop()
    sesi.current = null
    setAktif(false)
  }

  useLayoutEffect(() => {
    if (!mendatar) berhenti()
    return () => {
      sesi.current?.stop()
      sesi.current = null
    }
  }, [mendatar])

  function mulai(cocok: (hasil: string[]) => boolean, benar: () => void,
    coba: (pesan: string) => void, cadangan: (pesan: string) => void) {
    if (!lanskap() || sesi.current) return
    diam()
    setAktif(true)
    const mic = dengarkan(
      hasil => {
        if (!lanskap() || !sesi.current || !cocok(hasil)) return
        berhenti()
        benar()
      },
      galat => {
        sesi.current = null
        setAktif(false)
        if (!lanskap()) return
        if (galat === 'not-allowed' || galat === 'service-not-allowed') {
          cadangan('Mikrofon tidak diizinkan. Pakai tombol, ya.')
        } else if (galat === 'no-speech') coba('Bubu belum mendengar. Yuk, coba lagi!')
        else if (galat) cadangan('Mikrofon tidak tersedia. Pakai tombol, ya.')
        else coba('Hampir! Ucapkan pelan-pelan, ya.')
      },
    )
    sesi.current = mic
    if (!mic) {
      setAktif(false)
      cadangan('Mikrofon tidak tersedia. Pakai tombol, ya.')
    }
  }
  return { aktif, mulai, berhenti }
}
