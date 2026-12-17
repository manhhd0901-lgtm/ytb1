# Nhạc nền phần 1 (59 s) — bản 2: dùng parts/lib/musiclib.py để mỗi ô nhịp biến tấu, bớt lặp.
#  A 0–12 tò mò · B 12–28.8 vui nảy · C 28.8–37.6 căng dần · D 37.6–52 cú đánh + u tối · E 52–59 dịu lại
import sys; sys.argv[1:] = ['59.0']; exec(open('parts/lib/musiclib.py').read())
# ===== A =====
curious(0, ['C','Am','F','G','C'], shaker_on=True)
for tsp, ms in ((3.95, [84, 88, 91]), (9.15, [91, 95, 98])): ping(tsp, ms, 0.17)
for i, tf in enumerate(np.arange(11.4, 12.0, S16)): put(snare(0.15), tf, 0.08 + 0.05*i, 0.1, 0.2)
# ===== B =====
groove(12.0, ['C','Am','F','G','C','Am','F'])
for j, m in enumerate([72, 76, 79, 84]): put(marimba(m, 0.6), 12.2 + j*0.06, 0.15, 0.4, 0.4)
ping(17.25, (79, 84, 88), 0.13)
# ===== C =====
tense(28.8, ['Am','F','Dm'], g=1.1)
put(pad(CH['E'][0], 1.45, att=0.2, dark=True), 36.0, 0.38, 0, 0.4)
put(bass(40, 1.45), 36.0, 0.3)
roll(37.5, 1.5)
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

# ===== E =====
soft(52.0, ['F','G','Am'])
put(pad(CH['Am'][0], 3.0, att=0.6, cut=1500, rel=2.0), 56.8, 0.3, 0, 0.6)
finish(57.4)
