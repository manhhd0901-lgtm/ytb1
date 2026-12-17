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
DUR = 46.0
N = int(DUR * SR)
L = np.zeros(N); R = np.zeros(N)
RL = np.zeros(N); RR = np.zeros(N)            # bus gửi reverb
rng = np.random.default_rng(7)
BEAT = 0.6; BAR = 2.4; E8 = 0.3; S16 = 0.15

def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def tt(d): return np.arange(int(d * SR)) / SR

OFF = 0.0   # dời cả đoạn theo giọng đọc mới
def put(sig, t0, gain=1.0, pan=0.0, rev=0.25):
    i = int((t0 + OFF) * SR)
    if i < 0: sig = sig[-i:]; i = 0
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

# ===== PHẦN 2 (46 s) =====
OFF = -0.6
# A 0–8      căng: pulse tối, riser → cú đánh ở 4.9 (348)
# B 8–16.6   nhịp hành động: mỗi biện pháp một tiếng chuông
# C 16.6–20.3 câu hỏi: pizz thưa, dừng trên G
# D 20.3–26.2 ngày nắng: marimba sáng, nốt đi lên theo bọt khí
# E 26.2–35.3 đêm lạnh: pad lạnh, chuông thưa; 34.0 "nghịch nhiệt"
# F 35.3–40  nắp vung đậy xuống: drone trầm, tiếng "cạch" 37.0
# G 40–45    coda u tối, tắt dần
for b, ch in enumerate(['Am','F','Dm']):
    t0 = b*BAR
    put(pad(CH[ch][0], BAR, att=0.6 if b == 0 else 0.3, dark=True), t0, 0.4, 0, 0.5)
    put(bass(CH[ch][1], BAR*0.95), t0, 0.22, 0, 0.05)
    v = CH[ch][0]
    for i in range(8): put(pulse(v[[[0,2,0,2,0,2,0,3],[0,0,2,0,3,0,2,1],[0,2,1,2,0,3,1,2]][b][i]] + 24, 0.24, 900 + 300*b), t0 + i*E8, 0.06 + 0.02*b, (-0.4, 0.4)[i % 2], 0.25)
    if b >= 1:
        for beat in range(4): put(kick(), t0 + beat*BEAT, 0.35 + 0.1*b, 0, 0)
put(pad(CH['E'][0], 1.6, att=0.2, dark=True), 3.3, 0.38, 0, 0.4); put(bass(40, 1.6), 3.3, 0.28)
put(riser(1.55), 3.35, 0.22, 0, 0.35)
tr = 4.0; step = 0.15
while tr < 4.86:
    put(snare(0.12), tr, 0.1 + 0.2*((tr - 4.0)/0.86)**1.5, 0, 0.2); tr += step; step = max(0.05, step*0.88)
put(impact(), 4.9, 0.38, 0, 0.5); put(crash(3.0), 4.9, 0.14, -0.2, 0.6)
for b, ch in enumerate(['Am','F']):
    t0 = 4.9 + b*1.55
    put(pad(CH[ch][0], 1.55, att=0.05 if b == 0 else 0.3, dark=True, cut=1300), t0, 0.42, 0, 0.55)
    put(bass(CH[ch][1] - 12 if CH[ch][1] > 36 else CH[ch][1], 1.5), t0, 0.32, 0, 0.05)
put(glock(57, 2.5), 6.4, 0.15, 0.3, 0.6)   # "nâu đỏ / nguy hại"
for i, tf in enumerate(np.arange(7.4, 8.0, S16)): put(snare(0.15), tf, 0.07 + 0.04*i, 0.1, 0.2)
# B: 8.0–16.6, nhịp hành động Dm–F–C–G
progB = ['Dm','F','C','G']
for b in range(4):
    ch = progB[b % 4]; t0 = 8.0 + b*BAR
    put(pad(CH[ch][0], BAR, att=0.25), t0, 0.3, 0, 0.45)
    root = CH[ch][1]
    BL = [[0,0,7,0,12,7,0,7],[0,7,0,10,12,0,7,5],[0,0,12,0,7,0,12,7],[0,12,7,12,0,7,3,5]][b]
    for i, off in enumerate(BL):
        put(pizz(root + 12 + off), t0 + i*E8, 0.24 if i % 2 == 0 else 0.16, -0.1, 0.12)
    for kb in [[0,2],[0,2,2.5],[0,1.5,2],[0,2,3.5]][b]: put(kick(), t0 + kb*BEAT, 0.75, 0, 0.0)
    for beat in (1, 3): put(clap(), t0 + beat*BEAT, 0.4, 0.05, 0.3)
    hpat = [1]*16 if b % 2 == 0 else [1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,1]
    for i in range(16):
        if hpat[i]: put(hat(), t0 + i*S16, 0.07 if i % 2 else 0.11, 0.35, 0.05)
    if b == 3:
        for i in range(4): put(snare(0.14), t0 + 3*BEAT + i*S16, 0.08 + 0.05*i, 0, 0.2)
    notes = arp_notes(ch)
    pat = [[0,2,1,3,0,2,1,3],[3,2,1,0,1,2,3,2],[0,1,3,2,0,3,2,1],[1,3,2,3,0,3,2,1]][b]
    for i, k in enumerate(pat): put(marimba(notes[k] + (12 if b == 2 and i % 4 == 3 else 0), 0.6, 0.6), t0 + i*E8, 0.1, -0.4, 0.3)
put(pad(CH['G'][0], 0.8, att=0.2), 15.8, 0.25, 0, 0.5)
OFF = 0.0
for j, (tp, m) in enumerate([(9.8,79),(10.8,83),(12.0,84),(12.6,86),(13.8,88),(15.0,91)]):
    for k, dm in enumerate((0, 4, 7)): put(glock(m + dm - 12 if dm else m), tp + k*0.06, 0.12, -0.3 + 0.12*j, 0.6)
OFF = 0.85
# C: 16.6–20.3, câu hỏi
for b, ch in enumerate(['Am','F']):
    t0 = 16.6 + b*1.85
    put(pad(CH[ch][0], 1.85, att=0.3, cut=1500), t0, 0.3, 0, 0.5)
for tp, m in [(16.9,72),(17.3,74),(17.7,76),(18.1,77),(18.5,79)]: put(pizz(m, 0.4), tp, 0.3, 0.2, 0.3)   # lật lịch
put(pad(CH['G'][0], 1.4, att=0.2, cut=1400), 19.0, 0.32, 0, 0.5); put(marimba(83, 1.0), 19.2, 0.18, 0.3, 0.6); put(marimba(86, 1.2), 19.5, 0.16, -0.3, 0.6)
# D: 20.3–26.2, ngày nắng
for b, ch in enumerate(['C','F','G']):
    t0 = 20.3 + b*BAR
    put(pad(CH[ch][0], BAR, att=0.4), t0, 0.32, 0, 0.5)
    put(bass(CH[ch][1], BAR*0.9), t0, 0.18, 0, 0.05)
    notes = arp_notes(ch)
    for i, k in enumerate([[0,1,2,3,2,1,2,3],[0,2,1,3,2,1,3,2],[3,2,1,0,1,2,3,2]][b]): put(marimba(notes[k], 0.8, 0.9), t0 + i*E8, 0.17, -0.35 + 0.1*k, 0.35)
    for i in range(16):
        if b != 1 or i % 4 != 3: put(shaker(), t0 + i*S16, 0.04 + 0.02*(i % 2 == 0), 0.4, 0.1)
for k, m in enumerate([72, 76, 79, 84, 88, 91]): put(glock(m, 1.2), 22.7 + k*0.28, 0.1, -0.5 + k*0.2, 0.6)   # bọt khí bay lên
put(pad(CH['C'][0], 1.2, att=0.2), 25.0, 0.2, 0, 0.6)
# E: 26.2–35.3, đêm lạnh
for b, ch in enumerate(['Am','Em','F','Em']):
    t0 = 26.2 + b*2.275
    put(pad(CH[ch][0], 2.275, att=0.8, cut=1100, rel=1.8, dark=True), t0, 0.42, 0, 0.7)
    if b >= 1: put(bass(CH[ch][1] - 12 if CH[ch][1] > 36 else CH[ch][1], 2.2), t0, 0.22, 0, 0.05)
rs = np.random.default_rng(3)
for k in range(10): put(glock(int(rs.choice([76, 79, 83, 84, 88])), 2.0), 26.6 + k*0.75 + rs.random()*0.2, 0.06, rs.uniform(-.7, .7), 0.85)
for i in range(8): put(kick(0.6, 40), 30.2 + i*BEAT*2, 0.22, 0, 0)            # nhịp tim chậm khi lớp lạnh hình thành
put(riser(1.2), 32.8, 0.15, 0, 0.4)
put(impact(2.5), 34.0, 0.3, 0, 0.6)
for k, m in enumerate([57, 64, 69, 72]): put(glock(m, 2.4), 34.0 + k*0.05, 0.12, -0.3 + 0.2*k, 0.6)
# F: 35.3–40, nắp vung
put(pad(CH['Dm'][0], 4.7, att=0.6, cut=900, dark=True), 35.3, 0.42, 0, 0.6)
put(bass(26, 4.6), 35.3, 0.3, 0, 0.05)
for i in range(16): put(pulse(57 if i % 4 else 62, 0.2, 800), 35.3 + i*E8, 0.05, (-0.3, 0.3)[i % 2], 0.25)
put(kick(0.8, 36), 37.0, 0.75, 0, 0.2); put(crash(1.5), 37.0, 0.08, 0, 0.5); put(glock(50, 2.5), 37.0, 0.14, 0, 0.6)   # "cạch" nắp đậy
put(glock(81, 2.0), 38.3, 0.1, 0.4, 0.7)
# G: 40–45, coda
for b, ch in enumerate(['Am','F']):
    t0 = 40.0 + b*BAR
    put(pad(CH[ch][0], BAR if b == 0 else 3.0, att=0.3, dark=True, cut=1200, rel=1.5), t0, 0.4, 0, 0.6)
    put(bass(CH[ch][1] - 12 if CH[ch][1] > 36 else CH[ch][1], BAR*0.9), t0, 0.3, 0, 0.05)
    put(kick(0.7, 38), t0, 0.45, 0, 0); put(snare(0.4), t0 + 2*BEAT, 0.2, 0, 0.55)
    for i in range(4): put(hat(open_=True), t0 + i*BEAT + E8, 0.04, 0.4, 0.2)
for tp, m in [(40.3,76),(41.3,72),(42.6,69)]: put(glock(m, 2.0), tp, 0.12, -0.2, 0.7)
# ---------- reverb (IR tổng hợp, stereo) ----------
def ir(d=2.4, seed=1):
    t = tt(d); g = np.random.default_rng(seed).standard_normal(len(t))
    return lp(g * np.exp(-t*2.8) * (1 - np.exp(-t*60)), 6000) * 0.08
wetL = fftconvolve(RL, ir(seed=1))[:N]; wetR = fftconvolve(RR, ir(seed=2))[:N]
L += wetL; R += wetR
# fade cuối
fade = np.ones(N); i0 = int(44.3*SR); fade[i0:] = np.cos(np.linspace(0, np.pi/2, N - i0))**2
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
