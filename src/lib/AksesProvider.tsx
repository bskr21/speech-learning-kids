import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { tamu, type Akses, type HakKeluarga } from './akses'

interface Sesi {
  akses: Akses
  cobaLagi: () => void
}

const Konteks = createContext<Sesi | null>(null)

export function AksesProvider({ children, muat }: { children: ReactNode, muat?: (signal: AbortSignal) => Promise<HakKeluarga> }) {
  const [akses, setAkses] = useState<Akses>(muat ? { status: 'memuat' } : tamu)
  const [percobaan, setPercobaan] = useState(0)

  useEffect(() => {
    if (!muat) return
    const controller = new AbortController()
    const { signal } = controller
    muat(signal).then(
      hak => { if (!signal.aborted) setAkses({ status: 'siap', ...hak }) },
      () => { if (!signal.aborted) setAkses({ status: 'gagal' }) },
    )
    return () => controller.abort()
  }, [muat, percobaan])

  function cobaLagi() {
    setAkses({ status: 'memuat' })
    setPercobaan(n => n + 1)
  }

  return <Konteks.Provider value={{ akses, cobaLagi }}>{children}</Konteks.Provider>
}

export function useAkses() {
  const sesi = useContext(Konteks)
  if (!sesi) throw new Error('AksesProvider hilang')
  return sesi
}
