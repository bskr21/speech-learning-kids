import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout'
import { PengaturanProvider } from './lib/settings'
import Beranda from './pages/Beranda'
import { semuaCerita } from './data/cerita'
import Main from './pages/Main'
import OrangTua from './pages/OrangTua'
import Pengaturan from './pages/Pengaturan'
import { Privasi, Ketentuan } from './pages/Hukum'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PengaturanProvider>
      <BrowserRouter>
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
      </BrowserRouter>
    </PengaturanProvider>
  </StrictMode>,
)
