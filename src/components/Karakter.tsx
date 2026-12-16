/** Ilustrasi SVG buatan sendiri: Kiko (kancil) dan Bubu (burung hantu). */
export function Kiko({ className = '', senang = false }: { className?: string; senang?: boolean }) {
  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label="Kiko si kancil">
      <ellipse cx="100" cy="205" rx="55" ry="9" fill="#3f3156" opacity=".15" />
      <path d="M70 70 L52 8 L84 58Z" fill="#c98a4b" stroke="#3f3156" strokeWidth="4" strokeLinejoin="round" />
      <path d="M130 70 L148 8 L116 58Z" fill="#c98a4b" stroke="#3f3156" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="100" cy="150" rx="52" ry="50" fill="#e5aa6b" stroke="#3f3156" strokeWidth="4" />
      <circle cx="100" cy="95" r="48" fill="#e5aa6b" stroke="#3f3156" strokeWidth="4" />
      <circle cx="82" cy="146" r="6" fill="#fbe3b4" /><circle cx="110" cy="160" r="7" fill="#fbe3b4" /><circle cx="124" cy="140" r="5" fill="#fbe3b4" />
      <ellipse cx="100" cy="112" rx="24" ry="17" fill="#fbe3b4" stroke="#3f3156" strokeWidth="3" />
      <ellipse cx="100" cy="105" rx="8" ry="6" fill="#3f3156" />
      <circle cx="80" cy="88" r="8" fill="#3f3156" /><circle cx="120" cy="88" r="8" fill="#3f3156" />
      <circle cx="83" cy="85" r="2.5" fill="#fff" /><circle cx="123" cy="85" r="2.5" fill="#fff" />
      <path d={senang ? 'M88 120 Q100 134 112 120' : 'M92 120 Q100 126 108 120'} fill="none" stroke="#3f3156" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="64" cy="108" r="7" fill="#ff8b7b" opacity=".6" /><circle cx="136" cy="108" r="7" fill="#ff8b7b" opacity=".6" />
    </svg>
  )
}

export function Bubu({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label="Bubu si burung hantu">
      <ellipse cx="100" cy="205" rx="50" ry="8" fill="#3f3156" opacity=".15" />
      <path d="M48 60 L60 22 L88 48Z M152 60 L140 22 L112 48Z" fill="#7a5a9a" stroke="#3f3156" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="100" cy="125" rx="62" ry="78" fill="#9b7bbd" stroke="#3f3156" strokeWidth="4" />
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
