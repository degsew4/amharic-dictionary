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
V = {k: A.vocal(part, sp.say, shift=k)[:2] for k in (0, -12, -24)}
for k in V: sf.write(W / f'sung{k}.wav', V[k][0], A.SR)
import pyworld as pw
def ident(x, r=1):
    x = x.astype(np.float64); f, t = pw.harvest(x, A.SR); sp_, ap = pw.cheaptrick(x, f, t, A.SR), pw.d4c(x, f, t, A.SR); return pw.synthesize(f * r, sp_, ap, A.SR)
for r in (1, 2, 4): sf.write(W / f'pitch_x{r}.wav', np.concatenate([np.r_[ident(x, r), np.zeros(4000)] for x in said]), A.SR)
bands = {}
bands['test_latin_he'] = (.834, .12, 1)
best = max(bands, key=lambda k: bands[k][0]); d = pathlib.Path('stems/htdemucs') / best
del sp; gc.collect(); import torch; torch.cuda.empty_cache()
if not os.path.exists('sx'): sh('git clone -q --depth 1 https://github.com/Soul-AILab/SoulX-Singer sx')
if not os.path.exists('sv/ok2'): sh('pip install -q uv; uv venv -q --clear --seed --system-site-packages sv && sv/bin/python -m pip install -q "transformers==4.46.3" "huggingface_hub<1" omegaconf einops librosa accelerate && touch sv/ok2')
from huggingface_hub import hf_hub_download
ck = hf_hub_download('Soul-AILab/SoulX-Singer', 'model-svc.pt')
from scipy.signal import resample_poly
def convert(src, f0, voice, name, cfg=3.0, shift=0):
    p = A.pcm(voice, 24000); f = A.f0_of(p, 24000); w = 600; s = max(range(0, max(1, len(f) - w), 25), key=lambda i: (f[i:i + w] > 0).sum()); pf = f[s:s + w]; p = p[s * 480:(s + w) * 480]
    g = resample_poly(src, 3, 2); n = min(len(g) // 480, len(f0)); np.savez('job.npz', pt=p / np.abs(p).max() * .7, gt=g[:n * 480], ptf=pf, gtf=f0[:n], shift=shift, cfg=cfg)
    if not sh(f'sv/bin/python svc.py sx {ck} job.npz out.npy'): return None
    y = np.load('out.npy'); sf.write(W / name, y, 24000); return y
t = time.time(); vox = d / 'vocals.mp3'; hi = V[0][1]; low = V[-12]
Y = dict(she=convert(low[0], hi, vox, 'she.wav'), she_from24=convert(V[-24][0], hi, vox, 'she_from24.wav'), he=convert(low[0], low[1], W / 'spoken.wav', 'he.wav'), he_from24=convert(V[-24][0], low[1], W / 'spoken.wav', 'he_from24.wav'), she_low=convert(low[0], low[1], vox, 'she_low.wav'))
print('convert seconds', round(time.time() - t))
for n, y in Y.items():
    if y is not None: A.mix(y, 24000, d / 'no_vocals.mp3', W / f'song_{n}.mp3', .12)
fs = sorted(W.glob('pitch_x*.wav')) + sorted(W.glob('sung-*.wav')) + sorted(W.glob('sung0.wav')) + [W / f'{n}.wav' for n, y in Y.items() if y is not None]
h = G['listen'](fs)
print()
for f in fs: print('##', G['clarity'](h[f], part['plain']), f.name, h[f][:70])
print('DONE')
