import json, sys, os, subprocess, numpy as np, amvoice as A, torch, gc
song = json.load(open('sample_song.json')); part = song['full']; nb = json.load(open('amharic_singer.ipynb')); G = dict(song=song, os=os, subprocess=subprocess, sys=sys, AM='')
exec(''.join([''.join(c['source']) for c in nb['cells'] if '#@title 5' in ''.join(c['source'])][0]), G)
L = A.lines_of(part)[0]; seen = set(); L = [x for x in L if not (x[0] in seen or seen.add(x[0]))]; print('lines', len(L))
R = {}
for r in (.9, 1.15):
    sp = A.Speaker(); sp.m.speaking_rate = r; sp.study(open('lines.txt').read().split('\n') + [w for w, _ in L]); R[r] = [sp.say(w, i)[:2] for i, (w, _) in enumerate(L)]
del sp; gc.collect(); torch.cuda.empty_cache(); pr, m, dev = G['load_ear']()
def hear(x):
    x = np.asarray(x, np.float32); x = x / (np.abs(x).max() + 1e-9) * .5; k = {a: b.to(dev) for a, b in pr(x, sampling_rate=16000, return_tensors='pt').items()}
    with torch.no_grad(): return pr.decode(m(**k).logits.argmax(-1)[0])
score = lambda xs: round(float(np.mean([G['clarity'](hear(x), w) for x, (w, _) in zip(xs, L)])), 1)
print(); base = dict(A.O)
for r in R: print('## said', r, score([w for w, _ in R[r]]), flush=True)
def run(**k):
    A.O.update(base); A.O.update({a: b for a, b in k.items() if a in base}); out = []
    for i, ((w, notes), (wav, segs)) in enumerate(zip(L, R[k.get('rate', .9)])):
        g = [[[a, b, x + k.get('shift', -12)] for a, b, x in q] for q in A.assign(notes, len(segs))]; s, d, _ = notes[-1]; out.append(A.sing(wav, segs, g, min(s + d, s + 1.7), i, k.get('steady', True))[1])
    v = score(out); print('##', v, k, flush=True); return v
big = dict(cons=.26, coda=.3, share=.55)
T = [dict(), dict(steady=False), big, dict(big, steady=False), dict(big, rate=1.15), dict(big, glide=.045), dict(big, vib=0.), dict(big, wob=.6), dict(big, glide=.045, vib=.12, wob=.6), dict(big, glide=.045, vib=.12, wob=.6, steady=False), dict(big, glide=.045, vib=.12, wob=.6, shift=-24), dict(big, glide=.045, vib=.12, wob=.6, shift=0), dict(big, glide=.045, vib=.12, wob=1., rate=1.15)]
z = sorted(((run(**k), i) for i, k in enumerate(T)), reverse=True); print('best', T[z[0][1]]); print('DONE')
