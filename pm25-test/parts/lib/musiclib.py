# Thư viện nhạc dùng chung cho các phần (nhạc cụ tổng hợp + các kiểu đoạn nhạc)
import sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 60.0
N = int(DUR * SR)
L = np.zeros(N); R = np.zeros(N)
RL = np.zeros(N); RR = np.zeros(N)            # bus gửi reverb
rng = np.random.default_rng(7)
BEAT = 0.6; BAR = 2.4; E8 = 0.3; S16 = 0.15

def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def tt(d): return np.arange(int(d * SR)) / SR

def put(sig, t0, gain=1.0, pan=0.0, rev=0.25):
    i = int(t0 * SR)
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


# ---------- biến tấu: mỗi ô nhịp một kiểu khác nhau để nhạc không lặp ----------
SCALE = [0, 2, 4, 5, 7, 9, 11]                    # Đô trưởng / La thứ
def snap(m):
    o, pc = divmod(m, 12)
    return o*12 + min(SCALE, key=lambda x: abs(x - pc))
RHY = [[0,2,3,4,6], [0,1,2,4,5,6], [0,3,4,6,7], [0,2,4,5,6], [1,2,3,5,6], [0,2,3,5,7], [0,1,3,4,6,7], [0,4,6]]
ARP = [[0,1,2,3,2,1,2,3],[0,2,1,3,2,1,3,2],[3,2,1,0,1,2,3,2],[0,1,3,2,0,3,2,1],[0,2,3,2,1,2,0,3],[1,3,2,3,0,3,2,1]]
def motif(ch, rs, lo=69, hi=88):
    """giai điệu 1 ô nhịp: nốt hợp âm ở phách mạnh, nốt lướt ở phách yếu, đi theo bước liền bậc"""
    tones = sorted({(n % 12) for n in CH[ch][0]})
    pool = [m for m in range(lo, hi+1) if m % 12 in tones]
    cur = int(rs.choice(pool)); out = []
    for i, pos in enumerate(RHY[rs.integers(len(RHY))]):
        if i:
            step = int(rs.choice([-4,-3,-2,-1,1,2,3,4,5,7]))
            cur = max(lo, min(hi, cur + step))
            cur = snap(cur) if pos % 2 else min(pool, key=lambda x: abs(x - cur))
        out.append((pos, cur))
    return out
def lead(t0, notes, ins, g, pan, rev=0.4):
    for pos, m in notes:
        if ins == 'marimba': put(marimba(m, 0.7, 1.0), t0 + pos*E8, 0.16*g, pan, rev)
        elif ins == 'glock': put(glock(m + 12, 1.2), t0 + pos*E8, 0.07*g, pan, rev + 0.2)
        else: put(pizz(m, 0.4), t0 + pos*E8, 0.2*g, pan, rev*0.6)

# ---------- các kiểu đoạn nhạc (t0 = giây bắt đầu) ----------
def curious(t0, prog, g=1.0, shaker_on=False):
    rs = np.random.default_rng(int(t0*97) + 11)
    for b, ch in enumerate(prog):
        tb = t0 + b*BAR
        put(pad(CH[ch][0], BAR, att=0.4), tb, 0.45*g, 0, 0.5)
        notes = arp_notes(ch, 24 if b % 3 else 12)
        pat = ARP[rs.integers(len(ARP))]
        skip = rs.integers(8) if b % 2 else -1             # thỉnh thoảng bỏ 1 nốt cho thở
        for i, k in enumerate(pat):
            if i != skip: put(marimba(notes[k], 0.8, 0.8), tb + i*E8, 0.16*g, -0.35 + 0.1*k, 0.35)
        if b % 2 == 1 or rs.random() < 0.3: lead(tb, motif(ch, rs, 76, 93), ['glock','pizz'][b % 2], g, 0.35)
        put(bass(CH[ch][1], BAR*0.45), tb, 0.18*g, 0, 0.05)
        put(bass(CH[ch][1] + (7 if b % 2 else 12), BAR*0.4), tb + BAR*0.5 + (E8 if rs.random() < .4 else 0), 0.14*g, 0, 0.05)
        if shaker_on:
            acc = [0, 3, 6] if b % 2 else [0, 2, 4, 6]
            for i in range(16): put(shaker(), tb + i*S16, (0.035 + 0.025*((i//2) in acc and i % 2 == 0))*g, 0.4, 0.1)
def groove(t0, prog, g=1.0, melody=True):
    rs = np.random.default_rng(int(t0*131) + 5)
    ins_cycle = ['marimba', 'pizz', 'marimba', 'glock']
    for b, ch in enumerate(prog):
        tb = t0 + b*BAR
        last = b == len(prog) - 1
        put(pad(CH[ch][0], BAR, att=0.3), tb, 0.3*g, 0, 0.45)
        root = CH[ch][1]
        bl = [[0,0,7,0,12,7,0,7],[0,7,0,10,12,0,7,5],[0,0,12,0,7,0,12,7],[0,12,7,12,0,7,3,5]][(b + rs.integers(2)) % 4]
        for i, off in enumerate(bl):
            if rs.random() < 0.1 and i % 2: continue
            put(pizz(root + 12 + off), tb + i*E8, (0.22 if i % 2 == 0 else 0.15)*g, -0.1, 0.12)
        kpat = [[0, 2], [0, 2, 2.5], [0, 1.5, 2], [0, 2, 3.5]][rs.integers(4)]
        for kb in kpat: put(kick(), tb + kb*BEAT, 0.72*g, 0, 0.0)
        for beat in (1, 3): put(clap(), tb + beat*BEAT, 0.4*g, 0.05, 0.3)
        if (b % 4 == 3) or last:                          # fill trống cuối mỗi câu 4 ô nhịp
            for i in range(4): put(snare(0.14), tb + 3*BEAT + i*S16, (0.08 + 0.05*i)*g, 0, 0.2)
        hp_ = [1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,1] if b % 2 else [1]*16
        for i in range(16):
            if hp_[i]: put(hat(), tb + i*S16, (0.07 if i % 2 else 0.11)*g, 0.35, 0.05)
        if b % 4 == 0 and b: put(hat(open_=True), tb - E8, 0.06*g, 0.4, 0.2)
        if melody:
            lead(tb, motif(ch, rs), ins_cycle[(b + int(t0)) % 4], g, 0.25)
        else:
            notes = arp_notes(ch)
            for i, k in enumerate(ARP[rs.integers(len(ARP))]): put(marimba(notes[k], 0.6, 0.6), tb + i*E8, 0.1*g, -0.4, 0.3)
def tense(t0, prog, g=1.0, drums=True):
    rs = np.random.default_rng(int(t0*53) + 3)
    for b, ch in enumerate(prog):
        tb = t0 + b*BAR
        put(pad(CH[ch][0], BAR, att=0.3, dark=True), tb, 0.38*g, 0, 0.45)
        put(bass(CH[ch][1], BAR*0.95), tb, 0.26*g, 0, 0.05)
        v = CH[ch][0]
        pat = [[0,2,0,2,0,2,0,3],[0,0,2,0,3,0,2,1],[0,2,1,2,0,3,1,2]][rs.integers(3)]
        for i in range(8): put(pulse(v[pat[i]] + 24 + (12 if i == 7 - b % 3 else 0), 0.24, 1000 + 300*b), tb + i*E8, (0.07 + 0.01*b)*g, (-0.4, 0.4)[i % 2], 0.25)
        if b % 2: put(glock(int(rs.choice([v[1], v[2], v[3]])) + 24, 1.4), tb + BEAT*rs.integers(1, 4), 0.05*g, rs.uniform(-.6, .6), 0.8)
        if drums:
            for beat in range(4):
                put(kick(), tb + beat*BEAT, 0.4*g, 0, 0)
                if beat in (1, 3): put(snare(), tb + beat*BEAT, 0.2*g, 0, 0.3)
            if b % 2: put(kick(), tb + 3.5*BEAT, 0.25*g, 0, 0)
def dark(t0, prog, g=1.0):
    rs = np.random.default_rng(int(t0*71) + 9)
    for b, ch in enumerate(prog):
        tb = t0 + b*BAR
        put(pad(CH[ch][0], BAR, att=0.4, dark=True, cut=1300), tb, 0.42*g, 0, 0.55)
        put(bass(CH[ch][1] - 12 if CH[ch][1] > 36 else CH[ch][1], BAR*0.95), tb, 0.32*g, 0, 0.05)
        put(kick(0.7, 38), tb, 0.48*g, 0, 0)
        if b % 2: put(kick(0.5, 40), tb + 2.5*BEAT, 0.3*g, 0, 0)
        put(snare(0.4), tb + 2*BEAT, 0.22*g, 0, 0.55)
        for i in range(4):
            if rs.random() < 0.8: put(hat(open_=True), tb + i*BEAT + E8, 0.045*g, 0.4, 0.2)
        if b % 2 == 1: put(pizz(CH[ch][0][2] + 12, 0.6), tb + BEAT*rs.integers(1, 4), 0.12*g, -0.3, 0.6)
def ambient(t0, prog, g=1.0, bar=BAR*1.5, bells=True, seed=3):
    rs = np.random.default_rng(seed)
    for b, ch in enumerate(prog):
        tb = t0 + b*bar
        put(pad(CH[ch][0], bar, att=0.8, cut=1300, rel=1.8), tb, 0.42*g, 0, 0.7)
        put(bass(CH[ch][1], bar*0.95), tb, 0.16*g, 0, 0.05)
        if bells:
            for k in range(2): put(glock(int(rs.choice([76,79,83,84,88])), 2.0), tb + k*bar/2 + rs.random()*0.3, 0.06*g, rs.uniform(-.7,.7), 0.85)
def soft(t0, prog, g=1.0):
    rs = np.random.default_rng(int(t0*61) + 2)
    for b, ch in enumerate(prog):
        tb = t0 + b*BAR
        put(pad(CH[ch][0], BAR, att=0.6, cut=1500, rel=2.0), tb, 0.36*g, 0, 0.6)
        put(bass(CH[ch][1], BAR*0.9), tb, 0.17*g, 0, 0.05)
        notes = motif(ch, rs, 67, 84)
        lead(tb, notes[:4] if b % 2 else notes, 'marimba' if b % 3 != 2 else 'glock', g*0.85, 0.2, 0.55)
def ping(tp, notes=(84, 88, 91), g=0.15):
    for j, m in enumerate(notes): put(glock(m), tp + j*0.07, g, 0.3 - 0.3*j, 0.6)
def hit(tp, g=0.32):
    put(impact(), tp, g, 0, 0.5); put(crash(3.0), tp, 0.12, -0.2, 0.6)
def roll(t1, d=1.4, g=1.0):
    put(riser(d), t1 - d, 0.2*g, 0, 0.35); tr = t1 - d; step = 0.15
    while tr < t1 - 0.12:
        put(snare(0.12), tr, (0.08 + 0.2*max(0.0, (tr - t1 + d)/d)**1.5)*g, 0, 0.2); tr += step; step = max(0.05, step*0.9)
def finish(fade_from):
    global L, R
    def ir(d=2.4, seed=1):
        t = tt(d); gg = np.random.default_rng(seed).standard_normal(len(t))
        return lp(gg * np.exp(-t*2.8) * (1 - np.exp(-t*60)), 6000) * 0.08
    L = L + fftconvolve(RL, ir(seed=1))[:N]; R = R + fftconvolve(RR, ir(seed=2))[:N]
    fade = np.ones(N); i0 = int(fade_from*SR); fade[i0:] = np.cos(np.linspace(0, np.pi/2, N - i0))**2
    L, R = hp(L*fade, 30), hp(R*fade, 30)
    peak = max(np.abs(L).max(), np.abs(R).max()); L, R = L/peak*0.9, R/peak*0.9
    L, R = np.tanh(1.3*L)/np.tanh(1.3), np.tanh(1.3*R)/np.tanh(1.3)
    out = (np.stack([L, R], 1) * 32000).astype('<i2')
    import wave
    with wave.open('music.wav', 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
    print('music.wav', DUR, 's')
