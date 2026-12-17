import { Bubu, Kiko } from './Karakter'

function Karang() {
  return <>
    <ellipse rx="92" ry="10" fill="#136995" opacity=".5"/>
    <path fill="#466296" d="M-80 0L-70-42L-42-56L-24-102L12-117L39-97L55-45L76-29L84 0Z"/>
    <path fill="#788cbb" d="M-80 0L-70-42L-42-56L-24-102L12-117L-5-88L-17-40L-56-34Z"/>
    <path fill="#b6c6d4" d="M-70-42L-42-56L-17-40L-56-34ZM-24-102L12-117L39-97L-5-88Z"/>
    <path fill="#137a83" d="M-31-95Q-37-113-16-116Q0-149 20-121Q44-122 40-98L17-101Q-4-88-31-95"/>
    <path fill="#7ad79a" d="M-27-106Q-26-120-16-116Q0-149 20-121Q31-122 35-113Q24-118 14-110Q-6-120-27-106"/>
    <path stroke="#d2fffa" strokeWidth="5" fill="none" strokeLinecap="round" d="M-89-4Q-75 3-46 1M-8 5Q60 8 89-4"/>
  </>
}

export function Laut({ celah, kabut, belok, pelangi }: {
  celah: boolean; kabut: number; belok: number; pelangi: boolean
}) {
  return <svg className="laut" viewBox="0 0 1000 400" preserveAspectRatio="none">
    <defs>
      <linearGradient id="laut" x2="0" y2="1">
        <stop stopColor="#85f5df"/><stop offset=".45" stopColor="#19cbcf"/><stop offset="1" stopColor="#117bbd"/>
      </linearGradient>
      <linearGradient id="kabut">
        <stop stopColor="white" stopOpacity="0"/><stop offset=".43" stopColor="white"/>
      </linearGradient>
    </defs>
    <path fill="#fffef0" opacity=".88" d="M-10 147Q6 123 38 127C52 82 115 88 117 129Q146 119 168 148ZM674 106Q677 90 695 90C706 52 761 64 764 86Q792 76 808 106ZM864 157Q877 129 900 135Q930 88 963 136Q998 119 1020 157Z"/>
    <path fill="#74ccce" d="M0 138Q70 134 175 207Q322 147 407 222Q497 131 602 205Q738 112 819 195Q910 128 1000 125V257H0Z"/>
    <path fill="#3aa7b1" d="M0 156Q133 169 200 229H430Q576 181 665 229Q752 158 833 212Q934 158 1000 160V256H0Z"/>
    {pelangi && <g className="pelangi" fill="none" strokeWidth="13">
      {['#ff6578','#ff984a','#ffed62','#7bea85','#45caff','#9071ea'].map((c,i) =>
        <path key={c} stroke={c} d={`M${110+i*14} 250 C${200+i*12} ${-55+i*17} ${800-i*12} ${-55+i*17} ${890-i*14} 250`}/>)}
    </g>}
    <path fill="url(#laut)" d="M0 231Q40 224 90 231T190 231T290 231T390 231T490 231T590 231T690 231T790 231T890 231T1000 231V400H0Z"/>
    <g className="arus" fill="none" strokeLinecap="round">
      {Array.from({length: 52}, (_,i) => <path key={i} d={`M${i*137%1040-33} ${237+i*89%158}q19 4 ${22+i*7%50} 0`}
        stroke={i%3 ? '#c1fff7' : '#126db5'} strokeWidth={2+i%4} opacity={i%4 ? .45 : .75}/>)}
    </g>
    <g transform="translate(15 270) scale(.8)"><Karang/></g>
    <g transform="translate(1000 257) scale(.96)"><Karang/></g>
    {celah && <g className="geser" style={{transform: `translateX(${-820*belok}px)`}}>
      <g transform="translate(370 255) scale(.65)"><Karang/></g>
      <g transform="translate(657 257) scale(.73)"><Karang/></g>
      <g transform="translate(946 268) scale(.84)"><Karang/></g>
    </g>}
    {kabut > 0 && <g className="geser" style={{opacity: kabut, transform: `translateX(${(1-kabut)*520}px)`}}>
      <path fill="url(#kabut)" opacity=".85" d="M146 214Q233 109 400 188Q540 86 666 180Q722 122 799 157Q907 108 1020 121V271Q785 246 593 271T146 214"/>
      <path fill="url(#kabut)" opacity=".72" d="M274 251Q471 172 663 217Q790 140 1032 215V258Q808 287 648 251T274 251"/>
    </g>}
  </svg>
}

export function BatuTeluk({ jauh }: { jauh: number }) {
  return <svg className="batu-teluk geser" viewBox="-96 -135 192 150" style={{left: `${69-85*jauh}%`}}>
    <Karang/>
  </svg>
}

export function Perahu({ dayung, tari, sayap, napas, tunjuk, belok }: {
  dayung: number; tari: boolean; sayap: number; napas: number; tunjuk: boolean; belok: number
}) {
  return <svg viewBox="0 0 340 222" className="perahu">
    <ellipse cx="170" cy="209" rx="162" ry="11" fill="#175383" opacity=".5"/>
    <g className="geser" style={{transformOrigin:'170px 190px',transform:`rotate(${-belok*7}deg) scaleX(${1-.25*Math.sin(Math.PI*belok)})`}}>
      <g className="apung">
        <path fill="#a84538" stroke="#592e45" strokeWidth="5" d="M15 137Q170 111 324 135L303 182H52Z"/>
        <svg x="20" y="2" width="145" height="160" overflow="visible">
          <Kiko className={tari ? 'tari-kiko' : ''} senang={tari} menari={tari}/>
          {tari && <circle className="tetes" cx="72.5" cy="79" r="6" fill="#7bfaff" stroke="#138ec1" strokeWidth="2"/>}
        </svg>
        <g className="geser" style={{transformOrigin:'215px 136px', transform:`scale(${1+napas*.055}) rotate(${tunjuk ? 12 : 0}deg)`}}>
          <svg key={sayap} x="151" y="22" width="123" height="136" className={sayap ? 'kepak' : ''} overflow="visible">
            <Bubu className={tari ? 'tari-bubu' : ''} menari={tari || tunjuk || !!sayap}/>
          </svg>
          {tunjuk && <path fill="#ffdb60" stroke="#543762" strokeWidth="4" d="M276 46H306V33L333 56L306 79V66H276Z"/>}
        </g>
        <path fill="#fe7450" stroke="#592e45" strokeWidth="5" d="M12 132Q149 167 328 125Q309 192 258 206H83Q34 193 12 132Z"/>
        <path fill="#ffcc69" stroke="#592e45" strokeWidth="4" d="M7 124Q164 158 332 116L328 135Q172 178 12 142Z"/>
        <path stroke="#ffdc8e" strokeWidth="7" d="M53 182Q174 211 298 176" fill="none"/>
        {[107,168,229].map(x=><circle key={x} cx={x} cy="174" r="10" fill="#3d5679" stroke="#fff3b8" strokeWidth="5"/>)}
        <g className="geser" style={{transformOrigin:'137px 159px', transform:`rotate(${dayung%2 ? -58 : 8}deg)`}}>
          <path stroke="#592e45" strokeWidth="5" fill="#ffc262" d="M146 146L119 176Q103 167 75 197L92 217Q124 204 125 184L155 155Z"/>
        </g>
      </g>
    </g>
  </svg>
}

// Hidung di x=0, garis air di y=128. Cerminkan anak paus saat bertemu Ibu.
export function PausLaut({ ibu = false, semprot = 0, sapa = false, senang = false }) {
  // Pertemukan ujung kedua pancaran di atas titik sentuh hidung.
  const pancaran = (ibu ? 'M0 0Q-22-147-87-96' : 'M0 0Q-8-166-87-193') +
    'M1 1Q-4-143 74-93M0-3Q-28-122-65-87'
  return <svg className="paus-laut"  viewBox="0 0 280 150">
    <ellipse cx="117" cy="132" rx="115" ry="12" fill="#125888" opacity=".42"/>
    <g stroke="#273863" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path fill={ibu ? '#787ae6' : '#65bcff'} d="M2 91C-1-9 134-15 171 78Q213 131 232 65Q195 58 193 19Q225 18 242 44Q255 14 279 18Q282 57 250 67Q247 144 116 140Q9 141 2 91Z"/>
      <path fill="#e4fcff" d="M3 94Q40 117 78 92Q128 122 225 108Q198 145 85 140Q12 134 3 94Z"/>
      <path className={sapa ? 'sirip' : ''} fill={ibu ? '#5756be' : '#378fe1'} d="M107 84Q148 139 175 91"/>
      <path fill="none" stroke="#fff" strokeWidth="7" opacity=".75" d="M32 42Q46 28 67 27"/>
      {senang ? <path d="M46 76q10-17 21 0" fill="none" strokeWidth="6"/> :
        <><circle cx="57" cy="72" r="9" fill="#283063"/><circle cx="60" cy="69" r="3.5" fill="white" stroke="none"/></>}
      {ibu && <path d="M46 61l-5-6m13 3-1-7" fill="none"/>}
      <ellipse cx="81" cy="87" rx="13" ry="7" fill="#ffa4ac" stroke="none"/>
      <path stroke="#dcffff" fill="none" d="M-5 124q24 9 48 0M76 137q35 7 96 0M185 128q31 5 49-4"/>
    </g>
    {semprot > 0 && <g className="geser" style={{transform: `translate(87px, 14px) scale(${semprot})`}}>
      <path d={pancaran} stroke="#1a96db" strokeWidth="17" fill="none" strokeLinecap="round"/>
      <path d={pancaran} stroke="#e1ffff" strokeWidth="10" fill="none" strokeLinecap="round"/>
      {[-103,-84,-62,76,93].map((x,i)=><circle key={x} cx={x} cy={i<2 && !ibu ? -169 : -72} r={i%2 ? 5 : 8} fill="#ecffff" stroke="#209fdf" strokeWidth="3" className="percik" style={{animationDelay:`${-i*.23}s`}}/>)}
    </g>}
  </svg>
}
