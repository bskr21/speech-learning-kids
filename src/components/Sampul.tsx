import { Bubu, Kiko } from './Karakter'
import { BatuTidur } from './Rintangan'

function Kilau() {
  return <path fill="#fff9cb" d="M38 80q0 11 9 12-9 1-9 12-1-11-9-12 8-1 9-12M234 45l4 12 8 4-8 3-4 13-4-13-8-3 8-4Z M204 98l2 7 6 2-6 2-2 7-2-7-6-2 6-2Z"/>
}

export function Hutan() {
  return (
    <>
      <circle cx="218" cy="56" r="33" fill="#fff59a"/>
      <path fill="#fffeee" d="M-10 94Q-5 71 15 74C24 39 71 50 71 78Q98 75 97 94M169 89Q165 67 187 69C187 43 221 47 222 72Q258 57 267 89"/>
      <path fill="#48b8a0" d="M0 135Q90 88 171 141T275 107V280H0Z"/>
      <path fill="#aedf5f" d="M0 160Q173 170 260 133V280H0Z"/>
      {[12, 248].map(x => <g key={x} transform={`translate(${x} 160)`}>
        <path fill="#167867" d="M0-97L-44 0Q0 17 44 0Z"/>
        <path fill="#25976a" d="M0-115L-36-32Q0-21 36-32Z"/>
        <path fill="#51bb73" d="M0-128L-28-65Q0-56 28-65Z"/>
      </g>)}
      <path fill="#ffe595" d="M0 194Q90 160 260 182V235H0Z"/>
      <ellipse cx="162" cy="196" rx="79" ry="9" fill="#9d613a" opacity=".36"/>
      <svg x="100" y="67" width="137" height="137"><BatuTidur /></svg>
      <svg x="-5" y="98" width="117" height="125"><Kiko dorong senang /></svg>
      <svg x="65" y="37" width="75" height="83"><Bubu /></svg>
      <path d="M182 68h11l-11 12h11m4-34h16l-16 17h16" transform="rotate(-12 198 60)" fill="none" stroke="#39295d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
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
      <circle cx="208" cy="53" r="27" fill="#fff5bf"/>
      <path fill="#138acf" d="M0 137Q29 110 60 136T125 136T190 136T260 136V280H0Z"/>
      <g stroke="#273763" strokeWidth="4" strokeLinejoin="round">
        <path fill="#67b7fb" d="M19 151C18 67 130 58 157 128Q196 169 215 124Q182 126 180 89Q213 86 224 106Q234 84 257 84Q260 117 235 124C234 237 22 240 19 151Z"/>
        <path fill="#e4fcff" d="M20 154Q55 177 85 153Q115 180 212 168C179 223 34 232 20 154Z"/>
        <path fill="#4997e7" d="M114 150Q149 198 171 155"/>
      </g>
      <circle cx="67" cy="130" r="9" fill="#283063"/><circle cx="70" cy="127" r="3" fill="white"/>
      <ellipse cx="85" cy="144" rx="11" ry="6" fill="#ffafa7"/>
      <path d="M98 76Q73 30 45 59M101 76Q109 22 142 44M100 71L92 25" fill="none" stroke="white" strokeWidth="9" strokeLinecap="round"/>
      <path fill="#17cfd2" d="M0 197Q22 183 51 200T121 200T194 200T260 200V280H0Z"/>
      <path fill="#096faf" d="M0 211Q35 233 80 214T166 216T260 210V280H0Z"/>
      <Kilau />
    </>
  )
}

export function Bintang() {
  return (
    <>
      <path fill="#fff5ce" d="M190 15a36 36 0 1 0 43 47Q183 76 190 15"/>
      <path fill="#ffa45b" opacity=".65" d="M26 0Q30 127 153 147L135 103Q77 91 26 0"/>
      <path fill="#514590" d="M0 164L33 123L101 194L198 135L260 179V280H0Z"/>
      <path fill="#392e6c" d="M0 190Q82 162 120 209Q183 157 260 177V280H0Z"/>
      <g transform="rotate(11 132 129)">
        <path fill="#ffcf42" stroke="#fff4ad" strokeWidth="7" strokeLinejoin="round" d="M132 54L157 99L209 110L173 150L181 198L132 176L83 198L91 150L55 110L107 99Z"/>
        <path d="M110 126v6m44-6v6m-30 10q8 9 16 0" fill="none" stroke="#54364a" strokeWidth="6" strokeLinecap="round"/>
        <path d="M96 141h10m52 0h10" stroke="#ff8462" strokeWidth="8" strokeLinecap="round"/>
      </g>
      <Kilau />
    </>
  )
}
