import { useEffect, useEffectEvent, useState } from 'react'
import type { Gerak } from '../data/cerita'
import { jedaEjaMs, klip, type Klip } from '../data/suara'
import { bacaan, type Bagian } from '../lib/bacaan'
import type { Nada } from '../lib/nada'

export function useBacaan(gerak: Gerak, aktif: boolean, suara: boolean, nada: Nada, selesai: () => void, tunda = 0) {
  const [bagian, setBagian] = useState<Bagian>()
  const tutup = useEffectEvent(selesai)

  useEffect(() => {
    if (!aktif) return
    const urutan = bacaan(gerak)
    let timer: number
    let indeks = 0
    let tersedia = suara
    let sisa = nada.pemandu.sisaHuruf

    function gagal() {
      nada.pemandu.diam()
      tersedia = false
      lanjut()
    }

    function cekAntrean() {
      if (nada.pemandu.sisaHuruf >= sisa || !nada.pemandu.berbicara) return gagal()
      sisa = nada.pemandu.sisaHuruf
      timer = window.setTimeout(cekAntrean, 1500)
    }

    // Bacakan bagian berurutan yang sudah direkam. Dialog atau suku kata
    // yang belum ada tetap tampil tanpa menonaktifkan ejaan alfabet.
    function lanjut() {
      window.clearTimeout(timer)
      const item = urutan[indeks]
      if (!item) {
        setBagian(undefined)
        tutup()
        return
      }
      if (!tersedia || !item.nama) {
        setBagian(item)
        indeks++
        timer = window.setTimeout(lanjut, item.indeks !== undefined ? 430 + jedaEjaMs : 2300)
        return
      }
      const awal = indeks
      const audio: Klip[] = []
      for (const bagian of urutan.slice(awal)) {
        if (!bagian.nama) break
        audio.push(bagian.nama)
      }
      timer = window.setTimeout(cekAntrean, 3000)
      nada.baca(audio, i => {
        window.clearTimeout(timer)
        indeks = awal + i + 1
        setBagian(urutan[awal + i])
        timer = window.setTimeout(gagal, klip[audio[i]][1] + jedaEjaMs + 1000)
      }, lanjut)
    }

    if (tunda) timer = window.setTimeout(lanjut, tunda)
    else lanjut()
    return () => {
      window.clearTimeout(timer)
      nada.pemandu.diam()
      setBagian(undefined)
    }
  }, [gerak, aktif, suara, nada, tunda])
  return aktif ? bagian : undefined
}
