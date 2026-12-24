import panduan from '../assets/panduan.mp3'
import layangan from '../assets/layangan.mp3'
import naga from '../assets/naga.mp3'

export interface Rekaman {
  naga: string
  panduan: string
  layangan: string
}

export const rekaman: Rekaman = { panduan, layangan, naga }
