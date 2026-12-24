import { suratSampai } from '../simulasi/keluarga'
import { useEffect, useState, type ReactNode } from 'react'
import type { AksiNaga } from '../data/naga'
import type { Nada } from '../lib/nada'
import { usePengaturan } from '../lib/settings'
import { Kiko, Bubu } from './Karakter'
import './naga.css'

type Kata = AksiNaga['kata']
const tinta = '#43254e'
const emas = '#ffc645'
const merah = '#ef4765'
const mint = '#42cba1'
const kertas = '#fff4ce'

function Sisik({ jelas = 1 }: { jelas?: number }) {
  return <g stroke={tinta} strokeWidth="4">
    <circle r="39" fill="#bc274a"/>
    <circle r="32" stroke="#ff8390" fill="#e03855"/>
    <g strokeWidth="2.5" fill="#ffeb89" opacity={jelas}>
      <path d="M-12-22H12Q12 3 0 4Q-12 3-12-22Z"/>
      <path d="M-24 0H0Q0 23-12 23T-24 0ZM0 0H24Q24 23 12 23T0 0Z"/>
    </g>
  </g>
}

function Topi() {
  return <g stroke={tinta} strokeWidth="5" strokeLinejoin="round">
    <path fill="#fc6891" d="M-43 0L0-88 43 0Q0 12-43 0Z"/>
    <path fill="#ffda55" stroke="none" d="M-32-17L16-49 23-35-17-7Z"/>
    <circle cy="-84" r="12" fill={emas}/>
  </g>
}

function TopiNaga({ p }: { p: number }) {
  // Koordinat relatif terhadap kaki Naga, dari tengah panggung ke sela tanduk.
  const x = -239 + 259*p
  const y = -77 - 131*p - 42*Math.sin(Math.PI*p)
  return <g className="topi-naga" style={{transform: `translate(${x}px, ${y}px) rotate(${13*p}deg) scale(${.74+.26*p})`}}>
    <Topi/>
  </g>
}

function Naga({ tiup = false, topi }: { tiup?: boolean; topi?: number }) {
  return <g stroke={tinta} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
    <path d="M30-55Q101-14 127-90Q134 12 32-8Z" fill={mint}/>
    <path d="M108-65L129-102 144-58Z" fill={emas}/>
    {[-1,1].map(i => <g key={i} transform={`scale(${i} 1)`}>
      <path d="M34-97Q82-143 112-119L101-103 114-80 90-80 83-60 43-71Z" fill="#a480df"/>
      <path d="M50-81L98-105" stroke="#633887"/>
      <path d="M37-198Q68-224 67-247Q97-215 71-177Z" fill={emas}/>
    </g>)}
    <ellipse cy="-65" rx="67" ry="62" fill={mint}/>
    <ellipse cy="-54" rx="41" ry="47" fill="#fff0a6"/>
    {[-1,1].map(i => <g key={i} transform={`scale(${i} 1)`} fill={mint}>
      <ellipse cx="55" cy="-15" rx="26" ry="16"/>
      <path d="M53-89Q80-56 43-53Q20-55 37-80"/>
    </g>)}
    <path d="M-85-158Q-84-217-6-215Q73-222 86-159C109-61-113-58-85-158Z" fill={mint}/>
    <path d="M-32-207Q-16-217-20-231L0-217 16-238 23-211" fill="#ff917f"/>
    {[-1,1].map(i => <g key={i}>
      <ellipse cx={i*39} cy="-160" rx="15" ry="19" fill={tinta}/>
      <circle cx={i*39-4} cy="-167" r="6" fill="white" stroke="none"/>
      <ellipse cx={i*63} cy="-133" rx="13" ry="8" fill="#ff9f90" stroke="none"/>
    </g>)}
    <ellipse cy="-119" rx="57" ry="32" fill="#a6eeac"/>
    <path d="M-14-133v4M14-133v4"/>
    {tiup ? <ellipse cy="-111" rx="9" ry="8" fill={tinta}/> : <path d="M-20-115Q0-91 20-115Z" fill={merah}/>}
    {topi !== undefined && <TopiNaga p={topi}/>}
  </g>
}

function AsapHati() {
  return <g className="asap-hati" stroke="#ab528f" strokeWidth="4" fill="#fff4fe">
    <circle cy="-10" r="6"/><circle cx="9" cy="-31" r="9"/>
    <path d="M0-45C-104-104-31-150 0-106C31-150 104-104 0-45Z"/>
    <path d="M0-64C-51-95-15-112 0-91C15-112 51-95 0-64Z" fill="#ff9aca" stroke="none"/>
  </g>
}

function Amplop({ basah = 0, buka = 0 }: { basah?: number; buka?: number }) {
  return <g stroke={tinta} strokeWidth="5" strokeLinejoin="round">
    <rect x="-126" y="-77" width="252" height="154" rx="13" fill={kertas}/>
    <path d="M-119 69L0-18 119 69" stroke="#deb170" fill="#ffe2a9"/>
    <path d={`M-122-71L0 ${19-139*buka} 122-71Z`} fill="#fff8e8"/>
    {buka > 0 && <g transform={`translate(0 ${-86*buka})`}>
      <rect x="-95" y="-62" width="190" height="126" rx="12" fill="#ffe1f2" stroke="#8e5297"/>
      <g transform="translate(0 36) scale(.94)"><Topi/></g>
      <path d="M-64-24v22m-11-11h22M65 0v22M54 11h22" stroke={merah}/>
    </g>}
    <path d="M-123 0Q0 52 123 0V64Q123 75 111 75H-111Q-123 75-123 64Z" fill="#ffe5b4" stroke="#ba714d"/>
    <rect x="74" y="-61" width="37" height="43" rx="4" fill="#ff9b58" stroke="#a44c40" strokeDasharray="5 4"/>
    <path d="M93-51L103-30H83Z" fill="#fff8ba" stroke="none"/>
    <g transform="translate(0 19) scale(.92)"><Sisik jelas={1-basah*.9}/></g>
    {basah > 0 && <g opacity={basah} fill="#78d4ff" stroke="#548bbc" strokeWidth="3">
      <path d="M-105-25q42-42 75-10t-24 40q-68 5-51-30" opacity=".48" stroke="none"/>
      <path d="M-86 28q-22 28 0 29q22-1 0-29M38-64q-20 27 0 27q20 0 0-27M87 13q-22 31 0 31q22 0 0-31"/>
    </g>}
  </g>
}

export function SampulNaga() {
  return <>
    <path d="M0 162Q120 53 260 150V275H0Z" fill="#9765ad"/>
    <g transform="translate(146 231) scale(.8)"><Naga/></g>
    <g transform="translate(83 186) rotate(-11) scale(.57)"><Amplop/></g>
    <g transform="translate(226 92) scale(.55)"><AsapHati/></g>
  </>
}

function Lembah({ gua }: { gua: boolean }) {
  return <svg className="lembah-naga" viewBox="0 0 1200 480" preserveAspectRatio="none" aria-hidden="true">
    <circle cx="1020" cy="112" r="62" fill="#ffebac"/>
    <path d="M-15 133Q5 94 67 99Q132 18 187 106Q232 85 270 133ZM887 161Q937 92 990 132Q1057 65 1117 134Q1177 106 1220 161Z" fill="#fff4f4"/>
    <path d="M0 287L140 139 206 222 310 129 504 326 662 194 747 284 931 122 1069 250 1200 148V450H0Z" fill="#b392d6"/>
    <path d="M0 223Q247 326 507 287T1200 202V480H0Z" fill="#60b898"/>
    <path d="M0 350Q410 269 743 325T1200 300V480H0Z" fill="#a4da77"/>
    {gua && <path d="M392 424L468 271 605 206 684 128 925 78 1091 134 1215 314V431Z" fill="#896bb3" stroke="#695591" strokeWidth="12" strokeLinejoin="round"/>}
    {[40,1176].map(x => <g key={x} transform={`translate(${x} 341)`}>
      <path d="M0 60V-130" stroke="#905260" strokeWidth="32"/>
      <circle cy="-118" r="86" fill="#267976"/><circle cy="-144" r="73" fill="#3cad85"/>
      <circle cx="-23" cy="-168" r="32" fill="#74d884"/>
    </g>)}
    <path d="M0 405Q570 338 1200 394V480H0Z" fill="#f6ca89"/>
    <path d="M0 444Q660 408 1200 447V480H0Z" fill="#80c873"/>
    {Array.from({length:16}, (_,i) => <g key={i} transform={`translate(${i*80} ${451+i%2*14})`}>
      <path d="M-20-12Q-6-20 0 0Q4-24 21-15Q9 6 0 4Z" fill="#298664"/>
      <circle cy="-10" r="7" stroke={i%3 ? 'white' : merah} strokeWidth="6" fill={emas}/>
    </g>)}
  </svg>
}

function Petunjuk({ kata, p, jumlah }: { kata: Kata; p: number; jumlah: number }) {
  if (kata === 'amplop') return <>
    <g className="antar-surat" style={{transform: `translate(${580+130*p}px, ${338-48*p}px) rotate(${-14*p}deg) scale(${.72+p*.36})`}}>
      <Amplop basah={1}/>
    </g>
    <g transform="translate(466 410)" stroke={tinta} strokeWidth="6">
      <path d="M-19 32V-50H19V32" fill="#985556"/>
      <rect x="-100" y="-160" width="200" height="155" rx="33" fill="#d83e64"/>
      <rect x="-76" y="-127" width="152" height="27" rx="12" fill={tinta}/>
      <g transform="translate(0 -55) scale(.34)"><Amplop/></g>
      <path d="M-96-85V-193H-26V-154H-96" fill={emas}/>
    </g>
  </>
  if (kata === 'keringkan') return <>
    <g transform={`translate(600 326) rotate(${p === 1 ? 0 : jumlah%2 ? -5 : 4}) scale(1.35)`}><Amplop basah={1-p}/></g>
    {jumlah > 0 && p < 1 && <path key={jumlah} className="angin-bubu" d="M944 303H816q-42-17-12-34M905 335H770M950 369H851q-38 13-5 28" stroke="white" strokeWidth="10" strokeLinecap="round" fill="none"/>}
  </>
  return <>
    <g transform="translate(639 326)" stroke={tinta} strokeWidth="5" strokeLinejoin="round">
      <path d="M-246-90L-85-117 73-88 245-113V88L73 117-85 89-246 110Z" fill={kertas}/>
      <path d="M-85-111V86M73-83V109" stroke="#ddb17b" strokeDasharray="9 7"/>
      <path d="M-181 20Q-143-88-55-26T36 38T154-34" fill="none" stroke="#b35947" strokeWidth="8" strokeDasharray="13 10"/>
      <path d="M-166-7L-136-57-106-7Z" fill={mint}/>
      <g transform="translate(151 -30)"><Sisik/></g>
      <text x="147" y="57" fontSize="33" textAnchor="middle" fill={tinta} stroke="none">Gua Naga</text>
    </g>
    <g className="antar-surat" style={{transform: `translate(${347+443*p}px, ${360-64*p}px)`}}>
      <circle r="48" fill={p===1 ? '#fffab0' : 'white'} stroke={p===1 ? '#348456' : tinta} strokeWidth="6"/>
      <Sisik/>
    </g>
  </>
}

function Teropong({ p }: { p: number }) {
  return <g transform="translate(600 322)">
    {[-1,1].map(i => <g key={i} transform={`translate(${i*109})`}>
      <circle r="120" fill={tinta}/>
      <circle r="101" fill="#93e2ff" stroke="#5c6297" strokeWidth="10"/>
      <g className="antar-surat" style={{transform: `scale(${.45+p*.55})`}}>
        <path d="M-83 40L-49-9-16-19 2-34 55-14 83 46Q0 133-83 40Z" fill="#8c6aa3"/>
        <path d="M-35 62V22A35 35 0 0 1 35 22V62Z" fill={tinta}/>
        {p > .3 && <g transform={`translate(0 -13) scale(${.68*p})`}><AsapHati/></g>}
      </g>
      <path d="M-73-34Q-62-64-32-74" stroke="#eaffff" strokeWidth="11" fill="none" strokeLinecap="round"/>
    </g>)}
    <rect x="-26" y="-33" width="52" height="66" rx="16" fill="#584574" stroke={tinta} strokeWidth="6"/>
  </g>
}

function Panah({ p }: { p: number }) {
  return <g transform="translate(552 309)" stroke={tinta} strokeWidth="6" strokeLinejoin="round">
    <rect x="-15" width="32" height="129" fill="#99534d"/>
    <path d="M-166-58H93V-93L209 0 93 93V58H-166Z" fill={emas}/>
    <text x="-143" y="16" fill={tinta} stroke="none" fontSize="46">Gua Naga</text>
    <g transform="translate(265 100) scale(.23)">
      <path d="M-194 38H386" stroke="#24accb" strokeWidth="70"/>
      <path d="M-164-6Q40-93 359-6" stroke="#874532" strokeWidth="39" fill="none" strokeDasharray="61 5"/>
      <path d="M-164 0V-103Q86-160 359-103V0" fill="none" stroke="#63353b" strokeWidth="19"/>
    </g>
    {[-1,1].map(i => <g className="antar-surat" key={i} style={{ transform: `translate(${i*(84+133*p)}px,${112*p}px) rotate(${i*53*p}deg) scale(${i*(1-p*.59)},${1-p*.59})` }}>
      <path d="M-123 53Q-102-117 124-68Q140 103-123 53Z" fill="#48ba76" stroke="#1e6d5b"/>
      <path d="M-121 53L89-44M-35 14V-33M18-11L69 13" stroke="#a6ef70" fill="none"/>
    </g>)}
  </g>
}

function Jembatan({ p }: { p: number }) {
  return <g transform="translate(0 382)">
    <path d="M418-27L966-25 1118 98H240Z" fill="#39bddd"/>
    <path d="M432 57q34 17 68 0t68 0M708 40q34 17 68 0t68 0M884 76q34 17 68 0" stroke="#cef7ff" strokeWidth="9" fill="none"/>
    <path d="M359-90Q673-6 984-90" stroke="#894648" strokeWidth="9" fill="none"/>
    {[360,984].map(x => <rect key={x} x={x-16} y="-105" width="32" height="140" rx="7" fill="#a55c44" stroke={tinta} strokeWidth="5"/>)}
    {Array.from({length:8},(_,i) => <rect key={i} x={364+77*i} y="0" width="75" height="31" rx="7" stroke={tinta} strokeWidth="5" fill={i < p*8 ? emas : '#cf834a'}/>)}
  </g>
}

function Pintu({ buka, tamu = false }: { buka: number; tamu?: boolean }) {
  return <g stroke={tinta} strokeWidth="7">
    <path d="M-145 0V-128A145 145 0 0 1 145-128V0Z" fill="#52325e" stroke="#d3a5cd" strokeWidth="25"/>
    {tamu && [-1,1].map(i => <g key={i} transform={`translate(${i*61} -69)`} strokeWidth="4">
      <g className="tamu-naga">
        <path d="M-32-31Q-81-147-14-84L0-49Q27-154 46-96L31-31" fill={i===1 ? '#febba0' : '#f4dfff'}/>
        <ellipse cy="25" rx="45" ry="43" fill={kertas}/>
        <circle r="54" cy="-14" fill={i===1 ? '#febba0' : '#f4dfff'}/>
        <path d="M-32-18q10-17 20 0M12-18q10-17 20 0" strokeLinecap="round" fill="none"/>
        <path d="M-12-4H12Q0 25-12-4" fill={merah}/>
        <g transform="translate(6 -64) scale(.5)"><Topi/></g>
      </g>
    </g>)}
    <g className="antar-surat" style={{transform: `translateX(-134px) scaleX(${1-.94*buka}) translateX(134px)`}}>
      <path d="M-134 0V-130A134 134 0 0 1 134-130V0Z" fill="#b76950"/>
      <path d="M-76-13V-224M-3-13V-252M76-13V-224" stroke="#8b4351"/>
      <path d="M-134-157H-76L-48-137-76-117H-134M-134-70H-76L-48-50-76-30H-134" fill="#664675"/>
      <circle cx="92" cy="-85" r="21" fill={emas}/>
      <g transform="translate(0 -183) scale(1.25)"><Sisik/></g>
    </g>
  </g>
}

function Panggung({ p }: { p: number }) {
  return <g transform={`translate(600 424) scale(${.26+p*.74} ${.55+p*.45})`} stroke={tinta} strokeWidth="5" strokeLinejoin="round">
    <path d="M-398-8V-198L-295-168-192-198H192L295-168 398-198V-8Z" fill="#ffda99"/>
    <path d="M-297-166V-13M297-166V-13M-193-195V-13M193-195V-13" stroke="#db937a" strokeDasharray="11 9"/>
    <path d="M-398-8H398L460 37H-460Z" fill="#ffe5bc"/>
    <path d="M-395-192Q0-80 395-192" fill="none"/>
    {Array.from({length:14},(_,i) => <path key={i} d="M0 0L22 48 47 0Z" fill={[merah,'#8f58c3',mint][i%3]}
      transform={`translate(${i*56-386} ${-191+224*i/14*(1-i/14)})`}/>)}
  </g>
}

function Undangan({ kata, p, jumlah }: { kata: Kata; p: number; jumlah: number }) {
  const ketuk = kata === 'ketuklah'
  const pesta = kata === 'rayakan'
  const buka = ketuk ? Math.max(0,(jumlah-5)/3) : 1
  const serah = Math.min(1,p*1.6)
  return <>
    {!pesta &&
      <g transform={`translate(${895+(ketuk && jumlah%2 ? 8 : 0)} 426)`}><Pintu buka={buka}/></g>}
    {buka > 0 && <g className="antar-surat" style={{transform: `translate(${pesta ? 815 : 938-47*buka}px,421px) scale(${.36+.54*buka})`}}>
      <Naga topi={pesta ? p : undefined}/>
    </g>}
    {ketuk && jumlah > 0 && jumlah <= 5 && <text key={jumlah} x="572" y="302" fill={tinta} stroke="white" strokeWidth="9" paintOrder="stroke" fontSize="58" className="tuk-naga">Tuk!</text>}
    {!pesta && <g className="antar-surat" style={{transform: `translate(${ketuk ? 260 : 260+497*serah}px,${ketuk ? 361 : 361-42*Math.sin(serah*Math.PI)}px) scale(${ketuk ? .44 : .44+.27*serah})`}}>
      <Amplop buka={Math.max(0,(jumlah-5)/3) * (ketuk ? 0 : 1)}/>
    </g>}
  </>
}

export function SuratNaga({ kata, jumlah, tokoh, children }: {
  kata: Kata; jumlah: number; tokoh?: string; children: ReactNode
}) {
  const p = jumlah / kata.length
  const gua = kata === 'ketuklah' || kata === 'serahkan' || kata === 'rayakan'
  const seberang = kata === 'jembatan'
  const x = seberang ? 323+715*p : 174
  const kepak = kata === 'keringkan' && jumlah%2 === 1 && p < 1
  return <div className="surat-naga" data-tokoh={tokoh} data-aksi={kata}>
    <Lembah gua={gua}/>
    <svg className="kisah-naga" viewBox="0 0 1200 480" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {seberang && <Jembatan p={p}/>}
      {kata === 'rayakan' && <Panggung p={p}/>}
      <g className="antar-surat" style={{transform: `translate(${x}px,${seberang ? 382-jumlah%2*9 : 426}px)`}}>
        <svg x="-108" y="-224" width="216" height="238"><Kiko senang={p===1} dorong={kata === 'serahkan'}/></svg>
        {(seberang || kata === 'teropong' || kata === 'penunjuk') && <g transform="translate(58 -63) scale(.4)"><Amplop/></g>}
      </g>
      <g transform={`translate(${gua ? 422 : seberang ? 127 : 1032} ${kepak ? 396 : 426})`}>
        <svg x="-104" y="-219" width="208" height="229" overflow="visible" className={kepak ? 'bubu-terbang' : undefined}>
          <Bubu terbang={kepak} menari={kata==='rayakan'}/>
        </svg>
      </g>
      {gua ? <Undangan kata={kata} jumlah={jumlah} p={p}/> :
        kata === 'teropong' ? <Teropong p={p}/> :
        kata === 'penunjuk' ? <Panah p={p}/> :
        !seberang && <Petunjuk kata={kata} jumlah={jumlah} p={p}/>}
    </svg>
    {children}
  </div>
}

const pestaNaga = [
  ['Bubu', 'Tiup lilinnya, Naga!'],
  ['Naga', 'Fuuuh…'],
  ['Kiko', 'Asap hati seperti di teropong!'],
  ['Teman-teman', 'Kejutan!'],
  [suratSampai, 'Selamat ulang tahun, Naga!'],
]

function KueNaga({ padam }: { padam: boolean }) {
  return <g transform="translate(624 427)" stroke={tinta} strokeWidth="5">
    <rect x="-113" y="-71" width="226" height="76" rx="17" fill="#f98b76"/>
    <rect x="-124" y="-7" width="248" height="22" rx="10" fill="#7ecbed"/>
    <path d="M-113-47Q-84-16-64-47Q-31-8-4-46Q29-8 59-47Q82-15 113-47V-68Q113-86 90-86H-90Q-113-86-113-68Z" fill="#fff2ec"/>
    {[-74,74].map(x=><circle key={x} cx={x} cy="-93" r="17" fill={merah}/>)}
    <rect x="-12" y="-143" width="24" height="58" rx="4" fill={emas}/>
    <path d="M-10-123l20-10M-10-102l20-10" stroke={merah}/>
    {padam ? <g transform="translate(0 -152)"><AsapHati/></g> :
      <path className="api-naga" d="M0-147Q-34-150-4-196Q33-149 0-147Z" fill="#fff486" stroke="#f36a32"/>}
  </g>
}

export function UlangTahun({ aktif, nada }: { aktif: boolean; nada: Nada }) {
  const { p } = usePengaturan()
  const [bab, setBab] = useState(0)
  const kejutan = bab >= 3
  const musik = Math.min(bab, 3)
  useEffect(() => {
    if (!aktif || bab === pestaNaga.length-1) return
    const timer = window.setTimeout(() => setBab(i => i+1), [2000, 1050, 2900, 2000][bab])
    return () => window.clearTimeout(timer)
  }, [aktif, bab])
  useEffect(() => {
    if (!aktif || !p.suara || !p.panduan || bab !== 3) return
    nada.ucap('kejutan')
    return () => nada.pemandu.diam()
  }, [aktif, bab, nada, p.suara, p.panduan])
  useEffect(() => {
    if (!aktif || !p.suara) return
    if (musik === 3) return nada.musik(true)
    if (musik === 1) nada.mainkan(5, 4, 2)
    if (musik === 2) nada.mainkan(2, 5, 7)
  }, [aktif, musik, nada, p.suara])
  return <div className="surat-naga pesta-naga">
    <Lembah gua/>
    <svg className="kisah-naga" viewBox="0 0 1200 480" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <Panggung p={1}/>
      <g className={kejutan ? 'tari-kiko-naga' : undefined}>
        <svg x="-6" y="226" width="184" height="202"><Kiko senang menari/></svg>
      </g>
      <g className={kejutan ? 'tari-bubu-naga' : undefined}>
        <svg x="1006" y="226" width="184" height="202"><Bubu menari/></svg>
      </g>
      <g transform="translate(328 420) scale(.94)"><Pintu buka={kejutan ? 1 : 0} tamu={kejutan}/></g>
      <g className="antar-surat" style={{transform: `translate(${bab === 1 ? 807 : 854}px,417px) rotate(${bab === 1 ? -16 : 0}deg)`}}>
        <g className={kejutan ? 'tari-naga' : undefined}><Naga tiup={bab===1} topi={1}/></g>
      </g>
      {bab===1 && <path d="M738 309l-83-7M742 324l-72 9" stroke="white" strokeWidth="10" strokeLinecap="round"/>}
      <KueNaga padam={bab >= 2}/>
      {kejutan && Array.from({length:34},(_,i) => <path key={i} className="konfeti-naga"
        style={{animationDelay: `-${i%12*.21}s`}} d={`M${i*36} ${(i*43)%181}l10 14`}
        stroke={[merah,mint,emas,'#ad43af'][i%4]} strokeWidth="11"/>)}
    </svg>
    <h2 id="selamat" aria-live="polite"><span>{pestaNaga[bab][0]}</span>{pestaNaga[bab][1]}</h2>
  </div>
}
