import json, sys, time, urllib.request, zipfile, shutil, os, numpy as np, soundfile as sf
B = 'https://raw.githubusercontent.com/degsew4/amharic-dictionary/studio-updates/singer/'
from ear import Ear, clarity
E = Ear(); last = 0
while True:
    urllib.request.urlretrieve(B + 'check.zip?' + str(int(time.time())), 'c.zip'); z = os.path.getsize('c.zip')
    if z != last:
        last = z; shutil.rmtree('check', ignore_errors=True); zipfile.ZipFile('c.zip').extractall('check'); R = {}; print('--', z, flush=True)
        for j in json.load(open('check/list.json')):
            R.setdefault(j['v'], []).append(clarity(E.hear(sf.read('check/' + j['f'])[0]), j['t']))
            if len(R[j['v']]) == 14: print(j['v'], round(float(np.mean(R[j['v']])), 1), *[round(x) for x in R[j['v']]], flush=True)
        print('READY', flush=True)
    time.sleep(20)
