import { describe, expect, it } from 'vitest'
import { aksi } from '../data/aksi'
import { langkahKetik, perintah } from './ketik'

describe('Petualangan mengetik', () => {
  it('memulai dengan tiga rintangan dan memainkan semua aksi sekali', () => {
    expect(aksi.map(perintah)).toEqual([
      'dorong', 'lompat', 'jembatan', 'berjinjit', 'tiup', 'putar', 'naik', 'lari', 'menari',
    ])
    expect(new Set(aksi.map(perintah)).size).toBe(9)
  })

  it('tidak menuntaskan batu setelah satu atau dua dorongan', () => {
    for (const n of [6, 12]) {
      expect(langkahKetik(aksi[0], n)).toMatchObject({
        target: 'd', posisi: 0, selesai: false, putaran: n / 6 + 1,
      })
    }
    expect(langkahKetik(aksi[0], 17).selesai).toBe(false)
    expect(langkahKetik(aksi[0], 18)).toMatchObject({ selesai: true, putaran: 3, progres: 1 })
  })

  it('memberi progres per huruf dan menyelesaikan setiap aksi tepat di huruf terakhir', () => {
    for (const gerak of aksi) {
      const teks = perintah(gerak).repeat(gerak.kata === 'dorong' ? 3 : 1)
      for (const [i, h] of [...teks].entries()) {
        expect(langkahKetik(gerak, i)).toMatchObject({ target: h, selesai: false, progres: i / teks.length })
      }
      expect(langkahKetik(gerak, teks.length)).toMatchObject({ selesai: true, target: '', progres: 1 })
    }
  })
})
