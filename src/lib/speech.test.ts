import { afterEach, expect, it, vi } from 'vitest'
import { dengarkan } from './speech'

afterEach(() => { vi.unstubAllGlobals() })

it('mengabaikan hasil setelah mikrofon dibatalkan', () => {
  const abort = vi.fn()
  const sesi = { start: vi.fn(), abort, onresult: vi.fn(), onend: vi.fn() }
  vi.stubGlobal('window', { webkitSpeechRecognition: class { constructor() { return sesi } } })
  const hasil = vi.fn()
  const selesai = vi.fn()
  const mic = dengarkan(hasil, selesai)
  expect(sesi).toMatchObject({ lang: 'id-ID', maxAlternatives: 5 })
  mic?.stop()
  expect(abort).toHaveBeenCalledOnce()
  expect(sesi.onresult).toBeNull()
  expect(sesi.onend).toBeNull()
  expect(hasil).not.toHaveBeenCalled()
  expect(selesai).not.toHaveBeenCalled()
})

it('tetap dapat bermain saat layanan suara tidak dapat dibuat', () => {
  vi.stubGlobal('window', { SpeechRecognition: class { constructor() { throw Error('mic') } } })
  expect(dengarkan(vi.fn(), vi.fn())).toBeNull()
})
