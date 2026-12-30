"""How clear is the Amharic? A speech model writes down what it hears and the text is compared with the lyrics (0 to 100)."""
import gc, unicodedata, numpy as np
SAME = str.maketrans('ሐሑሒሓሔሕሖኀኁኂኃኄኅኆሠሡሢሣሤሥሦዐዑዒዓዔዕዖጸጹጺጻጼጽጾ', 'ሀሁሂሃሄህሆሀሁሂሃሄህሆሰሱሲሳሴስሶአኡኢኣኤእኦፀፁፂፃፄፅፆ')
def fidel(t): return ''.join(c for c in unicodedata.normalize('NFC', t).translate(SAME).replace('ሃ', 'ሀ').replace('ኣ', 'አ') if '\u1200' <= c <= '\u135a')
def rows(t): return ''.join(chr(ord(c) & ~7) for c in t)
def dist(a, b):
    p = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        q = [i]
        for j, y in enumerate(b, 1): q.append(min(p[j] + 1, q[-1] + 1, p[j - 1] + (x != y)))
        p = q
    return p[-1]
def clarity(heard, want):
    h, w = fidel(heard), fidel(want); n = max(len(h), len(w), 1)
    return round(100 * (.6 * (1 - dist(h, w) / n) + .4 * (1 - dist(rows(h), rows(w)) / n)), 1)
class Ear:
    def __init__(self):
        import torch
        from transformers import AutoProcessor, AutoModelForCTC, Wav2Vec2ForCTC
        self.t = torch; self.dev = 'cuda' if torch.cuda.is_available() else 'cpu'
        try:
            n = 'boazsew/Ethio-ASR-mms-1b-uf'; self.m, self.p = AutoModelForCTC.from_pretrained(n, use_safetensors=True), AutoProcessor.from_pretrained(n)
        except Exception:
            n = 'facebook/mms-1b-all'; self.p = AutoProcessor.from_pretrained(n, target_lang='amh'); self.m = Wav2Vec2ForCTC.from_pretrained(n, target_lang='amh', ignore_mismatched_sizes=True)
        self.m = self.m.to(self.dev).eval(); v = self.p.tokenizer.get_vocab(); size = self.m.config.vocab_size; blank = self.m.config.pad_token_id; blank = self.p.tokenizer.pad_token_id if blank is None else blank
        self.off = torch.ones(size, dtype=torch.bool)      # the language is known, so only Ethiopic letters, the space and the blank may be heard
        for w, i in v.items():
            if i < size and (w in ('|', ' ', '\u2581') or i == blank or (w.strip('\u2581') and all('\u1200' <= c <= '\u135a' for c in w.strip('\u2581')))): self.off[i] = False
        print('ear letters', int((~self.off).sum()), 'blank', blank, repr(self.p.tokenizer.convert_ids_to_tokens(int(blank))), flush=True)
    def hear(self, x):
        x = np.asarray(x, np.float32)
        if len(x) < 6000 or np.abs(x).max() < 1e-3: return ''
        k = {a: b.to(self.dev) for a, b in self.p(x / np.abs(x).max() * .5, sampling_rate=16000, return_tensors='pt').items()}
        with self.t.no_grad(): return self.p.decode(self.m(**k).logits.masked_fill(self.off.to(self.dev), -1e4).argmax(-1)[0])
    def lines(self, x, times): return [self.hear(x[int(max(a - .1, 0) * 16000):int((b + .1) * 16000)]) for a, b, _ in times]
    def score(self, x, times):
        h = self.lines(x, times); return round(float(np.mean([clarity(a, w) for a, (_, _, w) in zip(h, times)])), 1), h
    def close(self): del self.m; gc.collect(); self.t.cuda.empty_cache()
