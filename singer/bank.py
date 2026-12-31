"""Reads every lyric line of the studio aloud, slowly, and keeps the clearest take of each. Anytime: it improves the weakest lines until time is up."""
import json, sys, time, pathlib, shutil, numpy as np, soundfile as sf, amvoice as A
from ear import Ear, clarity
MIN = float(sys.argv[1]) if len(sys.argv) > 1 else 70
T0 = time.time(); say = lambda *a: print(f'[{(time.time() - T0) / 60:4.1f}]', *a, flush=True)
L = pathlib.Path('bank.txt').read_text(encoding='utf-8').split('\n'); R = pathlib.Path('voice'); R.mkdir(exist_ok=True)
sp = A.Speaker(); sp.study(L); say('learned', len(L)); E = Ear(); say('ear ready')
RATE = [.62, .5, .74, .56, .68, .45]; NOISE = [.4, .25, .55, .4, .15, .6]
best = [dict(s=-1) for _ in L]; n = [0] * len(L)
if (R / 'bank.json').exists(): best = json.load(open(R / 'bank.json')); n = [1 + (b['s'] < 0) for b in best]; say('continuing')
def take(i):
    k = n[i]; n[i] += 1; sp.m.noise_scale = NOISE[k % 6]
    try: w, segs, words = sp.say(L[i], seed=1000 * k + i, rate=RATE[k % 6])
    except Exception as e: return
    h = E.hear(w); s = clarity(h, L[i])
    if s > best[i]['s']:
        best[i] = dict(s=s, heard=h, rate=RATE[k % 6], segs=[[[bool(v), round(float(a), 4), round(float(b), 4)] for v, a, b in g] for g in segs], syl=words, text=L[i]); sf.write(R / f'{i}.flac', w / np.abs(w).max() * .9, 16000)
def report(): v = [b['s'] for b in best]; say('mean', round(np.mean(v), 1), 'worst', min(v), 'over 80:', sum(x >= 80 for x in v), 'takes', sum(n)); json.dump(best, open(R / 'bank.json', 'w'), ensure_ascii=False)
for i in range(len(L)):
    if not n[i]: take(i)
report(); last = time.time()
while (time.time() - T0) / 60 < MIN:
    c = [i for i in range(len(L)) if best[i]['s'] < 90 and n[i] < 24]
    if not c: break
    take(min(c, key=lambda i: best[i]['s'] + 4 * n[i]))
    if time.time() - last > 180: report(); last = time.time()
report(); shutil.make_archive('amharic_voice', 'zip', 'voice'); say('DONE')
