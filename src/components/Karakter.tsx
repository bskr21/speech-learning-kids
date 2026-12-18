/** Ilustrasi SVG buatan sendiri: Kiko (kancil) dan Bubu (burung hantu). */
export function Kiko({ className = '', senang = false, kaget = false, dorong = false, menari = false }: { className?: string; senang?: boolean; kaget?: boolean; dorong?: boolean; menari?: boolean }) {
  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label="Kiko si kancil">
      {!menari && <ellipse cx="100" cy="205" rx="55" ry="9" fill="#3f3156" opacity=".15" />}
      <path d="M77 69 Q32 52 40 9 Q78 10 91 53Z" fill="#c98a4b" stroke="#3f3156" strokeWidth="4" strokeLinejoin="round" />
      <path d="M123 69 Q168 52 160 9 Q122 10 109 53Z" fill="#c98a4b" stroke="#3f3156" strokeWidth="4" strokeLinejoin="round" />
      <path d="M56 24Q68 27 78 50Q60 44 56 24M144 24Q132 27 122 50Q140 44 144 24" fill="#ffada0" />
      <g fill="#784437" stroke="#3f3156" strokeWidth="4">
        <path className="kaki-kiri" d="M69 179V201Q77 212 91 201V179Z" />
        <path className="kaki-kanan" d="M109 179V201Q123 212 131 201V179Z" />
      </g>
      <ellipse cx="100" cy="150" rx="52" ry="50" fill="#e5aa6b" stroke="#3f3156" strokeWidth="4" />
      <ellipse cx="100" cy="166" rx="24" ry="28" fill="#fff0c9" />
      <path fill="#ed6146" stroke="#3f3156" strokeWidth="4" strokeLinejoin="round" d="M50 124L100 166L150 124L146 110H54Z" />
      <circle cx="100" cy="89" r="56" fill="#e5aa6b" stroke="#3f3156" strokeWidth="4" />
      <path d="M82 49l8 15 4-19 6 17 6-17 4 19 8-15" fill="#fff0c9" />
      {dorong && !menari && <path className="tangan-kanan" fill="#e5aa6b" stroke="#3f3156" strokeWidth="4" d="M140 133Q190 94 192 122Q201 143 135 159" />}
      <path fill="#e5aa6b" stroke="#3f3156" strokeWidth="4" d={menari
        ? 'M51 127Q21 129 23 92Q28 77 39 93L60 110M145 135Q170 155 195 145Q202 175 175 176Q147 176 132 154'
        : dorong
        ? 'M55 135Q25 146 48 166Q66 184 76 150'
        : 'M55 135Q25 146 48 166Q66 184 76 150M145 135Q175 146 152 166Q134 184 124 150'} />
      <ellipse cx="100" cy="112" rx="24" ry="17" fill="#fbe3b4" stroke="#3f3156" strokeWidth="3" />
      <ellipse cx="100" cy="105" rx="8" ry="6" fill="#3f3156" />
      <circle cx="80" cy="88" r="8" fill="#3f3156" /><circle cx="120" cy="88" r="8" fill="#3f3156" />
      <circle cx="83" cy="85" r="2.5" fill="#fff" /><circle cx="123" cy="85" r="2.5" fill="#fff" />
      {kaget ? <ellipse cx="100" cy="120" rx="5" ry="6" fill="#3f3156" />
        : <path d={senang ? 'M88 120 Q100 134 112 120' : 'M92 120 Q100 126 108 120'} fill="none" stroke="#3f3156" strokeWidth="3.5" strokeLinecap="round" />}
      <circle cx="64" cy="108" r="7" fill="#ff8b7b" opacity=".6" /><circle cx="136" cy="108" r="7" fill="#ff8b7b" opacity=".6" />
    </svg>
  )
}

function SayapTerbang() {
  return (
    <g className="sayap-terbang" stroke="#3f3156" strokeWidth="4" strokeLinejoin="round">
      <path fill="#8764b2" d="M141 117Q164 95 197 106Q222 112 238 99Q241 119 222 129Q231 137 206 144Q209 156 186 154Q159 151 141 133Z"/>
      <path fill="#b697d7" stroke="none" d="M157 118Q174 104 192 111L211 116Q198 125 184 121Q189 134 171 128Z"/>
    </g>
  )
}

export function Bubu({ className = '', menari = false, terbang = false }: {
  className?: string; menari?: boolean; terbang?: boolean
}) {
  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label="Bubu si burung hantu">
      {!menari && !terbang && <ellipse cx="100" cy="205" rx="50" ry="8" fill="#3f3156" opacity=".15" />}
      {terbang && <>
        <SayapTerbang />
        <g transform="translate(200 0) scale(-1 1)"><SayapTerbang /></g>
      </>}
      <path d="M48 60 L60 22 L88 48Z M152 60 L140 22 L112 48Z" fill="#7a5a9a" stroke="#3f3156" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="100" cy="125" rx="62" ry="78" fill="#9b7bbd" stroke="#3f3156" strokeWidth="4" />
      <g fill="#ffbc4c" stroke="#3f3156" strokeWidth="4">
        <path className="kaki-kiri" d="M67 191Q46 213 94 204L95 192" />
        <path className="kaki-kanan" d="M133 191Q154 213 106 204L105 192" />
      </g>
      {!terbang && <>
        {menari && <path className="sayap-kanan" fill="#7153a7" stroke="#3f3156" strokeWidth="4" d="M159 115Q173 115 188 83Q204 139 155 141" />}
        <path fill="#7153a7" stroke="#3f3156" strokeWidth="4" d={menari
          ? 'M44 117Q24 153 5 145Q-3 178 24 176Q54 172 56 138'
          : 'M40 114Q-2 125 15 175Q46 170 55 137M160 114Q202 125 185 175Q154 170 145 137'} />
      </>}
      <ellipse cx="100" cy="150" rx="38" ry="44" fill="#e8d9f3" />
      <path d="M78 140 q6 6 12 0 M98 150 q6 6 12 0 M84 164 q6 6 12 0 M108 168 q6 6 12 0" fill="none" stroke="#9b7bbd" strokeWidth="3" strokeLinecap="round" />
      <circle cx="72" cy="94" r="24" fill="#fffaf0" stroke="#3f3156" strokeWidth="4" />
      <circle cx="128" cy="94" r="24" fill="#fffaf0" stroke="#3f3156" strokeWidth="4" />
      <circle cx="74" cy="96" r="10" fill="#3f3156" /><circle cx="126" cy="96" r="10" fill="#3f3156" />
      <circle cx="77" cy="92" r="3" fill="#fff" /><circle cx="129" cy="92" r="3" fill="#fff" />
      <path d="M92 108 L100 124 L108 108Z" fill="#ffd550" stroke="#3f3156" strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  )
}
