#!/usr/bin/env python3
"""Real word timings for a romanized (Hinglish) script, by CTC forced alignment on the voice audio.
usage: python3 walign.py voice.wav words.json out.json
words.json: list of script words in spoken order. out.json: [[start, end], ...] one per word (seconds).
Model: MMS 300m forced aligner (romanized character vocab). Viterbi in numpy (no torchaudio)."""
import sys, json, re, numpy as np, torch, librosa
from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor
MID = 'MahmoudAshraf/mms-300m-1130-forced-aligner'
_M = {}
def model():
    if not _M:
        _M['p'] = Wav2Vec2Processor.from_pretrained(MID); _M['m'] = Wav2Vec2ForCTC.from_pretrained(MID).eval()
    return _M['p'], _M['m']

NUM = {'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine'}
def norm(w):
    w = w.lower().replace('₹', 'rupees ').replace('%', ' percent')
    w = ''.join(NUM.get(c, c) for c in w)
    return re.sub(r'[^a-z]', '', w)

def logprobs(wav):
    p, m = model(); y, _ = librosa.load(wav, sr=16000, mono=True)
    out, hop, win = [], 16000 * 20, 16000 * 30   # 30 s windows, 20 s step, keep middle
    starts = list(range(0, max(1, len(y) - win + hop), hop)) or [0]
    frames = []
    with torch.inference_mode():
        for i, s in enumerate(starts):
            seg = y[s:s + win]
            lp = torch.log_softmax(m(torch.tensor(seg)[None]).logits[0], -1).numpy()
            fps = lp.shape[0] / (len(seg) / 16000)
            a = 0 if i == 0 else int(5 * fps); b = lp.shape[0] if s + win >= len(y) else int(25 * fps)
            frames.append((s / 16000 + a / fps, lp[a:b], fps))
    lp = np.concatenate([f[1] for f in frames]); fps = frames[0][2]
    return lp, 1 / fps

def align(wav, words):
    p, m = model(); vocab = p.tokenizer.get_vocab(); blank = vocab.get('<blank>', vocab.get('<pad>', 0))
    lp, dt = logprobs(wav)
    toks, wid = [], []
    for i, w in enumerate(words):
        for c in norm(w):
            if c in vocab: toks.append(vocab[c]); wid.append(i)
    T, L = lp.shape[0], len(toks); S = 2 * L + 1
    lab = np.full(S, blank); lab[1::2] = toks
    NEG = -1e30; dp = np.full(S, NEG); dp[0] = lp[0, blank]; dp[1] = lp[0, lab[1]]
    bp = np.zeros((T, S), np.int8)
    skip = np.zeros(S, bool); skip[3::2] = lab[3::2] != lab[1:-2:2]
    for t in range(1, T):
        a = dp; b = np.concatenate([[NEG], dp[:-1]]); c = np.concatenate([[NEG, NEG], dp[:-2]]); c = np.where(skip, c, NEG)
        st = np.stack([a, b, c]); k = st.argmax(0); dp = st[k, np.arange(S)] + lp[t, lab]; bp[t] = k
    s = S - 1 if dp[S - 1] > dp[S - 2] else S - 2; path = np.zeros(T, int)
    for t in range(T - 1, -1, -1): path[t] = s; s -= int(bp[t, s])
    st, en = [None] * len(words), [None] * len(words)
    for t, s in enumerate(path):
        if s % 2: w = wid[s // 2]; st[w] = t * dt if st[w] is None else st[w]; en[w] = (t + 1) * dt
    for i in range(len(words)):   # words with no alignable chars: borrow neighbours
        if st[i] is None:
            st[i] = en[i - 1] if i and en[i - 1] is not None else 0.0; en[i] = st[i]
    return [[round(a, 3), round(b, 3)] for a, b in zip(st, en)]

if __name__ == '__main__':
    W = json.load(open(sys.argv[2])); json.dump(align(sys.argv[1], W), open(sys.argv[3], 'w'))
