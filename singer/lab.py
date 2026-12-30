"""First real trial on the Colab server: uses the band takes that step 6 already made."""
import json, os, re, subprocess, sys, time, pathlib, urllib.request, gc
R = 'https://raw.githubusercontent.com/degsew4/amharic-dictionary/studio-updates/'
def sh(c): 
    r = subprocess.run(c, shell=True, capture_output=True, text=True)
    if r.returncode: print('FAIL', c[:80], (r.stderr or r.stdout)[-900:])
    return r.returncode == 0
sh(f'{sys.executable} -m pip install -q pyworld uroman soundfile transformers')
import numpy as np, soundfile as sf, amvoice as A
for f in ('amharic_singer.ipynb', 'sample_song.json'): urllib.request.urlretrieve(R + f, f)
song = json.load(open('sample_song.json')); part = song['test']
nb = json.load(open('amharic_singer.ipynb')); G = dict(song=song, os=os, subprocess=subprocess, sys=sys, AM='')
exec(''.join([''.join(c['source']) for c in nb['cells'] if '#@title 5' in ''.join(c['source'])][0]), G)
W = pathlib.Path('voice'); W.mkdir(exist_ok=True); res = {}
sp = A.Speaker(); L, tot, bar = A.lines_of(part)
said = [sp.say(w, i)[0] for i, (w, n) in enumerate(L)]; sf.write(W / 'spoken.wav', np.concatenate([np.r_[x, np.zeros(4000)] for x in said]), A.SR)
v, f50, times = A.vocal(part, sp.say); sf.write(W / 'sung.wav', v, A.SR)
f = np.concatenate([A.f0_of(x) for x in said]); print('speaker pitch', np.median(f[f > 0]).round(), 'melody pitch', np.median(f50[f50 > 0]).round())
bands = {}
for d in sorted(pathlib.Path('stems/htdemucs').glob('test_*')):
    bands[d.name] = A.follow(part, d / 'vocals.mp3'); print('band', d.name, [round(x, 3) for x in bands[d.name]], flush=True)
best = max(bands, key=lambda k: bands[k][0]); d = pathlib.Path('stems/htdemucs') / best
del sp; gc.collect(); import torch; torch.cuda.empty_cache()
if not os.path.exists('sx'): sh('git clone -q --depth 1 https://github.com/Soul-AILab/SoulX-Singer sx')
if not os.path.exists('sv/ok'): sh('pip install -q uv; uv venv -q --clear --system-site-packages sv && uv pip install -q -p sv/bin/python "transformers==4.46.3" "huggingface_hub<1" omegaconf einops librosa accelerate scipy && touch sv/ok')
from huggingface_hub import hf_hub_download
ck = hf_hub_download('Soul-AILab/SoulX-Singer', 'model-svc.pt')
from scipy.signal import resample_poly
def convert(src, f0, voice, name, cfg=3.0, shift=0):
    p = A.pcm(voice, 24000); f = A.f0_of(p, 24000); w = 600; s = max(range(0, max(1, len(f) - w), 25), key=lambda i: (f[i:i + w] > 0).sum()); pf = f[s:s + w]; p = p[s * 480:(s + w) * 480]
    g = resample_poly(src, 3, 2); n = min(len(g) // 480, len(f0)); np.savez('job.npz', pt=p / np.abs(p).max() * .7, gt=g[:n * 480], ptf=pf, gtf=f0[:n], shift=shift, cfg=cfg)
    if not sh(f'sv/bin/python svc.py sx {ck} job.npz out.npy'): return None
    y = np.load('out.npy'); sf.write(W / name, y, 24000); return y
t = time.time(); y = convert(v, f50, d / 'vocals.mp3', 'singer.wav'); print('convert seconds', round(time.time() - t))
sh('ffmpeg -y -v error -i voice/spoken.wav voice/spoken.mp3; ffmpeg -y -v error -i voice/sung.wav voice/sung.mp3')
_, o, k = bands[best]; print('band', best)
A.mix(v, A.SR, d / 'no_vocals.mp3', W / 'song_plain.mp3', o)
if y is not None: A.mix(y, 24000, d / 'no_vocals.mp3', W / 'song.mp3', o)
fs = [W / n for n in ('spoken.wav', 'sung.wav', 'singer.wav', 'song_plain.mp3', 'song.mp3') if (W / n).exists()]
h = G['listen'](fs)
for f in fs: print(G['clarity'](h[f], part['plain']), f.name, h[f][:230])
print('DONE')
