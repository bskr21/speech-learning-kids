import { describe, expect, it } from 'vitest'
import { cocok, normalisasi } from './match'

describe('normalisasi', () => {
  it('mengabaikan kapital & tanda baca', () => {
    expect(normalisasi('  BOLA! ')).toBe('bola')
  })
})

describe('cocok', () => {
  it('BOLA dan bola dianggap sama', () => {
    expect(cocok('bola', undefined, ['BOLA'])).toBe(true)
  })
  it('menerima kata di dalam kalimat', () => {
    expect(cocok('kucing', undefined, ['ini kucing'])).toBe(true)
  })
  it('menolak kata lain', () => {
    expect(cocok('bola', undefined, ['kaki'])).toBe(false)
  })
  it('toleran 1 huruf untuk kata panjang', () => {
    expect(cocok('jerapah', undefined, ['jerafah'])).toBe(true)
    expect(cocok('bola', undefined, ['bolo'])).toBe(false)
  })
  it('varian kupu-kupu', () => {
    expect(cocok('kupu-kupu', ['kupu kupu'], ['kupu kupu'])).toBe(true)
  })
})
