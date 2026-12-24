// Satu HTML untuk pengujian keluarga lewat file://, terpisah dari dist web.
import { build } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const { output } = await build({
  mode: 'keluarga',
  build: { write: false, assetsInlineLimit: 5000000, cssCodeSplit: false, modulePreload: false },
})
const scripts = output.filter(item => item.type === 'chunk')
const style = output.find(item => item.fileName.endsWith('.css'))
if (scripts.length !== 1 || !style) throw new Error('Periksa bundel uji keluarga')

const serat = (await readFile('public/serat.svg')).toString('base64')
const css = style.source.replace(/@import\s+"https:\/\/fonts\.googleapis\.com\/[^"]+";/g, '').replaceAll('/serat.svg', 'data:image/svg+xml;base64,' + serat)
const js = scripts[0].code.replaceAll(/<\/script/gi, '<\\/script')
const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src data:; media-src data:">
<title>Eja Kata · Uji keluarga</title>
<style>${css}</style>
</head>
<body><div id="root"></div><script type="module">${js}</script></body>
</html>`
await mkdir('uji-lokal', { recursive: true })
await writeFile('uji-lokal/eja-kata.html', html)
