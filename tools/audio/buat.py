"""Bangun dua berkas panduan dan indeksnya dari naskah netral. Lihat README."""
import json
import subprocess
import sys
import zlib
from pathlib import Path

import numpy as np
from supertonic import TTS


def rekam(nama, teks):
    # Ejaan pendek dan frasa tertentu lebih jelas saat dibaca perlahan.
    pelan = nama in {'e', 'tiup', 'contohTiup', 'pesta', 'sungai', 'kucing', 'lipat'}
    pendek = len(teks) <= 4 and '!' not in teks
    if pelan:
        seed = 160 if nama in {'tiup', 'contohTiup', 'sungai', 'kucing'} else 91
    else:
        seed = zlib.crc32(nama.encode())
    np.random.seed(seed)
    suara, _ = tts.synthesize(
        teks.capitalize() + '.' if pendek and not pelan else teks,
        voice_style=gaya, lang='id', total_steps=12 if pelan else 10,
        speed=0.82 if pelan else 0.87 if pendek else 0.92,
    )
    suara = suara.flatten()
    puncak = np.abs(suara).max()
    if not puncak > 0.005:
        raise ValueError(f'Klip kosong: {nama}')
    batas = np.where(abs(suara) > puncak * 0.009)[0]
    suara = suara[max(0, batas[0] - 1900):batas[-1] + 3400]
    suara *= min(0.85 / puncak, 0.115 / np.sqrt((suara**2).mean()))
    return suara


def gabung(berkas, judul):
    klip = []
    indeks = [f'export const klip{judul} = {{']
    mulai = 0
    for nama, teks in naskah[berkas].items():
        suara = rekam(nama, teks)
        # 441 sampel per 10 ms. Sisakan 140 ms hening di luar setiap klip.
        durasi = ((len(suara) + 440) // 441) * 10
        panjang = (durasi + 140) * 441 // 10
        klip.append(np.pad(suara, (0, panjang - len(suara))))
        indeks.append(f'  {nama}: [{mulai}, {durasi}],')
        mulai += durasi + 140
    subprocess.run([
        'ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '44100', '-ac', '1',
        '-i', '-', '-b:a', '96k', str(data / (berkas + '.mp3')),
    ], input=np.concatenate(klip).astype('float32').tobytes(), check=True)
    return '\n'.join([*indeks, '} as const', ''])


if __name__ == '__main__':
    data = Path(__file__).resolve().parents[2] / 'src/data'
    naskah = json.loads(Path(__file__).with_name('naskah.json').read_text(encoding='utf-8'))
    tts = TTS(model_dir=sys.argv[1], auto_download=False, intra_op_num_threads=4)
    gaya = tts.get_voice_style('F1')
    hasil = '\n'.join([
        'export const jedaEjaMs = 650\n',
        '// Suara sintetis Supertonic 3. Posisi dan durasi klip dalam milidetik.',
        gabung('panduan', 'Utama'), gabung('layangan', 'Layangan'),
        'export const klip = { ...klipUtama, ...klipLayangan }',
        'export type Klip = keyof typeof klip', '',
    ])
    (data / 'suara.ts').write_text(hasil, encoding='utf-8')
