import { useEffect, useEffectEvent, useState } from 'react'
import type { Gerak } from '../data/cerita'
import { jedaEjaMs, klip } from '../data/suara'
import { bacaan, type Bagian } from '../lib/bacaan'
import type { Klip } from '../data/suara'
import type { Nada } from '../lib/nada'

export function useBacaan(gerak: Gerak, aktif: boolean, suara: boolean, nada: Nada, selesai: () => void) {
  const [bagian, setBagian] = useState<Bagian>()
  const tutup = useEffectEvent(selesai)

  useEffect(() => {
    if (!aktif) return
    const urutan = bacaan(gerak)
    let timer: number
    let indeks = -1

    function selesaiBaca() {
      window.clearTimeout(timer)
      setBagian(undefined)
      tutup()
    }

    // Jika audio diblokir atau terputus, lanjutkan bagian yang tersisa secara visual.
    function tanpaSuara() {
      nada.pemandu.diam()
      const item = urutan[++indeks]
      if (!item) return selesaiBaca()
      setBagian(item)
      timer = window.setTimeout(tanpaSuara, item.indeks !== undefined ? 430 + jedaEjaMs : 2300)
    }

    // Selama antrean masih berkurang, tunggu sampai huruf terakhir dibaca.
    let sisa = nada.pemandu.sisaHuruf
    function cekAntrean() {
      if (nada.pemandu.sisaHuruf >= sisa || !nada.pemandu.berbicara) return tanpaSuara()
      sisa = nada.pemandu.sisaHuruf
      timer = window.setTimeout(cekAntrean, 1500)
    }

    const rekaman = urutan.map(b => b.nama)
    if (suara && rekaman.every((n): n is Klip => n !== null)) {
      timer = window.setTimeout(cekAntrean, 2500)
      nada.baca(rekaman, i => {
        window.clearTimeout(timer)
        indeks = i
        setBagian(urutan[i])
        timer = window.setTimeout(tanpaSuara, klip[rekaman[i]][1] + jedaEjaMs + 1000)
      }, selesaiBaca)
    } else tanpaSuara()

    return () => {
      window.clearTimeout(timer)
      setBagian(undefined)
    }
  }, [gerak, aktif, suara, nada])
  return aktif ? bagian : undefined
}
