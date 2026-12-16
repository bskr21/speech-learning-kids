import type { CSSProperties, ReactNode } from 'react'
import { aksi, type Aksi } from '../data/aksi'
import { Bubu, Kiko } from './Karakter'
import { Lembah, TepiJalan } from './Lembah'
import { Batu, Jembatan, Kue } from './Rintangan'
import { perintah } from '../lib/ketik'
import './adegan.css'

export const durasiLintasan = 4600

interface Props {
  gerak: Aksi
  progres: number
  jumlah: number
  tujuan: boolean
  kata: string
}

function Benda({ gerak, progres, jumlah, kata: teks }: Omit<Props, 'tujuan'>) {
  const { kata } = gerak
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
        <g className="roda" style={{transform: `rotate(${progres * 810}deg)`}}>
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
      return <Batu bangun={jumlah > 0} selesai={progres === 1} />
    case 'menari':
      return <div className="musik">♫　♪　♫</div>
    case 'berjinjit':
      return <svg viewBox="0 0 140 110" className="kucing">
        <ellipse cx="87" cy="77" rx="49" ry="28" fill="#ffb45e" />
        <path d="M10 71V24L32 43Q45 37 56 43L78 24V71C78 112 10 112 10 71" fill="#ffca80" />
        <path d="M21 68q7 8 14 0M53 68q7 8 14 0M41 76h6M101 36h14l-14 14h14M82 3h16L82 19h16" fill="none" />
      </svg>
    case 'menyeberang':
      return <Jembatan kata={teks} jumlah={jumlah} />
  }
}

// Batu dan kedua tokoh tetap di garis awal. Aksi terakhir (menari) diwakili kue.
function Pratinjau() {
  return (
    <>
      {aksi.slice(1, -1).map(gerak => (
        <div key={gerak.kata} className={`benda pos-${gerak.kata}`}>
          <Benda gerak={gerak} kata={perintah(gerak)} progres={0} jumlah={0} />
        </div>
      ))}
      <Kue />
    </>
  )
}

export function Adegan({ children, ...props }: Props & { children: ReactNode }) {
  const { gerak: { kata }, jumlah, progres, tujuan } = props
  const selesai = progres === 1
  const posisi = {
    lari: [58 * progres, 0],
    tiup: [9 * progres, 0],
    naik: [0, -25 * progres],
    lompat: [selesai ? 56 : 18 * progres, 0],
    dorong: [selesai ? 48 : 22 * progres, 0],
    putar: [9 * progres, 0],
    menari: [jumlah % 2 ? -3 : 3, 0],
    berjinjit: [58 * progres, 0],
    menyeberang: [selesai ? 60 : 6 * progres, 0],
  }[kata]
  const langkah = {
    '--maju': `${posisi[0]}cqw`,
    '--durasi-lintasan': `${durasiLintasan}ms`,
  } as CSSProperties
  const gerakan = { transform: `translate(var(--maju), ${posisi[1]}%)` }
  const benda = kata === 'dorong' && selesai ? { transform: 'translateX(85%)' } :
    kata === 'dorong' || kata === 'naik' ? gerakan : undefined

  return (
    <div className={`adegan ${kata} ${selesai ? 'jalan' : tujuan ? 'pratinjau' : ''}`} style={langkah}>
      <div className="pemandangan" aria-hidden="true">
        <Lembah />
        <div className="lintasan">
          <TepiJalan halaman={0} />
          {tujuan && [1, 2, 3].map(i => <TepiJalan key={i} halaman={i} />)}
          <div className="benda" style={benda}><Benda {...props} /></div>
          {tujuan && <Pratinjau />}
          {(kata === 'lari' || kata === 'menari') && <Kue />}
          <div className="rombongan">
            <div className="pelari teman" style={gerakan}>
              <Bubu key={jumlah} className={jumlah ? 'gerak' : ''} />
            </div>
            <div className="pelari pemimpin" style={gerakan}>
              <Kiko key={jumlah} className={jumlah ? 'gerak' : ''} senang={selesai} dorong={kata === 'dorong' && jumlah > 0 && !selesai} />
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  )
}
