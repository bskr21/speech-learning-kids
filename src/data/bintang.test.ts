import { afterEach, expect, it, vi } from 'vitest'
import { bacaan } from '../lib/bacaan'
import { langkahKetik } from '../lib/ketik'
import { bacaProgres, progresCerita, tuntaskan } from '../lib/progres'
import { batuTidur, bintang, diLangit, diTeluk, layangan, paus } from './cerita'
import { aksiBintang, penutupBintang } from './bintang'

afterEach(() => vi.unstubAllGlobals())

it('menampilkan ejaan dan suku kata Draf 2 tanpa rekaman di kesembilan misi', () => {
  expect(aksiBintang.map(a => a.suku.join('-'))).toEqual([
    'bu-ka', 'bin-tang', 'li-hat', 'tang-ga', 'pun-cak', 'pang-gil', 'na-ik', 'ti-up', 'ber-si-nar',
  ])
  for (const a of aksiBintang) {
    expect(a.suku.join('')).toBe(a.kata)
    const baca = bacaan(a)
    expect(baca.every(b => b.nama === null)).toBe(true)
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
