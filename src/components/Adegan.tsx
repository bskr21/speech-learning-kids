import type { Aksi } from '../data/aksi'
import { Bubu, Kiko } from './Karakter'
import { Hutan } from './Panggung'
import './adegan.css'

function Benda({ kata }: { kata: Aksi['kata'] }) {
  switch (kata) {
    case 'lompat':
      return <svg viewBox="0 0 160 62" className="balok">
        <path fill="#a45a36" d="M24 5H135C165 5 165 57 135 57H24Z" />
        <path fill="none" stroke="#763f31" d="M58 22H112M80 38H142M48 45H66" />
        <path fill="none" stroke="#e39b52" d="M56 13H132M63 30H124" />
        <ellipse cx="24" cy="31" rx="20" ry="26" fill="#ffc87c" />
        <ellipse cx="24" cy="31" rx="10" ry="15" fill="none" stroke="#b06940" />
      </svg>
    case 'lari':
      return <svg viewBox="0 0 100 152" className="bendera">
        <path fill="#ffe6a1" d="M8 12H16V148H8Z" />
        <path fill="#ff6555" d="M16 16H95L68 40L95 64H16Z" />
        <circle cx="12" cy="10" r="8" fill="#ffe055" />
      </svg>
    case 'tiup':
    case 'putar':
      return <svg viewBox="0 0 140 180" className="kincir">
        <path fill="#fbc477" d="M65 70H75V175H65Z" />
        <g className="roda">
          {['#fb7667', '#fee467', '#58d6bc', '#b597ff'].map((warna,i) =>
            <path key={warna} fill={warna} transform={`rotate(${90 * i} 70 70)`}
              d={kata === 'tiup' ? 'M70 70Q22 38 70 6L130 9Z' : 'M70 70V7A63 63 0 0 1 133 70Z'} />)}
          <circle cx="70" cy="70" r="14" fill="#fff5cc" />
        </g>
      </svg>
    case 'naik':
      return <svg viewBox="0 0 230 300" className="lift" preserveAspectRatio="none">
        <path d="M14 285V0M216 285V0" />
        <rect x="4" y="278" width="222" height="18" fill="#df8854" rx="6" />
      </svg>
    case 'dorong':
      return <svg viewBox="0 0 100 100" className="peti">
        <rect x="4" y="4" width="92" height="92" rx="8" fill="#dc824a" />
        <path fill="#ffd17e" fillRule="evenodd" d="M12 12H88V88H12ZM22 22V64L64 22ZM78 36L36 78H78Z" />
      </svg>
    case 'menari':
      return <div className="musik">♫　♪　♫</div>
    case 'berjinjit':
      return <svg viewBox="0 0 140 110" className="kucing">
        <ellipse cx="87" cy="77" rx="49" ry="28" fill="#ffb45e" />
        <path d="M10 71V24L32 43Q45 37 56 43L78 24V71C78 112 10 112 10 71" fill="#ffca80" />
        <path d="M21 68q7 8 14 0M53 68q7 8 14 0M41 76h6M101 36h14l-14 14h14M82 3h16L82 19h16" fill="none" />
      </svg>
    case 'menyeberang':
      return <svg className="jembatan" viewBox="0 0 320 130" preserveAspectRatio="none">
        <path fill="#56c8f7" stroke="none" d="M70 0H252L300 130H21Z" />
        <path d="M94 104h38m41-18h49" stroke="#fff" />
        <path d="M19 13Q160 84 301 13" fill="none" />
        <path d="M17 70V10M303 70V10" strokeWidth="10" />
        <rect x="5" y="58" width="310" height="18" rx="6" fill="#eda75e" />
        <path d="M40 59v16m40-16v16m40-16v16m40-16v16m40-16v16m40-16v16m40-16v16" />
      </svg>
  }
}

export function Adegan({ gerak, berhasil }: { gerak: Aksi; berhasil: boolean }) {
  return (
    <div className={`panggung adegan ${gerak.kata} ${berhasil ? 'jalan' : ''}`} aria-hidden="true">
      <Hutan level={gerak.level} />
      <div className="benda"><Benda kata={gerak.kata} /></div>
      <div className="pelari teman"><Bubu /></div>
      <div className="pelari pemimpin"><Kiko senang={berhasil} /></div>
    </div>
  )
}
