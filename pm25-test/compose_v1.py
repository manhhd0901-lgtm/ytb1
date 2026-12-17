# Nhạc nền 59 giây cho bản test PM2.5, viết bằng code (không dùng mẫu âm thanh có bản quyền).
# 100 BPM. Các đoạn khớp lời dẫn và hình:
#  A 0–12      tò mò, nhẹ: pad + marimba rải hợp âm, chuông lấp lánh ở 3.95 và 9.15
#  B 12–28.8   vui, nảy: trống nhẹ, bass pizz, giai điệu marimba
#  C 28.8–37.6 căng dần: synth nhịp 8, trống dồn, riser, trống cuộn → im lặng
#  D 37.6–52   cú đánh mạnh ở 37.6 (AQI 269), u tối, nửa nhịp; 12 nốt marimba khớp 12 khối
#  E 52–59     dịu, buồn nhẹ, tắt dần
# Chạy: python compose.py  → music.wav
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
DUR = 59.0
N = int(DUR * SR)
L = np.zeros(N); R = np.zeros(N)
RL = np.zeros(N); RR = np.zeros(N)            # bus gửi reverb
rng = np.random.default_rng(7)
BEAT = 0.6; BAR = 2.4; E8 = 0.3; S16 = 0.15

def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def tt(d): return np.arange(int(d * SR)) / SR

def put(sig, t0, gain=1.0, pan=0.0, rev=0.25):
    i = int(t0 * SR)
    if i >= N or i + len(sig) <= 0: return
    s = sig[: max(0, N - i)]
    gl, gr = gain * np.sqrt((1 - pan) / 2), gain * np.sqrt((1 + pan) / 2)
    L[i:i + len(s)] += s * gl; R[i:i + len(s)] += s * gr
    RL[i:i + len(s)] += s * gl * rev; RR[i:i + len(s)] += s * gr * rev

def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)

# ---------- nhạc cụ ----------
def marimba(m, d=0.9, bright=1.0):
    t = tt(d); f = hz(m)
    env = np.exp(-t * 6.5) * (1 - np.exp(-t * 600))
    s = np.sin(2*np.pi*f*t) + 0.28*bright*np.sin(2*np.pi*4*f*t)*np.exp(-t*24) + 0.08*bright*np.sin(2*np.pi*9.9*f*t)*np.exp(-t*45)
    return s * env

def glock(m, d=1.6):
    t = tt(d); f = hz(m)
    s = np.sin(2*np.pi*f*t)*np.exp(-t*3.2) + 0.4*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*7) + 0.2*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*12)
    return s * (1 - np.exp(-t * 900))

def pizz(m, d=0.45):
    t = tt(d); f = hz(m); s = np.zeros_like(t)
    for k in range(1, 9): s += np.sin(2*np.pi*k*f*t) * np.exp(-t*(5 + 3.5*k)) / k
    return np.tanh(1.4*s) * (1 - np.exp(-t*800)) * np.exp(-t*2)

def pad(ms, d, att=0.7, rel=1.2, cut=1800, dark=False):
    t = tt(d + rel); s = np.zeros_like(t)
    for m in ms:
        for det in (-0.12, 0.0, 0.11):
            f = hz(m + det) * (1 + 0.002*np.sin(2*np.pi*4.5*t))
            ph = 2*np.pi*f*t
            s += np.sin(ph) + 0.33*np.sin(3*ph)/3 + 0.2*np.sin(2*ph)/2   # gần tam giác, ấm
    env = np.minimum(1, t/att) * np.where(t > d, np.exp(-(t-d)*3/rel), 1)
    s = lp(s * env, cut * (0.6 if dark else 1))
    return s / (len(ms) * 3)

def bass(m, d):
    t = tt(d + 0.1); f = hz(m)
    s = np.sin(2*np.pi*f*t) + 0.3*np.sin(4*np.pi*f*t)
    env = (1 - np.exp(-t*300)) * np.where(t > d, np.exp(-(t-d)*40), np.exp(-t*0.8))
    return np.tanh(1.6*s) * env

def pulse(m, d=0.26, cut=1400):
    t = tt(d); f = hz(m)
    s = np.sign(np.sin(2*np.pi*f*t)) * 0.5 + 0.5*np.sign(np.sin(2*np.pi*f*1.004*t))
    return lp(s, cut) * np.exp(-t*6) * (1 - np.exp(-t*500))

def kick(d=0.5, low=45):
    t = tt(d); f = low + 95*np.exp(-t*32)
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t*7.5) * (1 - np.exp(-t*2000))

def snare(d=0.3):
    t = tt(d); n = bp(rng.standard_normal(len(t)), 1200, 6500)
    return 0.8*n*np.exp(-t*20) + 0.5*np.sin(2*np.pi*190*t)*np.exp(-t*28)

def clap(d=0.25):
    t = tt(d); n = bp(rng.standard_normal(len(t)), 900, 4000)
    env = np.exp(-t*25) * (1 + 0.6*((t % 0.011) < 0.004) * (t < 0.035))
    return n * env

def hat(d=0.06, open_=False):
    t = tt(0.35 if open_ else d); n = hp(rng.standard_normal(len(t)), 7500)
    return n * np.exp(-t*(9 if open_ else 70))

def shaker(d=0.1):
    t = tt(d); n = bp(rng.standard_normal(len(t)), 5000, 11000)
    return n * np.sin(np.pi*np.minimum(1, t/d))**2

def crash(d=2.5):
    t = tt(d); n = hp(rng.standard_normal(len(t)), 3500)
    return n * np.exp(-t*1.6) * (1 - np.exp(-t*800))

def riser(d):
    t = tt(d); u = t/d
    n = bp(rng.standard_normal(len(t)), 600, 9000) * u**2.2
    sweep = np.sin(2*np.pi*np.cumsum(220 + 900*u**2)/SR) * 0.25 * u**2
    return n*0.5 + sweep

def impact(d=3.0):
    t = tt(d)
    sub = np.sin(2*np.pi*np.cumsum(32 + 60*np.exp(-t*12))/SR) * np.exp(-t*1.6)
    return np.tanh(1.8*sub) + 0.35*crash(d)[:len(t)]

# ---------- hợp âm ----------
CH = {
 'C':  ([48,55,64,71], 36), 'Am': ([45,52,60,67], 33), 'F': ([41,48,57,64], 41), 'G': ([43,50,59,62], 43),
 'Dm': ([50,53,57,62], 38), 'E':  ([40,47,56,62], 40), 'Em': ([40,47,55,62], 40), 'Fm7': ([41,48,56,63], 41),
}
def arp_notes(name, octave_up=24):
    v = CH[name][0]; return [v[0]+octave_up, v[1]+octave_up, v[2]+12, v[3]+12]

# ===== A: 0–12, tò mò =====
progA = ['C','Am','F','G','C']
for b, ch in enumerate(progA):
    t0 = b*BAR
    put(pad(CH[ch][0], BAR, att=1.0 if b == 0 else 0.4), t0, 0.5, 0, 0.5)
    notes = arp_notes(ch)
    pat = [0,1,2,3,2,1,2,3]
    for i, k in enumerate(pat):
        put(marimba(notes[k], 0.8, 0.8), t0 + i*E8, 0.16 if b == 0 else 0.2, -0.35 + 0.1*k, 0.35)
    if b >= 2:   # sương lộ ra là bụi → shaker vào
        for i in range(16): put(shaker(), t0 + i*S16, 0.05 + 0.03*(i % 2 == 0), 0.4, 0.1)
    put(bass(CH[ch][1], BAR*0.9), t0, 0.22 if b >= 2 else 0.12, 0, 0.05)
for tsp, ms in ((3.95, [84, 88, 91]), (9.15, [91, 95, 98])):    # "không phải sương", "theo dõi một hạt"
    for j, m in enumerate(ms): put(glock(m), tsp + j*0.07, 0.17, 0.3 - 0.3*j, 0.6)
# fill vào đoạn B (đèn xanh 11.35)
for i, tf in enumerate(np.arange(11.4, 12.0, S16)): put(snare(0.15), tf, 0.08 + 0.05*i, 0.1, 0.2)

# ===== B: 12–28.8, vui nảy =====
progB = ['C','Am','F','G','C','Am','F']
mel = {   # (vị trí nốt 8, midi, độ dài nốt 8)
 'C':  [(0,76,1),(2,79,1),(3,81,1),(4,79,2),(6,76,2)],
 'Am': [(0,72,1),(1,76,1),(2,74,2),(4,72,1),(6,69,2)],
 'F':  [(0,69,1),(2,72,1),(3,77,1),(4,76,2),(6,72,2)],
 'G':  [(0,74,1),(2,71,1),(3,74,1),(4,79,3)],
}
for b, ch in enumerate(progB):
    t0 = 12.0 + b*BAR
    put(pad(CH[ch][0], BAR, att=0.3), t0, 0.32, 0, 0.45)
    root = CH[ch][1]
    for i, off in enumerate([0, 0, 7, 0, 12, 7, 0, 7]):         # bass pizz nảy nốt 8
        put(pizz(root + 12 + off if off != 12 else root + 24), t0 + i*E8, 0.26 if i % 2 == 0 else 0.18, -0.1, 0.12)
    for beat in range(4):
        tb = t0 + beat*BEAT
        if beat in (0, 2): put(kick(), tb, 0.8, 0, 0.0)
        if beat == 1 and b % 2 == 1: put(kick(), tb + E8, 0.35, 0, 0.0)
        if beat in (1, 3): put(clap(), tb, 0.45, 0.05, 0.3)
    for i in range(16): put(hat(), t0 + i*S16, 0.07 if i % 2 else 0.12, 0.35, 0.05)
    if b % 2 == 1 or b >= 4:   # giai điệu: câu hỏi – trả lời, nhỏ dưới lời đọc
        for pos, m, ln in mel[ch]: put(marimba(m, 0.5 + 0.25*ln, 1.0), t0 + pos*E8, 0.2, 0.25, 0.4)
    else:
        notes = arp_notes(ch)
        for i, k in enumerate([0,2,1,3,0,2,1,3]): put(marimba(notes[k], 0.6, 0.6), t0 + i*E8, 0.11, -0.4, 0.3)
for j, m in enumerate([72, 76, 79, 84]): put(marimba(m, 0.6), 12.2 + j*0.06, 0.15, 0.4, 0.4)   # khói phụt
for j, m in enumerate([79, 84, 88]): put(glock(m), 17.25 + j*0.08, 0.13, 0, 0.6)             # "PM2.5"

# ===== C: 28.8–37.6, căng dần =====
progC = ['Am','F','Dm']
for b, ch in enumerate(progC):
    t0 = 28.8 + b*BAR
    put(pad(CH[ch][0], BAR, att=0.25, dark=True), t0, 0.36, 0, 0.45)
    put(bass(CH[ch][1], BAR*0.95), t0, 0.3, 0, 0.05)
    v = CH[ch][0]
    for i in range(8):
        put(pulse(v[i % 2 * 2] + 24 + (12 if i % 4 == 3 else 0), 0.24, 1000 + 500*b), t0 + i*E8, 0.075 + 0.02*b, (-0.4, 0.4)[i % 2], 0.25)
    for beat in range(4):
        put(kick(), t0 + beat*BEAT, 0.42 + 0.06*b, 0, 0)
        if beat in (1, 3): put(snare(), t0 + beat*BEAT, 0.22 + 0.04*b, 0, 0.3)
    for i in range(8): put(hat(), t0 + i*E8 + S16, 0.1, 0.3, 0.05)
# 36.0–37.6: hợp âm E, riser, trống cuộn dồn, rồi im 0.12 s
put(pad(CH['E'][0], 1.45, att=0.2, dark=True), 36.0, 0.38, 0, 0.4)
put(bass(40, 1.45), 36.0, 0.3)
put(riser(1.48), 36.0, 0.22, 0, 0.35)
tr = 36.0; step = 0.15
while tr < 37.44:
    put(snare(0.12), tr, 0.1 + 0.22*((tr - 36.0)/1.44)**1.5, 0, 0.2)
    tr += step; step = max(0.05, step*0.9)

# ===== D: 37.6–52, cú đánh + u tối =====
put(impact(), 37.6, 0.38, 0, 0.5)
put(crash(3.0), 37.6, 0.14, -0.2, 0.6)
progD = ['Am','F','C','E','Am']
bell = {0: [(0,76),(3,72),(5,71)], 1:[(0,72),(3,69)], 2:[(0,67),(2,72),(5,76)], 3:[(0,71),(3,68)], 4:[]}
for b, ch in enumerate(progD):
    t0 = 37.6 + b*BAR
    put(pad(CH[ch][0], BAR, att=0.4 if b else 0.05, dark=True, cut=1300), t0, 0.42, 0, 0.55)
    put(bass(CH[ch][1] - 12 if CH[ch][1] > 36 else CH[ch][1], BAR*0.95), t0, 0.34, 0, 0.05)
    put(kick(0.7, 38), t0, 0.5, 0, 0)
    put(snare(0.4), t0 + 2*BEAT, 0.24, 0, 0.55)
    if b in (1, 3): put(kick(0.5, 40), t0 + 3*BEAT + E8, 0.3)
    for i in range(4): put(hat(open_=True), t0 + i*BEAT + E8, 0.05, 0.4, 0.2)
    for pos, m in bell[b]: put(glock(m, 2.0), t0 + pos*E8, 0.12, -0.3, 0.7)
# 176 (≈42.4) và 15 (≈47.6): hai tiếng chuông trầm / sáng
put(glock(57, 2.5), 42.45, 0.16, 0.3, 0.6); put(glock(84, 2.0), 47.65, 0.14, -0.3, 0.6)
# 12 nốt marimba đi lên khớp 12 khối xanh (S(49.1,50.6))
def ss_inv(y):
    lo, hi = 0.0, 1.0
    for _ in range(40):
        mid = (lo + hi)/2
        if mid*mid*(3 - 2*mid) < y: lo = mid
        else: hi = mid
    return lo
scale12 = [57,60,64,65,67,69,72,74,76,77,79,81]
for k in range(1, 13):
    tk = 49.1 + 1.5*ss_inv(k/12)
    put(marimba(scale12[k-1], 0.5, 1.1), tk, 0.2, -0.5 + k/12, 0.35)
put(glock(88, 2.0), 50.65, 0.14, 0, 0.7)

# ===== E: 52–59, dịu lại =====
progE = ['F','G','Am']
lull = {'F':[(0,69),(2,72),(4,76),(6,74)], 'G':[(0,71),(2,74),(4,79),(6,74)], 'Am':[(0,72),(2,76),(4,81)]}
for b, ch in enumerate(progE):
    t0 = 52.0 + b*BAR
    put(pad(CH[ch][0], BAR if b < 2 else 4.5, att=0.6, cut=1500, rel=2.0), t0, 0.36, 0, 0.6)
    put(bass(CH[ch][1], BAR*0.9 if b < 2 else 4.0), t0, 0.18, 0, 0.05)
    for pos, m in lull[ch]: put(marimba(m, 1.0, 0.7), t0 + pos*E8, 0.14, 0.2, 0.55)
    if b < 2:
        for i in range(8): put(shaker(0.08), t0 + i*E8, 0.03, 0.3, 0.1)

# ---------- reverb (IR tổng hợp, stereo) ----------
def ir(d=2.4, seed=1):
    t = tt(d); g = np.random.default_rng(seed).standard_normal(len(t))
    return lp(g * np.exp(-t*2.8) * (1 - np.exp(-t*60)), 6000) * 0.08
wetL = fftconvolve(RL, ir(seed=1))[:N]; wetR = fftconvolve(RR, ir(seed=2))[:N]
L += wetL; R += wetR
# fade cuối
fade = np.ones(N); i0 = int(57.4*SR); fade[i0:] = np.cos(np.linspace(0, np.pi/2, N - i0))**2
L *= fade; R *= fade
# chuẩn hoá nhẹ + bộ nén mềm
L, R = hp(L, 30), hp(R, 30)
peak = max(np.abs(L).max(), np.abs(R).max()); L, R = L/peak*0.9, R/peak*0.9
L, R = np.tanh(1.3*L)/np.tanh(1.3), np.tanh(1.3*R)/np.tanh(1.3)
out = (np.stack([L, R], 1) * 32000).astype('<i2')
import wave
with wave.open('music.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print('music.wav', DUR, 's')
