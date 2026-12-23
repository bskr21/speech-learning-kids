import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { tamu, type Akses, type HakKeluarga } from './akses'

interface Sesi {
  akses: Akses
  cobaLagi: (keluar?: boolean) => void
  segarkan: () => void
  kedaluwarsa: boolean
}

const Konteks = createContext<Sesi | null>(null)

export function AksesProvider({ children, muat }: { children: ReactNode, muat?: (signal: AbortSignal) => Promise<HakKeluarga> }) {
  const [akses, setAkses] = useState<Akses>(muat ? { status: 'memuat' } : tamu)
  const pernahMasuk = useRef(false)
  const [kedaluwarsa, setKedaluwarsa] = useState(false)
  const [percobaan, setPercobaan] = useState(0)

  const segarkan = useCallback(() => setPercobaan(n => n + 1), [])

  useEffect(() => {
    if (!muat) return
    let controller: AbortController
    let timer: number | undefined
    function tungguAudio() {
      timer = window.setTimeout(() => periksa(true), 10000)
    }
    function periksa(cekAudio = false) {
      window.clearTimeout(timer)
      controller?.abort()
      controller = new AbortController()
      const { signal } = controller
      muat!(signal).then(
        hak => {
          if (signal.aborted) return
          if (hak.idAkun || pernahMasuk.current) setKedaluwarsa(!hak.idAkun)
          pernahMasuk.current = !!hak.idAkun
          setAkses({ status: 'siap', ...hak })
          if (hak.audio === 'diproses') tungguAudio()
        },
        () => {
          if (signal.aborted) return
          // Gangguan saat mengecek audio tidak memutus permainan yang masih berhak.
          if (cekAudio) tungguAudio()
          else setAkses({ status: 'gagal' })
        },
      )
    }
    const fokus = () => periksa()
    function kembali(event: PageTransitionEvent) {
      if (event.persisted) periksa()
    }
    periksa()
    window.addEventListener('pageshow', kembali)
    window.addEventListener('focus', fokus)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
      window.removeEventListener('pageshow', kembali)
      window.removeEventListener('focus', fokus)
    }
  }, [muat, percobaan])

  const batas = akses.status === 'siap' ? akses.berlakuHingga : undefined
  useEffect(() => {
    if (!batas) return
    let timer: number
    function cek() {
      const sisa = batas! - Date.now()
      if (sisa > 0) timer = window.setTimeout(cek, Math.min(sisa, 2147483647))
      else {
        setAkses(tamu)
        setKedaluwarsa(true)
      }
    }
    cek()
    return () => window.clearTimeout(timer)
  }, [batas])

  function cobaLagi(keluar = false) {
    if (keluar) {
      pernahMasuk.current = false
      setKedaluwarsa(false)
    }
    setAkses({ status: 'memuat' })
    segarkan()
  }

  return <Konteks.Provider value={{ akses, cobaLagi, segarkan, kedaluwarsa }}>{children}</Konteks.Provider>
}

export function useAkses() {
  const sesi = useContext(Konteks)
  if (!sesi) throw new Error('AksesProvider hilang')
  return sesi
}
