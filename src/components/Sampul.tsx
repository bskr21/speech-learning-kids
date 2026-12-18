import { Bubu, Kiko } from './Karakter'
import { PausLaut } from './Laut'
import { BintangKecil, Kelinci } from './Rasi'
import { Kue } from './Rintangan'

function Kilau() {
  return <path fill="#fff9cb" d="M38 80q0 11 9 12-9 1-9 12-1-11-9-12 8-1 9-12M234 45l4 12 8 4-8 3-4 13-4-13-8-3 8-4Z M204 98l2 7 6 2-6 2-2 7-2-7-6-2 6-2Z"/>
}

export function BerburuKue() {
  return (
    <>
      <circle cx="164" cy="112" r="91" fill="#fff59a"/>
      <path fill="#fffeee" d="M-10 94Q-5 71 15 74C24 39 71 50 71 78Q98 75 97 94M169 89Q165 67 187 69C187 43 221 47 222 72Q258 57 267 89"/>
      <path fill="#48b8a0" d="M0 135Q90 88 171 141T275 107V280H0Z"/>
      <path fill="#aedf5f" d="M0 160Q173 170 260 133V280H0Z"/>
      {[12, 248].map(x => <g key={x} transform={`translate(${x} 160)`}>
        <path fill="#167867" d="M0-97L-44 0Q0 17 44 0Z"/>
        <path fill="#25976a" d="M0-115L-36-32Q0-21 36-32Z"/>
        <path fill="#51bb73" d="M0-128L-28-65Q0-56 28-65Z"/>
      </g>)}
      <path fill="#ffe595" d="M0 194Q90 160 260 182V235H0Z"/>
      <ellipse cx="164" cy="196" rx="63" ry="8" fill="#9d613a" opacity=".36"/>
      <svg x="74" y="52" width="180" height="152"><Kue /></svg>
      <svg x="-6" y="109" width="112" height="123"><Kiko dorong senang /></svg>
      <svg x="37" y="45" width="60" height="66"><Bubu /></svg>
      <path fill="#fff" d="M126 16l4 12 10 4-10 4-4 12-4-12-10-4 10-4Z M232 29l4 12 10 4-10 4-4 12-4-12-10-4 10-4Z"/>
      <path fill="#248558" d="M0 192Q21 188 22 216Q64 196 77 232Q182 197 205 215Q225 176 260 199V280H0Z"/>
      <path fill="#ffdc46" d="M18 216a5 5 0 1 0 1 0M221 211a6 6 0 1 0 1 0M238 204a3 3 0 1 0 1 0"/>
    </>
  )
}

export function Layang() {
  return (
    <>
      <circle cx="125" cy="111" r="82" fill="#fff296" />
      <path d="M0 145Q18 106 59 136Q90 123 109 155H0M260 98Q243 81 225 94Q202 90 193 113H260" fill="#fff7dc"/>
      <path fill="#d96363" d="M0 174Q89 142 174 206Q238 159 260 163V280H0Z"/>
      <path fill="#99405f" d="M0 226Q133 151 260 212V280H0Z"/>
      <g stroke="#593351" strokeWidth="4" strokeLinejoin="round" transform="rotate(18 146 118)">
        <path d="M147 139Q93 148 151 184T100 211" fill="none"/>
        <path d="M147 48L218 100L147 165L77 100Z" fill="#ff545d"/>
        <path d="M147 48V100H77ZM147 100V165L218 100Z" fill="#fffabb"/>
        <path d="M116 176L135 165L151 156L149 176L135 165L111 158Z" fill="#64ddcc"/>
      </g>
      <svg x="7" y="129" width="77" height="85"><Bubu /></svg>
      <Kilau />
    </>
  )
}

export function Paus() {
  return (
    <>
      <circle cx="212" cy="43" r="24" fill="#fff5bf"/>
      <g fill="none" strokeWidth="9">
        {['#ff6578', '#ff984a', '#ffed62', '#7bea85', '#45caff', '#9071ea'].map((warna, i) =>
          <circle key={warna} cx="130" cy="154" r={112 - 8*i} stroke={warna}/>)}
      </g>
      <path fill="#fffef0" d="M-5 124Q-5 96 18 101C18 68 70 71 67 105Q89 102 92 124ZM198 103Q196 80 218 83Q241 47 265 77V103Z"/>
      <path fill="#138acf" d="M0 137Q29 110 60 136T125 136T190 136T260 136V280H0Z"/>
      <svg x="114" y="88" width="139" height="75"><PausLaut ibu senang /></svg>
      <g transform="translate(134 130) scale(-1 1)">
        <svg width="125" height="67"><PausLaut /></svg>
      </g>
      <path fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" d="M98 126Q89 99 73 112M104 124Q110 98 126 106M101 117V92"/>
      <path fill="#17cfd2" d="M0 190Q22 180 51 194T121 194T194 194T260 194V280H0Z"/>
      <path fill="#096faf" d="M0 211Q35 233 80 214T166 216T260 210V280H0Z"/>
      <Kilau />
    </>
  )
}

export function Bintang() {
  return (
    <>
      <path fill="#fff5ce" transform="translate(47 3) scale(.8)" d="M190 15a36 36 0 1 0 43 47Q183 76 190 15"/>
      <g fill="#fffbd3">
        {[[16,56],[120,31],[154,65],[248,105],[93,136],[32,163],[230,178],[135,197]].map(([x,y]) =>
          <circle key={x} cx={x} cy={y} r="2"/>)}
      </g>
      <path fill="#514590" d="M0 164L33 123L101 194L198 135L260 179V280H0Z"/>
      <path fill="#392e6c" d="M0 190Q82 162 120 209Q183 157 260 177V280H0Z"/>
      <svg x="2" y="47" width="200" height="131"><Kelinci /></svg>
      <g transform="translate(170 139) rotate(12) scale(1.5)"><BintangKecil sapa /></g>
      <Kilau />
    </>
  )
}
