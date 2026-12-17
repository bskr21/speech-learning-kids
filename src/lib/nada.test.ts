import { afterEach, expect, it, vi } from 'vitest'
import { Nada } from './nada'

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

it('mengganti iringan setelah panduan dan menghentikan seluruh ketukan saat keluar', () => {
  vi.useFakeTimers()
  const mulai = vi.fn()
  const putus = vi.fn()
  const volume = vi.fn()
  class Konteks {
    state = 'running'
    currentTime = 0
    createGain() {
      return {
        gain: {
          setTargetAtTime: volume, setValueAtTime: vi.fn(),
          linearRampToValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn(),
        },
        connect: vi.fn(), disconnect: putus,
      }
    }
    createOscillator() {
      return { frequency: {}, connect: () => this.createGain(), start: mulai, stop: vi.fn() }
    }
  }
  vi.stubGlobal('AudioContext', Konteks)
  vi.stubGlobal('window', globalThis)
  const nada = new Nada()
  const suara = vi.spyOn(nada.pemandu, 'berbicara', 'get').mockReturnValue(true)
  const selesai = nada.musik()
  const pelan = volume.mock.calls[0][0]
  selesai?.()

  suara.mockReturnValue(false)
  mulai.mockClear()
  const keluar = nada.musik(true)
  expect(volume.mock.lastCall?.[0]).toBeGreaterThan(pelan)
  vi.advanceTimersByTime(16000)
  expect(mulai).toHaveBeenCalled()
  keluar?.()
  expect(putus).toHaveBeenCalledTimes(2)
  mulai.mockClear()
  vi.advanceTimersByTime(2000)
  expect(mulai).not.toHaveBeenCalled()
})
