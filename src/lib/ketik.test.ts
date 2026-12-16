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

  it('menuntaskan batu pada G pertama tanpa meminta dorongan berikutnya', () => {
    expect(aksi[0].misi).toBe('Ketik DORONG!')
    expect(langkahKetik(aksi[0], 5)).toMatchObject({ target: 'g', selesai: false })
    expect(langkahKetik(aksi[0], 6)).toMatchObject({ target: '', selesai: true, posisi: 6, progres: 1 })
  })

  it('memberi progres per huruf dan menyelesaikan setiap aksi tepat di huruf terakhir', () => {
    for (const gerak of aksi) {
      const teks = perintah(gerak)
      for (const [i, h] of [...teks].entries()) {
        expect(langkahKetik(gerak, i)).toMatchObject({ target: h, selesai: false, progres: i / teks.length })
      }
      expect(langkahKetik(gerak, teks.length)).toMatchObject({ selesai: true, target: '', progres: 1 })
    }
  })
})
