// ===== PHẦN 3 · Bụi từ đâu ra + mẹo 1–3 (≈64 s) =====
films.custom={
  title:'PM2.5 · Phần 3',duration:64.5,
  shots:[
    [0,'Từ đâu ra?',whence],[3.6,'Giao thông ¼',traffic],[9.5,'Vành đai 1',ring1],[14.2,'Từ bên ngoài',outside],
    [21.0,'Rơm rạ, than',countryside],[26.07,'Trong thành phố',inCity],[29.1,'Chiếc bát',bowl],
    [32.75,'Làm gì?',whatDo],[34.48,'Khẩu trang',masks],[48.09,'Đeo kín',fitMask],[52.35,'Xem AQI',checkApp],[57.0,'Máy lọc HEPA',hepa]
  ],
  blur:[[3.4,4.2],[9.3,10.1],[20.8,21.6],[32.55,33.3],[52.15,52.9]],
  cues:[[5.6,'ping'],[8.2,'ping'],[11.6,'hit'],[17.5,'hit'],[30.6,'hit'],[34.8,'ping'],[52.6,'ping'],[57.3,'ping']]
}
// ---------- 0–3.6: bụi từ đâu ra? ----------
function whence(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,14,90)
  spotlight(960,-40,260,800,1060,K.magenta,.4)
  let R=rr(3)
  for(let i=0;i<300;i++){let x=R()*W,y=R()*H,d=R();save();fade(.5+.5*d);mote(x+sin(t*.6+i)*20,y+cos(t*.5+i)*14,3+6*d,i,['#7a64ff','#a24ae0','#5a6aff'][i%3]);end()}
  soot(960,560+10*sin(t*1.5),110,t*.4,t,1)
  title('BỤI TỪ ĐÂU RA?',960,200,96,K.white,ramp(t,.15,.5,3.3,3.6))
  let k=S(1.9,2.3,t)
  if(k>0){save(1380,700,0,.6+.4*out(k));fade(k);dot(0,0,120,K.red);rect(-70,-24,140,48,K.white,24);end()
    save(1380,700);fade(k);c.beginPath();c.moveTo(-80,0);end()}
  chip(1380,860,'không chỉ từ xe cộ',ramp(t,2.0,2.3,3.3,3.6),K.yellow,K.navy,40)
  // xe máy nhỏ trong vòng "cấm"
  if(k>0){save(1380,720,0,.28*out(k));fade(k);dot(-100,0,48,K.navy);dot(110,0,48,K.navy);path('M-150 -18 Q-160 -78 -95 -86 L25 -88 Q40 -44 75 -44 L128 -126 L156 -126 L126 -18 Q60 -8 -150 -18Z',K.cyan);end()}
}
// ---------- 3.6–9.5: giao thông ≈ ¼, xe máy ≈ ½ của phần đó ----------
function traffic(t,s){
  rect(0,0,W,H,K.yellow)
  let R=rr(8);for(let i=0;i<14;i++)dot(R()*W,R()*H,60+R()*140,'#ffe27a99')
  let cx=760,cy=560,r=300,g=out(S(3.8,4.8,t)),q=out(S(5.2,6.0,t)),m=out(S(7.6,8.6,t))
  save(cx,cy,.02*sin(t),.9+.1*g)
  dot(16,16,r+40,'#e8a21a')
  wedge(0,0,r+40,-pi/2,g,K.navy)
  wedge(0,0,r+40,-pi/2,.25*q,K.magenta)
  wedge(0,0,r+40,-pi/2,.25*.43*m,K.cyan)
  dot(0,0,r*.55,K.yellow)
  hla(0,0,r+10,-2.7,-2.1,20,'#ffffff55')
  if(q>.5)for(let i=0;i<16;i++){let a=-pi/2+(i/16)*tau*.25,d=r*.75+10*sin(t*3+i);mote(d*cos(a),d*sin(a),6,i,'#4a0a4a')}
  end()
  title('≈ ¼',cx,cy+40,130,K.magenta,q)
  // xe máy minh hoạ
  save(1440,720+4*sin(t*9),0,.9)
  scooter(0,0,1,t,{body:K.cyan,helmet:K.orange,jacket:K.blue,go:1,mood:4,look:.6,skin:SKINS[1],blinks:[6.2]})
  end()
  puff(1250,700,t,4.2,.8)
  chip(1440,230,'giao thông ≈ 1 phần 4 bụi mịn',ramp(t,5.3,5.7,9.1,9.5),K.magenta,K.white,40)
  chip(1440,330,'xe máy ≈ ½ trong phần đó',ramp(t,7.9,8.3,9.1,9.5),K.cyan,K.navy,40)
  chip(cx,140,'các nghiên cứu gần đây',ramp(t,3.9,4.3,9.1,9.5),K.navy,K.white,34)
}
// ---------- 9.5–14.2: Vành đai 1 ----------
function ring1(t,s){
  let z=mix(1.25,1,out(S(9.5,11,t)))
  save(960,540,0,z);c.translate(-960,-540)
  rect(0,0,W,H,'#13116a')
  // khối phố nhìn từ trên
  let R=rr(51);for(let i=0;i<160;i++){let x=R()*W,y=R()*H,w=60+R()*120,h=40+R()*90;rect(x,y,w,h,[K.indigo,'#2f2a9a','#3a2fb0'][i%3],14)}
  // hồ Hoàn Kiếm, sông Hồng
  path('M1700 -50 Q1500 300 1640 560 Q1780 820 1600 1150 L2000 1150 L2000 -50Z','#2a8bff')
  dot(1010,560,42,'#2a8bff',64)
  // vành đai 1
  c.beginPath();el(960,540,560,400);pen('#ffd43b',38);c.beginPath();el(960,540,560,400);pen('#ffe27a',8)
  // dòng xe máy (chấm) chạy quanh và bên trong
  let n=round(mix(30,900,S(10.6,12.4,t)))
  for(let i=0;i<n;i++){let RR=rr(i+700),a=RR()*tau+t*(.08+.1*RR())*(i%2?1:-1),rad=RR()
    let x=960+560*Math.sqrt(rad)*cos(a),y=540+400*Math.sqrt(rad)*sin(a)
    dot(x,y,7,[K.cyan,K.pink,K.lime,K.orange,K.white][i%5])}
  end()
  save();fade(.85);rect(560,170,800,180,K.navy+'cc',40);end()
  let cnt=fmtN(mix(0,450000,out(S(10.7,12.3,t))))
  title((t>12.3?'> ':'')+cnt,960,300,110,K.yellow,S(10.6,10.9,t))
  chip(960,110,'xe máy trong Vành đai 1',ramp(t,9.8,10.2,13.9,14.2),K.yellow,K.navy,40)
  // ống xăng
  let g=S(12.6,13.0,t)
  if(g>0){save(1500,860,0,.6+.4*out(g));fade(g);rect(-70,-110,140,200,K.red,30);rect(-50,-90,100,60,'#ffd0da',14);rect(70,-80,50,20,K.red,10);rect(110,-80,20,120,K.red,10);end()}
  chip(1500,1000,'≈ 97% chạy xăng',ramp(t,12.7,13.1,13.9,14.2),K.red,K.white,40)
}
// ---------- 14.2–21: phần lớn bay tới từ bên ngoài (≈ 2/3) ----------
function outside(t,s){
  rect(0,0,W,H,'#3fb07a')
  let R=rr(11);for(let i=0;i<40;i++){let x=R()*W,y=R()*H;dot(x,y,40+R()*110,['#4fc08a','#35a06c','#5ad09a'][i%3],30+R()*80,R())}
  // vịnh Bắc Bộ phía đông
  path('M1500 1100 Q1600 760 1880 700 Q2000 690 2000 690 L2000 1100Z','#2a8bff')
  // sông Hồng
  c.beginPath();c.moveTo(-50,180);c.quadraticCurveTo(700,380,960,540);c.quadraticCurveTo(1300,760,1560,1100);pen('#4f8bff',40)
  // các nguồn khói xung quanh
  let src=[[260,240],[300,820],[1500,220],[1640,620],[960,120],[1120,960],[560,980]]
  let flow=S(14.6,15.6,t)
  for(const [i,[sx,sy]] of src.entries()){
    save(sx,sy);dot(0,0,40,K.orange);glow(0,0,120,'#ff8a3d',.5);end()
    for(let k=0;k<14;k++){let a=mod(t*.35+k/14+i*.13,1)*flow,px=mix(sx,960,a),py=mix(sy,540,a)+sin(a*7+i)*30
      save();fade(flow*(1-a*.4)*.9);dot(px,py,24+30*a,'#5a4a9a');hla(px,py,16+20*a,-2.6,-2.0,5,'#ffffff40');end()}
  }
  // Hà Nội
  dot(960,540,90,K.navy);glow(960,540,260,'#ff2bd0',.5);title('HÀ NỘI',960,556,36,K.white)
  // biểu đồ 2/3
  let p=out(S(17.2,18.4,t))
  if(p>0){save(1560,330);fade(p);dot(0,0,170,'#ffffffdd');wedge(0,0,160,-pi/2,2/3*p,'#5a4a9a');wedge(0,0,160,-pi/2+tau*2/3,1/3*p,K.magenta);dot(0,0,70,'#ffffff');text('⅔',0,26,72,'#5a4a9a','center',900,VN);end()}
  chip(1560,560,'≈ ⅔ từ bên ngoài Hà Nội',ramp(t,17.5,17.9,20.7,21.0),'#5a4a9a',K.white,38)
  chip(1560,650,'báo cáo của Ngân hàng Thế giới',ramp(t,16.3,16.7,20.7,21.0),K.white,K.navy,30)
  title('BAY TỚI TỪ BÊN NGOÀI',960,180,72,K.white,ramp(t,14.5,14.9,16.6,17.0))
  chip(960,820,'tỉnh lân cận và xa hơn nữa',ramp(t,19.2,19.6,20.7,21.0),K.yellow,K.navy,40)
}
// ---------- 21–26: rơm rạ, nhiệt điện, làng nghề ----------
function countryside(t,s){
  let cam=mix(0,1,S(21,26,t))
  rect(0,0,W,H,grad(0,0,0,700,'#ff9ad0','#ffb98a','#ffd8a8'))
  dot(1500,260,90,K.yellow);glow(1500,260,500,'#ffd43b',.4)
  save(-cam*900,0)
  // ruộng
  for(let i=0;i<10;i++)rect(-200+i*330,700,320,400,i%2?'#e8b84a':'#d9a43a',0)
  for(let i=0;i<60;i++){let x=-200+i*55;rect(x,740+((i*7)%5)*50,10,40,'#b8862a',5)}
  // đống rơm cháy
  for(let i=0;i<3;i++){let x=300+i*380,y=760
    dot(x,y,120,'#e8b84a',60);dot(x+30,y+10,90,'#c8962a',44)
    let fl=S(21.4+i*.2,21.8+i*.2,t);if(fl>0){save(x,y-40,0,fl,fl*(1+.12*sin(t*13+i)));path('M0 -140 Q60 -70 45 -20 Q40 15 0 15 Q-40 15 -45 -20 Q-60 -70 0 -140Z',K.orange);path('M0 -90 Q30 -50 22 -15 Q20 8 0 8 Q-20 8 -22 -15 Q-30 -50 0 -90Z',K.yellow);end();glow(x,y-80,200,'#ff8a3d',.5*fl)}
    for(let k=0;k<10;k++){let a=mod(t*.3+k/10+i*.3,1);save();fade(fl*(1-a)*.8);dot(x+a*260+sin(k)*30,y-150-a*520,40+a*120,'#6a5aa0');end()}
  }
  // nhà máy nhiệt điện
  let px=1950
  rect(px,420,360,300,'#5b3dff',16);rect(px+240,420,120,300,dark('#5b3dff',.25),16)
  for(let k=0;k<2;k++){let cx=px+60+k*200;path(`M${cx-50} 720 L${cx-36} 200 L${cx+36} 200 L${cx+50} 720Z`,'#e8ecff');rect(cx-38,240,76,24,K.red,6);rect(cx-38,300,76,24,K.red,6)
    for(let j=0;j<12;j++){let a=mod(t*.25+j/12+k*.5,1);save();fade((1-a)*.85);dot(cx+a*400,200-a*420+sin(j)*20,40+a*140,'#3a2a78');end()}}
  // làng nghề: lò gạch
  for(let k=0;k<3;k++){let lx=2650+k*260;path(`M${lx-90} 720 Q${lx-90} 560 ${lx} 540 Q${lx+90} 560 ${lx+90} 720Z`,'#c8622e');rect(lx-20,440,40,110,'#8a3a1e',10);dot(lx,700,30,K.orange)
    for(let j=0;j<8;j++){let a=mod(t*.3+j/8+k*.3,1);save();fade((1-a)*.8);dot(lx+a*200,440-a*360,28+a*90,'#5a4a8a');end()}}
  end()
  chip(960,130,'đốt rơm rạ sau mùa gặt',ramp(t,21.4,21.8,22.6,22.9),K.orange,K.white,44)
  chip(960,130,'khói than nhà máy nhiệt điện',ramp(t,22.9,23.3,24.3,24.6),K.white,K.navy,44)
  chip(960,130,'làng nghề quanh đồng bằng sông Hồng',ramp(t,24.6,25.0,25.8,26.1),'#c8622e',K.white,44)
}
// ---------- 26–29: ngay trong thành phố ----------
function inCity(t,s){
  rect(0,0,W,H,grad(0,0,0,H,'#2a1f9a','#7a3ad0','#ff7ab8'))
  let pan=mix(0,1,S(26.1,29.1,t))
  save(-(pan*300),0);for(let i=-2;i<18;i++)tubeHouse(-200+i*170,700,165,300+((i*53)%5)*70,i+30,{col:'#2a1f7a',k:.55},.25,t);end()
  save(960,540,0,1);c.translate(-960-pan*500,-540)
  rect(-400,800,3600,600,K.indigo);rect(-400,800,3600,20,light(K.indigo,.12))
  site(700,880,t,.35,0)
  for(let k=0;k<14;k++){let a=mod(t*.4+k/14,1);save();fade((1-a)*.7);dot(500+a*600,860-a*300+sin(k*3)*40,30+a*90,'#c9b8ff');end()}
  trash(1700,880,t,0)
  end()
  chip(960,130,'bụi công trường',ramp(t,26.4,26.8,27.3,27.6),K.lime,K.navy,44)
  chip(960,130,'khói đốt rác',ramp(t,27.4,27.8,28.8,29.1),K.orange,K.white,44)
}
// ---------- 29–32.75: chiếc bát hứng khói ----------
function bowl(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,21,80)
  let z=mix(1.15,1,out(S(29.1,30.5,t)))
  save(960,560,0,z)
  // bát
  path('M-760 -60 Q-760 420 0 430 Q760 420 760 -60 Z','#3554ff')
  path('M120 -60 L760 -60 Q760 420 120 428Z',dark('#3554ff',.25))
  dot(0,-60,760,'#26238f',70)
  // khói rót vào từ mép
  for(let i=0;i<10;i++){let side=i%2?1:-1
    for(let k=0;k<10;k++){let a=mod(t*.4+k/10+i*.07,1),ang=pi+ (i/10)*pi
      let sx=cos(ang)*900,sy=-260+sin(ang)*-40-(i%3)*60,px=mix(sx,cos(ang)*200,a),py=mix(sy,-60+a*40,a)
      save();fade(.8*(1-a*.3));dot(px,py,30+20*a,'#7a64ff');end()}}
  // Hà Nội trong lòng bát
  for(let i=0;i<9;i++)tubeHouse(-360+i*80,-50,72,70+((i*31)%4)*30,i+5,{col:'#000',k:0},.5,t)
  save();fade(.6);dot(0,-80,560,'#a08aff55',80);end()
  hla(0,-60,700,-2.8,-2.2,20,'#ffffff55')
  end()
  title('CHIẾC BÁT HỨNG KHÓI',960,180,84,K.white,ramp(t,30.0,30.4,32.4,32.75))
  chip(960,1000,'của cả một vùng',ramp(t,31.5,31.9,32.4,32.75),K.magenta,K.white,40)
}
// ---------- 32.75–34.5: bạn có thể làm gì? ----------
function whatDo(t,s){
  rect(0,0,W,H,K.mint)
  let R=rr(77);for(let i=0;i<14;i++)dot(R()*W,R()*H,60+R()*140,'#7affd8aa')
  let e=out(S(32.75,33.4,t))
  bust(mix(-200,520,e),760+4*sin(t*1.6),1,t,{body:K.violet,scarf:K.yellow,hair:'long',mood:t<33.6?2:4,look:.7,lookY:-.6,skin:SKINS[3],blinks:[33.9]})
  title('BẠN CÓ THỂ LÀM GÌ?',1240,260,80,K.navy,ramp(t,33.0,33.35,34.2,34.5),'#ffffff')
  let ic=[[K.white,'😷'],[K.yellow,'AQI'],[K.cyan,'HEPA'],[K.orange,'🏃'],[K.pink,'🪟']]
  for(let i=0;i<5;i++){let u=out(S(33.3+i*.12,33.6+i*.12,t)),x=900+i*200
    if(u<=0)continue
    save(x,560,0,u);dot(0,0,80,[K.navy,K.violet,K.blue,K.magenta,K.deep][i]);text(String(i+1),0,26,72,'#fff','center',900,VN);end()}
}
// ---------- 34.5–48: chọn đúng khẩu trang ----------
function masks(t,s){
  let ph=t<40.2?0:1
  rect(0,0,W,H,ph?'#3554ff':'#ff7ab8')
  let R=rr(30);for(let i=0;i<12;i++)dot(R()*W,R()*H,60+R()*140,(ph?'#4f8bff':'#ff9ad0')+'aa')
  chip(960,110,'THỨ NHẤT · CHỌN ĐÚNG KHẨU TRANG',ramp(t,34.6,35.0,36.4,36.7),K.white,K.navy,44)
  if(!ph){
    // hai người: khẩu trang vải, khẩu trang y tế mỏng — bụi lọt qua
    bust(560,780,.85,t,{body:K.cyan,hair:'short',mood:t>38.5?2:0,look:.3,mask:'cloth',skin:SKINS[1],blinks:[37.2]})
    bust(1360,780,.85,t,{body:K.orange,hair:'bun',mood:t>38.6?8:0,look:-.3,mask:'surgical',skin:SKINS[0],blinks:[37.9]})
    for(const [bx,seed] of [[560,1],[1360,2]])for(let i=0;i<26;i++){let RR=rr(i+seed*100),a=mod(t*.5+RR(),1),y=600+RR()*240
      let x=bx-500+a*700;mote(x,y+sin(a*8+i)*10,5+RR()*4,i,'#3a0a4a')}
    let x=S(38.6,39.0,t)
    for(const bx of [560,1360]){save(bx,330,0,.6+.4*out(x));fade(x);dot(0,0,60,K.red);rect(-36,-10,72,20,'#fff',10);end()}
    chip(560,1010,'khẩu trang vải',ramp(t,36.8,37.1,39.9,40.2),K.cyan,K.navy,38)
    chip(1360,1010,'khẩu trang y tế mỏng',ramp(t,37.4,37.7,39.9,40.2),K.orange,K.white,38)
    title('GẦN NHƯ KHÔNG CHẶN ĐƯỢC',960,250,64,K.white,ramp(t,38.6,39.0,39.9,40.2))
  }else{
    let fl=sat((t-40.2)/.4)
    bust(620,780,.95,t,{body:K.violet,hair:'cap',mood:4,look:.4,mask:'n95',fit:1,skin:SKINS[2],blinks:[44.3]})
    // bụi bị chặn lại ở bề mặt khẩu trang
    for(let i=0;i<40;i++){let RR=rr(i+300),a=mod(t*.6+RR(),1),y=mix(640,860,RR()),tx=900
      let x=mix(1500,tx,min(1,a*1.4));if(a>.71){x=tx+(a-.71)*40}
      save();fade(a>.9?(1-a)*10:1);mote(x,y,5+RR()*5,i,'#3a0a4a');end()}
    let std=[['N95',41.7],['KN95',42.1],['KF94',42.6]]
    for(const [i,[l,tt]] of std.entries())chip(1300+i*0,300+i*110,l,S(tt-.1,tt+.25,t),K.white,K.navy,56)
    // thanh lọc
    let p=out(S(44.6,46.6,t))
    save(1240,700);fade(S(44.2,44.6,t))
    rect(0,0,520,70,'#ffffff44',35);rect(0,0,520*.95*p,70,K.lime,35)
    text('lọc ≥ 94–95%',260,150,52,K.white,'center',900,VN);text('hạt rất nhỏ',260,210,34,'#ffffffcc','center',800,VN)
    end()
    if(fl<1){save();fade(1-fl);rect(0,0,W,H,'#ff7ab8');end()}
  }
}
// ---------- 48–52.35: đeo kín ----------
function fitMask(t,s){
  rect(0,0,W,H,K.yellow)
  let R=rr(44);for(let i=0;i<12;i++)dot(R()*W,R()*H,60+R()*140,'#ffe27aaa')
  let fit=S(49.8,51.6,t),z=mix(1,1.45,S(48.1,49.6,t))
  save(960,760,0,z);c.translate(-960,-760)
  bust(960,820,1.1,t,{body:K.violet,hair:'cap',mood:fit>.9?4:0,look:0,mask:'n95',fit:fit,skin:SKINS[2],blinks:[49.2]})
  // ngón tay kẹp mũi
  let pin=ramp(t,49.7,50.0,50.6,50.9)
  if(pin>0){for(const j of [-1,1]){save(960+j*(110-60*pin),878,0,1);rect(-22,-30,44,60,SKINS[2],22);rect(-14,-26,14,30,light(SKINS[2],.15),7);end()}}
  // mũi tên hở hai bên
  let leak=1-fit
  if(leak>.05)for(const j of [-1,1]){save();fade(leak);for(let k=0;k<4;k++){let a=mod(t*1.2+k/4,1);mote(960+j*(140+a*200),820-30*1.1-a*60,7,k,'#3a0a4a')}end()}
  end()
  chip(960,120,'ôm kín mặt',ramp(t,48.3,48.7,49.6,49.9),K.navy,K.white,48)
  chip(960,120,'kẹp chặt sống mũi',ramp(t,49.8,50.1,50.6,50.9),K.navy,K.white,48)
  chip(960,120,'không hở hai bên má',ramp(t,50.8,51.1,52.0,52.35),K.navy,K.white,48)
}
// ---------- 52.35–57: xem AQI mỗi sáng ----------
function checkApp(t,s){
  room(t,'#3fb0ff','#2a6ad0')
  windowFrame(1250,180,520,420,0,t,'#ffb0d8')
  dot(1650,300,40,K.yellow)
  // cửa ra vào
  rect(150,240,300,560,'#2a1f7a',20);dot(410,540,18,K.yellow)
  let e=out(S(52.35,53.0,t))
  bust(mix(-300,700,e),780+4*sin(t*1.6),.95,t,{body:K.orange,scarf:K.cyan,hair:'short',mood:t<54.2?0:t<55.6?2:4,look:.9,lookY:.4,skin:SKINS[0],blinks:[53.4,56.1]})
  let v=round(mix(40,186,S(53.4,54.6,t)))
  aqiPhone(1240,mix(1400,620,out(S(52.6,53.3,t))),.9,t,v,'7:00 · trước khi ra đường')
  chip(960,110,'THỨ HAI · XEM AQI MỖI SÁNG',ramp(t,52.5,52.9,56.6,57.0),K.white,K.navy,44)
  // tách cà phê
  save(980,860);rect(-50,-70,100,90,'#fff',20);c.beginPath();c.arc(55,-25,24,-1.4,1.4);pen('#fff',12);for(let k=0;k<3;k++){let a=mod(t*.6+k/3,1);save();fade(1-a);c.beginPath();c.moveTo(-20+k*20,-80-a*60);c.quadraticCurveTo(-5+k*20,-100-a*60,-20+k*20,-120-a*60);pen('#ffffffaa',8);end()}end()
}
// ---------- 57–64.5: máy lọc HEPA trong phòng ngủ ----------
function hepa(t,s){
  room(t,'#5b3dff','#3a2a9a')
  windowFrame(1300,160,420,360,0,t,'#ff8acb')
  bed(180,760,t)
  let on=S(58.5,58.9,t)
  purifier(1500,860,1,t,on)
  // hút bụi vào, thổi khí sạch ra
  let R=rr(5)
  for(let i=0;i<90;i++){let RR=rr(i+400),x0=RR()*1400+100,y0=150+RR()*600,a=mod(t*.25+RR(),1)*on
    let x=mix(x0,1480,a*a),y=mix(y0,580,a*a)
    save();fade(1-a);mote(x+sin(t+i)*10*(1-on),y,4+RR()*5,i,'#c9b8ff');end()}
  if(on>0)for(let k=0;k<8;k++){let a=mod(t*.5+k/8,1);save();fade(on*(1-a)*.8);c.beginPath();c.arc(1480,420-a*200,60+a*200,-2.4,-.7);pen('#a8ffe8',10);end()}
  chip(960,110,'THỨ BA · MÁY LỌC KHÔNG KHÍ',ramp(t,57.2,57.6,63.9,64.4),K.white,K.navy,44)
  chip(1120,560,'màng lọc HEPA',ramp(t,59.8,60.2,63.9,64.4),K.mint,K.navy,40)
  let m2=ramp(t,61.0,61.4,63.9,64.4)
  if(m2>0){save(560,330);fade(m2);rect(-180,-110,360,220,'#ffffff22',30);c.setLineDash([24,18]);c.beginPath();c.roundRect(-150,-80,300,160,20);pen('#fff',8);c.setLineDash([]);text('m²',0,26,80,'#fff','center',900,VN);end()}
  chip(560,500,'công suất hợp diện tích phòng',m2,K.yellow,K.navy,34)
  save();fade(S(63.9,64.5,t));rect(0,0,W,H,K.navy);end()
}
applyTrans({3.6:{type:'iris',d:.8,x:960,y:560,col:K.yellow},9.5:{type:'zoom',d:.75,x:960,y:540},14.2:{type:'whip',d:.6},21.0:{type:'stripes',d:.75},
  26.07:{type:'whip',d:.6},29.1:{type:'zoom',d:.75,x:960,y:500},32.75:{type:'iris',d:.8,x:960,y:540,col:K.mint},34.48:{type:'stripes',d:.75},
  48.09:{type:'zoom',d:.7,x:620,y:600},52.35:{type:'whip',d:.6},57.0:{type:'iris',d:.8,x:1500,y:600,col:K.mint}})
// ---- Bản 2: câu "Ngân hàng Thế giới" đọc lại dài hơn 1,49 s → co giãn thời gian (W: giờ mới → giờ cũ) ----
;(function(){
  const A=14.23,B0=21.02,B1=22.51,D=B1-B0
  const W=t=>t<A?t:t<B1?A+(t-A)*(B0-A)/(B1-A):t-D
  const Wi=t=>t<A?t:t<B0?A+(t-A)*(B1-A)/(B0-A):t+D
  const f=films.custom
  f.duration=+(f.duration+D).toFixed(2)
  f.shots=f.shots.map(([t0,l,fn])=>[+Wi(t0).toFixed(3),l,(t,s,u)=>fn(W(t),s,u)])
  if(f.blur)f.blur=f.blur.map(([a,b])=>[Wi(a),Wi(b)])
  if(f.cues)f.cues=f.cues.map(([a,k])=>[Wi(a),k])
})()
