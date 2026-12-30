import json, sys, os, pathlib, subprocess, numpy as np, soundfile as sf, amvoice as A, pyworld as pw, torch
from collections import defaultdict
song = json.load(open('sample_song.json')); part = song['test']; nb = json.load(open('amharic_singer.ipynb')); G = dict(song=song, os=os, subprocess=subprocess, sys=sys, AM='')
exec(''.join([''.join(c['source']) for c in nb['cells'] if '#@title 5' in ''.join(c['source'])][0]), G)
W = pathlib.Path('voice'); sp = A.Speaker(); sp.m.speaking_rate = .8; L, tot, bar = A.lines_of(part); X = defaultdict(list); Z = {}
raw = []; old = sp.m.forward
d_ratio = []; stat = {o: [[], []] for o in range(-12, 13, 2)}
for i, (w, notes) in enumerate(L):
    wav, segs, words = sp.say(w, i); raw.append((wav, segs)); d = np.ceil(np.exp(sp.seen[0, 0].float().cpu().numpy()) / .8); d_ratio.append(len(wav) / 256 / d.sum())
    f = pw.harvest(wav.astype(float), A.SR, f0_floor=65)[0]; sy = [x for q in words for x in q]
    if i == 0:
        for s, g in zip(sy, segs): print(s, ' '.join(f"{'V' if a else 'c'}{b:.2f}-{c:.2f}:{(f[int(b*200):int(c*200)+1] > 0).mean():.1f}" for a, b, c in g))
    for s, g in zip(sy, segs):
        ch = [c for x in s for c in sp.rom(x) if c in sp.vocab]
        for c, (v, a, b) in zip(ch, g):
            if v or c in 'stkqcfx':
                for o in stat:
                    j = np.arange(int(a * 200) + o, int(b * 200) + o); j = j[(j >= 0) & (j < len(f))]; stat[o][0 if v else 1] += list(f[j] > 0)
print('length ratio', np.round(d_ratio, 3)); print('voiced vowels/voiceless by shift (5ms)', {o: (round(np.mean(a), 2), round(np.mean(b), 2)) for o, (a, b) in stat.items()})
for i, (w, notes) in enumerate(L):
    wav, segs = raw[i]; X['said'].append(wav); g = A.assign(notes, len(segs)); s, d, _ = notes[-1]; end = min(s + d, s + 1.7)
    on = [[x for x in q if x[0]][0][1] if any(x[0] for x in q) else q[0][1] for q in segs]
    for k in (1, 1.5):
        ng = [[[o * k, .2, g[j][0][2] - 12]] for j, o in enumerate(on)]; ne = segs[-1][-1][2] * k
        for st in (False, True): X[f'natural timing x{k}, own pitch, steady={st}'].append(A.sing(wav, segs, ng, ne, i, st, True)[1])
        X[f'natural timing x{k}, melody pitch'].append(A.sing(wav, segs, ng, ne, i, False)[1])
    lg = [[[a, b, m - 12] for a, b, m in q] for q in g]
    for st in (False, True): X[f'melody timing, own pitch, steady={st}'].append(A.sing(wav, segs, lg, end, i, st, True)[1])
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
