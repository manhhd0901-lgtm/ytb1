// ===== PHẦN 7 · Vào máu, Edinburgh 2017, toàn thân (≈71,6 s) =====
films.custom={
  title:'PM2.5 · Phần 7',duration:71.6,
  shots:[
    [0,'Xuyên tường',through],[5.52,'Edinburgh 2017',edin],[12.74,'15 phút',fifteen],[15.98,'3 tháng',months],[19.38,'Động mạch cổ',carotid],
    [23.66,'Con đường có thật',route],[30.15,'Thí nghiệm chuột',mouse],[36.42,'Khí thải',exhaust],[38.9,'Viêm lan',inflame],
    [45.04,'Thành mạch',vessel],[50.07,'Bệnh tật',diseases],[58.88,'IARC 2013',iarc],[65.59,'Nhau thai 2019',placenta]
  ],
  blur:[[5.3,6.0],[12.5,13.2],[19.2,19.9],[23.4,24.1],[29.9,30.6],[38.7,39.4],[50.0,50.6],[58.7,59.3],[65.4,66.0]],
  cues:[[4.9,'hit'],[9.4,'ping'],[13.4,'ping'],[16.2,'ping'],[22.9,'hit'],[34.3,'ping'],[44.0,'sweep'],[49.4,'hit'],[53.6,'hit'],[54.4,'hit'],[63.7,'hit'],[68.0,'ping']]
}
const GOLD='#ffc83b'
function bloodBg(t,y0=560){
  rect(0,y0,W,H-y0,'#ff3d5a');rect(0,y0,W,30,'#d92d4a')
  for(let i=0;i<10;i++){let x=mod(i*230-t*180,W+300)-150,y=y0+150+70*sin(i*1.7)+20*sin(t+i);dot(x,y,85,'#ff6a7a',48,.2*sin(i));dot(x,y,38,'#d92d4a',20,.2*sin(i))}
}
function goldDot(x,y,r=9){glow(x,y,r*3.5,GOLD,.5);dot(x,y,r,GOLD);dot(x-r*.3,y-r*.3,r*.35,'#fff6c8')}
function heart(x,y,s,col='#ff4466',beat=0){save(x,y,0,s*(1+beat));path('M0 60 C-120 -20 -90 -110 -30 -100 C-10 -96 0 -80 0 -70 C0 -80 10 -96 30 -100 C90 -110 120 -20 0 60Z',col);hla(-40,-60,30,-2.8,-1.8,8,'#ffffff88');end()}
function brain(x,y,s,col='#ff9ac8'){save(x,y,0,s);for(const [a,b,r] of [[-50,-20,55],[0,-45,60],[50,-20,55],[-30,25,55],[30,25,55]])dot(a,b,r,col);for(const [a,b,r] of [[-40,-20,20],[20,-35,18],[40,20,20],[-20,25,16]])ring(a,b,r,dark(col,.2),7);end()}
function lungs(x,y,s,col='#ff7ab8'){save(x,y,0,s);for(const j of [-1,1]){save(j*18,0,0,-j,1);path('M-8 -70 Q-70 -110 -105 -10 Q-125 95 -45 105 Q-5 108 -8 30Z',col);path('M-8 -70 Q-70 -110 -105 -10 Q-112 30 -100 50 Q-80 -40 -8 -40Z',light(col,.12));end()}
  rect(-9,-130,18,80,'#ffd0ea',9);c.beginPath();c.moveTo(0,-55);c.lineTo(-45,-5);c.moveTo(0,-55);c.lineTo(45,-5);pen('#ffd0ea',12);end()}
function bodyShape(x,y,s,col){save(x,y,0,s);dot(0,-330,95,col);rect(-150,-220,300,430,col,120);rect(-230,-200,70,360,col,35);rect(160,-200,70,360,col,35);rect(-130,170,110,330,col,50);rect(20,170,110,330,col,50);end()}
// ---------- 0–5.5: xuyên tường phế nang vào máu ----------
function through(t,s){
  rect(0,0,W,560,'#9fd8ff');for(let i=0;i<7;i++)dot(mod(i*320+t*30,W+200)-100,180+(i%3)*100,90,'#bfe6ff')
  bloodBg(t)
  rect(0,520,W,40,'#ff7ab8');rect(0,520,W,10,'#ffd0ea')
  // hạt to bị chặn
  for(let i=0;i<4;i++){let x=300+i*420+20*sin(t+i);soot(x,mix(300,488,S(.2,1.8,t)),26,t*.2+i,t,1,41+i)}
  // hạt nano xuyên qua
  for(let i=0;i<22;i++){let RR=rr(i+400),st=1.8+RR()*2.6,a=S(st,st+1.6,t),x=120+RR()*1680+ (a>.6? -(t-st)*120:0)
    let y=a<.5?mix(220+RR()*200,530,a*2):mix(530,700+RR()*250,(a-.5)*2);dot(x,y,6,'#2a1050');glow(x,y,20,'#ffffff',.25)}
  chip(960,110,'vài chục nanomet trở xuống',ramp(t,1.0,1.4,3.0,3.3),K.navy,K.white,44)
  chip(960,110,'xuyên tường → vào thẳng dòng máu',ramp(t,3.3,3.6,5.1,5.52),K.red,K.white,44)
  chip(420,1000,'dòng máu',ramp(t,4.5,4.8,5.2,5.52),'#ffffff',K.red,38)
}
// ---------- 5.5–12.7: Edinburgh 2017, hạt vàng ----------
function edin(t,s){
  rect(0,0,W,H,K.deep);starsBg(t,40,60)
  // toà nhà đại học
  let b=out(S(5.6,6.6,t))
  save(1400,880+mix(300,0,b))
  rect(-300,-420,600,420,'#3b2fae');poly([-340,-420,0,-600,340,-420],'#4a3dd0');dot(0,-480,50,K.yellow)
  for(let i=-2;i<=2;i++)rect(i*110-30,-360,60,300,'#2a2080',30)
  rect(-80,-140,160,140,'#ffd43b55',60)
  end()
  title('2017',1400,150,110,K.yellow,S(5.6,6.0,t))
  chip(1400,260,'Đại học Edinburgh',ramp(t,7.0,7.3,12.3,12.74),K.white,K.navy,42)
  // tình nguyện viên hít hạt vàng
  let br=S(8.7,9.3,t)
  bust(560,700,.95,t,{body:K.mint,hair:'short',mood:br>.5?5:0,look:.3,blinks:[6.4,10.8]})
  for(let i=0;i<18;i++){let a=mod(t*.5+i/18,1);save();fade(S(8.8,9.4,t)*(1-a*a));goldDot(mix(80+i*30,560,a),mix(200+i*25,720,a*a),8);end()}
  // ống hít
  save(560,800,0,1);rect(-30,-20,260,40,'#c9c4ff',20);dot(240,0,50,'#e8e4ff');end()
  chip(560,1000,'hạt vàng siêu nhỏ',ramp(t,9.3,9.6,12.3,12.74),GOLD,K.navy,42)
  chip(1400,380,'vô hại · dùng trong y khoa',ramp(t,10.4,10.8,12.3,12.74),K.lime,K.navy,40)
}
// ---------- 12.7–16: 15 phút sau → vàng trong máu ----------
function fifteen(t,s){
  rect(0,0,W,H,'#ffe2ec')
  bloodBg(t,620)
  // đồng hồ
  let cx=480,cy=330,sw=S(12.9,13.7,t)
  dot(cx,cy,210,K.navy);dot(cx,cy,180,'#fff');wedge(cx,cy,180,-pi/2,.25*sw,'#ffd43b')
  for(let k=0;k<12;k++){let a=k/12*tau;dot(cx+160*cos(a),cy+160*sin(a),8,K.navy)}
  save(cx,cy,-pi/2+tau*.25*sw);rect(0,-8,140,16,K.navy,8);end();dot(cx,cy,16,K.red)
  title('15 PHÚT',1240,300,120,K.navy,S(13.0,13.4,t),'#ffffff')
  for(let i=0;i<9;i++){let x=mod(i*230+t*200,W+100)-50,y=780+90*sin(i*2.1);save();fade(S(14.6,15.2,t));goldDot(x,y,11);end()}
  chip(1240,460,'đã có vàng trong máu',ramp(t,14.8,15.1,15.6,15.98),GOLD,K.navy,44)
}
// ---------- 16–19.4: 3 tháng sau: máu và nước tiểu ----------
function months(t,s){
  rect(0,0,W,H,'#2b2290');starsBg(t,30,50)
  // lịch lật
  let pages=floor(mix(0,12,S(16.0,17.2,t)))
  save(480,520);rect(-220,-220,440,460,'#fff',40);rect(-220,-220,440,110,K.red,40);rect(-220,-150,440,40,K.red)
  for(let i=0;i<3;i++)dot(-120+i*120,-220,22,K.navy)
  text(String(min(3,1+floor(pages/4))),0,100,200,K.navy,'center',900,VN);text('THÁNG',0,180,46,K.red,'center',900,VN);end()
  let u=S(17.6,18.2,t)
  // ống máu
  save(1180,560+mix(400,0,out(u)));rect(-70,-260,140,520,'#ffffff44',70);rect(-56,-80,112,326,'#ff3d5a',56);rect(-80,-300,160,70,K.violet,24)
  for(let i=0;i<4;i++)goldDot(-20+i%2*40,-20+i*60,9);end()
  let v=S(18.6,19.1,t)
  save(1560,600+mix(400,0,out(v)));rect(-110,-200,220,420,'#ffffff44',50);rect(-96,-40,192,246,'#ffe066',44);rect(-80,-250,160,70,K.mint,24)
  for(let i=0;i<3;i++)goldDot(-30+i*30,40+i*50,9);end()
  chip(1180,150,'trong máu',ramp(t,17.9,18.2,19.0,19.38),K.red,K.white,40)
  chip(1560,230,'và nước tiểu',ramp(t,18.7,19.0,19.1,19.38),K.yellow,K.navy,40)
}
// ---------- 19.4–23.7: động mạch cổ, mảng xơ vữa ----------
function carotid(t,s){
  rect(0,0,W,H,'#ffd0ea')
  let z=mix(1,1.45,ss(S(20.6,22.0,t))),fx=mix(960,1100,S(20.6,22,t)),fy=mix(540,520,S(20.6,22,t))
  save(960,540,0,z);c.translate(-fx,-fy)
  // đầu và cổ nghiêng
  rect(680,420,200,420,K.skinD,60);rect(380,780,900,400,K.blue,200)
  save(780,300);person(230,t,3,-.4,[],K.skin);end()
  path('M560 120 Q600 -20 780 40 Q960 -10 1000 150 Q900 90 780 110 Q640 90 560 120Z',K.hair)
  // động mạch
  path('M1000 1100 C990 900 1010 700 1040 560 C1060 470 1080 420 1060 320',K.red,46)
  path('M1000 1100 C990 900 1010 700 1040 560 C1060 470 1080 420 1060 320','#ff6a7a',18)
  // mảng xơ vữa
  let pq=S(21.6,22.4,t);save(1045,560,0,pq);dot(0,0,40,'#ffd43b',28);for(let i=0;i<5;i++)goldDot(-22+i*11,-6+5*sin(i*2),5);end()
  end()
  chip(560,110,'bệnh nhân sắp mổ động mạch cổ',ramp(t,19.6,20.0,21.2,21.5),K.navy,K.white,40)
  title('VÀNG TRONG MẢNG XƠ VỮA',960,960,72,K.yellow,ramp(t,22.3,22.6,23.3,23.66),K.navy)
}
// ---------- 23.7–30.2: lượng rất nhỏ nhưng con đường có thật; dừng ở chỗ tổn thương ----------
function route(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,30,40)
  bodyShape(960,620,1.0,'#2a2a9a')
  lungs(960,420,1.1,'#ff7ab8');heart(1010,540,.7,K.red,.05*max(0,sin(t*7)))
  // mạch máu
  let vs=[['M960 520 C700 520 620 700 640 1000'],['M960 520 C1220 520 1300 700 1280 1000'],['M960 520 C960 360 900 260 960 180'],['M960 520 C760 400 700 300 760 260']]
  let draw=S(25.0,26.6,t)
  for(const [d] of vs){c.save();c.setLineDash([2000]);c.lineDashOffset=2000*(1-draw);path(d,'#ff3d5a',14);c.restore()}
  // vài hạt nhỏ đi dọc mạch
  let few=S(23.7,24.6,t)
  for(let i=0;i<3;i++){let a=mod(t*.25+i/3,1),p=[[mix(960,640,a),mix(520,1000,a*a)],[mix(960,1280,a),mix(520,1000,a*a)],[mix(960,960,a),mix(520,180,a)]][i];save();fade(few);dot(p[0],p[1],7,'#2a1050');glow(p[0],p[1],26,'#ffffff',.4);end()}
  // chỗ tổn thương
  let dmg=S(27.8,28.6,t)
  if(dmg>0){for(const [x,y] of [[650,880],[1275,860]]){save(x,y,0,dmg);glow(0,0,90,'#ff3d5a',.6+.3*sin(t*6));dot(0,0,26,'#ffd43b');for(let k=0;k<4;k++)dot(18*cos(k*1.6+t),18*sin(k*1.6+t),6,'#2a1050');end()}}
  chip(960,90,'lượng vào máu rất nhỏ',ramp(t,23.8,24.1,24.8,25.0),K.white,K.navy,44)
  chip(960,90,'nhưng con đường từ phổi tới mạch máu là có thật',ramp(t,25.0,25.3,27.1,27.4),K.red,K.white,40)
  chip(960,90,'hạt dừng lại ở chỗ mạch máu đang tổn thương',ramp(t,27.6,27.9,29.8,30.15),K.yellow,K.navy,40)
}
// ---------- 30.2–36.4: thí nghiệm trên chuột ----------
function mouseChar(x,y,s,t,mood=0){save(x,y,0,s)
  dot(0,60,170,'#c9c4ff',110);dot(-150,-40,70,'#c9c4ff');dot(-150,-40,42,'#ff9ac8');dot(120,-60,70,'#c9c4ff');dot(120,-60,42,'#ff9ac8')
  save(-20,-10);person(120,t,mood,.3,[31.5,34.9],'#d8d2ff');end();dot(-20,40,14,'#ff6f8a')
  path(`M160 120 Q300 ${140+30*sin(t*3)} 340 60`,'#c9c4ff',14);end()}
function mouse(t,s){
  rect(0,0,W,H,'#e8f7ff')
  rect(0,820,W,260,'#bfe0ff')
  mouseChar(420,680,1.1,t,t>33.3?1:0)
  chip(420,330,'thí nghiệm trên chuột',ramp(t,30.3,30.6,35.9,36.42),K.navy,K.white,40)
  // biểu đồ: hạt càng nhỏ, vào máu càng nhiều
  let g=S(31.3,32.9,t)
  save(1000,860);rect(0,-500,8,500,K.navy);rect(0,0,820,8,K.navy)
  const bars=[['100 nm',.15],['50 nm',.3],['20 nm',.55],['< 10 nm',1]]
  bars.forEach(([lab,v],i)=>{let h=420*v*S(.1+i*.2,.4+i*.2,g),col=i===3?K.red:K.blue
    rect(60+i*190,-h,130,h,col,16);text(lab,125+i*190,60,32,K.navy,'center',800,VN);if(i===3&&t>33.9)glow(125+i*190,-h/2,200,K.red,.3*(.6+.4*sin(t*5)))})
  text('lượng vào máu',140,-520,30,K.navy,'left',800,VN)
  end()
  // gan
  let lv=S(35.4,36.0,t)
  if(lv>0){save(1700,280,0,lv);path('M-130 -40 Q-60 -110 120 -70 Q160 -20 60 60 Q-60 90 -140 30Z','#b04a5a');for(let i=0;i<6;i++)dot(-80+i*30,-10+15*sin(i*2),7,'#2a1050');end();chip(1700,420,'tích tụ ở gan',lv,K.yellow,K.navy,38)}
  chip(1400,200,'hạt dưới 10 nanomet: vào nhiều nhất',ramp(t,33.9,34.2,35.2,35.4),K.red,K.white,38)
}
// ---------- 36.4–38.9: khí thải xe cộ ----------
function exhaust(t,s){
  rect(0,0,W,H,'#3a2a78')
  let px=mix(-200,0,out(S(36.4,37.0,t)))
  save(px,0)
  rect(60,560,820,240,K.red,60);rect(220,440,520,160,dark(K.red,.15),60);rect(270,470,190,100,'#9fd8ff',30);rect(490,470,190,100,'#9fd8ff',30)
  for(const wx of [230,700]){dot(wx,800,90,'#1a1238');dot(wx,800,40,'#8a8aa8');save(wx,800,t*6);rect(-6,-40,12,80,'#1a1238');end()}
  rect(860,740,260,60,'#6a6a8a',30);dot(1120,770,34,'#1a1238')
  end()
  for(let i=0;i<160;i++){let RR=rr(i+700),a=mod(t*.6+RR(),1),x=1120+px+a*900+RR()*60,y=770+(RR()-.5)*a*520-a*120
    save();fade((1-a)*S(36.6,37.2,t));dot(x,y,3+RR()*4,i%3?'#cbbcff':'#ffffff');end()}
  glow(1500,700,500,'#8a7aff',.25)
  chip(960,160,'khí thải xe cộ: rất nhiều hạt cỡ này',ramp(t,37.0,37.3,38.5,38.9),K.yellow,K.navy,44)
}
// ---------- 38.9–45: viêm lan theo dòng máu ----------
function inflame(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,30,40)
  bodyShape(960,620,1.0,'#2a2a9a')
  let lu=S(39.5,40.5,t),out_=S(41.4,42.4,t),sp=S(42.9,44.6,t)
  lungs(960,420,1.1,mixCol('#ff7ab8','#ff3d5a',lu))
  glow(960,420,260,'#ff3d5a',.6*lu)
  heart(1010,540,.7,K.red,.05*max(0,sin(t*7)))
  brain(960,250,.55,'#ff9ac8')
  // tín hiệu viêm chạy theo mạch
  const dests=[[960,250],[640,1000],[1280,1000],[700,560],[1220,560],[960,780]]
  dests.forEach(([x,y],i)=>{let a=mod(t*.8+i/6,1);let q=sp*(1);save();fade(q);
    for(let k=0;k<3;k++){let b=mod(a+k*.12,1);dot(mix(960,x,b),mix(440,y,b),10,'#ff5a5a');glow(mix(960,x,b),mix(440,y,b),30,'#ff3d5a',.4)}
    end();save();fade(sp);glow(x,y,90,'#ff3d5a',.3+.2*sin(t*4+i));end()})
  chip(960,90,'bụi vào sâu trong cơ thể',ramp(t,39.0,39.3,40.6,40.9),K.white,K.navy,44)
  chip(960,90,'viêm không còn ở yên trong phổi',ramp(t,40.9,41.2,42.6,42.9),K.red,K.white,44)
  chip(960,90,'tín hiệu viêm đi theo dòng máu',ramp(t,43.0,43.3,44.7,45.04),K.yellow,K.navy,44)
}
// ---------- 45–50: thành mạch, máu đông, mảng xơ vữa dễ vỡ ----------
function vessel(t,s){
  rect(0,0,W,H,'#ffd0ea')
  let stiff=S(45.6,46.3,t),clot=S(46.4,47.2,t),crack=S(49.0,49.6,t)
  let pulse=(1-stiff)*14*max(0,sin(t*6))
  // ống mạch máu cắt dọc
  rect(0,300-pulse,W,60,mixCol('#ff7ab8','#b07a9a',stiff),20);rect(0,720+pulse,W,60,mixCol('#ff7ab8','#b07a9a',stiff),20)
  rect(0,360-pulse,W,360+pulse*2,'#ff3d5a')
  for(let i=0;i<10;i++){let x=mod(i*230+t*mix(220,90,clot),W+300)-150,y=540+100*sin(i*1.9);dot(x,y,70,'#ff6a7a',40,.2*sin(i));dot(x,y,30,'#d92d4a',16,.2*sin(i))}
  // cục máu đông
  if(clot>0){save(560,560,0,clot);for(let i=0;i<14;i++){let RR=rr(i+900);dot((RR()-.5)*160,(RR()-.5)*120,28+RR()*14,'#a01830')}
    for(let k=0;k<6;k++){c.beginPath();c.moveTo(-90,-60+k*24);c.lineTo(90,-40+k*20);pen('#ffe2b8',5)}end()}
  // mảng xơ vữa
  save(1400,720);path('M-200 0 Q0 -200 200 0Z','#ffd43b');path('M-150 0 Q0 -140 150 0Z','#ffe680')
  if(crack>0){save();fade(crack);c.beginPath();c.moveTo(-20,-150);c.lineTo(10,-100);c.lineTo(-15,-60);c.lineTo(15,-10);pen(K.navy,8);
    for(let k=0;k<6;k++){let a=crack,ang=-pi/2+(k-2.5)*.3;dot(a*120*cos(ang),-140+a*120*sin(ang),10,'#ffd43b')}end()}
  end()
  chip(960,110,'thành mạch kém đàn hồi',ramp(t,45.4,45.7,46.3,46.5),K.navy,K.white,44)
  chip(960,110,'máu dễ đông hơn',ramp(t,46.5,46.8,47.4,47.6),'#a01830',K.white,44)
  chip(960,110,'mảng xơ vữa có sẵn dễ vỡ hơn',ramp(t,47.7,48.0,49.8,50.07),K.yellow,K.navy,44)
}
// ---------- 50–58.9: các bệnh ----------
function diseases(t,s){
  rect(0,0,W,H,K.deep);starsBg(t,30,50)
  let cough=ramp(t,51.6,51.9,52.6,52.9)
  bust(960,780,.85,t,{body:K.blue,hair:'bun',mood:cough>.3?6:t>53.3?8:2,look:0,blinks:[50.6,56.6],tilt:.05*sin(t*1.2)})
  const items=[
    ['ho · hen suyễn',51.7,280,320,K.cyan,(x,y,u)=>lungs(x,y,.6*u,'#ff9ac8')],
    ['nhồi máu cơ tim',53.4,1640,320,K.red,(x,y,u)=>heart(x,y,.9*u,K.red,.08*max(0,sin(t*8)))],
    ['đột quỵ',54.3,280,760,K.violet,(x,y,u)=>{brain(x,y,.8*u,'#ff9ac8');if(t>54.4){save();fade(.5+.5*sin(t*6));dot(x+20*u,y-10*u,22*u,K.red);end()}}],
    ['COPD · tắc nghẽn phổi',56.5,1600,760,K.orange,(x,y,u)=>lungs(x,y,.6*u,'#b07a9a')],
    ['ung thư phổi',58.0,960,200,K.magenta,(x,y,u)=>{lungs(x,y,.5*u,'#ff9ac8');dot(x-30*u,y+20*u,16*u,'#2a1050')}]]
  for(const [lab,t0,x,y,col,ic] of items){let u=out(S(t0-.2,t0+.3,t));if(u<=0)continue
    save();fade(u);dot(x,y,130*u,col+'33');ic(x,y-10,u);end();chip(x,y+150,lab,u,col,K.white,34)}
}
// ---------- 58.9–65.6: IARC 2013 ----------
function iarc(t,s){
  rect(0,0,W,H,'#1a0a3a');starsBg(t,30,40)
  title('2013',960,200,120,K.yellow,S(58.9,59.3,t))
  chip(960,320,'Cơ quan Nghiên cứu Ung thư Quốc tế (IARC)',ramp(t,59.4,59.8,65.2,65.59),K.white,K.navy,40)
  // hồ sơ + con dấu
  let f=out(S(61.2,62.0,t))
  save(660,680+mix(500,0,f),-.06);rect(-260,-260,520,520,'#fff',30);for(let i=0;i<6;i++)rect(-200,-180+i*60,i%2?300:400,22,'#d8d4f0',11)
    text('Ô NHIỄM KHÔNG KHÍ',0,-210,30,K.navy,'center',900,VN);end()
  let g=out(S(61.8,62.6,t))
  save(1260,680+mix(500,0,g),.05);rect(-260,-260,520,520,'#fff',30);for(let i=0;i<6;i++)rect(-200,-180+i*60,i%2?300:400,22,'#d8d4f0',11)
    text('BỤI MỊN PM2.5',0,-210,30,K.navy,'center',900,VN);soot(0,80,60,t*.2,t,1);end()
  let st=S(63.6,63.9,t)
  if(st>0){for(const x of [660,1260]){save(x,760,-.2,mix(2.2,1,st));fade(st);ring(0,0,130,K.red,14);text('NHÓM 1',0,-10,50,K.red,'center',900,VN);text('gây ung thư',0,40,30,K.red,'center',800,VN);end()}}
  chip(960,1010,'tác nhân gây ung thư ở người',ramp(t,64.2,64.5,65.2,65.59),K.red,K.white,42)
}
// ---------- 65.6–71.6: 2019, muội than ở phía thai nhi của nhau thai ----------
function placenta(t,s){
  rect(0,0,W,H,'#3a1a5a')
  dot(960,560,520,'#ff9ac8');dot(960,560,470,'#ffb8d8')
  // thai nhi cuộn tròn
  save(980,600,.3);dot(0,0,150,'#ffc8a8');dot(-110,-130,105,'#ffc8a8');save(-110,-130);person(100,t,3,0,[],'#ffc8a8');end();dot(60,90,60,'#ffb898');end()
  // nhau thai
  path('M520 240 Q700 120 900 200 Q760 300 560 340Z','#c8325a')
  let d=S(67.4,68.3,t)
  for(let i=0;i<10;i++){let RR=rr(i+1200);save();fade(d);dot(620+RR()*240,210+RR()*90,6,'#1a1238');glow(620+RR()*240,210+RR()*90,18,'#ffffff',.2);end()}
  if(d>0){save(740,240,0,1+.05*sin(t*4));fade(d);ring(0,0,180,K.yellow,10,110);end()}
  title('2019',300,180,110,K.yellow,S(65.8,66.4,t))
  chip(960,960,'muội than ở phía thai nhi của nhau thai',ramp(t,67.5,67.9,70.4,70.8),K.yellow,K.navy,42)
  save();fade(S(70.9,71.6,t));rect(0,0,W,H,K.navy);end()
}
applyTrans({5.52:{type:'zoom',d:.7,x:960,y:600},12.74:{type:'iris',d:.75,x:480,y:330,col:K.yellow},15.98:{type:'stripes',d:.7},19.38:{type:'whip',d:.55},
  23.66:{type:'zoom',d:.7,x:960,y:500},30.15:{type:'iris',d:.75,x:960,y:540,col:'#e8f7ff'},36.42:{type:'whip',d:.5},38.9:{type:'zoom',d:.7,x:960,y:420},
  45.04:{type:'stripes',d:.7},50.07:{type:'iris',d:.75,x:960,y:540,col:K.deep},58.88:{type:'zoom',d:.7,x:960,y:540},65.59:{type:'iris',d:.8,x:960,y:560,col:'#ff9ac8'}})
