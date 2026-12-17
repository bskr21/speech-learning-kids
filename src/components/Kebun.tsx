import type { CSSProperties, ReactNode } from 'react'
import type { AksiLayangan } from '../data/layangan'
import { Bubu, Kiko } from './Karakter'
import { durasiLintasan } from './Adegan'
import './kebun.css'

type Kata = AksiLayangan['kata']
type Tahap = { kata: Kata; progres: number }

export function Layangan({ hati = false, ekor = 1 }) {
  return (
    <g stroke="#632d49" strokeWidth="5" strokeLinejoin="round">
      {hati ? <path d="M0 77C-6 103 10 104 0 126C-47 72-99 137 0 184C99 137 47 72 0 126"
        fill="none" stroke="#ff4064" strokeWidth="10" /> :
        <g transform={`translate(0 80) scale(1 ${.22 + .78 * ekor})`}>
          <path d="M0 0C-51 57 54 59 4 112" fill="none" stroke="#c8244d" strokeWidth="7" />
          {[[-11, 30], [13, 73], [6, 108]].map(([x,y], i) => (
            <path key={y} transform={`translate(${x} ${y}) rotate(${i === 1 ? 28 : -20})`}
              fill={i === 1 ? '#67efcc' : '#ffce39'} strokeWidth="3" d="M-19-11L18 10V-10L-19 11Z" />
          ))}
        </g>}
      <path d="M0-91L94-14L0 88L-94-14Z" fill="#ff4659" />
      <path d="M0-91V-14H-94ZM0-14H94L0 88Z" fill="#fff2ae" />
      <path d="M-73-24L-11-74M13 56L66-3" stroke="#fff" opacity=".6" strokeLinecap="round" />
      <path d="M0-42C-23-66-59-29 0 12C59-29 23-66 0-42" fill="#ffb736" strokeWidth="4" />
    </g>
  )
}

function Langit() {
  return (
    <svg viewBox="0 0 1200 480" preserveAspectRatio="none">
      <defs>
        <linearGradient id="senja" x2="0" y2="1">
          <stop stopColor="#ff997f" /><stop offset=".52" stopColor="#ffdf9c" /><stop offset="1" stopColor="#fff7cf" />
        </linearGradient>
      </defs>
      <rect width="1200" height="480" fill="url(#senja)" />
      <circle cx="200" cy="160" r="102" fill="#ffe795" />
      <circle cx="200" cy="160" r="79" fill="#fff6c7" />
      <g className="awan-kebun" fill="#fff9e5">
        {[[-30,134],[355,170],[841,96],[1092,177]].map(([x,y]) =>
          <path key={x} transform={`translate(${x} ${y})`} d="M0 0Q6-30 35-25C50-75 112-71 119-26Q155-37 168 0Z" />)}
      </g>
      <path d="M0 222Q67 148 260 231T590 207T924 240T1200 189V480H0Z" fill="#d88178" />
      <path d="M0 246Q126 298 356 231T705 281T1200 193V480H0Z" fill="#906079" />
      <path d="M0 232Q288 333 536 272T994 283T1200 238V480H0Z" fill="#407969" />
      <path d="M0 286Q345 310 734 290T1200 285V480H0Z" fill="#b4cb60" />
      <path d="M0 342Q290 312 600 333T1200 311V480H0Z" fill="#77b75a" />
      <path d="M0 382Q408 348 829 383T1200 353V435Q875 465 522 429T0 450Z" fill="#ffce7b" />
      {Array.from({length: 38}, (_,i) => (
        <g key={i} transform={`translate(${i * 37 % 1200} ${i % 2 ? 458 + i % 22 : 310 + i * 7 % 42})`}>
          <path fill="#408951" d="M0 0q-18 0-21-16Q-5-16 0 0Q3-15 15-14Q13 0 0 0" />
          <circle cy="-10" r="6" fill={i%3 ? '#fff3b7' : '#ff6c75'} />
          <circle cy="-10" r="2.5" fill="#ffae43" />
        </g>
      ))}
    </svg>
  )
}

function Jambu() {
  return (
    <g>
      <ellipse cx="1077" cy="379" rx="139" ry="22" fill="#305543" opacity=".3" />
      <path d="M977 389Q1050 344 1034 218L847 191L820 161L1020 171L958 84L1055 128L1130 52L1097 218Q1076 349 1152 394L1067 379Z"
        stroke="#683844" strokeWidth="7" fill="#a85d42" strokeLinejoin="round" />
      <path d="M1039 364Q1084 282 1062 194L883 182" stroke="#e88852" strokeWidth="10" fill="none" strokeLinecap="round" />
      {[[870,83],[975,28],[1062,85],[1190,145],[1190,17]].map(([x,y],i) =>
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse rx="119" ry="88" fill="#24755d" />
          <ellipse cy="-20" rx="113" ry="82" fill={i%2 ? '#69b457' : '#48a968'} />
          <path d="M-57-40Q-24-82 32-64" stroke="#9ed764" fill="none" strokeWidth="16" strokeLinecap="round" />
          <path d="M-30 15Q-25-10-15 15" stroke="#573e42" strokeWidth="5" fill="none" />
          <path d="M-40 26Q-20-14-6 26Q0 50-23 48Q-51 47-40 26" fill="#ff7770" stroke="#893c43" strokeWidth="4" />
          <circle cx="-30" cy="26" r="5" fill="#ffd18a" />
        </g>)}
    </g>
  )
}

function Ulat() {
  return (
    <g stroke="#334f44" strokeWidth="3">
      <path d="M-39-14L-48-33M-24-14L-18-34" />
      {[29, 12, -6, -30].map((x,i) =>
        <circle key={x} cx={x} cy={i===3 ? -5 : i%2 ? 4 : 8} r={i===3 ? 22 : 14} fill={i%2 ? '#d1ee56' : '#80d649'} />)}
      <path d="M-41-9v3m17-3v3M-37 1q5 6 10 0" strokeLinecap="round" fill="none" />
    </g>
  )
}

function Daun() {
  return <path d="M-93 0Q-9-29 93-4Q43 69-93 0" fill="#88d557" stroke="#2c784e" strokeWidth="5" />
}

function Jejak({ kata, progres: p }: Tahap) {
  return (
    <>
      <path d="M439 396Q515 320 586 382T790 354Q830 345 856 235" fill="none" stroke="#db2553"
        strokeWidth="10" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - (kata === 'lari' ? .3 + .7*p : .3*p)} />
      {kata === 'cari' && [-1, 1].map(sisi => (
        <g key={sisi} className="geser" style={{ transform: `translate(${520+sisi*(40+103*p)}px,404px) scaleX(${sisi})` }}>
          <path d="M-100 0Q-130-49-168-57Q-99-65-65-28Q-48-76-83-114Q-24-108 0-43Q17-109 99-89Q52-66 50-32Q130-64 165-22L105 2Z"
            fill="#338b57" stroke="#256348" strokeWidth="5" />
          <path d="M-62-5Q-57-51-79-64Q-8-46 3-8Q34-59 102-37L61-4" fill="#8ccb52" />
        </g>
      ))}
    </>
  )
}

function Pertolongan({ kata, progres: p }: Tahap) {
  const buka = kata === 'intip' ? p : 1
  const dekat = kata === 'dekat' ? p : 1
  const jalan = kata === 'jalan' ? p : kata === 'lepas' ? 1 : 0
  const lepas = kata === 'lepas' ? p : 0
  return (
    <>
      <g className="geser" style={{ transform: `translate(${857-232*lepas}px,${218+102*lepas}px) rotate(${-12-54*lepas}deg) scale(.81)` }}>
        <Layangan ekor={.45}/>
      </g>
      {[0,1,2,3,4].map(i => <ellipse key={i} cx={910+i*18} cy="179" rx="13" ry="32"
        fill="none" stroke="#e32f53" strokeWidth="7" opacity={i < 5*(1-lepas) ? 1 : 0} />)}
      {kata !== 'intip' && <g className="geser" style={{transform: `translate(${535+181*dekat-170*lepas}px,${388-45*dekat+16*lepas}px)`}}>
        <svg x="-181" y="-137" width="147" height="161"><Bubu /></svg>
        <Daun />
      </g>}
      <g className="geser" style={{transform: `translate(${862-142*jalan-170*lepas}px,${302+16*jalan+16*lepas}px)`}}>
        <Ulat />
      </g>
      {kata === 'intip' && [-1,1].map(sisi => (
        <g key={sisi} className="geser" style={{ transform: `translate(${865+sisi*(62+154*buka)}px,${249-111*buka}px) rotate(${sisi*buka*47}deg)` }}>
          <ellipse rx="99" ry="134" fill="#34895e" />
          <ellipse cx="-15" cy="-26" rx="89" ry="104" fill="#64b85b" />
          <path d="M-35-84Q18 8 4 97M3 39L57-13M4 61L-55 21" fill="none" stroke="#9dd964" strokeWidth="9" strokeLinecap="round" />
        </g>
      ))}
    </>
  )
}

function Terbang({ kata, progres: p }: Tahap) {
  const ikat = kata === 'simpul' ? p : 1
  const bentang = kata === 'bentang' ? p : kata === 'simpul' ? 0 : 1
  const tinggi = kata === 'terbangkan' ? p : 0
  const x = 721 + tinggi*320
  const y = 328 - tinggi*160
  return (
    <>
      <g transform="translate(177 396)"><Daun /><g transform="translate(0 -26)"><Ulat /></g></g>
      <path d={`M425 349 Q505 380 532 341 C565 298 592 383 540 366 Q487 347 541 336 Q650 380 ${x} ${y}`}
        fill="none" stroke="#bc2853" strokeWidth="7" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ikat}/>
      <g className="geser" style={{transform:`translate(420px,347px) rotate(${ikat*360}deg)`}}>
        <rect x="-35" y="-27" width="70" height="54" rx="10" fill="#e14751" stroke="#743451" strokeWidth="5"/>
        {[-32,32].map(x => <rect key={x} x={x-6} y="-39" width="12" height="78" rx="4" fill="#ffd375" stroke="#743451" strokeWidth="4"/>)}
      </g>
      <g className="geser" style={{transform:`translate(${x}px,${y}px) rotate(${-83+100*tinggi}deg)`}}>
        <Layangan ekor={bentang} hati={tinggi === 1}/>
      </g>
    </>
  )
}

export function Kebun({ kata, progres, tujuan, children }: Tahap & { tujuan: boolean; children: ReactNode }) {
  const lari = kata === 'lari' ? progres : 0
  const tolong = ['intip','dekat','jalan','lepas'].includes(kata)
  const awal = kata === 'cari' || kata === 'lari'
  const kiko = awal ? 225 + lari * 368 : tolong ? 245 : 335
  const bubu = awal ? kiko - 132 : kata === 'dekat' ? 427+181*progres : kata === 'jalan' ? 608 : kata === 'lepas' ? 608-170*progres : 154
  const gaya = {
    '--kiko': `${kiko/12}cqw`, '--bubu': `${bubu/12}cqw`, '--maju': '0px',
    '--durasi-kebun': `${durasiLintasan}ms`,
  } as CSSProperties
  return (
    <div className="adegan kebun" style={gaya}>
      <div className="pemandangan" aria-hidden="true">
        <Langit />
        <svg viewBox="0 0 1200 480" preserveAspectRatio="xMidYMax meet">
          <g className={tujuan ? 'kilas' : ''}>
            {(awal || tolong) && <Jambu />}
            {awal && <g transform="translate(862 222) scale(.64)">
              <Layangan ekor={.3} />
              <ellipse cy="-6" rx="122" ry="82" fill="#408d51" />
              <ellipse cy="-29" rx="111" ry="79" fill="#64b85b" />
            </g>}
            {awal && <Jejak kata={kata} progres={progres} />}
            {tolong && <Pertolongan kata={kata} progres={progres} />}
            {!awal && !tolong && <Terbang kata={kata} progres={progres} />}
            {(awal || kata === 'intip' || !tolong) &&
              <g className="geser" style={{transform:`translate(${bubu-70}px,${awal || tolong ? 258 : 192}px)`}}>
                <svg width="140" height="154"><Bubu /></svg>
              </g>}
            <g className="geser" style={{transform:`translate(${kiko-94}px,215px)`}}>
              <svg width="188" height="207"><Kiko senang={progres===1} dorong={!awal && !tolong} /></svg>
            </g>
            {tujuan && <g transform="translate(1200)">
              <Jambu />
              <g transform="translate(815 239) scale(.8)"><Layangan /></g>
              <g transform="translate(813 362)"><Ulat /></g>
              <g transform="translate(1870 232) rotate(14)"><Layangan hati /></g>
            </g>}
          </g>
        </svg>
      </div>
      {children}
    </div>
  )
}
