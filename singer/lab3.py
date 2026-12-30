import json, sys, os, pathlib, subprocess, numpy as np, soundfile as sf, amvoice as A, pyworld as pw
from scipy.signal import resample_poly
song = json.load(open('sample_song.json')); part = song['test']; nb = json.load(open('amharic_singer.ipynb')); G = dict(song=song, os=os, subprocess=subprocess, sys=sys, AM='')
exec(''.join([''.join(c['source']) for c in nb['cells'] if '#@title 5' in ''.join(c['source'])][0]), G)
W = pathlib.Path('voice'); sp = A.Speaker(); L, tot, bar = A.lines_of(part); X = {}
print('durations', sum(len(sp.say(w, i)[0]) for i, (w, n) in enumerate(L)) / A.SR, 'of', tot)
def slow(x, k):
    x = x.astype(float); f, t = pw.harvest(x, A.SR); a, b = pw.cheaptrick(x, f, t, A.SR), pw.d4c(x, f, t, A.SR); q = np.clip((np.arange(int(len(f) * k)) / k).round().astype(int), 0, len(f) - 1); return pw.synthesize(f[q], a[q].copy(order='C'), b[q].copy(order='C'), A.SR)
def cut(v, times): return [v[int(max(a - .1, 0) * A.SR):int((b + .1) * A.SR)] for a, b, _ in times]
for r in (.72, .9, 1.1):
    sp.m.speaking_rate = r; say = [sp.say(w, i)[0] for i, (w, n) in enumerate(L)]; X[f'say_{r}'] = say
    if r == .9: X['slow2'] = [slow(x, 2) for x in say]
    for st in (False, True):
        for sh in (0, -12):
            if sh == 0 and r != .9: continue
            v, f, times = A.vocal(part, sp.say, shift=sh, steady=st); X[f'sung_{r}_{"steady" if st else "old"}_{sh}'] = cut(v, times); sf.write(W / f'v3_{r}_{st}_{sh}.wav', v, A.SR)
for n in ('test_latin_it', 'test_latin_he', 'test_am_ar'): X['ACE ' + n] = cut(A.pcm(f'stems/htdemucs/{n}/vocals.mp3', A.SR), times)
for n in ('he', 'she'): X['svc ' + n] = cut(A.pcm(f'voice/{n}.wav', A.SR), times)
import torch; del sp; torch.cuda.empty_cache(); pr, m, dev = G['load_ear']()
def hear(x):
    x = np.asarray(x, np.float32); x = x / (np.abs(x).max() + 1e-9) * .5; k = {a: b.to(dev) for a, b in pr(x, sampling_rate=16000, return_tensors='pt').items()}
    with torch.no_grad(): return pr.decode(m(**k).logits.argmax(-1)[0])
def fast(x, k): sf.write('q.wav', x, A.SR); return A.pcm_f('q.wav', k)
A.pcm_f = lambda f, k: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-af', f'atempo={k}', '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout, np.float32)
print()
for n, xs in X.items():
    o = []
    for k in (1, 1.5, 2):
        h = [hear(fast(x, k)) for x in xs]; o.append((np.mean([G['clarity'](a, w) for a, (w, _) in zip(h, L)]), h))
    print('##', n, [round(float(a), 1) for a, _ in o], flush=True)
print('DONE')
