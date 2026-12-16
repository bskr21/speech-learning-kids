import { useId } from 'react'
import { Bubu, Kiko } from './Karakter'
import './panggung.css'
import type { Kata } from '../data/kata'

const palet = {
  1: ['#6dd4f5', '#fff9c4', '#7bcdb6', '#4eb493', '#288778', '#aadd66', '#448847'],
  2: ['#fa8589', '#ffe19c', '#e7a07d', '#b46680', '#804d76', '#f6b65f', '#ae5b57'],
  3: ['#30286a', '#ba99ea', '#8970cb', '#594da3', '#393378', '#6789b1', '#334475'],
}

// Siluet kecil yang juga dipakai sebagai lambang pada lentera.
const lambang = [
  'M12 40Q0 12 48 7Q48 52 17 43L35 21Z M10 48L32 26 14 49Z',
  'M4 28Q20 4 40 24L52 14V42L40 32Q20 52 4 28 M14 25a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  'M8 39Q14 34 15 21Q16 11 24 10Q28 1 32 10Q41 12 41 22Q42 34 48 39Z M21 42H35Q28 55 21 42',
  'M20 17C20 1 36 1 36 17C52 10 57 28 41 30C55 42 39 52 32 39C30 55 12 50 19 36C3 43 0 23 15 25C2 15 14 5 20 17 M22 27a6 6 0 1 0 12 0a6 6 0 1 0-12 0',
  'M32 6A22 22 0 1 0 50 36Q18 38 32 6',
  'M28 4L35 20 53 21 39 33 43 51 28 41 13 51 17 33 3 21 21 20Z',
]

export function Lentera({ id, nyala, besar = false }: { id: number; nyala: boolean; besar?: boolean }) {
  return (
    <svg aria-hidden="true" className={`lentera ${nyala ? 'nyala' : ''} ${besar ? 'besar' : ''}`} viewBox="0 0 80 110">
      <g stroke="#492c50" strokeWidth="3.5" strokeLinejoin="round">
        <circle cx="40" cy="15" r="9" fill="none" />
        <path fill={nyala ? '#ff8260' : '#ab91b5'} d="M34 79V92L28 104H52L46 92V79Z" />
        <rect x="17" y="16" width="46" height="73" rx="6" fill="#f39554" />
        <path fill={nyala ? '#ffe774' : '#fff6e3'} d="M20 24H60Q86 52 60 81H20Q-6 52 20 24Z" />
      </g>
      <path fill={nyala ? '#a34138' : '#765784'} fillRule="evenodd" d={lambang[id]} transform="translate(12 24)" />
    </svg>
  )
}

function Desa() {
  return (
    <g stroke="#88415a" strokeWidth="2.5" strokeLinejoin="round">
      {[282, 383, 480].map((x, i) =>
        <g key={x} transform={`translate(${x} ${i === 1 ? 70 : 95})`}>
          <rect y="20" width="62" height="47" fill="#ffce8a" />
          <path d="M-10 22L28 -13L74 22Z" fill="#e55743" />
          <rect x="10" y="32" width="18" height="17" fill="#fff9ac" />
          <path d="M37 67V42a8 8 0 0 1 16 0V67Z" fill="#b96457" />
        </g>)}
    </g>
  )
}

export function Hutan({ level }: { level: Kata['level'] }) {
  const [atas, bawah, jauh, dekat, pohon, tanah, daun] = palet[level]
  const id = useId()
  return (
    <>
      <svg className="latar" viewBox="0 0 800 260" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={id} x2="0" y2="1">
            <stop stopColor={atas} /><stop offset="1" stopColor={bawah} />
          </linearGradient>
        </defs>
        <rect width="800" height="260" fill={`url(#${id})`} />
        <path d="M0 105Q73 5 241 128Q324 46 414 136Q519 13 653 115Q717 43 800 81V260H0" fill={jauh} />
        <path d="M0 114Q97 66 283 156Q382 93 507 146Q694 49 800 116V260H0" fill={dekat} />
        <path d="M0 151Q144 123 409 174Q718 102 800 153V260H0" fill={tanah} />
        <path d="M0 208Q280 158 493 191T800 176" fill="none" stroke="#ffdf9f" strokeWidth="36" />
        <path d="M0 208Q280 158 493 191T800 176" fill="none" stroke="#dd985d" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 18" />
        <path d="M0 227Q280 199 478 226T800 210V260H0" fill={daun} opacity=".55" />
      </svg>
      <svg viewBox="0 0 800 260" preserveAspectRatio="xMidYMid slice" className="latar" aria-hidden="true">
        <circle cx="574" cy="68" r="47" fill="#fffac2" opacity=".22" />
        {level === 3
          ? <path fill="#fffac2" d="M584 34A35 35 0 1 0 607 84Q554 86 584 34" />
          : <circle cx="574" cy="68" r="33" fill="#fff396" />}
        <g fill="#fffdec" opacity={level === 3 ? '.36' : '.9'}>
          <path d="M115 64q-14-19 21-21q10-38 43-12q21-12 27 13q30 0 23 20Z" />
          <path d="M472 91q-9-18 17-15q12-32 35-7q16-7 23 6q33-4 27 16Z" />
        </g>
        {[92, 275, 372, 441, 668, 721, 300, 620].map((x,i) =>
          <path key={x} d="M0 -9Q1 0 7 0Q1 1 0 9Q-1 1 -7 0Q-1 0 0 -9" fill="#fffac1"
            transform={`translate(${x} ${[86,74,30,95,45,95,23,100][i]})`} />)}
      </svg>
      <svg viewBox="0 0 800 260" className="latar" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {level === 1 && (
          <g>
            <ellipse cx="401" cy="148" rx="151" ry="24" fill="#94edee" />
            <path d="M310 151h58m78-11h41m-103 18h33" stroke="#f9ffff" strokeWidth="5" strokeLinecap="round" />
            {[305, 490].map(x => <path key={x} transform={`translate(${x} 143)`} d="M-13 0Q0 5 13 0L9 -12Q1 -8 0 -18L-8 -10Z" fill="#f57c8c" />)}
          </g>
        )}
        {level === 2 && <Desa />}
        {level === 3 && (
          <g>
            <path d="M234 143L374 49L406 77L445 29L570 137Z" fill="#655aa9" />
            <path d="M336 75L374 49L405 77L375 68L367 75L360 68ZM416 65L445 29L488 67L451 52L442 63L435 55Z" fill="#dedfff" />
            <path d="M257 155Q374 95 542 136L431 167Z" fill="#544c97" />
          </g>
        )}
      </svg>
      {[false, true].map(kanan =>
        <svg key={String(kanan)} className={kanan ? 'tepi kanan' : 'tepi'} viewBox="0 0 200 260" aria-hidden="true">
          <g fill={pohon}>
            <path d="M76 171L99 133H86L108 93L130 133H119L144 171Z" />
            <path d="M0 207L32 15H55L45 101L79 71L83 82L44 132L51 203Z" />
            <path d="M0 136Q45 157 71 122Q121 121 105 75Q141 62 125 29Q180 29 181 0H0" />
          </g>
          <path fill={daun} d="M0 260V150Q45 162 40 201Q100 170 99 232Q140 201 159 243Q180 230 200 260" />
          <path d="M47 238q-8-41 25-50q12 24-25 50M31 225q-36-3-29-35q31 2 29 35" fill={tanah} />
          <g fill="#fff2a6"><circle cx="88" cy="222" r="6" /><circle cx="116" cy="247" r="4" /><circle cx="26" cy="175" r="4" /></g>
        </svg>)}
    </>
  )
}

interface PanggungProps {
  level: Kata['level']
  langkah?: number
  senang?: boolean
  pesta?: boolean
}

export function Panggung({ level, langkah, senang = false, pesta }: PanggungProps) {
  const berjalan = langkah !== undefined
  return (
    <div className={`panggung wilayah-${level}`} aria-hidden="true">
      <Hutan level={level} />
      {berjalan && <div className="jejak">
        {[1, 2, 3, 4, 5].map(n => <span key={n} className={n <= langkah ? 'isi' : ''} style={{ left: `${(n - 1) * 25}%` }}>★</span>)}
      </div>}
      {pesta && <div className="pesta">{lambang.map((_,id) => <Lentera key={id} id={id} nyala />)}</div>}
      <div className="kiko" style={berjalan ? { left: `${12 + langkah * 13}%` } : undefined}>
        <Kiko key={langkah} senang={senang} className={senang ? 'lompat' : ''} />
      </div>
      <div className="bubu" style={berjalan ? { left: '89%' } : undefined}><Bubu className="goyang" /></div>
    </div>
  )
}
