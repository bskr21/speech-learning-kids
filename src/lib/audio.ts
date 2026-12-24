import panduan from '../assets/panduan.mp3'
import layangan from '../assets/layangan.mp3'

export interface Rekaman {
  panduan: string
  layangan: string
}

export const rekaman: Rekaman = { panduan, layangan }
