// ===== PHẦN 5 · Hít vào, mũi, họng, thang cuốn chất nhầy, cây phế quản (≈55 s) =====
films.custom={
  title:'PM2.5 · Phần 5',duration:55.3,
  shots:[
    [0,'Hít một hơi',breath],[5.33,'10.000 lít',liters],[8.54,'Cửa mũi',noseGate],[16.93,'Xuống họng',airway],
    [21.01,'Kích thước',sizes],[30.49,'Thang cuốn',escalator],[44.54,'Cây phế quản',tree]
  ],
  blur:[[5.1,5.9],[8.3,9.1],[16.7,17.5],[20.8,21.6],[30.3,31.0],[44.3,45.1]],
  cues:[[3.3,'ping'],[7.9,'hit'],[13.2,'ping'],[16.2,'sweep'],[23.7,'ping'],[26.6,'ping'],[38.3,'ping'],[50.2,'ping']]
}
// ---------- 0–5.3: người lái xe hít một hơi ----------
function breath(t,s){
  rect(0,0,W,H,grad(0,0,0,H,'#3a1a8a','#7a3ad0','#ff7ab8'))
  smogBlobs(t,.8,'#ff8acb',200,5,14)
  let inh=S(.9,2.0,t)*(1-S(4.4,5.3,t))
  save(760,820,0,1+.04*inh)
  bust(0,0,1.05,t,{body:K.violet,hair:'none',mood:inh>.5?0:5,look:.7,lookY:-.2,skin:SKINS[0],blinks:[3.9]})
  // mũ bảo hiểm
  save(0,-45,0,1.05);path('M-200 -10 Q-205 -250 0 -260 Q205 -250 200 -10 Q120 -60 0 -62 Q-120 -60 -200 -10Z',K.yellow);path('M40 -258 Q205 -250 200 -10 Q140 -50 40 -58Z',dark(K.yellow,.2));rect(-210,-40,420,40,dark(K.yellow,.3),20);end()
  end()
  // luồng khí vào mũi
  let nx=760+.16*190*1.05*0.7,ny=820+40
  for(let i=0;i<60;i++){let RR=rr(i+11),a=mod(t*.9+RR(),1)*inh,sx=nx+700+RR()*500,sy=ny-300+RR()*600
    let x=mix(sx,nx,a*a),y=mix(sy,ny,a*a);save();fade(inh*(1-a*.7));mote(x,y,4+RR()*5,i,'#2a1050');end()}
  soot(mix(1700,nx+40,ss(S(1.0,4.4,t))),mix(380,ny,ss(S(1.0,4.4,t))),mix(40,10,S(1,4.4,t)),t,t,1)
  // phổi lớn dần
  save(1560,700,0,.6+.15*inh);for(const j of [-1,1])path(`M${j*20} -80 Q${j*160} -150 ${j*170} 40 Q${j*170} 160 ${j*60} 150 Q${j*20} 140 ${j*20} 40Z`,'#ff7ab8');rect(-12,-180,24,120,'#ffd0ea',12);end()
  chip(1560,420,'≈ 0,5 lít mỗi lần hít',ramp(t,3.2,3.6,5.0,5.33),K.white,K.navy,40)
  chip(960,110,'người lái xe hít một hơi',ramp(t,.2,.6,1.8,2.1),K.yellow,K.navy,44)
}
// ---------- 5.3–8.5: hơn 10.000 lít mỗi ngày ----------
function liters(t,s){
  rect(0,0,W,H,K.mint)
  let R=rr(4);for(let i=0;i<14;i++)dot(R()*W,R()*H,60+R()*140,'#7affd8aa')
  let n=floor(mix(0,96,S(5.6,8.0,t)))
  for(let i=0;i<n;i++){let col=i%16,row=floor(i/16),x=360+col*80,y=980-row*100,pop=out(S(5.6+i*.02,5.8+i*.02,t))
    save(x,y,0,pop);rect(-34,-60,68,100,'#bfe6ffcc',18);rect(-18,-80,36,24,'#7fb8ff',8);rect(10,-50,16,80,'#ffffff77',8);end()}
  let v=fmtN(mix(0,10000,out(S(5.8,8.1,t))))
  save();fade(.9);rect(560,120,800,180,K.navy+'dd',50);end()
  title((t>8.0?'> ':'')+v+' lít',960,250,110,K.yellow,S(5.5,5.8,t))
  chip(960,370,'mỗi ngày',ramp(t,5.6,6.0,8.2,8.54),K.navy,K.white,40)
}
// ---------- 8.5–16.9: hàng rào ở cửa mũi ----------
function noseGate(t,s){
  rect(0,0,W,H,'#ff7ab8')
  let rings=['#ff5aa8','#f23f96','#d92d86','#b51f74','#8a1460','#5a0c48','#2e0634']
  for(const [i,col] of rings.entries()){let k=1-i*.13,wob=8*sin(t*1.5+i);dot(960+wob,540,1150*k,col,700*k)}
  for(let i=0;i<24;i++){let RR=rr(i+900),a=RR()*tau,d=mod(RR()*1200-t*500*(.5+RR()),1200),l=60+RR()*80;save(960+cos(a)*d,540+sin(a)*d*.6,a);fade(.35);rect(0,-4,l,8,'#ffd0ea',4);end()}
  // lông mũi
  for(let L=0;L<2;L++){let R=rr(70+L)
    for(let i=0;i<22;i++){let side=i%2?1:-1,bx=R()*W,len=(240+R()*300)*(1+L*.3),sway=sin(t*2+i)*.1
      save(bx,side>0?H+20:-20,(side>0?0:pi)+(R()-.5)*.6+sway);path('M-18 0 Q-6 '+(-len*.6)+' 0 '+(-len)+' Q6 '+(-len*.6)+' 18 0Z',L?'#2a0630':'#5a0c48');hl(-6,-30,-3,-len*.5,5,'#ffffff22');end()}}
  // hạt to bị giữ lại
  let R=rr(15)
  for(let i=0;i<9;i++){let tx=R()*W,ty=R()>.5?140+R()*120:H-140-R()*120,arrive=S(11.6+i*.25,12.9+i*.25,t)
    let x=mix(960+(R()-.5)*300,tx,arrive),y=mix(540,ty,arrive),r=mix(6,46,S(11.4,12.4,t))
    if(t<11.4)continue
    mote(x,y,r,i+40,'#8a7ac0');if(arrive>.95)dot(x,y+r*.4,r*1.25,K.lime+'cc',r*.55)}
  // hạt của chúng ta lướt qua
  let pass=S(15.0,16.9,t)
  soot(960+160*sin(t*1.7)*(1-pass),540+80*cos(t*1.3)*(1-pass),mix(60,10,pass),t*.8,t,1)
  chip(960,130,'hàng rào ở cửa mũi',ramp(t,8.8,9.2,11.0,11.4),K.white,K.magenta,44)
  chip(960,130,'lông mũi giữ hạt bụi to',ramp(t,11.6,12.0,14.3,14.66),K.lime,K.navy,44)
  chip(960,130,'hạt của chúng ta quá nhỏ',ramp(t,14.8,15.2,16.5,16.93),K.yellow,K.navy,44)
}
// ---------- 17–21: theo luồng khí xuống họng (mặt cắt đầu) ----------
function headSection(t){
  // đầu nhìn ngang, mặt cắt
  path('M520 980 L520 640 Q440 600 430 520 Q300 520 330 420 Q300 380 360 330 Q330 150 560 80 Q840 0 1040 160 Q1200 300 1150 560 Q1120 760 1000 820 L1000 980Z','#ffcfa8')
  path('M760 0 Q1020 40 1100 220 Q1200 420 1150 560 Q1120 760 1000 820 L1000 980 L760 980Z','#f2b48c')
  // khoang mũi + họng + khí quản
  path('M360 380 Q470 330 640 360 Q720 380 740 440 Q760 520 760 600 L760 980 L690 980 L690 620 Q680 520 640 470 Q560 430 380 430Z','#ff5aa8')
  path('M380 440 Q560 440 640 480 Q675 520 690 620 L690 980 L740 980 L740 610 Q730 520 700 480','#d92d86')
  for(let i=0;i<4;i++)path(`M${430+i*60} 360 Q${450+i*60} 400 ${430+i*60} 430`,'#d92d86',10)
  // lưỡi
  path('M460 520 Q560 480 660 540 Q620 600 480 590Z','#ff7a9a')
}
function airway(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,8,60)
  let z=mix(1,1.15,S(16.9,21,t))
  save(960,540,0,z);c.translate(-860,-560)
  headSection(t)
  // đường đi của hạt bụi
  let u=ss(S(17.2,20.6,t)),pts=[[300,400],[480,395],[640,410],[715,500],[725,620],[725,900],[725,1100]]
  let k=u*(pts.length-1),i=min(pts.length-2,floor(k)),f=k-i,px=mix(pts[i][0],pts[i+1][0],f),py=mix(pts[i][1],pts[i+1][1],f)
  c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let j=1;j<=i;j++)c.lineTo(pts[j][0],pts[j][1]);c.lineTo(px,py);c.setLineDash([16,16]);pen('#ffffffaa',6);c.setLineDash([])
  for(let j=0;j<12;j++){let a=mod(t*1.2+j/12,1),kk=a*(pts.length-1),ii=min(pts.length-2,floor(kk)),ff=kk-ii;save();fade(.6);dot(mix(pts[ii][0],pts[ii+1][0],ff),mix(pts[ii][1],pts[ii+1][1],ff),8,'#ffffff');end()}
  soot(px,py,22,t,t,1)
  end()
  chip(1450,300,'theo luồng khí',ramp(t,17.3,17.7,18.9,19.2),K.cyan,K.navy,40)
  chip(1450,300,'lướt qua mọi chướng ngại',ramp(t,19.2,19.5,20.2,20.5),K.yellow,K.navy,40)
  chip(1450,420,'rơi xuống cổ họng',ramp(t,19.8,20.1,20.7,21.01),K.magenta,K.white,40)
}
// ---------- 21–30.5: kích thước quyết định tất cả ----------
function sizes(t,s){
  rect(0,0,W,H,K.yellow)
  let R=rr(19);for(let i=0;i<12;i++)dot(R()*W,R()*H,60+R()*140,'#ffe27aaa')
  // thang độ sâu: mũi → họng → phế quản → phế nang
  let lv=[['mũi',260],['họng',460],['phế quản',660],['phế nang',880]]
  save(0,0)
  rect(1160,180,90,780,K.navy,45)
  for(const [i,[l,y]] of lv.entries()){dot(1205,y,34,[K.pink,K.magenta,K.violet,PURPLE][i]);text(l,1280,y+14,42,K.navy,'left',900,VN)}
  end()
  // hạt 10 µm dừng ở mũi/họng
  let a=S(23.0,24.6,t),bx=mix(560,1205,S(23,23.6,t)),by=mix(160,mix(260,430,S(23.6,24.6,t)),S(23,23.6,t))
  if(t>22.7){save();fade(S(22.7,23.0,t));dot(bx,by,60,'#8a7ac0');hla(bx,by,44,-2.6,-2,10,'#ffffff88');end();chip(560,170,'10 micromet',ramp(t,22.9,23.3,29.8,30.2),'#8a7ac0',K.white,40)}
  if(a>.95){save();fade(S(24.6,25.0,t));dot(bx,by+30,74,K.lime+'aa',40);end()}
  // hạt 1–2 µm đi sâu
  let d=ss(S(26.6,29.6,t)),sx=mix(560,1205,S(26.4,26.9,t)),sy=mix(560,880,d)
  if(t>26.2){soot(sx,sy+(1-d)*0,14,t,t,1);chip(560,560,'1–2 micromet',ramp(t,26.3,26.7,29.8,30.2),K.navy,K.white,40)}
  if(d>.05){c.beginPath();c.moveTo(1205,260);c.lineTo(1205,sy);c.setLineDash([14,14]);pen(K.navy,6);c.setLineDash([])}
  title('KÍCH THƯỚC QUYẾT ĐỊNH TẤT CẢ',960,110,64,K.navy,ramp(t,21.1,21.5,22.5,22.9),'#ffffff')
  chip(1600,880,'đi sâu hơn rất nhiều',ramp(t,29.0,29.3,30.1,30.49),K.magenta,K.white,40)
}
// ---------- 30.5–44.5: thang cuốn chất nhầy ----------
function escalator(t,s){
  rect(0,0,W,H,'#ffb0d0')
  // tế bào thành khí quản
  for(let i=0;i<12;i++){let x=i*170-20;rect(x,760,160,320,'#ff7ab8',40);rect(x+100,760,60,320,'#e85a9a',30);dot(x+70,900,34,'#b51f74')}
  // lông mao đập theo sóng
  let beat=S(34.9,35.6,t)
  for(let i=0;i<70;i++){let x=i*28,ph=sin(t*7-i*.45)*.6*beat
    save(x,760,ph);rect(-6,-130,12,130,'#ffd0ea',6);end()}
  // lớp nhầy trôi lên (sang phải = lên họng)
  let mk=S(33.4,34.2,t),flow=S(37.8,38.6,t)
  if(mk>0){save();fade(mk*.9);rect(-50,520,W+100,120,'#b4ff3c99',50);for(let i=0;i<20;i++){let x=mod(i*130+t*180*flow,W+200)-100;dot(x,580+10*sin(i),40,'#d8ff8a88',20)}end()}
  // bụi bẩn trên lớp nhầy
  for(let i=0;i<18;i++){let RR=rr(i+3),x=mod(RR()*W+t*180*flow,W+200)-100;if(mk>0)mote(x,560+RR()*40,8+RR()*10,i,'#3a2a78')}
  // mũi tên "lên họng"
  let ar=ramp(t,38.7,39.0,41.6,41.9);if(ar>0){save();fade(ar);arrow(1200,400,1700,400,K.navy,26);end();chip(1450,320,'ngược lên cổ họng',ar,K.navy,K.white,38)}
  // hạt mịn bay lơ lửng phía trên, không bị dính
  let fine=S(44.0,44.5,t)
  soot(mix(300,1600,S(42,44.5,t)),300+30*sin(t*2),20,t,t,S(41.8,42.2,t))
  chip(960,110,'lớp phòng thủ thứ hai: khí quản',ramp(t,30.7,31.1,32.4,32.7),K.white,K.magenta,44)
  chip(960,110,'chất nhầy dính',ramp(t,33.6,34.0,34.6,34.9),K.lime,K.navy,44)
  chip(960,110,'lông mao đập liên tục',ramp(t,35.2,35.6,37.0,37.3),K.white,K.navy,44)
  title('THANG CUỐN',960,240,100,K.navy,ramp(t,37.9,38.3,40.6,41.0),'#ffffff')
  chip(960,110,'ho hoặc nuốt đi',ramp(t,40.8,41.1,41.9,42.2),K.yellow,K.navy,44)
  chip(960,110,'hạt mịn trôi theo luồng khí',ramp(t,42.6,42.9,44.2,44.54),K.navy,K.white,44)
  // người ho nhỏ ở góc
  let co=ramp(t,40.8,41.0,41.8,42.0);if(co>0){save(1700,960);fade(co);bust(0,0,.35,t,{body:K.cyan,hair:'short',mood:6,look:-.5,skin:SKINS[1]});end()}
}
// ---------- 44.5–55.3: cây phế quản chia nhánh hơn 20 lần ----------
function branch(x,y,a,len,w,d,maxD,t,pathArr){
  if(d>maxD||len<4)return
  let x2=x+len*cos(a),y2=y+len*sin(a),f=sat(maxD-d)
  c.beginPath();c.moveTo(x,y);c.lineTo(x+(x2-x)*min(1,f),y+(y2-y)*min(1,f));pen(d<3?'#ff5aa8':mixCol('#ff5aa8','#ffd0ea',d/9),w)
  if(f<1)return
  let sp=.42+.06*sin(d*1.7)
  branch(x2,y2,a-sp,len*.78,w*.72,d+1,maxD,t,pathArr)
  branch(x2,y2,a+sp,len*.78,w*.72,d+1,maxD,t,pathArr)
}
function tree(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,30,80)
  let depth=mix(0,10,S(44.8,52.8,t)),z=mix(1,1.5,S(49,55.3,t))
  save(960,520,0,z);c.translate(-960,-400)
  rect(940,-200,40,320,'#ff5aa8',20)
  branch(960,110,pi/2,190,38,0,depth,t)
  // hạt bụi đi xuống theo các nhánh (trái, phải xen kẽ)
  let k=S(45.2,53.3,t)*min(depth,9),x=960,y=110,a=pi/2,len=190
  for(let d=0;d<floor(k);d++){x+=len*cos(a);y+=len*sin(a);a+=(d%2?.44:-.44);len*=.78}
  let f=k-floor(k);soot(x+len*cos(a)*f,y+len*sin(a)*f,mix(20,8,k/9),t,t,1)
  end()
  chip(960,110,'đi qua nhánh này đến nhánh khác',ramp(t,46.8,47.2,48.3,48.62),K.white,K.navy,44)
  let gen=floor(mix(1,20,S(48.8,50.6,t)))
  if(t>48.6){save();fade(S(48.6,49,t));rect(1440,840,420,150,K.navy+'dd',40);text('chia nhánh',1650,895,32,'#ffffffaa','center',800,VN);text((t>50.6?'> ':'')+gen+' lần',1650,965,64,K.yellow,'center',900,VN);end()}
  title('TỚI TẬN CÙNG',960,200,80,K.white,ramp(t,52.6,53.0,54.6,55.0))
  save();fade(S(54.7,55.3,t));rect(0,0,W,H,K.navy);end()
}
applyTrans({5.33:{type:'iris',d:.8,x:1560,y:700,col:K.mint},8.54:{type:'zoom',d:.75,x:960,y:540},16.93:{type:'whip',d:.6},21.01:{type:'stripes',d:.75},
  30.49:{type:'zoom',d:.7,x:960,y:700},44.54:{type:'iris',d:.8,x:960,y:540,col:K.pink}})
