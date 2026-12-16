import { expect, it } from 'vitest'
import { aksi } from '../data/aksi'
import { bacaan, panduan } from './bacaan'
import { perintah } from './ketik'

it('membedakan tombol yang keliru dari huruf tujuan sejak percobaan pertama', () => {
  expect(panduan('z', 's', 'a', 0)).toEqual(['ituHuruf', 'z', 'ayoCari', 's'])
  expect(panduan('x', 's', 'a', 0)).toEqual(['ituHuruf', 'x', 'ayoCari', 's'])
})

it('membaca jawaban dan mengarahkan ke huruf yang tepat untuk semua kata', () => {
  for (const gerak of aksi) {
    const kata = perintah(gerak)
    for (const [i, h] of [...kata].entries()) {
      const lanjut = kata[i + 1]
      expect(panduan(h, h, lanjut ?? '', i)).toEqual(lanjut ? [h, i % 2 ? 'betul' : 'mantap', lanjut] : [h])
    }
  }
})

it('mengeja kata yang diketik, membacakan suku kata lalu memberi contoh kalimat', () => {
  const suku = ['do-rong', 'lom-pat', 'jem-ba-tan', 'ber-jin-jit', 'ti-up', 'pu-tar', 'na-ik', 'la-ri', 'me-na-ri']
  aksi.forEach((gerak, i) => {
    const kata = perintah(gerak)
    const urutan = bacaan(gerak)
    const bagian = urutan.filter(b => b.indeks !== undefined)
    expect(bagian.map(b => b.nama)).toEqual([...kata, ...suku[i].split('-')])
    for (const b of bagian) expect(b.kotak?.[b.indeks!]).toBe(b.nama)
    expect(urutan[bagian.length + 1].teks.toLowerCase()).toContain(kata)
  })
})
