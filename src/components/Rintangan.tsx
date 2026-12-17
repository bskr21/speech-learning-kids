export function Batu({ bangun, selesai }: { bangun: boolean; selesai: boolean }) {
  return (
    <div className="batu">
      {!bangun && <span className="dengkur">z Z</span>}
      <BatuTidur bangun={bangun} selesai={selesai} />
    </div>
  )
}

export function BatuTidur({ bangun = false, selesai = false }) {
  return (
    <svg viewBox="0 0 200 198">
      <path d="M45 180L9 134 12 82 47 29 117 12 167 43 193 101 183 146 140 182 93 190Z" fill="#79859c" stroke="#43475d" strokeWidth="5"/>
      <path d="M45 180L9 134 47 148 109 165 140 182 93 190Z" fill="#56617c"/>
      <path d="M47 29L117 12 167 43 126 60 74 53 12 82Z" fill="#c1cadd"/>
      <path d="M12 82L74 53 126 60 164 87 153 138 109 165 47 148 28 116Z" fill="#9caac0"/>
      <path d="M175 80L193 101 183 146 140 182 153 138Z" fill="#63718a"/>
      <path d="M39 40Q23 15 55 18Q78-10 96 14Q143-2 147 30L121 27Q100 54 81 33L65 47Z" fill="#88b958" stroke="#51744a" strokeWidth="3"/>
      <g fill="#efad9d"><ellipse cx="47" cy="115" rx="13" ry="7"/><ellipse cx="136" cy="115" rx="13" ry="7"/></g>
      {bangun ? <g fill="#39354f">
        <ellipse cx="61" cy="95" rx="9" ry="12"/><ellipse cx="121" cy="95" rx="9" ry="12"/>
        <circle cx="63" cy="91" r="3" fill="white"/><circle cx="123" cy="91" r="3" fill="white"/>
      </g> : <path d="M48 93q11 15 24 0M109 93q11 15 24 0" fill="none" stroke="#39354f" strokeLinecap="round" strokeWidth="6"/>}
      {bangun && !selesai ? <ellipse cx="90" cy="119" rx="8" ry="10" fill="#39354f"/> :
        <path d="M78 119q13 13 26 0" fill="none" stroke="#39354f" strokeLinecap="round" strokeWidth="5"/>}
    </svg>
  )
}

export function Jembatan({ kata, jumlah }: { kata: string; jumlah: number }) {
  return (
    <div className="sungai">
      <svg viewBox="0 0 400 200" preserveAspectRatio="none">
        <path d="M16 0H384L400 200H0Z" fill="#39b2ca"/>
        <path d="M0 143Q50 124 100 150T203 148T300 150T400 144V200H0" fill="#64dae0"/>
        <path d="M40 172h58m72-8h28m80 12h76" stroke="#e0fbff" strokeLinecap="round" strokeWidth="6"/>
        <path d="M15 24Q200 86 385 24" stroke="#914c34" strokeWidth="7" fill="none"/>
        <path d="M15 10V137M385 10V137" stroke="#874736" strokeWidth="18"/>
      </svg>
      <div className="papan-jembatan">
        {[...kata].map((h,i) => <span key={i} className={i < jumlah ? 'terpasang' : ''}>{i < jumlah && h}</span>)}
      </div>
    </div>
  )
}

export function Kue({ dibawa = false }: { dibawa?: boolean }) {
  return (
    <svg className="kue" viewBox="0 0 180 152" stroke="#602e45" strokeWidth="4" strokeLinejoin="round">
      {!dibawa && <path d="M76 114L71 136H52Q45 136 45 144H135Q135 136 128 136H109L104 114" fill="#70cfc5" />}
      <rect x="6" y="102" width="168" height="17" rx="9" fill="#aff3ec"/>
      <rect x="19" y="48" width="142" height="56" rx="9" fill="#ffbf69"/>
      <path d="M20 78H160V91H20Z" fill="#ff7291" strokeWidth="3"/>
      <path d="M16 62V51Q16 38 32 38H148Q164 38 164 51V62Q157 76 144 61Q132 56 129 72Q119 87 109 69Q105 55 93 62Q81 75 69 62Q61 54 53 70Q42 85 35 66Q23 75 16 62Z" fill="#fff8db"/>
      {[47, 90, 133].map(x =>
        <g key={x} transform={`translate(${x} 28)`}>
          <path d="M-16 4Q-16-15 0-15T16 4Q14 21 0 21T-16 4" fill="#fa495e"/>
          <path d="M-10-10L-16-21L-3-18L0-25L5-17L16-22L10-10Z" fill="#89c84d" strokeWidth="3"/>
          <path d="M-6-2V3M6-2V3M0 8V13" stroke="#ffefac" strokeWidth="3"/>
        </g>)}
    </svg>
  )
}
