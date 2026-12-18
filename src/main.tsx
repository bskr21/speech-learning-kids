import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout'
import { PengaturanProvider } from './lib/settings'
import Beranda from './pages/Beranda'
import { batuTidur, layangan, paus, bintang, konser } from './data/cerita'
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
            <Route path={batuTidur.rute} element={<Main key="batu" cerita={batuTidur} />} />
            <Route path={layangan.rute} element={<Main key="layangan" cerita={layangan} />} />
            <Route path={paus.rute} element={<Main key="paus" cerita={paus} />} />
            <Route path={bintang.rute} element={<Main key="bintang" cerita={bintang} />} />
            <Route path={konser.rute} element={<Main key="konser" cerita={konser} />} />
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
