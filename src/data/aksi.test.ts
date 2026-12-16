import { describe, expect, it } from 'vitest'
import { aksi, cocokAksi, namaHuruf, pilihanHuruf } from './aksi'
import { DAFTAR_KATA } from './kata'

describe('Jalur Aksi', () => {
  it('menerima perintah lengkap, termasuk alternatif pengenalan suara', () => {
    expect(cocokAksi('lompat', ['empat', 'LOMPAT!'])).toBe(true)
    expect(cocokAksi('lompat', ['jangan lompat', 'lompa', 'melompat'])).toBe(false)
  })

  it('menerima satu huruf atau nama huruf Indonesia', () => {
    const huruf = [...'lompat']
    const nama = ['el', 'o', 'em', 'pe', 'a', 'te']
    expect(huruf.map(namaHuruf)).toEqual(nama)
    huruf.forEach((h,i) => {
      expect(cocokAksi(h, [h.toUpperCase()])).toBe(true)
      expect(cocokAksi(h, [nama[i]])).toBe(true)
      expect(cocokAksi(h, ['lompat'])).toBe(false)
    })
  })

  it('menyediakan tepat satu jawaban benar di setiap langkah ejaan', () => {
    for (const { kata } of [...aksi, ...DAFTAR_KATA]) {
      const huruf = kata.replaceAll('-', '')
      for (let i = 0; i < huruf.length; i++) {
        const opsi = pilihanHuruf(huruf, i)
        expect(opsi).toHaveLength(3)
        expect(new Set(opsi).size).toBe(3)
        expect(opsi).toContain(huruf[i])
      }
    }
  })
})
