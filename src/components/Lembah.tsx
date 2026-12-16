import { memo } from 'react'

function Awan({ x, y, skala }: { x: number; y: number; skala: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${skala})`}>
      <g className="awan">
        <path d="M-79 0Q-105-41-60-42C-65-91 12-98 18-57Q64-65 63-36Q108-35 96 0Z" fill="#fffcee" />
        <path d="M-75 0H95" stroke="#dbedea" strokeWidth="6" strokeLinecap="round" />
      </g>
    </g>
  )
}

function Cemara({ x, y, skala }: { x: number; y: number; skala: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${skala})`}>
      <path d="M-8 0L-6 -96H6L9 0Z" fill="#895538" />
      <path d="M0-168L-66-30Q0-12 66-30Z" fill="#227765" />
      <path d="M0-192L-55-73Q0-52 55-73Z" fill="#369a76" />
      <path d="M0-205L-42-115Q0-105 42-115Z" fill="#61bb77" />
      <path d="M0-205V-21L66-30L45-70L55-73L35-114L42-115Z" fill="#164862" opacity=".16"/>
    </g>
  )
}

// Lapisan latar tidak perlu dirender ulang tiap kali anak mengetik.
export const Lembah = memo(function Lembah() {
  return (
    <>
      <svg className="bukit" viewBox="0 0 1440 570" preserveAspectRatio="none">
        <defs>
          <linearGradient id="embun" x2="0" y2="1">
            <stop stopColor="#74ceef"/><stop offset=".67" stopColor="#f2f6d1"/>
          </linearGradient>
        </defs>
        <rect width="1440" height="570" fill="url(#embun)" />
        <path d="M0 200L113 184 264 235 438 170 549 212 750 118 965 230 1186 171 1440 223V461H0Z" fill="#d3efea"/>
        <path d="M0 360L191 165 333 292 447 219 632 366 778 244 903 315 1106 125 1430 361V470H0" fill="#9397cf"/>
        <path d="M191 165L237 377H20ZM1106 125L1097 405H810ZM447 219L452 340H301Z" fill="#777fba"/>
        <path d="M121 237L191 165 270 236 219 221 200 244 165 210ZM1019 207L1106 125 1205 221 1147 191 1120 220 1085 187 1050 217Z" fill="#fff7dd" />
        <path d="M0 310Q147 236 346 339Q504 263 748 356Q973 228 1179 321Q1310 257 1440 288V460H0Z" fill="#72b4a1" />
        <path d="M0 367Q146 295 307 351T674 356Q888 277 1110 355Q1284 298 1440 349V460H0Z" fill="#99ce72" />
        <path d="M0 410Q188 331 476 385T888 378Q1199 311 1440 389V570H0Z" fill="#c3df66"/>
        <path d="M0 440Q411 427 763 439T1440 435V522Q1050 508 699 519T0 520" fill="#f4d59a"/>
        <path d="M0 546Q306 531 756 546T1440 542V570H0Z" fill="#72ac56" />
      </svg>
      <svg className="hias" viewBox="0 0 1440 570" preserveAspectRatio="xMidYMax slice">
        <g transform="translate(1150 92)">
          <g className="surya">
            {Array.from({ length: 12 }, (_, i) =>
              <path key={i} transform={`rotate(${i * 30})`} d="M0 -57V-74" stroke="#ffbd44" strokeWidth="9" strokeLinecap="round" />)}
          </g>
          <circle r="46" fill="#ffd55a" />
          <path d="M-30 -15Q-22-33-5-34" fill="none" stroke="#fff095" strokeWidth="7" strokeLinecap="round" />
        </g>
        <Awan x={278} y={144} skala={.95}/><Awan x={940} y={163} skala={.62}/><Awan x={1320} y={216} skala={.72}/>
        <g className="kupu">
          <path fill="#e46858" d="M0 0Q-30 -26-21-1Q-18 6-9 6Q-20 22 0 12Q17 22 11 5Q32-15 19-18Q5-17 0 0" />
          <path stroke="#593845" strokeWidth="4" d="M0-4V12" />
        </g>
      </svg>
    </>
  )
})

export const TepiJalan = memo(function TepiJalan({ halaman }: { halaman: number }) {
  return (
    <div className="tepi-jalan" style={{ left: halaman * 100 + '%' }}>
      <svg viewBox="0 0 1440 570" preserveAspectRatio="none">
        <path d="M16 480H1440" stroke="#cda775" strokeWidth="4" strokeLinecap="round" strokeDasharray="16 38"/>
      </svg>
      <svg viewBox="0 0 1440 570" preserveAspectRatio="xMidYMax slice">
        <g className="pohon">
          {halaman === 0 && <Cemara x={60} y={423} skala={1.46}/>}
          <Cemara x={173} y={421} skala={.87}/>
          <Cemara x={335} y={390} skala={.49}/><Cemara x={717} y={405} skala={.57}/>
          <Cemara x={1212} y={411} skala={.72}/>
          <Cemara x={halaman ? 1320 : 1370} y={428} skala={1.35}/>
        </g>
      </svg>
      <div className="bunga-liar">
        {[3, 9, 13, 28, 40, 64, 73, 88, 93, 98].map((x,i) =>
          <svg key={x} viewBox="0 0 40 45" style={{left: x+'%', bottom: i % 3 ? '0' : '23%'}}>
            <path d="M20 42Q0 40 0 27Q16 26 20 42Q24 26 40 27Q40 41 20 42V15" stroke="#548443" strokeWidth="3" fill="#67a544"/>
            <path d="M13 9C9 -2 28 -2 26 9C39 2 40 22 27 19C34 31 12 33 14 20C3 29-2 8 13 9" fill={i%2?'#fff9d7':'#ff948b'}/>
            <circle cx="20" cy="15" r="5" fill="#ffbd36"/>
          </svg>)}
      </div>
    </div>
  )
})
