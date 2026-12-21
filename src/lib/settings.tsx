import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { rekaman } from './audio'

export type Kapital = 'kecil' | 'KAPITAL'
export interface Pengaturan {
  kapital: Kapital
  suara: boolean
}
const KUNCI = 'pk:pengaturan'
const awal: Pengaturan = { kapital: 'KAPITAL', suara: true }

function baca(): Pengaturan {
  try {
    return { ...awal, ...JSON.parse(localStorage.getItem(KUNCI) ?? '{}') }
  } catch {
    return awal
  }
}

interface Ctx {
  p: Pengaturan
  set: (u: Partial<Pengaturan>) => void
  tampil: (s: string) => string
}
const C = createContext<Ctx | null>(null)

export function PengaturanProvider({ children }: { children: ReactNode }) {
  const [p, setP] = useState<Pengaturan>(baca)
  useEffect(() => {
    try { localStorage.setItem(KUNCI, JSON.stringify(p)) } catch { /* mode privat */ }
  }, [p])
  const v = useMemo<Ctx>(
    () => ({
      p: { ...p, suara: Boolean(rekaman && p.suara) },
      set: (u) => setP((x) => ({ ...x, ...u })),
      tampil: (s) => (p.kapital === 'KAPITAL' ? s.toLocaleUpperCase('id-ID') : s.toLocaleLowerCase('id-ID')),
    }),
    [p],
  )
  return <C.Provider value={v}>{children}</C.Provider>
}

export function usePengaturan() {
  const c = useContext(C)
  if (!c) throw new Error('PengaturanProvider hilang')
  return c
}
