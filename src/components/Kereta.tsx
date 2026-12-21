import { pujianAkhir } from '../simulasi/keluarga'
import { useEffect, useState, type ReactNode } from 'react'
import type { AksiKereta } from '../data/kereta'
import type { Nada } from '../lib/nada'
import { usePengaturan } from '../lib/settings'
import { Kiko, Bubu } from './Karakter'
import './kereta.css'

type Kata = AksiKereta['kata']
const tinta = '#412d4c'
const merah = '#f45246'
const emas = '#ffca3f'
const biru = '#1685aa'
const panji = [merah, emas, biru, '#9d62bc']

function Bulu() {
  return <g stroke={tinta} strokeWidth="4" strokeLinejoin="round">
    <path fill="#b57aef" d="M0 0Q-35-21-18-52L-14-40Q-16-72 23-95Q41-62 23-39L34-44Q26-7 0 0Z"/>
    <path d="M-4 12Q0-26 18-72M1-14l-10-16M5-34l13-10" fill="none" stroke="#603587" strokeLinecap="round"/>
    <path d="M1-63l12-15" stroke="#f4cfff" strokeLinecap="round"/>
  </g>
}

const posisiKabin = 'translate(-182 -185) scale(.68)'

function posisiBulu(x: number, y: number, sudut: number, skala = .78) {
  return `translate(${x}px, ${y}px) rotate(${sudut}deg) scale(${skala})`
}

const buluTopi = posisiBulu(36, 35, -10)

function Masinis({ bulu, senang = false, kaget = false }: { bulu: boolean; senang?: boolean; kaget?: boolean }) {
  return <g>
    <svg x="-100" width="200" height="220"><Kiko senang={senang} kaget={kaget}/></svg>
    <g stroke={tinta} strokeWidth="4" strokeLinejoin="round">
      <path d="M-49 48Q-84 14-42 7Q0-10 42 7Q84 14 49 48Z" fill={biru}/>
      <path d="M-49 32H49V51H-49Z" fill={merah}/>
      <path d="M-49 49Q0 39 49 49Q39 69 0 57Q-39 69-49 49Z" fill="#425183"/>
      <circle cy="31" r="12" fill={emas}/>
    </g>
    {bulu && <g style={{ transform: buluTopi }}><Bulu/></g>}
  </g>
}

function Roda({ x, putar }: { x: number; putar: number }) {
  return <g transform={`translate(${x} -38)`} stroke={tinta} strokeWidth="6">
    <circle r="38" fill="#49416c"/>
    <circle r="28" fill={merah} stroke="#fff2c7" strokeWidth="4"/>
    <g className="roda-kereta" style={{ transform: `rotate(${putar}deg)` }}>
      <path d="M-26 0H26M0-26V26" stroke={emas}/>
      <circle cx="14" r="9" strokeWidth="4" fill="#fff0b9"/>
    </g>
  </g>
}

function Tuas({ tarikan }: { tarikan: number }) {
  // Gagang dan tangan mengikuti busur yang sama dari poros di atap kabin.
  const sudut = (36 + tarikan * 47) * Math.PI / 180
  const x = -128 + 48 * Math.cos(sudut)
  const y = -183 + 48 * Math.sin(sudut)
  const batang = `M-128-183L${x} ${y}`
  const lengan = `M-157-99Q${x-6} -98 ${x} ${y+9}`
  return <g strokeWidth="4">
    <path d={batang} strokeWidth="9"/>
    <path d={batang} stroke={emas}/>
    <circle cx="-128" cy="-183" r="8" fill={emas}/>
    <path d={lengan} strokeWidth="19" fill="none"/>
    <path d={lengan} stroke="#e5aa6b" strokeWidth="13" fill="none"/>
    <circle cx={x} cy={y} r="12" fill={merah}/>
    <circle cx={x-3} cy={y-4} r="3" fill="white" stroke="none"/>
  </g>
}

function Kaget() {
  return <g stroke={tinta} strokeWidth="5" fill={emas} strokeLinejoin="round">
    <path d="M-6-12L-12-47Q0-54 12-47L6-12Z"/>
    <circle r="6"/>
  </g>
}

function Mesin({ putar = 0, tiup = 0, tuas, bulu = false, uap, penumpang, hik, kaget }: {
  putar?: number; tiup?: number; tuas?: number; bulu?: boolean; uap?: boolean; penumpang?: boolean; hik?: boolean; kaget?: boolean
}) {
  return <g stroke={tinta} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
    <rect x="-241" y="-202" width="176" height="148" rx="16" fill={merah}/>
    <rect x="-252" y="-221" width="202" height="30" rx="14" fill="#d93449"/>
    <path d="M-232-212H-72" stroke="#ff9782"/>
    <rect x="-229" y="-180" width="151" height="99" rx="16" fill="#abebfa"/>
    {tuas !== undefined || penumpang
      ? <svg x="-240" y="-230" width="170" height="145" viewBox="-240 -230 170 145" overflow="hidden" stroke="none">
          <g transform={tuas === undefined ? 'translate(-157 -185) scale(.68)' : posisiKabin}>
            <Masinis bulu={penumpang || bulu} senang={penumpang || bulu} kaget={kaget}/>
          </g>
        </svg>
      : <path d="M-185-132l29-29m-10 45 33-33" stroke="white" strokeWidth="10"/>}
    {tuas !== undefined && <Tuas tarikan={tuas}/>}
    {kaget && <g transform="translate(-273 -176) rotate(-24)"><g className="kaget-kereta"><Kaget/></g></g>}
    <g transform={`scale(${1+tiup*.34} 1)`}>
      <path d="M-18-129V-162L-45-194H45L18-162V-129Z" fill={emas}/>
      <rect x="-53" y="-208" width="106" height="23" rx="10" fill="#ff9948"/>
      <ellipse cy="-203" rx="43" ry="8" fill={tinta} strokeWidth="3"/>
      <path d="M-7-174V-150" stroke="#fff6ae"/>
    </g>
    <rect x="-91" y="-142" width="220" height="89" rx="33" fill={biru}/>
    <path d="M-70-122H66" stroke="#70d5de" strokeWidth="10"/>
    {[-62,52].map(x => <rect key={x} x={x} y="-145" width="18" height="87" rx="6" fill={emas}/>)}
    <rect x="92" y="-149" width="42" height="94" rx="18" fill={merah}/>
    <circle cx="136" cy="-116" r="21" fill={emas}/>
    <circle cx="141" cy="-120" r="8" fill="#fff9c7" stroke="none"/>
    <path d="M104-64H143L177-12H106Z" fill="#ff774e"/>
    <rect x="-245" y="-85" width="399" height="29" rx="10" fill={emas}/>
    <Roda x={-151} putar={putar}/><Roda x={-40} putar={putar}/><Roda x={68} putar={putar}/>
    {uap && <g className="asap-kereta" fill="white" stroke="#9cd8e6" strokeWidth="3">
      <circle cx="31" cy="-224" r="11"/><circle cx="69" cy="-230" r="15"/><circle cx="118" cy="-235" r="20"/>
    </g>}
    {(hik || uap) && <text x="95" y="-182" stroke="#fffde6" fill="#822856" paintOrder="stroke" fontSize="45">{hik ? 'Hik!' : 'Tuuut!'}</text>}
  </g>
}

export function SampulKereta() {
  return <>
    <circle cx="203" cy="52" r="33" fill="#fff2aa"/>
    <path d="M0 169Q63 77 151 159Q222 79 260 120V250H0Z" fill="#6db774"/>
    <path d="M0 219H260" stroke={tinta} strokeWidth="9"/>
    <g transform="translate(154 216) scale(.56)"><Mesin penumpang/></g>
    <g transform="translate(154 103) rotate(13) scale(.56)"><Bulu/></g>
    <text x="174" y="83" fill="#8e2242" stroke="white" strokeWidth="5" paintOrder="stroke" fontSize="31">Hik!</text>
  </>
}

function TamanRel({ parade = false }: { parade?: boolean }) {
  return <svg className="taman-rel" viewBox="0 0 1200 480" preserveAspectRatio="none" aria-hidden="true">
    <circle cx="1044" cy="127" r="61" fill="#fff6a1" stroke="#ffe693" strokeWidth="12"/>
    <path d="M-10 163Q8 107 60 123Q112 54 163 120Q221 105 240 163ZM895 193Q926 144 974 164Q1019 104 1080 166Q1158 132 1210 193Z" fill="#fffbea"/>
    <path d="M0 293Q195 94 401 294Q594 131 778 286Q1015 112 1200 269V480H0Z" fill="#6dcbb3"/>
    <path d="M0 296Q254 196 459 333Q776 193 1062 290L1200 222V480H0Z" fill="#abdb69"/>
    {[30,105,1080,1173].map((x,i) => <g key={x} transform={`translate(${x} ${330-(i%2)*52})`}>
      <path d="M0 100V-24" stroke="#996046" strokeWidth="22"/>
      <circle cy="-41" r="61" fill="#279d80"/>
      <circle cy="-65" r="53" fill="#57bd70"/>
      <path d="M-30-79Q-24-99-6-99" stroke="#bbec7a" strokeWidth="12" strokeLinecap="round" fill="none"/>
    </g>)}
    <path d="M0 384H1200V480H0Z" fill="#ffcc82"/>
    <path d="M0 402H1200" stroke="#fff1b5" strokeWidth="13" strokeDasharray="48 21"/>
    {parade && <g>
      <path d="M0 22Q188 157 376-14M824-14Q1012 157 1200 22" stroke={tinta} strokeWidth="4" fill="none"/>
      {[0,1].map(cermin => <g key={cermin} transform={cermin ? 'translate(1200) scale(-1 1)' : undefined}>
        {Array.from({length: 8}, (_,i) => <path key={i} transform={`translate(${i*47} ${22+270*i/8-306*(i/8)**2})`} d="M0 0l21 46 22-46Z" fill={panji[i%4]}/>)}
      </g>)}
    </g>}
  </svg>
}

function Rel() {
  return <g>
    <path d="M-800 454H2000" stroke="#a5533d" strokeWidth="34" strokeDasharray="59 25"/>
    <path d="M-800 441H2000" stroke={tinta} strokeWidth="17"/>
    <path d="M-800 437H2000" stroke="#92a2c2" strokeWidth="6"/>
  </g>
}

function Karcis({ jumlah }: { jumlah: number }) {
  return <g transform="translate(600 327) rotate(-3)" stroke={tinta} strokeWidth="6">
    <path d="M-237-99H237Q247-99 247-89V-29A29 29 0 0 0 247 29V89Q247 99 237 99H-237Q-247 99-247 89V29A29 29 0 0 0-247-29V-89Q-247-99-237-99Z" fill="#fff3c4"/>
    <path d="M-216 0H216" stroke="#e29d59" strokeDasharray="12 9" strokeWidth="4"/>
    <g transform="translate(-108 -11) scale(.35)"><Mesin/></g>
    <text x="-25" y="-23" fontSize="40" fill="#912e42" stroke="none">PARADE</text>
    {Array.from({length:6}, (_,i) => <g key={i} transform={`translate(${i*69-172} 49)`}>
      <rect x="-27" y="-27" width="54" height="54" rx="9" strokeWidth="4" fill={i < jumlah ? '#69d6b0' : '#ffdb73'}/>
      {i < jumlah && <circle className="lubang-karcis" r="16" fill={tinta} stroke="white" strokeWidth="3"/>}
    </g>)}
  </g>
}

function Terowongan() {
  return <g stroke={tinta} strokeWidth="6">
    <path d="M962 428V263Q979 97 1153 132L1310 167V428Z" fill="#92667a"/>
    <path d="M980 428V278A122 122 0 0 1 1224 278V428" fill="#514066" stroke="#ffc07d" strokeWidth="35"/>
    <path d="M965 277A137 137 0 0 1 1239 277" fill="none" stroke="#bb714c" strokeWidth="28" strokeDasharray="6 37"/>
    <rect x="944" y="286" width="72" height="26" rx="5" fill="#ffdba3"/>
  </g>
}

function Penumpang({ hik, putar = 0 }: { hik: boolean; putar?: number }) {
  return <g transform="translate(-375)" stroke={tinta} strokeWidth="6">
    <path d="M-100-60H138" strokeWidth="18"/>
    <g className={hik ? 'bubu-hik' : undefined} stroke="none">
      <svg x="-90" y="-264" width="180" height="198"><Bubu menari/></svg>
      {hik && <text x="-48" y="-261" fill="#862755" stroke="white" strokeWidth="7" paintOrder="stroke" fontSize="48">Hik!</text>}
    </g>
    <rect x="-109" y="-119" width="218" height="63" rx="13" fill="#17ae98"/>
    <path d="M-97-91H97" stroke={emas} strokeWidth="13" strokeDasharray="19 9"/>
    <Roda x={-63} putar={putar}/><Roda x={63} putar={putar}/>
  </g>
}

function Perjalanan({ jumlah }: { jumlah: number }) {
  return <>
    <Terowongan/>
    <svg width="1125" height="480" overflow="hidden">
      <g className="gerak-rel" style={{ transform: `translate(${527+jumlah*121}px, 434px)` }}>
        <Penumpang hik={false} putar={jumlah*182}/>
        <Mesin putar={jumlah*182} penumpang/>
      </g>
    </svg>
    <path d="M1125 161Q1276 109 1450 170V430H1125Z" fill="#90586b" stroke={tinta} strokeWidth="6"/>
    <path d="M1122 177Q1220 138 1340 173" stroke="#ffbf86" strokeWidth="28"/>
    {jumlah === 9 && <text x="754" y="352" fontSize="57" fill={tinta} stroke="white" strokeWidth="8" paintOrder="stroke">Tuuut!</text>}
  </>
}

function KacaPembesar({ progres }: { progres: number }) {
  // Dari sisi Bubu ke corong. Pegangan selalu di kanan, menjauhi jendela Kiko.
  return <g className="gerak-rel" style={{ transform: `translate(${210-230*progres}px, ${-134-58*progres}px) scale(.68)` }} stroke={tinta}>
    <path d="M50 54l65 65" strokeWidth="35" strokeLinecap="round"/>
    <path d="M50 54l65 65" strokeWidth="21" strokeLinecap="round" stroke={merah}/>
    <circle r="75" fill="#b6faff" fillOpacity=".26" strokeWidth="15"/>
    <circle r="75" fill="none" strokeWidth="6" stroke={emas}/>
    <path d="M51-15Q41-48 12-52" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round"/>
  </g>
}

// Dalam koordinat Kiko, corong berada di (268, -26) dan hidung di (0, 105).
// Lengkungkan kedua lintasan ke kiri agar bulu tidak melintasi mata Kiko.
function gerakBulu(kata: Kata, jumlah: number) {
  const p = jumlah / kata.length
  const lengkung = Math.sin(Math.PI * p)
  if (kata === 'keluarkan') {
    return posisiBulu(268*(1-p) - 178*lengkung, -26 + 131*p - 64*lengkung, -80 - 26*p)
  }
  if (kata === 'pasang') {
    if (p === 1) return buluTopi
    return posisiBulu(36*p - 96*lengkung, 105 - 70*p - 64*lengkung, -106 + 96*p)
  }
  if (kata === 'periksa') return posisiBulu(268, -26, p === 1 ? -80 : -28, p === 1 ? .78 : .38)
  if (kata === 'bulu') return posisiBulu(268, -26, jumlah%2 ? 28 : -80)
}

function CariBulu({ kata, jumlah, kaget }: { kata: Kata; jumlah: number; kaget: boolean }) {
  const p = jumlah / kata.length
  const tiba = kata === 'peron'
  const hik = (kata === 'peluit' || kata === 'bulu') && p === 1
  const tiup = kata === 'bunyikan'
  const tarik = kata === 'peluit' || tiup
  const bulu = gerakBulu(kata, jumlah)
  const x = tiba ? 600 - (1-p)*784 : 545
  return <>
    <g className="gerak-rel" style={{ transform: `translate(${x}px, 434px) scale(${tiba ? 1 : 1.15})` }}>
      <Mesin putar={tiba ? 1180*p : 0} hik={hik} tiup={kata === 'peluit' ? p : 0}
        tuas={tiba ? undefined : tarik ? p : 0} bulu={tiup} kaget={kaget} uap={tiup && p === 1}/>
      {kata === 'periksa' && <KacaPembesar progres={p}/>}
      {bulu && <g transform={posisiKabin}>
        <g className="bulu-kereta" style={{ transform: bulu }}><Bulu/></g>
      </g>}
    </g>
    <g transform={`translate(${tiba ? 890 : 980} 308) rotate(${kata === 'bulu' ? (jumlah%2 ? -17 : 12) : 0})`}>
      <g className={kaget ? 'kaget-kereta' : undefined}>
        <svg x="-105" y="-118" width="210" height="231"><Bubu menari={kata === 'bulu'} terbang={kaget}/></svg>
        {kaget && <g transform="translate(-89 -69) rotate(-20)"><Kaget/></g>}
      </g>
    </g>
    {tiba && <g className="gerak-rel" style={{ transform: `translate(${1130-60*p}px, ${213+jumlah%2 * -10}px)` }}>
      <Masinis bulu={false}/>
    </g>}
  </>
}

interface RelProps {
  kata: Kata
  jumlah: number
  tokoh?: string
  children: ReactNode
}

export function RelKereta({ kata, jumlah, tokoh, children }: RelProps) {
  return <div className="stasiun" data-tokoh={tokoh} data-aksi={kata}>
    <TamanRel/>
    <svg className="lintas-kereta" viewBox="0 0 1200 480" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <Rel/>
      {kata === 'karcis' ? <>
        <svg x="60" y="180" width="224" height="246"><Bubu/></svg>
        <Karcis jumlah={jumlah}/>
        <g transform="translate(986 182) scale(1.12)"><Masinis bulu={false}/></g>
      </> : kata === 'berangkat' ? <Perjalanan jumlah={jumlah}/> : <CariBulu kata={kata} jumlah={jumlah} kaget={kata === 'peluit' && jumlah === kata.length && !!tokoh}/>}
    </svg>
    {children}
  </div>
}

function Beruang({ warna }: { warna: string }) {
  return <g stroke={tinta} strokeWidth="5" fill="#cc8248">
    {[-1,1].map(i => <circle key={i} cx={i*45} cy="-116" r="22"/>)}
    <circle cy="-85" r="56"/>
    <ellipse cy="-66" rx="32" ry="22" fill="#ffe2af"/>
    <g fill={tinta}><circle cy="-73" r="8"/><circle cx="-22" cy="-96" r="5"/><circle cx="22" cy="-96" r="5"/></g>
    <rect x="-49" y="-37" width="98" height="60" rx="10" fill={warna}/>
    <path d="M-43-25L-22 13 0-25 22 13 43-25" fill="none" stroke="#ffda49" strokeWidth="8"/>
    <path d="M-51-35H51M-51 19H51" strokeWidth="10" strokeLinecap="round"/>
  </g>
}

const penutup = [
  ['Parade mainan', 'Kereta kita sampai!'],
  ['Tuuut!', 'Peluitnya merdu lagi!'],
  ['Bubu', 'Hik! Sekarang aku yang cegukan!'],
  ['Kiko', 'Untung topiku masih muat satu bulu lagi!'],
  ['Kereta ikut parade!', pujianAkhir],
]

export function Parade({ aktif, nada }: { aktif: boolean; nada: Nada }) {
  const { p } = usePengaturan()
  const [bab, setBab] = useState(0)
  useEffect(() => {
    if (!aktif) return
    if (p.suara && (bab === 1 || bab === 2)) nada.peluit(bab === 2)
    if (bab === penutup.length - 1) return p.suara ? nada.musik(true) : undefined
    const timer = window.setTimeout(() => setBab(v => v+1), [1900, 1900, 2800, 3500][bab])
    return () => window.clearTimeout(timer)
  }, [aktif, bab, nada, p.suara])
  return <div className="stasiun parade">
    <TamanRel parade/>
    <svg className="lintas-kereta" viewBox="0 0 1200 480" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <Rel/>
      <g transform="translate(1200) scale(-1 1)"><Terowongan/></g>
      <g className="masuk-parade">
        <Penumpang hik={bab === 2}/>
        <Mesin uap={bab === 1} penumpang/>
      </g>
    </svg>
    {[merah, biru].map(warna => <svg key={warna} className="penabuh" viewBox="-84 -164 168 202" aria-hidden="true">
      <ellipse cy="25" rx="60" ry="9" fill="#a5533d" opacity=".3"/>
      <g className="beruang-parade"><Beruang warna={warna}/></g>
    </svg>)}
    <h2 id="selamat" aria-live="polite" className={bab === 2 || bab === 3 ? 'canda' : ''}>
      <span>{penutup[bab][0]}</span>{penutup[bab][1]}
    </h2>
  </div>
}
