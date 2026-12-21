import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import { AksesProvider } from './lib/AksesProvider'
import { keluarga } from './simulasi/keluarga'
import { muatSimulasi } from './simulasi/rak'
import Layout from './components/Layout'
import { PengaturanProvider } from './lib/settings'
import Beranda from './pages/Beranda'
import { semuaCerita } from './data/cerita'
import Main from './pages/Main'
import OrangTua from './pages/OrangTua'
import Pengaturan from './pages/Pengaturan'
import { Privasi, Ketentuan } from './pages/Hukum'

const Router = keluarga ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PengaturanProvider>
      <AksesProvider muat={import.meta.env.MODE === 'simulasi' ? muatSimulasi : keluarga?.muat}>
        <Router>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Beranda />} />
              {semuaCerita.map(c => <Route key={c.rute} path={c.rute} element={<Main key={c.rute} cerita={c} />} />)}
              <Route path="orang-tua" element={<OrangTua />} />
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
