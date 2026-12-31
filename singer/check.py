import json, sys, time, urllib.request, zipfile, shutil, os, numpy as np, soundfile as sf
B = 'https://raw.githubusercontent.com/degsew4/amharic-dictionary/studio-updates/singer/'
from ear import Ear, clarity
E = Ear(); last = 0
while True:
    urllib.request.urlretrieve(B + 'check.zip?' + str(int(time.time())), 'c.zip'); z = os.path.getsize('c.zip')
    if z != last:
        last = z; shutil.rmtree('check', ignore_errors=True); zipfile.ZipFile('c.zip').extractall('check'); R = {}; H = []; print('--', z, flush=True)
        for j in json.load(open('check/list.json')):
            h = E.hear(sf.read('check/' + j['f'])[0]); R.setdefault(j['v'], []).append(clarity(h, j['t'])); H.append([j['v'], j['t'], h])
            if len(R[j['v']]) == 14: print(j['v'], round(float(np.mean(R[j['v']])), 1), *[round(x) for x in R[j['v']]], flush=True)
        [print(*x, sep=' | ') for x in H if x[0] in ('idn', 'half')][:0]; json.dump(H, open('heard.json', 'w'), ensure_ascii=False); print('READY', flush=True)
    time.sleep(20)
