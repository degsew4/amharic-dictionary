import json, sys, os, pathlib, subprocess, numpy as np, soundfile as sf, amvoice as A, pyworld as pw, torch
from collections import defaultdict
song = json.load(open('sample_song.json')); part = song['test']; nb = json.load(open('amharic_singer.ipynb')); G = dict(song=song, os=os, subprocess=subprocess, sys=sys, AM='')
exec(''.join([''.join(c['source']) for c in nb['cells'] if '#@title 5' in ''.join(c['source'])][0]), G)
W = pathlib.Path('voice'); sp = A.Speaker(); sp.m.speaking_rate = .8; L, tot, bar = A.lines_of(part); X = defaultdict(list); Z = {}
raw = []; import align as AL
sp.study(open('lines.txt').read().split('\n') + [w for w, _ in L]); print('aligner score', round(sp.al.score, 2)); VV = []; UU = []
for i, (w, _) in enumerate(L):
    wav, segs, words = sp.say(w, i); raw.append((wav, segs)); F, f = AL.features(wav); let = [c for c in w if c != ' ']; Q = sp.al.letters(F, AL.phones(w), len(let))
    for c, (a, v, e) in zip(let, Q):
        b = chr(ord(c) & ~7); b = AL.SAME.get(b, b)
        if v is not None: VV += list(f[int(v * 200) + 1:int(e * 200) - 1] > 0)
        if a is not None and b in AL.VOICELESS and b != 'ሀ': UU += list(f[int(a * 200) + 1:int((v or e) * 200) - 1] > 0)
print('voiced: vowels', round(np.mean(VV), 2), 'voiceless', round(np.mean(UU), 2))
for i, (w, notes) in enumerate(L):
    wav, segs = raw[i]; X['said'].append(wav); g = A.assign(notes, len(segs)); s, d, _ = notes[-1]; end = min(s + d, s + 1.7)
    on = [[x for x in q if x[0]][0][1] if any(x[0] for x in q) else q[0][1] for q in segs]
    for k in (1, 1.5):
        ng = [[[o * k, .2, g[j][0][2] - 12]] for j, o in enumerate(on)]; ne = segs[-1][-1][2] * k
        for st in (False, True): X[f'natural timing x{k}, own pitch, steady={st}'].append(A.sing(wav, segs, ng, ne, i, st, True)[1])
        X[f'natural timing x{k}, melody pitch'].append(A.sing(wav, segs, ng, ne, i, False)[1])
    lg = [[[a, b, m - 12] for a, b, m in q] for q in g]
    for st in (False, True): X[f'melody timing, own pitch, steady={st}'].append(A.sing(wav, segs, lg, end, i, st, True)[1])
    X['melody timing and pitch, steady'].append(A.sing(wav, segs, lg, end, i, True)[1]); X['same, octave up'].append(A.sing(wav, segs, [[[a, b, m + 12] for a, b, m in q] for q in lg], end, i, True)[1])
    X['melody timing, one note'].append(A.sing(wav, segs, [[[a, b, 47] for a, b, m in q] for q in g], end, i, False)[1])
    X['melody timing and pitch'].append(A.sing(wav, segs, lg, end, i, False)[1])
del sp; torch.cuda.empty_cache(); pr, m, dev = G['load_ear']()
def hear(x):
    x = np.asarray(x, np.float32); x = x / (np.abs(x).max() + 1e-9) * .5; k = {a: b.to(dev) for a, b in pr(x, sampling_rate=16000, return_tensors='pt').items()}
    with torch.no_grad(): return pr.decode(m(**k).logits.argmax(-1)[0])
print()
for n, xs in X.items():
    h = [hear(x) for x in xs]; print('##', round(float(np.mean([G['clarity'](a, w) for a, (w, _) in zip(h, L)])), 1), n, flush=True)
print('DONE')
