"""A small phone aligner for one Amharic voice: a two-state HMM per phone, trained on lines the voice itself reads."""
import numpy as np
HOP = .005; GUT = (0x1200, 0x1210, 0x1280, 0x12a0, 0x12d0)
VOICELESS = set('ሰሠሸቀቐተቸኀከኸጠጨጰጸፀፈፐሐሀ')
SAME = {'ሠ': 'ሰ', 'ሐ': 'ሀ', 'ኀ': 'ሀ', 'ኸ': 'ሀ', 'ዐ': 'አ', 'ፀ': 'ጸ', 'ቐ': 'ቀ'}
def phones(line):
    """[(phone, skippable, letter number)] ; '_' is a pause"""
    out = [('_', True, -1)]; k = 0
    for w in line.split():
        for i, c in enumerate(w):
            if not '\u1200' <= c <= '\u135a': continue
            n = ord(c); b = chr(n & ~7); v = n & 7
            if (n & ~7) in GUT and v == 0: v = 3
            if v == 7: v = 3
            b = SAME.get(b, b)
            if b != 'አ': out.append((b, False, k))
            out.append(('V%d' % v, v == 5 and b != 'አ', k)); k += 1
        out.append(('_', True, -1))
    return out
def features(x, sr=16000):
    import pyworld as pw
    from scipy.fft import dct
    from scipy.ndimage import uniform_filter1d
    h = int(sr * HOP); w = 400; X = np.lib.stride_tricks.sliding_window_view(np.pad(x.astype(float), (w // 2, w // 2)), w)[::h] * np.hanning(w)
    P = np.abs(np.fft.rfft(X, 512)) ** 2; m = np.linspace(0, 2595 * np.log10(1 + 7600 / 700), 28); hz = 700 * (10 ** (m / 2595) - 1); fr = np.fft.rfftfreq(512, 1 / sr)
    F = np.maximum(0, np.minimum((fr - hz[:-2, None]) / (hz[1:-1] - hz[:-2])[:, None], (hz[2:, None] - fr) / (hz[2:] - hz[1:-1])[:, None]))
    L = np.log(P @ F.T + 1e-7 * P.max()); C = dct(L, axis=1, norm='ortho')[:, :13]; f0 = pw.dio(x.astype(float), sr, f0_floor=65, f0_ceil=600, frame_period=HOP * 1000, allowed_range=.12)[0]; n = min(len(C), len(f0)); C = C[:n]
    D = uniform_filter1d(np.gradient(C, axis=0), 5, axis=0); vo = uniform_filter1d((f0[:n] > 0).astype(float), 3)
    return np.c_[C, D * 3, vo * 4], f0[:n]
class Aligner:
    S = 2
    def states(self, ph): return [(p, s) for p, _, _ in ph for s in range(self.S)]
    def path(self, F, ph):
        S = self.S; N = len(ph) * S; T = len(F); E = np.stack([self.ll(F, *q) for q in self.states(ph)], 1)
        jump = [[] for _ in range(N)]
        for i in range(N):
            jump[i].append((i, 0.))
            if i: jump[i].append((i - 1, 0.))
            if i % S == 0:
                j = i // S
                while j >= 1 and ph[j - 1][1]:
                    j -= 1
                    if j * S - 1 >= 0: jump[i].append((j * S - 1, -4.))
                    if j == 0: break
        K = max(map(len, jump)); src = np.array([[a for a, _ in q] + [q[0][0]] * (K - len(q)) for q in jump]); pen = np.array([[b for _, b in q] + [-1e9] * (K - len(q)) for q in jump])
        D = np.full(N, -1e18); D[0] = E[0, 0]
        if ph[0][1]: D[S] = E[0, S]
        B = np.zeros((T, N), np.int32)
        for t in range(1, T): c = D[src] + pen; a = c.argmax(1); B[t] = src[np.arange(N), a]; D = c[np.arange(N), a] + E[t]
        ends = [N - 1] + ([N - 1 - S] if ph[-1][1] else []); e = max(ends, key=lambda i: D[i]); st = np.zeros(T, int); st[-1] = e
        for t in range(T - 1, 0, -1): st[t - 1] = B[t, st[t]]
        return st, D[e] / T
    def ll(self, F, p, s):
        m, v = self.g.get((p, s), self.glob); return -.5 * (((F - m) ** 2 / v).sum(1) + np.log(v).sum())
    def fit(self, data, rounds=10):
        """data: [(features, phones, first guess of state per frame)]"""
        A = np.concatenate([f for f, _, _ in data]); self.glob = (A.mean(0), A.var(0) + 1e-3); paths = [g for _, _, g in data]
        for r in range(rounds + 1):
            acc = {}
            for (F, ph, _), st in zip(data, paths):
                q = self.states(ph)
                for i in np.unique(st): acc.setdefault(q[i], []).append(F[st == i])
            self.g = {}
            for k, v in acc.items():
                v = np.concatenate(v); w = len(v) / (len(v) + 10); self.g[k] = (w * v.mean(0) + (1 - w) * self.glob[0], w * v.var(0) + (1 - w) * self.glob[1] + .02 * self.glob[1])
            if r < rounds:
                z = [self.path(F, ph) for F, ph, _ in data]; paths = [a for a, _ in z]; self.score = float(np.mean([b for _, b in z]))
        return self
    def letters(self, F, ph, n):
        """for every letter: (consonant start, vowel start or None, end) in seconds"""
        st, _ = self.path(F, ph); out = [[None, None, None] for _ in range(n)]
        for j, (p, _, k) in enumerate(ph):
            t = np.flatnonzero(st // self.S == j)
            if k < 0 or not len(t): continue
            a, b = t[0] * HOP, (t[-1] + 1) * HOP; o = out[k]
            if o[0] is None: o[0] = a
            if p[0] == 'V': o[1] = a
            o[2] = b
        return out
def guess(ph, spans, T):
    """state per frame from rough letter spans, to start the training"""
    S = Aligner.S; st = np.zeros(T, int); t = np.arange(T) * HOP; first = min(a for a, _ in spans)
    for j, (p, _, k) in enumerate(ph):
        if k >= 0:
            a, b = spans[k]; two = sum(q[2] == k for q in ph) == 2
            if two: a, b = (a, a + .45 * (b - a)) if p[0] != 'V' else (a + .45 * (b - a), b)
            m = (t >= a) & (t < b)
            for s in range(S): st[m & (t >= a + (b - a) * s / S)] = j * S + s
    last = max(i for i, q in enumerate(ph) if q[2] >= 0); st[t >= spans[-1][1]] = (last + 1) * S if last + 1 < len(ph) else last * S
    return st
