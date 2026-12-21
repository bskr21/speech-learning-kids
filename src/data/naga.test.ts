import { expect, it } from 'vitest'
import { bacaan } from '../lib/bacaan'
import { langkahKetik } from '../lib/ketik'
import { progresCerita } from '../lib/progres'
import { aksiNaga } from './naga'
import { diGua, diTeluk, punyaNaskahSuara, semuaCerita, surat } from './cerita'

it('menyediakan sembilan aksi dengan 70 huruf dan progres sendiri', () => {
  expect(semuaCerita[6]).toBe(surat)
  expect(semuaCerita.flatMap(c => c.aksi.filter(diGua))).toEqual(aksiNaga)
  const kata = aksiNaga.map(a => a.kata)
  expect(kata.join(' ')).toBe('amplop keringkan cocokkan teropong penunjuk jembatan ketuklah serahkan rayakan')
  expect(kata.join('')).toHaveLength(70)
  expect(progresCerita(['amplop', 'amplop'], surat)).toEqual({ jumlah: 1, berikut: aksiNaga[1] })
  expect(progresCerita(kata, surat)).toEqual({ jumlah: 9, berikut: undefined })
})

it('mempertahankan kedua huruf K dalam ketikan, ejaan dan suku kata', () => {
  const cocokkan = aksiNaga[2]
  expect(langkahKetik(cocokkan, 4)).toMatchObject({ posisi: 4, target: 'k' })
  expect(langkahKetik(cocokkan, 5)).toMatchObject({ posisi: 5, target: 'k' })
  expect(langkahKetik(cocokkan, 6).target).toBe('a')
  expect(bacaan(cocokkan)[0].kotak).toEqual([...'cocokkan'])
  expect(cocokkan.suku).toEqual(['co', 'cok', 'kan'])
})

it('menyebut kata sebelum mulai, lalu memperlihatkan kalimat setelah mengeja', () => {
  for (const aksi of aksiNaga) {
    expect(diTeluk(aksi) || punyaNaskahSuara(aksi)).toBe(false)
    expect(aksi.pembuka.at(-1)?.teks.toLowerCase()).toContain(aksi.kata)
    expect(aksi.suku.join('')).toBe(aksi.kata)
    expect(bacaan(aksi).at(-1)?.teks).toBe(aksi.kalimat)
    expect(langkahKetik(aksi, aksi.kata.length).selesai).toBe(true)
  }
})
