import { SampulNaga } from './Naga'
import { SampulKereta } from './Kereta'
import { SampulKonser } from './Konser'
import { BerburuKue, Bintang, Layang, Paus } from './Sampul'
import { batuTidur, layangan, paus, bintang, kereta, konser, surat } from '../data/cerita'

export const cerita = [
  { main: batuTidur, langit: '#56c9fa', dasar: '#115a52', Gambar: BerburuKue },
  { main: layangan, langit: '#ff9873', dasar: '#802f53', Gambar: Layang },
  { main: paus, langit: '#57dcd9', dasar: '#164981', Gambar: Paus },
  { main: bintang, langit: '#292361', dasar: '#36245e', Gambar: Bintang },
  { main: kereta, langit: '#ffbd78', dasar: '#912e42', Gambar: SampulKereta },
  { main: konser, langit: '#65d4ed', dasar: '#09535b', Gambar: SampulKonser },
  { main: surat, langit: '#d996ff', dasar: '#573075', Gambar: SampulNaga },
]
