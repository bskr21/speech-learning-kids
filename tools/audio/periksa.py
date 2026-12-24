"""Periksa batas dan level klip dari MP3 yang dikirim ke browser."""
from array import array
import json
from pathlib import Path
import re
import subprocess

root = Path(__file__).resolve().parents[2]
naskah = json.loads((root / 'tools/audio/naskah.json').read_text())
sumber = (root / 'src/data/suara.ts').read_text()
indeks = {k: (int(a), int(b)) for k, a, b in
          re.findall(r'^  (\w+): \[(\d+), (\d+)\]', sumber, re.M)}
assert set(indeks) == {k for daftar in naskah.values() for k in daftar}

for nama, daftar in naskah.items():
    berkas = root / f'src/assets/{nama}.mp3'
    pcm = array('h', subprocess.check_output([
        'ffmpeg', '-v', 'error', '-xerror', '-i', str(berkas),
        '-ac', '1', '-ar', '24000', '-f', 's16le', '-',
    ]))
    akhir = 0
    for kunci in daftar:
        awal, panjang = indeks[kunci]
        assert awal >= akhir and panjang > 0, kunci
        akhir = awal + panjang
        assert akhir * 24 <= len(pcm), kunci
        klip = pcm[awal * 24:akhir * 24]
        assert sum(x*x for x in klip) / len(klip) > 100**2, kunci
        assert max(map(abs, klip)) < 32767, kunci
    print(f'{nama}: {len(daftar)} klip, {len(pcm)/24000:.2f} detik')

# Narasi Paus memakai sumber 44,1 kHz. Uji waktu dalam detik pada laju
# dekode yang berbeda, termasuk di tengah jeda setelah salam.
for hz in (24000, 44100, 48000):
    pcm = array('h', subprocess.check_output([
        'ffmpeg', '-v', 'error', '-xerror', '-i', str(root / 'src/assets/sapaan.mp3'),
        '-ac', '1', '-ar', str(hz), '-f', 's16le', '-',
    ]))
    assert abs(len(pcm) / hz - 9.21) < .05, hz
    titik = round(3.88 * hz)
    jeda = pcm[titik - hz // 10:titik + hz // 10]
    assert sum(x*x for x in jeda) / len(jeda) < 200**2, hz
    assert max(map(abs, pcm[titik:titik + hz])) > 1000, hz
    print(f'Sapaan {hz} Hz, awal narasi 3,88 detik berada di sela hening')
