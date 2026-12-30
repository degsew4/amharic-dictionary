"""python3 sing_song.py song.json full|test   ->  result/song_clear.mp3, result/song_smooth.mp3, result/vocal.mp3, result/report.json"""
import json, os, sys, subprocess, pathlib, time, gc, shutil
import numpy as np, soundfile as sf, amvoice as A
from scipy.signal import resample_poly
HERE = pathlib.Path(__file__).parent; T0 = time.time()
def say(*a): print(f'[{(time.time() - T0) / 60:4.1f}]', *a, flush=True)
def run(cmd, must=True):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode and must: raise SystemExit('נכשל: ' + ' '.join(map(str, cmd))[:120] + '\n' + (r.stderr or r.stdout)[-900:])
    return r.returncode == 0
def setup():
    """a separate Python for the voice converter, its code and its weights"""
    sx, sv = HERE / 'sx', HERE / 'sv'
    if not sx.exists(): run(['git', 'clone', '-q', '--depth', '1', 'https://github.com/Soul-AILab/SoulX-Singer', str(sx)])
    if not (sv / 'ok2').exists():
        run([sys.executable, '-m', 'pip', 'install', '-q', 'uv']); run(['uv', 'venv', '-q', '--clear', '--seed', '--system-site-packages', str(sv)])
        run([str(sv / 'bin/python'), '-m', 'pip', 'install', '-q', 'transformers==4.46.3', 'huggingface_hub<1', 'omegaconf', 'einops', 'librosa', 'accelerate']); (sv / 'ok2').touch()
    from huggingface_hub import hf_hub_download
    return hf_hub_download('Soul-AILab/SoulX-Singer', 'model-svc.pt')
def convert(ck, src, f0, voice, W, shift=0, cfg=2.0):
    """gives the sung line a smoother singing voice; voice = (audio at 24 kHz) of the wanted timbre"""
    f = A.f0_of(voice, 24000); w = 600; s = max(range(0, max(1, len(f) - w), 25), key=lambda i: (f[i:i + w] > 0).sum()); p = voice[s * 480:(s + w) * 480]
    g = resample_poly(src, 3, 2); n = min(len(g) // 480, len(f0)); np.savez(W / 'job.npz', pt=p / np.abs(p).max() * .7, gt=g[:n * 480], ptf=f[s:s + w], gtf=f0[:n], shift=shift, cfg=cfg)
    if not run([str(HERE / 'sv/bin/python'), str(HERE / 'svc.py'), str(HERE / 'sx'), ck, str(W / 'job.npz'), str(W / 'out.npy')], False): return None
    return np.load(W / 'out.npy')
def main(song, part, takes=12, bands=2, am=os.path.expanduser('~/.local/bin/acemusic')):
    from ear import Ear, clarity
    song = json.load(open(song)); P = dict(song[part]); W = pathlib.Path('work_' + part); W.mkdir(exist_ok=True); R = pathlib.Path('result'); shutil.rmtree(R, ignore_errors=True); R.mkdir()
    sh = A.best_shift(P); say('העברת סולם:', sh, 'חצאי טונים'); band_abc = A.shift_abc(P['abc'], sh + 12); P['abc'] = A.shift_abc(P['abc'], sh)
    # 1. the voice
    lines = (HERE / 'lines.txt').read_text(encoding='utf-8').split('\n'); say('הקול לומד לחתוך הברות'); sp = A.Speaker(); sp.m.speaking_rate = A.O['rate']; sp.study(lines + [w for w, _ in A.lines_of(P)[0]])
    E = Ear(); say(f'שר כל שורה {takes} פעמים ובוחר את הברורה')
    last = {}
    def hear(y, w): h = E.hear(y); last[w] = h; return clarity(h, w)
    v, f50, times = A.vocal(P, sp.say, ear=hear, takes=takes, log=lambda w, s: say(f'{max(s):.0f}', w, '' if max(s) >= 20 else '| נשמע: ' + last[w])); dry, heard = E.score(v, times); say('בהירות השירה:', dry)
    spoken = np.concatenate([np.r_[sp.say(w, 0)[0], np.zeros(2000)] for w, _ in A.lines_of(P)[0][:8]]); sf.write(W / 'dry.wav', v, A.SR); sf.write(W / 'spoken.wav', spoken, A.SR); del sp; E.close()
    # 2. a smoother singing voice
    say('המרה לקול שירה'); ck = setup(); y = convert(ck, v, f50, resample_poly(spoken, 3, 2), W); smooth = 0
    E = Ear()
    if y is not None: smooth, h2 = E.score(resample_poly(y, 2, 3), times); say('בהירות אחרי ההמרה:', smooth)
    E.close()
    # 3. the band
    style = song['style'].replace('female', 'male').replace('mid-range male solo', 'warm male solo'); (W / 'w.txt').write_text(P['latin'].replace('female', 'male'), encoding='utf-8'); (W / 'p.yaml').write_text('language: it\n'); (W / 's.abc').write_text(band_abc); best = None
    run([am, 'service', 'start'])
    for i in range(bands):
        f = W / f'band{i}.mp3'; say('הלהקה מנגנת, ניסיון', i + 1)
        if not f.exists(): run([am, 'run', style, '--lyrics-file', str(W / 'w.txt'), '--plan', str(W / 'p.yaml'), '--seed', str(31 + i), '--whole-song', '--quiet', '-o', str(f), '--score', str(W / 's.abc'), '--duration', str(P['seconds'] + 2)])
    run([am, 'service', 'stop'], False); run([sys.executable, '-m', 'demucs', '--two-stems', 'vocals', '-o', str(W / 'stems')] + [str(W / f'band{i}.mp3') for i in range(bands)])
    for i in range(bands):
        d = W / 'stems/htdemucs' / f'band{i}'; q = A.follow(P, d / 'vocals.wav'); say('הליווי עוקב אחרי הלחן:', f'{q[0]:.0%}, סטייה {q[1]:.2f} שניות, קצב {q[2]:.3f}')
        if best is None or q[0] > best[0][0]: best = (q, d)
    (hit, off, tempo), d = best
    E = Ear(); theirs = E.score(A.pcm(d / 'vocals.wav', A.SR), [(a * tempo + off, b * tempo + off, w) for a, b, w in times])[0]; E.close(); say('להשוואה, הזמר של ACE עצמו:', theirs)
    # 4. the mix
    a = [(dry, v, A.SR, 'song_clear.mp3')] + [(smooth, y, 24000, 'song_smooth.mp3')] * (y is not None)
    for s, x, r, n in a:
        A.mix(A.retime(x, r, tempo), r, d / 'no_vocals.wav', R / n, off); say(n, 'בהירות', s)
    sf.write(W / 'v.wav', a[0][1] / np.abs(a[0][1]).max() * .8, a[0][2]); run(['ffmpeg', '-y', '-v', 'error', '-i', str(W / 'v.wav'), str(R / 'vocal.mp3')])
    json.dump(dict(title=song['title'], shift=sh, clear_dry=dry, clear_converted=smooth, clear_ace=theirs, band=[hit, off, tempo], heard=[[w, h] for (_, _, w), h in zip(times, heard)]), open(R / 'report.json', 'w'), ensure_ascii=False, indent=1); say('סיום')
if __name__ == '__main__': main(sys.argv[1], sys.argv[2], *map(int, sys.argv[3:5]))
