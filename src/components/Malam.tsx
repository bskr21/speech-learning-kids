import { pujianAkhir } from '../simulasi/keluarga'
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { penutupBintang, posisiAwan, type AksiBintang, type TokohMalam } from '../data/bintang'
import { Kiko, Bubu } from './Karakter'
import { Bukit } from './Bukit'
import { Awan, BintangKecil, Bunga, Kelinci } from './Rasi'
import './malam.css'

type Kata = AksiBintang['kata']
interface Props {
  kata: Kata
  jumlah: number
  urutan: number
  tokoh?: TokohMalam
  salam?: boolean
  bacaSuku?: boolean
  children: ReactNode
}

const posisi = (x: number, y: number) => ({left: x+'%', top: y+'%'})
const jalur = [[27,89],[40,84],[49,78],[58,72],[65,71],[61,67],[68,63]]

function Langit({ turun, jejak }: { turun: boolean; jejak: boolean }) {
  return <>
    <div className={turun ? 'bulan terbenam' : 'bulan'}/>
    {Array.from({length:52},(_,i) => <i key={i} className="kelip" style={{
      ...posisi((i*59+3)%99, (i*47+8)%65), animationDelay: -i*.3+'s',
    }}/>)}
    {jejak && <svg className="jejak-bintang" viewBox="0 0 1000 400" preserveAspectRatio="none">
      <path d="M935 198Q715 100 608 211T480 303" fill="none" stroke="#ffe79c" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 15"/>
    </svg>}
  </>
}

function Sahabat({ kata, jumlah: n, urutan, salam, x, y }: Omit<Props, 'children'> & { x:number; y:number }) {
  const sapa = kata === 'bintang'
  const terbang = kata === 'puncak'
  const kaget = sapa && urutan === 0
  const lambaikan = sapa && n > 0 && n <= 3
  const kepak = sapa && n >= 4 && n <= 6 || kata === 'tiup' && n > 0 || kata === 'panggil' && n > 0 && n <= 4
  const salamKiko = salam || kata === 'buka' && urutan === 1
  return <>
    <div className="kawan kiko-malam" style={posisi(x,y)}>
      <div key={lambaikan ? n : 0} className={kaget ? 'terkejut' : lambaikan ? 'lambai' : ''}>
        <i className={salamKiko ? 'ekor-kiko membalas' : 'ekor-kiko'}/>
        <Kiko senang={salam || sapa} dorong={lambaikan || kata === 'tangga' || kata === 'puncak' && n === 6}/>
      </div>
    </div>
    <div className="kawan bubu-malam" style={{
      ...posisi(x-12, y-(kepak ? 6 : terbang ? 1 : 0)),
      '--angkat': (kata === 'panggil' ? 15+n*12 : 42)+'deg',
    } as CSSProperties}>
      <div className={terbang ? 'bubu-terbang' : salam ? 'oleng' : kaget ? 'terkejut' : kepak ? 'mengepak' : ''} key={kepak ? n : 0}>
        <i className="ekor-bubu"/>
        <Bubu terbang={terbang} menari={kepak || kaget || salam}/>
      </div>
    </div>
  </>
}

export function Malam(props: Props) {
  const { kata, jumlah: n, urutan, tokoh, salam, children } = props
  const bunga = kata === 'buka' || kata === 'bintang' || kata === 'lihat'
  const tangga = kata === 'tangga' ? n : kata === 'puncak' ? 6 : undefined
  const puncak = !bunga && tangga === undefined && !salam
  const [x,y] = kata === 'puncak' ? jalur[n] : puncak ? [26,75] : salam ? [31,78] : [27,bunga ? 86 : 89]
  const tiba = kata === 'bersinar' || kata === 'tiup' && n === 4
  const terang = kata === 'bersinar' && n === 8
  const pantulan = kata === 'lihat' ? n : terang ? 5 : 0
  // Tetap di dekat telinga saat kalimat contoh, jeda, atau rotasi layar.
  const [tahapAwan, setTahapAwan] = useState<'tinggi' | 'turun' | 'tunggu'>('tinggi')
  if (kata === 'lihat' && props.bacaSuku && tahapAwan === 'tinggi') setTahapAwan('turun')
  const awan = posisiAwan(kata, n, tahapAwan !== 'tinggi')
  const diAwan = awan && (kata === 'tiup' || kata === 'naik' && n >= 2)
  const menunggu = awan && (kata === 'lihat' || tangga !== undefined || kata === 'panggil')
  const lompat = kata === 'naik' && n === 1
  const bintangX = diAwan ? awan.x : lompat ? 39 : x+5
  const bintangY = diAwan ? `calc(${awan.y}% - min(7.35cqw, 15.5cqh))` : (lompat ? '51%' : y-15+'%')
  const arah = { Kiko:x, Bubu:x-12, Bunga:48, 'Bintang Kecil': bunga ? 48 : tiba ? 92 : bintangX, 'Awan Kecil': awan?.x ?? x }

  return <div className={`malam${menunggu ? ' menunggu-awan' : ''}${salam ? ' selamat-malam' : ''}${tangga !== undefined ? ' mendaki' : ''}`}
    style={{'--pembicara': (tokoh ? arah[tokoh] : x)+'cqw'} as CSSProperties}>
    <div aria-hidden="true" className={kata === 'buka' && urutan === 3 ? 'taman-malam jelajah-malam' : 'taman-malam'}>
      <Langit turun={!!salam && urutan >= 3} jejak={kata === 'buka' && urutan >= 3}/>
      <Bukit tangga={tangga} puncak={puncak}/>
      <div className="kelinci-langit">
        <Kelinci cahaya={tiba ? kata === 'bersinar' ? n : 0 : undefined} salam={salam}/>
      </div>
      {(bunga || terang) && <div className="bayangan">
        <Kelinci pantulan={pantulan} cahaya={pantulan === 5 ? 8 : undefined} salam={salam}/>
        {[0,1,2].map(i => <i key={i} style={{opacity: Math.max(0,1-pantulan*.48)}}/>)}
      </div>}
      {bunga && <div className={tokoh === 'Bunga' ? 'bunga-malam bersin' : 'bunga-malam'}>
        <Bunga buka={kata === 'buka' ? n : 4} sapa={kata === 'buka' ? -1 : n} lihat={kata === 'lihat'}/>
      </div>}
      <Sahabat kata={kata} jumlah={n} urutan={urutan} salam={salam} x={x} y={y}/>
      {awan && <div className={tahapAwan === 'turun' ? 'awan-malam turun-perlahan' : 'awan-malam'}
        onAnimationEnd={() => setTahapAwan('tunggu')}
        style={{ ...posisi(awan.x, awan.y), transform: `scale(${awan.skala})` }}>
        <Awan balik={kata === 'panggil' && n >= 5}/>
      </div>}
      {!bunga && !tiba && <svg className="penumpang" viewBox="-50 -50 100 100" style={{left: bintangX+'%', top: bintangY}}>
        <g className={kata === 'puncak' && n === 6 ? 'jinjit' : ''}><BintangKecil/></g>
      </svg>}
      {kata === 'tiup' && n > 0 && <svg key={n} className="embusan" viewBox="0 0 200 60">
        <path d="M10 27H150a12 12 0 1 0-12-12M39 39h72a8 8 0 1 1-8 8M0 17h97" fill="none" stroke="#c8fbff" strokeWidth="4" strokeLinecap="round"/>
      </svg>}
    </div>
    {children}
  </div>
}

export function SalamMalam({ aktif }: { aktif:boolean }) {
  const [urutan,setUrutan] = useState(0)
  const dialog = penutupBintang[urutan]
  useEffect(() => {
    if (!aktif || !dialog) return
    const timer = window.setTimeout(() => setUrutan(i => i+1), Math.max(3200,dialog.teks.length*82))
    return () => window.clearTimeout(timer)
  },[aktif,dialog])
  return <Malam kata="bersinar" jumlah={8} urutan={urutan} salam tokoh={dialog?.tokoh}>
    <div role="status">
      {dialog ? <p className="ucapan dialog"><strong>{dialog.tokoh}</strong>{dialog.teks}</p>
        : <h2 id="selamat"><span>Bintang Kecil sudah pulang!</span>{pujianAkhir}</h2>}
    </div>
  </Malam>
}
