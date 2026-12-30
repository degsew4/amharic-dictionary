"""Amharic singing voice: an Amharic speech model says the words, WORLD puts every syllable on its note,
SoulX-Singer-SVC gives the result a singer's voice, and the band comes from ACE Music."""
import re, json, subprocess, pathlib
import numpy as np

SR, HOP = 16000, .005          # speech model rate, WORLD frame in seconds
BLK = [0x1200 + 8 * i for i in range(43)]

# cons/coda: longest consonants in seconds, share: their largest part of a note, glide: how softly notes join, vib: semitones, wob: how much of the speech melody stays
O = dict(cons=.26, coda=.3, share=.55, glide=.045, vib=.18, wob=.6, rate=.9)

# ---------- melody ----------
PC = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def lines_of(part):
    """[(lyric line, [(start, length, midi)...])] in seconds, from the studio's score. Every sung line is two bars."""
    abc = part['abc']; q = float(re.search(r'Q:1/4=(\d+)', abc)[1]); L = int(re.search(r'L:1/(\d+)', abc)[1]); unit = 60 / q * 4 / L
    num, den = map(int, re.search(r'M:(\d+)/(\d+)', abc).groups()); barlen = num * L // den * unit
    texts = [s.split('\n')[1:] for s in part['am'].strip().split('\n\n')]
    out, bar0 = [], 0
    for k, sec in enumerate(re.split(r'\n% [^\n]*', abc)[1:]):
        rows = sec.strip().split('\n'); bars = [b for i, r in enumerate(rows) if i and rows[i - 1].startswith('V: Vocal') for b in r.split('|')[:-1]]
        for li, words in enumerate(texts[k]):
            notes = []
            for bi in (2 * li, 2 * li + 1):
                if bi >= len(bars): continue
                t = (bar0 + bi) * barlen
                for a, n, o, d in re.findall(r"([\^=]?)([A-Ga-gz])([,']*)(\d*)", re.sub(r'"[^"]*"', '', bars[bi])):
                    dur = int(d or 1) * unit
                    if n != 'z': notes.append((t, dur, 60 + PC[n.upper()] + 12 * n.islower() + 12 * o.count("'") - 12 * o.count(',') + (a == '^')))
                    t += dur
            if words.strip() and notes: out.append((words.strip(), notes))
        bar0 += len(bars)
    return out, bar0 * barlen, barlen

# ---------- words ----------
GUT = (0x1200, 0x1210, 0x1280, 0x12a0, 0x12d0)
def syllables(line):
    """Groups fidel letters into sung syllables. A sixth-order letter is often silent and closes the syllable before it."""
    syl = []
    for w in re.findall('[\u1200-\u135a]+', line):
        drop, cur = False, []
        for i, c in enumerate(w):
            v = ord(c) & 7; vowelless = v == 5 and i > 0 and not drop
            if vowelless and cur: cur[-1] += c; drop = True
            else: cur.append(c); drop = False
        syl.append(cur)
    return syl
def assign(notes, n):
    """Gives n syllables their notes. Spare notes become a run on one syllable, missing ones are cut out of long notes."""
    g = [[list(x)] for x in notes]
    while len(g) > n:
        i = min(range(1, len(g)), key=lambda i: g[i][0][1] + sum(x[1] for x in g[i - 1]) * .5 + 9 * (len(g[i - 1]) > 2))
        g[i - 1] += g.pop(i)
    while len(g) < n:
        i = max(range(len(g)), key=lambda i: sum(x[1] for x in g[i]) - .3 * (i == len(g) - 1)); a = g[i]
        if len(a) > 1: g[i:i + 1] = [a[:1], a[1:]]
        else: s, d, m = a[0]; g[i:i + 1] = [[[s, d / 2, m]], [[s + d / 2, d / 2, m]]]
    return g

# ---------- speech ----------
class Speaker:
    def __init__(self, dev=None):
        import torch, uroman
        from transformers import VitsModel, VitsTokenizer
        n = 'facebook/mms-tts-amh'; self.t = torch; self.dev = dev or ('cuda' if torch.cuda.is_available() else 'cpu')
        self.m = VitsModel.from_pretrained(n).to(self.dev).eval(); self.tok = VitsTokenizer.from_pretrained(n); self.u = uroman.Uroman()
        self.vocab = self.tok.get_vocab(); self.seen = None
        self.m.duration_predictor.register_forward_hook(lambda a, b, o: setattr(self, 'seen', o))
        self.m.speaking_rate = .9; self.m.noise_scale = .4; self.m.noise_scale_duration = .3
    def rom(self, s): return self.u.romanize_string(s, lcode='amh').strip().lower()
    def raw(self, line, seed=0):
        """audio, and the model's own rough (start, end) of every letter"""
        chars, k = [], 0
        for wi, w in enumerate(re.findall('[\u1200-\u135a]+', line)):
            if wi: chars.append((' ', -1))
            for f in w: chars += [(c, k) for c in self.rom(f) if c in self.vocab]; k += 1
        ids = [0]
        for c, _ in chars: ids += [self.vocab[c], 0]
        self.t.manual_seed(seed); x = self.t.tensor([ids], device=self.dev)
        with self.t.no_grad(): wav = self.m(input_ids=x, attention_mask=self.t.ones_like(x)).waveform[0].float().cpu().numpy()
        d = np.ceil(np.exp(self.seen[0, 0].float().cpu().numpy()) / self.m.speaking_rate); e = np.cumsum(d) * len(wav) / d.sum() / SR; b = np.r_[0, e[:-1]]
        sp = [[1e9, 0] for _ in range(k)]
        for j, (c, i) in enumerate(chars):
            if i >= 0: sp[i] = [min(sp[i][0], b[2 * j + 1]), max(sp[i][1], e[2 * j + 2])]
        return wav, sp
    def study(self, lines, rounds=10):
        """reads the lines aloud and learns where each letter starts and ends in this voice"""
        import align as al
        data = []
        for i, l in enumerate(lines):
            w, sp = self.raw(l, 500 + i); F, _ = al.features(w); ph = al.phones(l); data.append((F, ph, al.guess(ph, sp, len(F))))
        self.al = al.Aligner().fit(data, rounds); return self
    def say(self, line, seed=0, rate=None):
        """audio and, per syllable, [(is_vowel, start, end)...] in seconds"""
        import align as al
        self.m.speaking_rate = rate or O['rate']
        wav, sp = self.raw(line, seed); F, _ = al.features(wav); L = self.al.letters(F, al.phones(line), len(sp)); words = syllables(line); segs, k = [], 0
        for w in words:
            for s in w:
                q = []
                for _ in s:
                    a, v, e = L[k]; k += 1
                    if a is None: continue
                    if v is None: q.append((False, a, e))
                    else: q += [(False, a, v)] * int(v > a) + [(True, v, e)]
                segs.append(q or [(True, segs[-1][-1][2] if segs else 0, (segs[-1][-1][2] if segs else 0) + .02)])
        return wav, segs, words

# ---------- speech to singing ----------
def place(segs, groups, end, core=None):
    """(output time, source time) pairs. The vowel starts on the beat; consonants keep close to their spoken length."""
    P = []; n = len(segs); on = []; co = []
    for s in segs:
        v = [i for i, x in enumerate(s) if x[0]] or [0]
        on.append((s[0][1], s[v[0]][1])); last = v[0]
        while last + 1 < len(s) and s[last + 1][0]: last += 1
        co.append((s[v[0]][1], s[last][2], s[-1][2]))
    t = [g[0][0] for g in groups]
    for i in range(n):
        a0, a1 = on[i]; v0, v1, z = co[i]
        prev = t[i] - (t[i - 1] if i else t[i] - .5); c = min(max(a1 - a0, 0), O['cons'], prev * O['share'])
        nxt = t[i + 1] if i + 1 < n else end
        nc = min(max(on[i + 1][1] - on[i + 1][0], 0), O['cons'], (nxt - t[i]) * O['share']) if i + 1 < n else 0
        stop = nxt - nc; coda = min(max(z - v1, 0), O['coda'], (stop - t[i]) * O['share'])
        a, b = t[i], stop - coda; P += [(t[i] - c, a0), (a, v0)]
        if core is None: h0 = h1 = None
        else:                                  # only the steady heart of the vowel is held, its edges keep their speed
            m = core(v0, v1); w = min(.02, (v1 - v0) * .15); h0, h1 = max(v0, m - w), min(v1, m + w); left, right = h0 - v0, v1 - h1
            r = min(1, (b - a) * .8 / max(left + right, 1e-6)); P += [(a + left * r, h0), (b - right * r, h1)]
        if core is None: P += [(a + (b - a) / 3, v0 + (v1 - v0) / 3), (a + (b - a) * 2 / 3, v0 + (v1 - v0) * 2 / 3)]
        P += [(b, v1), (stop, z)]
    return P
def sing(wav, segs, groups, end, seed=0, steady=True, natural=False):
    import pyworld as pw
    from scipy.ndimage import gaussian_filter1d
    x = wav.astype(np.float64); f, tt = pw.harvest(x, SR, f0_floor=65, f0_ceil=600, frame_period=HOP * 1000); f = pw.stonemask(x, f, tt, SR)
    sp = pw.cheaptrick(x, f, tt, SR); ap = pw.d4c(x, f, tt, SR); dv = pw.dio(x, SR, f0_floor=65, f0_ceil=600, frame_period=HOP * 1000, allowed_range=.12)[0]; f = np.where(np.r_[dv, np.zeros(len(f))][:len(f)] > 0, f, 0)
    lb = np.log(sp[:, :384].reshape(len(sp), -1, 12).mean(2) + 1e-12); lv = lb.max(1); flux = np.r_[0, np.abs(np.diff(lb, axis=0)).mean(1)]; flux = gaussian_filter1d(flux, 2); lv = gaussian_filter1d(lv, 2)
    def core(a, b):                            # loud, voiced and changing the least
        i, j = int(a / HOP), max(int(b / HOP), int(a / HOP) + 1); q = np.arange(i, min(j, len(f))); q = q if len(q) else np.array([min(i, len(f) - 1)])
        mid = np.abs((q - q.mean()) / max(len(q) / 2, 1)); return q[np.argmin(flux[q] * 2 - lv[q] * .5 + .8 * mid ** 2 + 5 * (f[q] == 0))] * HOP
    P = place(segs, groups, end, core if steady else None); t0 = P[0][0]; N = int((P[-1][0] + .12 - t0) / HOP) + 1; T = t0 + np.arange(N) * HOP
    po = np.maximum.accumulate(np.array([p[0] for p in P]) + 1e-6 * np.arange(len(P))); ps = np.maximum.accumulate([p[1] for p in P])
    src = np.interp(T, po, ps)
    src = src + (T > po[-1]) * (T - po[-1])
    vowel = np.zeros(N, bool)
    for i in range(len(segs)): a, b = P[6 * i + 2][0], P[6 * i + 3][0]; vowel |= (T >= a) & (T < b)
    fi = np.clip(src / HOP, 0, len(f) - 1.001); voiced = f > 0; near = np.arange(len(f))
    if voiced.any():
        vi = np.flatnonzero(voiced); near = vi[np.abs(vi[None] - near[:, None]).argmin(1)]
    lo = fi.astype(int); w = fi - lo; hi = lo + 1
    for q in (lo, hi): q[vowel] = near[q[vowel]]
    lsp = np.log(sp + 1e-16); S = np.exp(lsp[lo] * (1 - w)[:, None] + lsp[hi] * w[:, None]); A = np.where((w < .5)[:, None], ap[lo], ap[hi])
    V = vowel | voiced[np.where(w < .5, lo, hi)]
    # pitch: notes, a short glide between them, vibrato that grows on held notes
    pit = np.zeros(N); vib = np.zeros(N); rng = np.random.default_rng(seed)
    flat = [y for g in groups for y in g]; pit[:] = flat[0][2]
    for j, (s, d, m) in enumerate(flat):
        k = T >= s - .03; pit[k] = m
        stop = flat[j + 1][0] if j + 1 < len(flat) else T[-1] + 1; h = (T >= s) & (T < stop)
        if stop - s > .42: u = T[h] - s; vib[h] = np.clip((u - .22) / .3, 0, 1) * O['vib'] * np.sin(2 * np.pi * (5.4 + rng.normal() * .15) * u)
    pit = gaussian_filter1d(pit, O['glide'] / HOP) + vib + gaussian_filter1d(rng.normal(size=N), 12) * .35
    if O['wob'] and voiced.any():
        own = 12 * np.log2(np.interp(np.arange(len(f)), np.flatnonzero(voiced), f[voiced])); own = gaussian_filter1d(own - gaussian_filter1d(own, 60), 3); pit += O['wob'] * np.clip(own[lo], -3, 3)
    f0 = np.where(V, 440 * 2 ** ((pit - 69) / 12), 0)
    if natural: f0 = np.where(V, np.interp(src / HOP, np.flatnonzero(voiced), f[voiced]), 0)
    y = pw.synthesize(f0, S.copy(order='C'), A.copy(order='C'), SR, HOP * 1000)
    e = np.ones(N); k = T > end - .1; e[k] = np.clip(1 - (T[k] - end + .1) / .2, 0, 1); e[:3] = [0, .3, .7]
    return t0, y * np.interp(np.arange(len(y)) / SR, np.arange(N) * HOP, e), f0
def shift_abc(abc, n):
    """moves the whole score, chords and key by n semitones"""
    N = ['C', '^C', 'D', '^D', 'E', 'F', '^F', 'G', '^G', 'A', '^A', 'B']; F = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']; KM = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B']; KJ = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']
    pc = lambda t: (PC[t[0]] + t.count('#') - t[1:].count('b')) % 12
    def chord(m): r = re.match('[A-G][#b]?', m[1])[0]; return '"' + F[(pc(r) + n) % 12] + m[1][len(r):] + '"'
    def note(m):
        a, l, o = m.groups(); x = 60 + PC[l.upper()] + 12 * l.islower() + 12 * o.count("'") - 12 * o.count(',') + (a == '^') + n; k = N[x % 12]; v = x // 12 - 5
        return ('^' if k[0] == '^' else '=') + (k[-1].lower() + "'" * (v - 1) if v > 0 else k[-1] + ',' * -v)
    out = []
    for r in abc.split('\n'):
        if r.startswith('K:'): t = r[2:].strip(); q = t.endswith('m'); x = (pc(t.rstrip('m')) + n) % 12; r = 'K:' + (KM[x] + 'm' if q else KJ[x])
        elif '|' in r: r = '|'.join(re.sub('\0', lambda m, c=iter(re.findall('"[^"]*"', b)): chord(re.match('"(.*)"', next(c))), re.sub(r"([\^=]?)([A-Ga-g])([,']*)", note, re.sub('"[^"]*"', '\0', b))) for b in r.split('|'))
        out.append(r)
    return '\n'.join(out)
def best_shift(part, want=50):
    """moves the melody into a comfortable male range"""
    n = [x[2] for _, N in lines_of(part)[0] for x in N]; return int(round(want - np.median(n)))
WAYS = [{}, {}, dict(rate=.75), dict(rate=1.05, share=.62), dict(wob=1., vib=.1), dict(rate=.7, coda=.36), dict(share=.45, glide=.03), dict(rate=.82, wob=.9)]
def vocal(part, say, seed=0, shift=0, steady=False, ear=None, takes=1, log=None):
    """Whole dry vocal line, its pitch every 20 ms and the line times. With an ear, every line keeps its clearest take."""
    L, total, _ = lines_of(part); n = int((total + 2) * SR); out = np.zeros(n); f50 = np.zeros(int((total + 2) * 50) + 1); times = []; memo = {}
    for i, (words, notes) in enumerate(L):
        nxt = L[i + 1][1][0][0] if i + 1 < len(L) else 1e9; s, d, _ = notes[-1]; end = min(s + d, s + 1.7, nxt - .22)
        if end < s + .12: end = s + d * .7
        t00 = notes[0][0]; rel = [(a - t00, b, m + shift) for a, b, m in notes]; key = (words, str(np.round(rel, 3)), round(end - t00, 3))
        if key not in memo:
            c = []
            for k in range(takes if ear else 1):
                keep = dict(O); O.update(WAYS[k % len(WAYS)] if ear else {})      # each take is delivered a little differently
                wav, segs, _ = say(words, seed + 100 * k + sum(map(ord, words)) % 97, O['rate']); y = sing(wav, segs, assign(rel, len(segs)), end - t00, seed + k, steady or k % 2 == 1); O.update(keep)
                c.append((ear(y[1], words) if ear else 0, -k, y))
                if k >= 7 and c and max(c, key=lambda z: z[:2])[0] >= 60: break
            memo[key] = max(c, key=lambda z: z[:2]); log and log(words, [z[0] for z in c])
        t0, y, f0 = memo[key][2]; t0 = t0 + t00; r = np.sqrt((y ** 2).mean()) + 1e-9; y = y * .08 / r
        a = int(round(t0 * SR)); b = max(0, -a); a = max(a, 0); y = y[b:][:n - a]; out[a:a + len(y)] += y
        ts = np.arange(int(max(t0, 0) * 50) + 1, min(int((t0 + (len(f0) - 1) * HOP) * 50), len(f50) - 1)); q = np.clip(((ts / 50 - t0) / HOP).round().astype(int), 0, len(f0) - 1); f50[ts] = np.maximum(f50[ts], f0[q])
        times.append((t0, end, words))
    return out / max(1, np.abs(out).max() / .9), f50, times

# ---------- band ----------
def pcm(f, sr, ch=1):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'f32le', '-ac', str(ch), '-ar', str(sr), '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(r, np.float32); return x.reshape(-1, ch).T if ch > 1 else x
def f0_of(x, sr=SR, step=.02):
    import pyworld as pw
    return pw.harvest(x.astype(np.float64), sr, f0_floor=80, f0_ceil=1000, frame_period=step * 1000)[0]
def follow(part, voice):
    """How the band's own singer follows the score: (share of frames on the written note, offset, tempo factor)"""
    L, total, _ = lines_of(part); v = pcm(voice, SR); lev = np.sqrt(np.convolve(v ** 2, np.ones(320) / 320, 'same'))[::320]; f = f0_of(v)
    n = min(len(f), len(lev)); f = np.where(lev[:n] > .1 * np.percentile(lev, 95), f[:n], 0); ok = np.flatnonzero(f > 0)
    if len(ok) < 100: return 0, 0, 1
    m = 69 + 12 * np.log2(f[ok] / 440); t = ok * .02; want = np.full(int((total + 40) * 50), np.nan)
    for _, N in L:
        for s, d, p in N: want[int(s * 50):int((s + d) * 50)] = p
    best = (0, 0, 1)
    for k in np.arange(.96, 1.0401, .0025):
        for o in np.arange(-4, 10, .04):
            w = want[np.clip(((t - o) / k * 50).astype(int), 0, len(want) - 1)]; z = (m - w + 6) % 12 - 6; h = np.mean(np.abs(z) < .7)
            if h > best[0]: best = (float(h), float(o), float(k))
    return best
def retime(x, sr, k):
    """tiny tempo correction without changing the pitch"""
    if abs(k - 1) < .0015: return x
    r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', f'atempo={1 / k:.5f}', '-f', 'f32le', '-ac', '1', '-ar', str(sr), '-'], input=np.asarray(x, np.float32).tobytes(), capture_output=True); return np.frombuffer(r.stdout, np.float32).astype(float)
def mix(vox, vsr, band, out, offset=0, tempo=1, gain=1.5):
    """vocal over the band, both at 48 kHz stereo"""
    from scipy.signal import butter, sosfilt, resample_poly, fftconvolve
    from math import gcd
    B = pcm(band, 48000, 2).astype(np.float64); g = gcd(48000, vsr); v = resample_poly(vox, 48000 // g, vsr // g)
    v = sosfilt(butter(2, 110, 'high', fs=48000, output='sos'), v)
    env = np.sqrt(np.maximum(sosfilt(butter(1, 12, fs=48000, output='sos'), v ** 2), 1e-12)); ref = np.percentile(env[env > .01 * env.max()], 60); v = v * np.minimum(1, (env / ref + 1e-9) ** -.45)
    pre = int(offset * 48000); v = np.r_[np.zeros(max(pre, 0)), v[max(-pre, 0):]]; n = max(B.shape[1], 1); v = np.r_[v, np.zeros(max(0, n - len(v)))][:n]
    rng = np.random.default_rng(1); ln = int(1.6 * 48000); ir = rng.normal(size=(2, ln)) * np.exp(-np.arange(ln) / (.33 * 48000)); ir = sosfilt(butter(1, [250, 5200], 'band', fs=48000, output='sos'), ir); ir /= np.sqrt((ir ** 2).sum(1, keepdims=True))
    wet = np.stack([fftconvolve(v, i)[:n] for i in ir]); act = np.abs(v) > .02 * np.abs(v).max()
    rv = np.sqrt((v[act] ** 2).mean()); rb = np.sqrt((B[:, act] ** 2).mean()) + 1e-9; k = gain * rb / rv
    duck = 1 - .18 * np.clip(sosfilt(butter(1, 3, fs=48000, output='sos'), act.astype(float)), 0, 1)
    y = B * duck + k * (v + .16 * wet); y = np.tanh(y / np.abs(y).max() * 1.25) * .8
    p = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', '48000', '-ac', '2', '-i', '-', '-b:a', '256k', str(out)], input=y.T.astype(np.float32).tobytes()); return p.returncode == 0
