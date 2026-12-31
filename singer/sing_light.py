"""python3 sing_light.py song.json band.mp3 [takes]  -> result/   The Amharic singer over a band made by the studio. Needs no GPU."""
import json, sys, pathlib, time, shutil, subprocess, numpy as np, soundfile as sf, amvoice as A
from ear import Ear, clarity
T0 = time.time(); say = lambda *a: print(f'[{(time.time() - T0) / 60:4.1f}]', *a, flush=True)
P = dict(json.load(open(sys.argv[1]))['full']); band = sys.argv[2]; takes = int(sys.argv[3]) if len(sys.argv) > 3 else 8
R = pathlib.Path('result'); shutil.rmtree(R, ignore_errors=True); R.mkdir()
P['abc'] = A.shift_abc(P['abc'], A.best_shift(P)); L = A.lines_of(P)[0]
sp = A.Speaker(); sp.study(pathlib.Path('lines.txt').read_text(encoding='utf-8').split('\n') + [w for w, _ in L]); say('learned')
E = Ear(); say('ear ready')
v, f50, times = A.vocal(P, sp.say, ear=lambda y, w: clarity(E.hear(y), w), takes=takes, log=lambda w, s: say(f'{max(s):.0f}', len(s), w)); s, h = E.score(v, times); say('clarity', s)
sf.write('v.wav', v / np.abs(v).max() * .8, A.SR); subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', 'v.wav', str(R / 'vocal.mp3')]); A.mix(v, A.SR, band, R / 'song.mp3', 0)
json.dump(dict(clarity=s, heard=[[w, x] for (_, _, w), x in zip(times, h)]), open(R / 'report.json', 'w'), ensure_ascii=False); shutil.make_archive('amharic_song', 'zip', R); say('DONE')
