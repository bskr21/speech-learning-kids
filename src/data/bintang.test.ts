import { afterEach, expect, it, vi } from 'vitest'
import { bacaan } from '../lib/bacaan'
import { langkahKetik } from '../lib/ketik'
import { bacaProgres, progresCerita, tuntaskan } from '../lib/progres'
import { batuTidur, bintang, diLangit, diTeluk, layangan, paus } from './cerita'
import { aksiBintang, penutupBintang, posisiAwan } from './bintang'

afterEach(() => vi.unstubAllGlobals())

it('menampilkan ejaan dan suku kata Draf 2 dengan audio huruf di kesembilan misi', () => {
  expect(aksiBintang.map(a => a.suku.join('-'))).toEqual([
    'bu-ka', 'bin-tang', 'li-hat', 'tang-ga', 'pun-cak', 'pang-gil', 'na-ik', 'ti-up', 'ber-si-nar',
  ])
  for (const a of aksiBintang) {
    expect(a.suku.join('')).toBe(a.kata)
    const baca = bacaan(a)
    expect(baca[0].nama).toBe('ikutiAku')
    expect(baca.slice(1, 1 + a.kata.length).map(b => b.nama)).toEqual([...a.kata])
    const sukuBersuara = baca.filter(b => b.sukuKata && b.nama).map(b => b.nama)
    expect(sukuBersuara).toEqual(a.kata === 'tiup' || a.kata === 'naik' ? a.suku : [])
    expect(baca.at(-1)?.nama).toBeNull()
    expect(baca.flatMap(b => b.indeks === undefined ? [] : [b.kotak?.[b.indeks]])).toEqual([...a.kata, ...a.suku])
    expect(baca.at(-1)?.teks).toBe(a.kalimat)
    for (const [i,h] of [...a.kata].entries()) expect(langkahKetik(a,i).target).toBe(h)
    expect(langkahKetik(a,a.kata.length).selesai).toBe(true)
  }
})

it('mempertemukan Kiko dan Bubu dengan bintang jatuh sebelum salam dua goyangan', () => {
  expect(aksiBintang[1].pembuka[0].teks).toContain('bintang di balik bunga')
  expect(aksiBintang[1].pembuka[1].teks).toContain('Bintang jatuh')
  expect(penutupBintang[0].teks).toContain('Satu… dua!')
  expect(penutupBintang.at(-1)?.teks).toContain('Selamat tidur')
})

it('membedakan latar dan progres meskipun TIUP, NAIK atau PANGGIL juga ada di cerita lain', () => {
  const data = new Map<string,string>()
  vi.stubGlobal('localStorage', { getItem: data.get.bind(data), setItem: data.set.bind(data) })
  for (const c of [batuTidur,layangan,paus,bintang]) {
    for (const a of c.aksi) {
      expect(diLangit({...a})).toBe(c === bintang)
      expect(diTeluk(a)).toBe(c === paus)
    }
  }
  tuntaskan([], 'tiup', paus)
  tuntaskan([], 'naik', batuTidur)
  expect(bacaProgres(bintang)).toEqual([])
  aksiBintang.slice(0,5).reduce<string[]>((p,a) => tuntaskan(p,a.kata,bintang), [])
  expect(progresCerita(bacaProgres(bintang),bintang).berikut?.kata).toBe('panggil')
  aksiBintang.reduce((p,a) => tuntaskan(p,a.kata,bintang), bacaProgres(bintang))
  expect(progresCerita(bacaProgres(bintang),bintang)).toEqual({ jumlah: 9, berikut: undefined })
  expect(bacaProgres(paus)).toEqual(['tiup'])
  expect(bacaProgres(batuTidur)).toEqual(['naik'])
})

it('menurunkan awan seusai ejaan LIHAT lalu menahannya di atas bukit', () => {
  const tinggi = posisiAwan('lihat', 0)!
  const tunggu = posisiAwan('tangga', 0)!
  expect(posisiAwan('bintang', 7)).toBeNull()
  expect(tinggi.y).toBeLessThan(tunggu.y)
  const baca = bacaan(aksiBintang[2])
  const suku = baca.findIndex(b => b.sukuKata)
  expect(baca[suku - 1].indeks).toBe(4)
  expect(baca[suku].kotak).toEqual(['li', 'hat'])
  expect(posisiAwan('lihat', 5, baca[suku - 1].sukuKata)).toEqual(tinggi)
  expect(posisiAwan('lihat', 5, baca[suku].sukuKata)).toEqual(tunggu)
  for (const kata of ['tangga', 'puncak'] as const) {
    for (let i = 0; i <= kata.length; i++) expect(posisiAwan(kata, i)).toEqual(tunggu)
  }
})

it('mendekatkan awan ke Kiko pada G–I–L dan menyambung geraknya ke NAIK dan TIUP', () => {
  const tunggu = posisiAwan('puncak', 6)
  for (let i = 0; i <= 4; i++) expect(posisiAwan('panggil', i)).toEqual(tunggu)
  for (let i = 5; i <= 7; i++) {
    const dari = posisiAwan('panggil', i - 1)!
    const ke = posisiAwan('panggil', i)!
    expect(ke.x).toBeLessThan(dari.x)
    expect(ke.y).toBeGreaterThan(dari.y)
    expect(ke.skala).toBeGreaterThan(dari.skala)
  }
  expect(posisiAwan('panggil', 7)).toEqual(posisiAwan('naik', 0))
  expect(posisiAwan('naik', 4)).toEqual(posisiAwan('tiup', 0))
  expect(posisiAwan('tiup', 4)!.x).toBeGreaterThan(posisiAwan('tiup', 0)!.x)
  expect(posisiAwan('bersinar', 0)).toBeNull()
})
