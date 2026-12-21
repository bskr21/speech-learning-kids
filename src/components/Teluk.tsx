import { pujianAkhir } from '../simulasi/keluarga'
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { hitungNada, penutupPaus, type AksiPaus, type Tokoh } from '../data/paus'
import { BatuTeluk, Laut, PausLaut, Perahu } from './Laut'
import './teluk.css'

function Riak({ jumlah, x, jawab = false }: { jumlah: number; x: number; jawab?: boolean }) {
  return <div className={jawab ? 'riak jawab' : 'riak'} style={{left: x+'%'}}>
    {[0,1,2].map(i => jumlah > i && <div key={i} style={{
      opacity: Math.min(1, jumlah-i), animationDelay: jawab ? 1.55+i*.35+'s' : undefined,
    }}>{i === 2 ? '♫' : '♪'}</div>)}
  </div>
}

function Gelembung({ langkah }: { langkah: number }) {
  return <div className="gelembung geser" style={{left: 56 + langkah*5+'%'}}>
    {[0,1,2,3,4].map(i => <div key={i} className="geser" style={{
      left: (i-langkah)*9+'cqw', opacity: i < langkah ? 0 : 1,
      transform: `scale(${i < langkah ? 1.5 : 1})`,
    }}><i/><i/><i/></div>)}
  </div>
}

interface Props {
  kata: AksiPaus['kata']
  jumlah: number
  tokoh?: Tokoh
  lintasan?: boolean
  pesta?: boolean
  children?: ReactNode
}

export function Teluk({ kata, jumlah, tokoh, lintasan, pesta, children }: Props) {
  const p = jumlah / kata.length
  const selesai = p === 1
  const awal = kata === 'dengar'
  const dayung = kata === 'dayung'
  const nyanyi = kata === 'nyanyi'
  const tiup = kata === 'tiup'
  const kanan = kata === 'kanan'
  const belok = kata === 'belok'
  const ikuti = kata === 'ikuti'
  const panggil = kata === 'panggil'
  const bersama = kata === 'semprot' || (panggil && selesai)
  const semprot = pesta ? .62 : kata === 'semprot' ? p : 0
  const perahu = pesta ? 23 : awal ? 19 : dayung ? 19+p*18 : nyanyi ? 37 :
    tiup || kanan ? 17 : belok ? 17+p*6 : ikuti ? 23+p*5 : 28
  const anak = awal ? 71+11*p : dayung ? 82-15*p : nyanyi ? 67 : tiup || kanan ? 42 :
    belok ? 42+p*3 : ikuti ? 45+p*8 : bersama ? 56 : 53
  const arah = { Kiko: perahu-6, Bubu: perahu+4, 'Paus Kecil': anak, 'Ibu Paus': 76 }
  const naik = panggil && !selesai ? -Math.min(4,jumlah)*2 : 0
  const kabut = awal || dayung || nyanyi ? 1 : tiup ? 1-p : 0
  const hadapKanan = !pesta && ((belok && p > 0) || (ikuti && !selesai) || (panggil && jumlah > 0) || kata === 'semprot')
  const nada = hitungNada(kata, jumlah)

  return <div className={pesta ? 'teluk hujan' : 'teluk'} style={{
    '--pembicara': (tokoh ? arah[tokoh] : perahu)+'cqw',
  } as CSSProperties}>
    <div className={lintasan ? 'panorama jelajah' : 'panorama'} aria-hidden="true">
      <Laut celah={tiup || kanan || belok} kabut={kabut} belok={belok ? p : 0} pelangi={pesta || semprot === 1}/>
      {kanan && jumlah > 0 && jumlah < 3 && <div key={jumlah} className="ombak"/>}
      {kanan && <Riak jumlah={nada} x={81}/>}
      {nyanyi && selesai && <Riak jumlah={3} x={86} jawab/>}
      <div className={`anak-laut geser ${hadapKanan ? 'balik' : ''} ${bersama && !pesta ? 'dekat-ibu' : ''}`}
        style={{left: anak+'%', bottom: 11-naik+'%',
          clipPath: awal ? `inset(0 0 ${(1-p)*48}% 0)` : undefined,
          marginBottom: awal ? `max(${(p-1)*5}cqw, ${(p-1)*12}cqh)` : undefined}}>
        <PausLaut sapa={awal && selesai || dayung} senang={bersama} semprot={semprot}/>
      </div>
      {bersama && <div className={panggil ? 'induk datang' : 'induk'}>
        <PausLaut ibu senang semprot={semprot}/>
      </div>}
      {(awal || dayung) && <BatuTeluk jauh={dayung ? p : 0}/>}
      <div className="kapal geser" style={{left: perahu+'%', bottom: 10 + (dayung ? Math.sin(p*Math.PI)*9 : 0)+'%'}}>
        <Perahu tari={!!pesta} dayung={dayung ? jumlah : 0} sayap={tiup ? jumlah : 0}
          napas={nyanyi ? Math.min(jumlah,3) : 0} tunjuk={kanan && selesai} belok={belok ? p : 0}/>
      </div>
      {awal && <Riak jumlah={Math.max(.5, jumlah/2)} x={53}/>}
      {nyanyi && <Riak jumlah={nada} x={52}/>}
      {panggil && <Riak jumlah={nada} x={selesai ? 43 : 73}/>}
      {panggil && selesai && <Riak jumlah={3} x={50} jawab/>}
      {belok && selesai && <div className="pertama"><i/></div>}
      {ikuti && <Gelembung langkah={jumlah}/>}
      {pesta && <>
        <Riak jumlah={3} x={41}/>
        <Riak jumlah={3} x={89} jawab/>
        <div className="gerimis">{Array.from({length: 29}, (_,i)=>
          <i key={i} style={{left: (i*31%89+5)+'%', animationDelay: -(i%13)*.17+'s'}}/>)}</div>
      </>}
    </div>
    {children}
  </div>
}

export function HujanPelangi({ aktif }: { aktif: boolean }) {
  const [urutan, setUrutan] = useState(0)
  const dialog = penutupPaus[urutan]
  useEffect(() => {
    if (!aktif || !dialog) return
    const timer = window.setTimeout(() => setUrutan(i => i+1), 3400)
    return () => window.clearTimeout(timer)
  }, [aktif, dialog])
  return <Teluk kata="semprot" jumlah={7} pesta tokoh={dialog?.tokoh}>
    <div role="status">
      {dialog && <p className="ucapan dialog"><strong>{dialog.tokoh}</strong>{dialog.teks}</p>}
    </div>
    {!dialog && <h2 id="selamat"><span>Paus Kecil bertemu Ibu!</span>{pujianAkhir}</h2>}
  </Teluk>
}
