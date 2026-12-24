import { afterEach, expect, it, vi } from 'vitest'
import { bacaan } from '../lib/bacaan'
import { langkahKetik } from '../lib/ketik'
import { bacaProgres, progresCerita, tuntaskan } from '../lib/progres'
import { batuTidur, layangan, paus } from './cerita'
import { aksiPaus, hitungNada } from './paus'

afterEach(() => vi.unstubAllGlobals())

it('mengeja kesembilan kata dan suku kata dengan audio huruf, termasuk TIUP', () => {
  const suku = ['de-ngar', 'da-yung', 'nya-nyi', 'ti-up', 'ka-nan', 'be-lok', 'i-ku-ti', 'pang-gil', 'sem-prot']
  aksiPaus.forEach((a, i) => {
    expect(a.suku.join('-')).toBe(suku[i])
    expect(a.suku.join('')).toBe(a.kata)
    const urutan = bacaan(a)
    expect(urutan[0].nama).toBe('ikutiAku')
    expect(urutan.slice(1, 1 + a.kata.length).map(b => b.nama)).toEqual([...a.kata])
    const sukuBersuara = urutan.filter(b => b.sukuKata && b.nama).map(b => b.nama)
    expect(sukuBersuara).toEqual(a.kata === 'tiup' ? a.suku : [])
    expect(urutan.at(-1)?.nama).toBeNull()
    expect(urutan.flatMap(b => b.indeks === undefined ? [] : [b.kotak?.[b.indeks]])).toEqual([...a.kata, ...a.suku])
    expect(urutan.at(-1)?.teks).toBe(a.kalimat)
    for (const [j, h] of [...a.kata].entries()) expect(langkahKetik(a,j).target).toBe(h)
    expect(langkahKetik(a,a.kata.length).selesai).toBe(true)
  })
})

it('mempertahankan narasi NYANYI dan mengajak anak menyemprot air', () => {
  expect(aksiPaus[2].pembuka[2].teks).toBe('Aku temani, ya. Yuk, kita tiru lagunya!')
  expect(aksiPaus[2].kalimat).toBe('Ayo, tiru lagu Paus Kecil!')
  expect(aksiPaus[8].pembuka[2].teks).toBe('Ayo! Satu, dua, tiga… semprot!')
  expect(aksiPaus[8].kalimat).toBe('Semprot airnya tinggi-tinggi!')
})

it('menyelaraskan tiga nada dengan ketikan dan riak', () => {
  const pola = aksiPaus.map(({kata}) => [...kata].map((_,i) => hitungNada(kata,i+1)).join(''))
  expect(pola).toEqual(['011223','000000','000123','0000','00123','00000','00000','0000123','0000000'])
})

it('menyimpan bintang TIUP dan lanjutan Paus Kecil secara terpisah', () => {
  const data = new Map<string, string>()
  vi.stubGlobal('localStorage', { getItem: data.get.bind(data), setItem: data.set.bind(data) })
  tuntaskan([], 'tiup', batuTidur)
  expect(bacaProgres(paus)).toEqual([])
  aksiPaus.slice(0,4).reduce<string[]>((p,a) => tuntaskan(p,a.kata,paus), [])
  expect(progresCerita(bacaProgres(paus),paus)).toEqual({ jumlah: 4, berikut: aksiPaus[4] })
  aksiPaus.reduce((p,a) => tuntaskan(p,a.kata,paus), bacaProgres(paus))
  expect(progresCerita(bacaProgres(paus),paus)).toEqual({ jumlah: 9, berikut: undefined })
  expect(bacaProgres(batuTidur)).toEqual(['tiup'])
  expect(bacaProgres(layangan)).toEqual([])
})
