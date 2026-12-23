// Khusus regresi lokal. Hanya sesi yang disimpan di browser. Server uji menyimpan
// transaksi dan status sapaan per akun di memori sampai proses dihentikan.
import { createServer } from 'vite'
import uji from './api/uji.ts'

const data = new Map()
const server = await createServer({
  mode: 'simulasi',
  server: { host: '127.0.0.1', port: 4184, strictPort: true },
  plugins: [{
    name: 'dua-profil-lokal',
    enforce: 'pre',
    configureServer(vite) {
      vite.middlewares.use('/api/uji', async (req, res) => {
        const sesi = req.headers.cookie?.split(/; */).find(c => c.startsWith('uji_rak='))
        const akun = sesi?.split('.')[0]
        const catatan = data.get(akun) ?? new Map()
        req.headers.cookie = [sesi, ...catatan.values()].join('; ')
        const kirim = res.end.bind(res)
        res.end = (...args) => {
          const cookies = res.getHeader('Set-Cookie') ?? []
          for (const cookie of cookies) {
            if (!akun || cookie.startsWith('uji_rak=')) continue
            catatan.set(cookie.split('=')[0], cookie.split(';')[0])
            data.set(akun, catatan)
          }
          res.setHeader('Set-Cookie', cookies.filter(c => c.startsWith('uji_rak=')))
          return kirim(...args)
        }
        await uji(req, res)
      })
    },
  }],
})
await server.listen()
server.printUrls()
