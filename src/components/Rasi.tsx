// Pusat bentuk bintang berada di (0,0). Lima ujung menyala searah jarum jam.
export function BintangKecil({ tahap = 8, sapa = false, serbuk = false }) {
  return <g className={tahap === 8 ? 'pendar' : ''}>
    <path d="M0-46 15-20 44-14 24 8 27 37 0 25-27 37-24 8-44-14-15-20Z"
      stroke={tahap === 8 ? '#fffbd3' : '#ffeab4'} strokeWidth="5" strokeLinejoin="round" fill={tahap >= 3 ? '#ffca41' : '#bd94ac'}/>
    {[0,1,2,3,4].map(i => <path key={i} transform={`rotate(${i*72})`}
      d="M-14-20 0-45 14-20Q0-13-14-20" fill={tahap > 3+i ? '#fff799' : '#b9859d'}/>)}
    <circle r={[0,9,16,24][Math.min(3,tahap)]} fill="#ffdf57"/>
    <g fill="#49294b">
      <ellipse cx="-11" cy="-4" rx="3" ry="5"/><ellipse cx="11" cy="-4" rx="3" ry="5"/>
      <path d={sapa ? 'M-7 5Q0 21 7 5Z' : 'M-5 5Q0 11 5 5'} stroke="#49294b" strokeWidth="2.8" strokeLinecap="round"/>
    </g>
    <path stroke="#ff856f" strokeLinecap="round" strokeWidth="5" d="M-20 3h5M15 3h5"/>
    {serbuk && <path d="M-4 0h1M2-3h1M5 1h1" stroke="#e88a1a" strokeWidth="4" strokeLinecap="round"/>}
  </g>
}

const titik = [[18,107],[42,72],[39,16],[70,59],[110,12],[95,84],[148,84],[184,119],[161,152],[101,153],[50,149],[66,126]]
export function Kelinci({ cahaya, pantulan = 5, salam = false }: {
  cahaya?: number; pantulan?: number; salam?: boolean
}) {
  return <svg className="rasi" viewBox="0 0 260 170">
    <g opacity={pantulan >= 3 ? 1 : .16} className="bintang-rasi">
      <path fill="#8dcaff" fillOpacity=".28" stroke="#d1faff" strokeWidth="3.5" strokeLinejoin="round"
        d="M18 107Q18 85 42 72C3-8 42-12 70 59C107-19 151 0 95 84Q123 69 148 84Q181 89 184 119Q191 144 161 152L101 153Q33 161 50 149L66 126Q28 132 18 107Z"/>
      <path d="M44 60Q26 9 49 42M82 65Q108 12 108 39" stroke="#ffc5e0" strokeWidth="6" strokeLinecap="round" fill="none"/>
      <path d="M19 107Q31 123 39 111M141 111Q118 115 135 137Q108 137 111 151" stroke="#fff" strokeWidth="3" fill="none"/>
      <ellipse cx="57" cy="93" rx="5" ry="7" className={salam ? 'kedip-rasi' : ''} fill="#fff"/>
      <ellipse cx="63" cy="107" rx="10" ry="4" fill="#ffb2d9"/>
      <g opacity={pantulan >= 4 ? 1 : .1}>
        <polyline points={titik.map(p => p.join(',')).join(' ')} fill="none" stroke="#fff" strokeWidth="1.6" opacity=".7"/>
        {titik.map(([x,y]) => <circle key={x} cx={x} cy={y} r="4.4" fill="#fffdd1"/>)}
      </g>
    </g>
    {cahaya === 8 && <path stroke="#fff7b8" strokeWidth="5" d="M184 119L219 97"/>}
    <g transform="translate(219 97) scale(.79)">
      {cahaya === undefined
        ? <circle r="33" fill="#413786" stroke="#ffe9ac" strokeWidth="3" strokeDasharray="7 7"/>
        : <g className={salam ? 'salam-ekor' : cahaya === 0 ? 'pulang' : ''}><BintangKecil tahap={cahaya} sapa={cahaya === 8}/></g>}
    </g>
  </svg>
}

export function Bunga({ buka, sapa, lihat }: { buka: number; sapa: number; lihat: boolean }) {
  return <svg className="teratai" viewBox="-100 -135 200 175">
    <path fill="#3fb999" stroke="#195274" strokeWidth="3" d="M0 29Q-84 26-92-7Q-33-16 0 19Q31-13 92-7Q79 25 0 29Z"/>
    {sapa < 0 && <>
    <circle cy="-36" r="32" fill="#ffec96" className="pendar"/>
    <g transform="translate(0 -38)">
      <g className="mata-bunga" fill="#49294b"><ellipse cx="-10" rx="4" ry="7"/><ellipse cx="10" rx="4" ry="7"/></g>
    </g>
    </>}
    {[-1,1,-1,1].map((arah,i) => <g key={i} transform={`scale(${arah} 1)`}>
      <path d="M0 14Q-19-38 31-79Q74-3 0 14Z" fill={i<2 ? '#ff78ac' : '#ff9cca'}
        stroke="#ffdfde" strokeWidth="3" style={{transform: `rotate(${buka > i ? i<2 ? 49 : 68 : i<2 ? 3 : -20}deg)`}}/>
    </g>)}
    {buka === 4 && sapa < 0 && <text y="-97" textAnchor="middle" fontSize="23" fill="white">Hacii!</text>}
    {sapa === 7 && <ellipse cx="103" cy="12" rx="30" ry="5" fill="#ffed87" className="pendar"/>}
    {buka === 4 && sapa <= 0 && Array.from({length:14},(_,i) =>
      <circle className="serbuk" key={i} cx={i*13-85} cy={-51-i*19%40} r="3.2" fill="#ffe07b"/>)}
    {sapa >= 0 && <g transform={lihat ? 'translate(57 -41) scale(.8)' : 'translate(0 -79)'}>
      <g className={sapa === 7 ? 'sapa-balik' : 'muncul-bintang'}>
        <BintangKecil sapa={sapa === 7 || lihat} serbuk={!lihat && sapa < 7}/>
      </g>
    </g>}
  </svg>
}

export function Awan({ balik }: { balik: boolean }) {
  return <svg viewBox="0 0 170 85" style={{ transform: balik ? 'scaleX(-1)' : undefined }}>
    <path d="M29 77C-9 75 0 26 36 34C43-9 104-6 112 28C127 14 147 25 146 39C171 35 175 78 140 77Z" fill="#cee7ff" stroke="#564881" strokeWidth="3"/>
    <path d="M20 59Q-2 40 37 35C45-3 102-6 111 33Q132 15 144 41Q169 38 162 57Q130 71 119 57Q82 77 57 58Q40 69 20 59" fill="#fffdf4"/>
    <path d="M81 39v5m25-5v5M89 49q5 6 10 0" fill="none" stroke="#44355e" strokeWidth="5" strokeLinecap="round"/>
    <path d="M69 49h5m39 0h5" stroke="#ffabaf" strokeWidth="6" strokeLinecap="round"/>
  </svg>
}
