import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import './index.css'
import { AksesProvider } from './lib/AksesProvider'
import { keluarga } from './simulasi/keluarga'
import { muatSesi, tersedia, simulasi } from './lib/layanan'
import Layout from './components/Layout'
import { PengaturanProvider } from './lib/settings'
import Beranda from './pages/Beranda'
import { semuaCerita } from './data/cerita'
import Main from './pages/Main'
import PembelianSaya from './pages/PembelianSaya'
import Paket from './pages/Paket'
import StatusPesanan from './pages/StatusPesanan'
import Kasir from './simulasi/Kasir'
import OrangTua from './pages/OrangTua'
import Pengaturan from './pages/Pengaturan'
import { Privasi, Ketentuan } from './pages/Hukum'

const Router = keluarga ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PengaturanProvider>
      <AksesProvider muat={tersedia ? muatSesi : keluarga?.muat}>
        <Router>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Beranda />} />
              <Route path="gratis" element={<Navigate replace to="/?filter=gratis" />} />
              {semuaCerita.map(c => <Route key={c.rute} path={c.rute} element={<Main key={c.rute} cerita={c} />} />)}
              <Route path="orang-tua" element={<OrangTua />} />
              {!keluarga && <Route path="orang-tua/pembelian" element={<PembelianSaya />} />}
              <Route path="orang-tua/paket" element={<Paket />} />
              {!keluarga && <Route path="orang-tua/pesanan/:id" element={<StatusPesanan />} />}
              {simulasi && <Route path="orang-tua/kasir-uji/:id" element={<Kasir />} />}
              <Route path="pengaturan" element={<Pengaturan />} />
              <Route path="privasi" element={<Privasi />} />
              <Route path="ketentuan" element={<Ketentuan />} />
              <Route path="*" element={<Beranda />} />
            </Route>
          </Routes>
        </Router>
      </AksesProvider>
    </PengaturanProvider>
  </StrictMode>,
)
