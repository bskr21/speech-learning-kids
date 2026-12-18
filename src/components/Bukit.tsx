const cemara = [0,42,81,139,196,652,712,775,850,931,973,1000]
export function Bukit({ tangga, puncak }: { tangga?: number; puncak: boolean }) {
  return <svg className="lereng" viewBox="0 0 1000 400" preserveAspectRatio="none">
    <defs>
      <linearGradient id="air-malam" x2="0" y2="1">
        <stop stopColor="#bd95f6"/><stop offset=".18" stopColor="#5765c6"/><stop offset="1" stopColor="#184585"/>
      </linearGradient>
      <linearGradient id="rumput-malam" x2="0" y2="1">
        <stop stopColor="#349e97"/><stop offset="1" stopColor="#173b61"/>
      </linearGradient>
    </defs>
    <path fill="#554393" d="M0 192Q115 147 283 249Q428 138 539 218Q632 150 753 250L933 188L1000 212V330H0Z"/>
    <path fill="#3a3b85" d="M0 207Q140 213 229 254Q315 196 484 262Q673 171 833 262Q925 198 1000 221V304H0Z"/>
    <path fill="#25356c" d="M0 225Q255 292 416 266T1000 238V316H0Z"/>
    {cemara.map((x,i) => <path key={x} fill="#223569" transform={`translate(${x} 286) scale(${.28 + (i*13%7)*.07})`}
      d="M-64 0L-23-61H-50L-12-111H-35L0-188L37-111H13L52-61H26L68 0Z"/>)}
    <path fill="url(#air-malam)" stroke="#b0ecff" strokeWidth="3" d="M0 284H1000V409H0Z"/>
    {Array.from({length:34},(_,i)=><path key={i} d={`M${i*137%1000} ${290+i*39%110}h${12+i*11%50}`} stroke="#baf6ff" strokeWidth={i%3+1} opacity=".45" strokeLinecap="round"/>)}
    <g stroke="#79dbc4" strokeWidth="6" fill="url(#rumput-malam)">
      {tangga !== undefined ?
        <path d="M-5 340Q159 317 290 356C469 369 479 256 588 261Q693 182 807 321L1010 372V419H-5Z"/> :
        puncak ? <path d="M-5 308Q118 257 347 297T497 415H-5Z"/> :
        <path d="M-5 304Q165 279 305 323Q511 323 561 391L569 413H-5Z"/>}
    </g>
    {tangga !== undefined && <>
      <path d="M549 284Q657 293 614 271T685 253" stroke="#eabb98" strokeWidth="15" strokeLinecap="round" fill="none"/>
      {[0,1,2,3,4,5].map(i => <g key={i} style={{transform: i<tangga
        ? `translate(${325+i*44}px,${344-i*12}px)`
        : `translate(${287+i*58}px,${368+i%2*10}px) rotate(${i%2?6:-6}deg)`}}>
        <rect width="54" height="22" rx="9" fill="#74679d" stroke="#392e65" strokeWidth="3"/>
        <rect width="54" height="11" rx="6" fill="#f7d9c2"/>
      </g>)}
    </>}
    {[0,1].map(side => <g key={side} transform={side?'translate(1000 0) scale(-1 1)':undefined}>
      <path fill="#152c59" d="M-5 236Q33 231 37 310Q72 248 67 335Q124 301 127 362Q175 344 207 406H-5Z"/>
      {[15,64,99,131,169].map((x,i)=><g key={i} transform={`translate(${x} ${310+i*20}) rotate(${i*9})`}>
        <path d="M0 21Q-22 22-20 5Q-6 5 0 21Q2 0 19 4Q18 19 0 21" fill="#389e9a"/>
        <path d="M0 0Q-22-21-6-23Q2-40 8-22Q23-21 0 0" fill={i%2 ? '#b98bff' : '#ff8bb9'}/>
        <circle cy="-14" r="4" fill="#ffdb78"/>
      </g>)}
    </g>)}
  </svg>
}
