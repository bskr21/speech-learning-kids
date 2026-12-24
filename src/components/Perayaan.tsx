import { usePengaturan } from '../lib/settings'
import { Kembali } from './Navigasi'
import { pujianAkhir } from '../simulasi/keluarga'
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Kiko, Bubu } from './Karakter'
import { HujanPelangi } from './Teluk'
import { SalamMalam } from './Malam'
import { AkhirKonser } from './Konser'
import type { Nada } from '../lib/nada'
import { Parade } from './Kereta'
import { UlangTahun } from './Naga'
import { ceritaBerikut } from '../lib/akses'
import { useAkses } from '../lib/AksesProvider'
import { progresLokal, ruteLanjut } from '../lib/progres'
import { semuaCerita, surat, kereta, konser, bintang, paus, layangan, type Cerita } from '../data/cerita'
import { Layangan } from './Kebun'
import { Kue } from './Rintangan'
import './perayaan.css'

function KembangApi() {
  return (
    <svg className="kembang-api" viewBox="-100 -100 200 200">
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 22.5})`}>
          <path d={i % 2 ? 'M0 -24V-54' : 'M0 -38V-73'} stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <circle cy={i % 2 ? -67 : -87} r="4" fill="#fff5ac" />
          {i % 2 === 0 && <path d="M13-68l2 6 5 2-5 2-2 6-2-6-5-2 5-2Z" fill="white" />}
        </g>
      ))}
    </svg>
  )
}

function Taman({ cerah }: { cerah: boolean }) {
  return (
    <svg className="taman" viewBox="0 0 1000 260" preserveAspectRatio="none">
      <path fill={cerah ? '#8acdb8' : '#523d91'} d="M0 0Q65 6 165 75T380 93T645 80T850 51T1000 0V260H0Z" />
      <path fill={cerah ? '#5db295' : '#254f7e'} d="M0 66Q85 21 254 108T518 94T756 106T1000 43V260H0Z" />
      {[0, 1].map(sisi =>
        <g key={sisi} transform={sisi ? 'translate(1000) scale(-1 1)' : undefined}>
          <path fill={cerah ? '#287e70' : '#154965'} d="M0 68Q42 26 74 84Q129 66 142 119Q180 80 232 146H0Z" />
          <path fill={cerah ? '#3da66a' : '#147077'} d="M0 91Q35 60 62 110Q101 85 132 139H0Z" />
        </g>)}
      <path fill={cerah ? '#95d962' : '#289e89'} stroke="#80e8ae" strokeWidth="6" d="M-5 144Q500 73 1005 144V265H-5Z" />
      <path fill={cerah ? '#6ac666' : '#16797c'} d="M0 165Q192 211 500 175T1000 165V260H0Z" />
      <path fill={cerah ? '#41ab75' : '#135770'} d="M0 187Q144 242 490 209T1000 205V260H0Z" />
      {[49, 105, 158, 234, 762, 817, 909, 958].map((x, i) =>
        <g key={x} transform={`translate(${x} ${158 + i * 37 % 68}) rotate(${i % 2 ? 15 : -20})`}>
          <path fill="#76d696" d="M0 16Q-20 15-21 2Q-4 2 0 16Q7 0 20 3Q18 17 0 16" />
          <path fill={i % 2 ? '#ff91bb' : '#fff4b0'} d="M-5-6C-7-22 9-22 6-6C21-9 19 7 6 4C5 17-7 16-6 4C-20 8-20-10-5-6" />
          <circle r="4" cy="-3" fill="#ffb436" />
        </g>)}
    </svg>
  )
}

function MainLayangan() {
  // Pangkal tali dan poros tari Bubu sama-sama di ujung sayap kanan.
  return (
    <svg className="tali-layangan" viewBox="0 0 200 220">
      <g transform="translate(182 97)">
        <g className="ulur">
          <path d="M0 0Q125-88 206-225" fill="none" stroke="#67365b" strokeWidth="3" />
          <g transform="translate(206 -225) rotate(6) scale(.68)">
            <g className="layang"><Layangan /></g>
          </g>
        </g>
        <g transform="rotate(33)" stroke="#632d49" strokeWidth="3">
          <rect x="-13" y="-10" width="26" height="20" fill="#ff4659" />
          {[-15, 9].map(x => <rect key={x} x={x} y="-15" width="6" height="30" rx="2" fill="#ffd375" />)}
        </g>
      </g>
    </svg>
  )
}

export function Perayaan({ aktif, cerita, nada }: { nada: Nada; aktif: boolean; cerita: Cerita }) {
  const { akses } = useAkses()
  const akun = akses.status === 'siap' ? akses.idAkun : undefined
  const berikut = ceritaBerikut(semuaCerita, cerita, akses)
  const laut = cerita === paus
  const malam = cerita === bintang
  const judul = malam ? 'Bintang Kecil sudah pulang!' : laut ? 'Paus Kecil bertemu Ibu!' : undefined
  const terbang = cerita === layangan
  const { p } = usePengaturan()
  useEffect(() => {
    if (!aktif || !p.suara || !p.panduan || cerita.nomor > 2) return
    nada.ucap(terbang ? 'selamatLayang' : 'selamatKue')
    return () => nada.pemandu.diam()
  }, [aktif, cerita, nada, p.suara, p.panduan, terbang])
  const navigasi = useNavigate()
  const wadah = useRef<HTMLElement>(null)
  useEffect(() => { wadah.current?.focus({ preventScroll: true }) }, [])

  return (
    <section className={terbang ? 'perayaan pesta-layangan' : 'perayaan'} ref={wadah} tabIndex={-1}
      aria-label={judul} aria-labelledby={judul ? undefined : 'selamat'}>
      {cerita === surat ? <UlangTahun aktif={aktif} nada={nada} />
        : cerita === kereta ? <Parade aktif={aktif} nada={nada} />
        : cerita === konser ? <AkhirKonser aktif={aktif} nada={nada} /> : malam ? <SalamMalam aktif={aktif}/> : laut ? <HujanPelangi aktif={aktif}/> : <>
        <div aria-hidden="true">
          <KembangApi /><KembangApi /><KembangApi /><KembangApi />
          <Taman cerah={terbang} />
          <div className="duet">
            <Kiko className="kancil" menari senang />
            <Bubu className="burung" menari />
            {terbang ? <MainLayangan /> : <Kue dibawa />}
            <span>♪</span><span>♫</span>
          </div>
        </div>
        <h2 id="selamat">
          <span>{terbang ? 'Layangan merah terbang!' : 'Misi selesai!'}</span>
          {pujianAkhir}
        </h2>
      </>}
      <div className="pilihan-pesta">
        {berikut && <button className="tombol" disabled={!aktif}
          onClick={() => navigasi(ruteLanjut(berikut, progresLokal(berikut, akun)), { replace: true })}>
          {berikut.judul} →
        </button>}
        <button className="tombol polos" disabled={!aktif} onClick={() => navigasi(cerita.rute + '#ketik', { replace: true })}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 10a8 8 0 1 1 1 7M4 4v7h7" />
          </svg>
          Main lagi
        </button>
        <Kembali replace />
      </div>
    </section>
  )
}
