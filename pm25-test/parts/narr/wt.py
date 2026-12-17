import re,sys
def ts(s):h,m,r=s.split(':');sec,ms=r.split(',');return int(h)*3600+int(m)*60+int(sec)+int(ms)/1000
for n in sys.argv[1:]:
    blocks=open(f'part{n}.srt',encoding='utf8').read().strip().split('\n\n')
    print(f'== part{n}')
    for b in blocks:
        L=b.split('\n');a,z=[ts(x.strip()) for x in L[1].split('-->')];txt=' '.join(L[2:])
        w=txt.split();wt=[1+(0.6 if re.search(r'[,:;]$',x) else 0) for x in w];tot=sum(wt);acc=0;out=[]
        for x,k in zip(w,wt):out.append(f'{a+(z-a-0.25)*acc/tot:.1f}:{x}');acc+=k
        print(f'[{a:.2f}-{z:.2f}] '+' '.join(out))
