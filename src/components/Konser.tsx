import { pujianAkhir } from '../simulasi/keluarga'
import { useEffect, useState, type ReactNode } from 'react'
import { nadaTetes, type AksiKonser } from '../data/konser'
import type { Nada } from '../lib/nada'
import { usePengaturan } from '../lib/settings'
import { Kiko, Bubu } from './Karakter'
import './konser.css'

type Kata = AksiKonser['kata']
const tinta = '#23395a'
const warna = ['#ff7564', '#ffc54b', '#70b7ff']

function Daun() {
  return <g stroke="#127460" strokeWidth="5" strokeLinejoin="round">
    <path d="M0 0Q-76-4-108-74Q-20-83 0 0" fill="#62c955"/>
    <path d="M0 0Q-40-53-99-70Q-25-76 0 0" fill="#b2e956" stroke="none"/>
    <path d="M0 0Q-48-55-122-82M-48-41l-4-16m-16 4 3 17" fill="none" strokeLinecap="round"/>
    <ellipse cx="-70" cy="-62" rx="10" ry="5" fill="white" opacity=".75" stroke="none"/>
  </g>
}

function Air() {
  return <g>
    <path d="M0 0C-3 10-21 29-21 41a21 21 0 0 0 42 0C21 29 3 10 0 0Z" fill="#47d8ff" stroke="#14699a" strokeWidth="4"/>
    <path d="M-8 34q-8 12 2 17" stroke="white" strokeWidth="6" strokeLinecap="round" fill="none"/>
  </g>
}

function Mangkuk({ ukuran, bunyi }: { ukuran: number; bunyi: boolean }) {
  const skala = .69 + ukuran * .17
  return <g transform={`scale(${skala})`} stroke={tinta} strokeWidth="5" strokeLinejoin="round">
    <ellipse rx="90" ry="15" opacity=".22" fill={tinta} stroke="none"/>
    <rect x="-39" y="-21" width="78" height="23" rx="9" fill={warna[ukuran]}/>
    <path d="M-84-82C-83 12 83 12 84-82Z" fill={bunyi ? '#fff2a0' : warna[ukuran]}/>
    <path d="M-68-65Q-60-43-41-36" fill="none" stroke="white" strokeWidth="9" strokeLinecap="round" opacity=".7"/>
    <ellipse cy="-80" rx="87" ry="24" fill="#fff4dd"/>
    <ellipse cy="-78" rx="76" ry="16" stroke="none" fill="#31bce4"/>
    <ellipse cy="-75" rx="65" ry="12" stroke="none" fill="#85f1ff"/>
    {bunyi && <g fill="none" stroke="white" className="riak-konser">
      <ellipse cy="-82" rx="50" ry="12"/>
      <ellipse cy="-86" rx="94" ry="28"/>
      <path d="M-38-111l-14-20m90 20 14-20M0-118v-28" strokeWidth="9" strokeLinecap="round"/>
    </g>}
  </g>
}

export function SampulKonser() {
  return <>
    <path fill="#27998c" d="M-8 139Q51 32 108 141Q230 56 270 115V280H0Z"/>
    <g transform="translate(224 70)"><Daun/><g transform="scale(.65)"><Air/></g></g>
    <svg x="14" y="36" width="157" height="171"><Bubu menari/></svg>
    <g transform="translate(186 213) scale(.83)"><Mangkuk ukuran={1} bunyi/></g>
    <g transform="translate(66 222) scale(.78)"><Mangkuk ukuran={0} bunyi={false}/></g>
    <text x="163" y="130" fill="#8f2856" fontSize="47">♫</text>
  </>
}

function KebunBasah({ reda }: { reda: boolean }) {
  return <svg className="kebun-basah" viewBox="0 0 1200 480" preserveAspectRatio="none" aria-hidden="true">
    {reda && <g fill="none" strokeWidth="28">
      {['#ff8882','#ffcc58','#fff8af','#86dcaf','#6abafa'].map((warna, i) =>
        <circle key={warna} cx="600" cy="550" r={532-i*28} stroke={warna}/>)}
    </g>}
    {[0, 1].map(i => <g key={i} transform={i ? 'translate(1200) scale(-1 1)' : undefined}>
      <path d="M0 70q70-55 97 10 85-16 111 28H0" fill="white" opacity=".56"/>
      <path d="M0 95Q175 73 129 242Q218 99 298 281Q388 205 484 319Q624 232 729 366L740 470H0" fill="#68bdaa"/>
      <path d="M0 166Q90 165 94 288Q213 195 228 319Q294 256 385 356Q536 304 641 387V480H0" fill="#218879"/>
      {[0,1,2,3,4].map(n => <g key={n} transform={`translate(65 385) rotate(${n*25-40}) scale(1.35)`}><Daun/></g>)}
    </g>)}
    <path d="M0 388Q550 348 1200 388V480H0Z" fill="#8cd571"/>
    <path d="M0 425Q660 365 1200 425V480H0Z" fill="#bfee92"/>
    <ellipse cx="600" cy="428" rx="440" ry="38" fill="#77dccf"/>
    <ellipse cx="600" cy="428" rx="405" ry="31" fill="#a6f1df"/>
    {Array.from({ length: 16 }, (_, i) => <g key={i} transform={`translate(${i*79} ${458+i%3*7})`}>
      <path d="M-17-13Q-5-14 0 0Q6-18 20-14Q14 0 0 3Z" fill="#54ac61"/>
      {i%3 === 1 && <circle cy="-12" r="8" fill="#fffceb" stroke="#ffb633" strokeWidth="5"/>}
    </g>)}
    {!reda && <g opacity=".68" stroke="white" strokeWidth="4" strokeLinecap="round">
      {Array.from({ length: 49 }, (_, i) => <path className="gerimis-konser" key={i}
        style={{ animationDelay: `-${(i*37)%90/100}s` }} d={`M${i*25} ${i*67%360}l-5 15`}/>)}
    </g>}
  </svg>
}

function Gendang({ ketuk }: { ketuk: number }) {
  return <g transform="translate(893 410)" stroke={tinta} strokeWidth="5">
    <path d="M-51-82V-9C-48 10 48 10 51-9V-82Z" fill="#f87b4b"/>
    <path d="M-45-65l17 51L0-62l28 48 17-51" stroke="#ffe475" strokeWidth="8" fill="none"/>
    <ellipse cy="-83" rx="52" ry="15" fill="#fff2ce"/>
    <g className={ketuk ? 'penabuh-konser' : undefined} key={ketuk}>
      <path d="M66-124L0-88" strokeWidth="12" strokeLinecap="round"/>
      <circle cy="-88" r="15" fill="#ffcb47"/>
    </g>
  </g>
}

function Botol({ ketuk }: { ketuk: number }) {
  return <g transform={`translate(290 360) rotate(${ketuk%2 ? 22 : -22})`} stroke={tinta} strokeWidth="5">
    <path d="M-16-55H16V-35Q35-24 32-8V39Q32 55 14 55H-14Q-32 55-32 39V-8Q-35-24-16-35Z" fill="#d2faff"/>
    <rect x="-19" y="-66" width="38" height="19" rx="5" fill="#ef6170"/>
    {[0,1,2,3,4,5,6,7,8].map(i => <circle key={i} cx={i%3*17-17} cy={36-Math.floor(i/3)*16-(ketuk%2 ? i%3 : 2-i%3)*5}
      r="8" fill={warna[i%3]} strokeWidth="3"/>)}
  </g>
}

function Katak({ tepuk }: { tepuk: boolean }) {
  return <g stroke={tinta} strokeWidth="4" fill="#a9e054">
    <ellipse rx="57" ry="37"/>
    {[-1,1].map(i => <g key={i}>
      <circle cx={25*i} cy="-30" r="17" fill="white"/>
      <circle cx={22*i} cy="-32" r="6" fill={tinta}/>
      <ellipse cx={i*(tepuk ? 13 : 33)} cy="34" rx="14" ry="12"/>
    </g>)}
    <path d="M-17 0Q0 26 17 0" fill="#fc8785"/>
  </g>
}

interface Panggung {
  kata: Kata
  jumlah: number
  tokoh?: string
  children?: ReactNode
  akhir?: boolean
  nadaTerakhir?: boolean
}

function posisi(kata: Kata, jumlah: number, i: number) {
  if (kata === 'tetes') return 600
  if (kata === 'tampung') return 600 + 190 * (jumlah / kata.length)
  if (kata === 'mangkuk' || kata === 'bedakan') return [790,410,600][i]
  if (kata === 'urutkan' && jumlah < 6) return (jumlah < 3 ? [790,410,600] : [600,410,790])[i]
  return 410 + i * 190
}

export function Konser({ kata, jumlah, tokoh, children, akhir = false, nadaTerakhir = false }: Panggung) {
  const satu = kata === 'tetes'
  const wadah = kata === 'tampung'
  const lagu = kata === 'nyanyikan'
  const aktif = akhir ? melodi[jumlah - 1] : nadaTetes(kata, jumlah)
  const bunyi = aktif != null
  const ketukanAlat = akhir ? Math.min(8, jumlah) : jumlah
  const botol = lagu || kata === 'goyang'
  const tari = lagu && jumlah > 0
  const goyang = akhir && jumlah >= 9 && !nadaTerakhir
  return <div className={`konser ${akhir ? 'konser-akhir' : ''}`} data-tokoh={tokoh}>
    <KebunBasah reda={akhir && jumlah >= 9}/>
    <svg className="pentas" viewBox="0 0 1200 480" aria-hidden="true">
      <svg x="52" y="165" width="260" height="257"><Bubu menari={tari}/></svg>
      <svg x="916" y="141" width="260" height="281"><Kiko senang={bunyi} menari={tari}/></svg>
      {wadah && <g transform={`translate(${721-311*jumlah/7} 406)`} stroke={tinta} strokeWidth="5">
        <path d="M-85-48H265L235 4H-60Z" fill="#d7834b"/>
        <rect x="-94" y="-65" width="365" height="22" rx="10" fill="#ffcd7a"/>
      </g>}
      {(satu ? [600] : [410,600,790]).map((x,i) => <g key={x} transform={`translate(${x} 258)`}>
        <g className={goyang && !i ? 'daun-goyang' : undefined}><Daun/></g>
        {(!satu || !bunyi) && (!akhir || jumlah < 9 || (!i && !nadaTerakhir)) &&
          <g transform={`scale(${satu ? .5+jumlah*.14 : .64})`}><Air/></g>}
      </g>)}
      {goyang && <path d="M241 298Q302 162 357 221" stroke="#75468c" strokeWidth="21" strokeLinecap="round" fill="none" className="daun-goyang"/>}
      {[0,1,2].map(i => {
        if (i && (satu || wadah || (kata === 'mangkuk' && jumlah < (i === 1 ? 1 : 4)))) return null
        const x = posisi(kata, jumlah, i)
        const nyala = aktif === i
        return <g className="wadah-nada" key={i} style={{ transform: `translate(${x}px, 428px)` }}>
          {nyala && <g key={jumlah} className="air-jatuh"><Air/></g>}
          <Mangkuk ukuran={i} bunyi={nyala}/>
          {nyala && <text x="41" y="-121" fontSize="58" fill={tinta} stroke="white" strokeWidth="6" paintOrder="stroke">♪</text>}
        </g>
      })}
      {(botol || kata === 'gendang') && <Gendang ketuk={ketukanAlat}/>}
      {botol && <Botol ketuk={ketukanAlat}/>}
      {tari && [110,1060].map(x => <text key={x} x={x} y={jumlah%2 ? 135 : 114} fontSize="65" fill="#97255e" stroke="white" strokeWidth="6" paintOrder="stroke">♫</text>)}
      {akhir && [85,200,1000,1115].map(x => <g key={x} transform={`translate(${x} 435) scale(.87)`}><Katak tepuk={nadaTerakhir && jumlah%2 === 1}/></g>)}
    </svg>
    {children}
  </div>
}

// Hujan berhenti dua ketuk sebelum denting terakhir. Jeda mempertahankan posisi lagu.
const melodi = [0,1,2,1,0,1,2,1,null,null,0] as const
export function AkhirKonser({ aktif, nada }: { aktif: boolean; nada: Nada }) {
  const { p } = usePengaturan()
  const [ketuk, setKetuk] = useState(0)
  useEffect(() => {
    if (!aktif || ketuk > melodi.length + 6) return
    if (p.suara && ketuk > melodi.length && ketuk % 2 === 1) nada.efek('tepuk')
    const not = melodi[ketuk-1]
    if (p.suara && not != null) nada.konser(not, ketuk < 9 && ketuk%2 === 1, ketuk < 9 && ketuk%2 === 0, ketuk < 9)
    const timer = window.setTimeout(() => setKetuk(k => k + 1), ketuk >= melodi.length ? 460 : 350)
    return () => window.clearTimeout(timer)
  }, [aktif, ketuk, nada, p.suara])
  const selesai = ketuk >= melodi.length
  return <Konser kata="nyanyikan" jumlah={ketuk} akhir nadaTerakhir={selesai}>
    <h2 id="selamat" aria-live="polite">
      <span>{selesai ? 'Ting! Katak bertepuk kaki!' : ketuk >= 9 ? 'Hujannya reda…' : 'La, la, la…'}</span>
      {selesai ? pujianAkhir : ketuk >= 9 ? 'Satu tetes lagi!' : 'Konser kebun!'}
    </h2>
  </Konser>
}
