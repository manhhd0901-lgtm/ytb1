// ===== PHẦN 6 · Phế nang + đại thực bào (≈64 s) =====
films.custom={
  title:'PM2.5 · Phần 6',duration:64.3,
  shots:[
    [0,'Phế nang',alveoli],[3.83,'Hàng trăm triệu',millions],[6.45,'70 m²',flat70],[10.73,'Bức tường mỏng',wall],
    [19.72,'Lắng xuống',settle],[30.37,'Đại thực bào',macro],[40.42,'Stress oxy hoá',oxid],[47.01,'Báo động',alarm],
    [53.49,'Hàng triệu hạt',purpleDay],[59.01,'Nhỏ hơn nữa',tinier]
  ],
  blur:[[3.6,4.4],[6.2,7.0],[10.5,11.3],[19.5,20.3],[30.1,30.9],[53.3,54.0],[58.8,59.6]],
  cues:[[5.1,'ping'],[10.1,'ping'],[13.6,'hit'],[19.0,'hit'],[35.5,'sweep'],[39.5,'hit'],[46.2,'ping'],[49.2,'ping'],[52.2,'hit'],[57.9,'hit']]
}
function grape(x,y,r,t,seed,col='#ff7ab8'){ // chùm phế nang
  let R=rr(seed)
  for(let i=0;i<9;i++){let a=i/9*tau+R()*.3,d=r*(.55+.1*R()),br=r*(.38+.08*R())*(1+.04*sin(t*2+i))
    dot(x+d*cos(a),y+d*sin(a),br,col);dot(x+d*cos(a)+br*.25,y+d*sin(a)+br*.2,br*.72,dark(col,.12));hla(x+d*cos(a),y+d*sin(a),br*.7,-2.6,-2,br*.12,'#ffffff77')}
  dot(x,y,r*.45,dark(col,.2))
}
function capillary(x,y,r,t){c.beginPath();for(let k=0;k<=40;k++){let a=k/40*tau;c.lineTo(x+(r*1.05+12*sin(a*5+t))*cos(a),y+(r*1.05+12*sin(a*5+t))*sin(a))}pen('#ff3d5a',16)}
function pinkBg(t,col='#ff9ac8'){rect(0,0,W,H,col)
  for(let i=0;i<9;i++){let RR=rr(i+600),x=mod(RR()*W+t*(30+40*RR()),W+500)-250,y=150+RR()*700+40*sin(t*.6+i);dot(x,y,120+RR()*160,'#ffffff1c')}
  dot(960,600,820+20*sin(t*.9),'#ffb0d4',480+14*sin(t*.9))
  c.beginPath();c.moveTo(-50,1100);for(let x=-50;x<=1970;x+=40)c.lineTo(x,900+170*(1-((x-960)/1010)**2)+9*sin(x/60-t*3));c.lineTo(1970,1100);c.closePath();fill(col==='#ff9ac8'?'#ff5aa8':dark(col,.2))
}
// ---------- 0–3.8: tới phế nang ----------
function alveoli(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,40,70)
  let z=mix(2.2,1,out(S(0,2.4,t)))
  save(960,560,0,z)
  rect(-30,-700,60,420,'#ff5aa8',30)
  capillary(0,0,300,t);grape(0,0,300,t,7)
  // oxy (xanh) đi vào máu (đỏ)
  for(let i=0;i<16;i++){let a=mod(t*.5+i/16,1),ang=i/16*tau;dot(cos(ang)*mix(160,360,a),sin(ang)*mix(160,360,a),9,mixCol('#38e1ff','#ff3d5a',a))}
  soot(mix(0,40,S(0,3,t)),mix(-420,-60,ss(S(0,3,t))),18,t,t,1)
  end()
  chip(960,110,'phế nang · túi khí nhỏ',ramp(t,.6,1.0,3.4,3.83),K.pink,K.white,44)
  chip(1500,880,'oxy → máu',ramp(t,2.6,2.9,3.4,3.83),K.cyan,K.navy,38)
}
// ---------- 3.8–6.45: hàng trăm triệu túi khí ----------
function millions(t,s){
  rect(0,0,W,H,'#ffd0ea')
  let z=mix(1.6,.6,out(S(3.83,6.3,t)))
  save(960,540,0,z)
  for(let i=-8;i<=8;i++)for(let j=-6;j<=6;j++){let ox=i*230+(j%2)*115,oy=j*200;if(abs(ox)>1800/z||abs(oy)>1100/z)continue;grape(ox,oy,95,t,i*31+j*7+200,j%2?'#ff7ab8':'#ff5aa8')}
  end()
  save();fade(.9);rect(510,380,900,220,K.navy+'dd',60);end()
  title('HÀNG TRĂM TRIỆU',960,520,96,K.yellow,S(4.5,4.9,t))
  chip(960,700,'túi khí trong phổi bạn',ramp(t,5.0,5.3,6.1,6.45),K.navy,K.white,40)
}
// ---------- 6.45–10.7: trải phẳng ≈ căn hộ 70 m² ----------
function flat70(t,s){
  rect(0,0,W,H,K.mint)
  let R=rr(12);for(let i=0;i<12;i++)dot(R()*W,R()*H,60+R()*140,'#7affd8aa')
  let u=out(S(6.7,8.6,t))
  // các túi khí "duỗi" thành sàn nhà
  save(960,600,0,1,mix(.15,1,u))
  rect(-560,-300,1120,600,mixCol('#ff7ab8','#ffe2b8',u),30)
  if(u>.6){save();fade(S(.6,1,u))
    rect(-560,-300,1120,10,'#5a3a2a');rect(-560,290,1120,10,'#5a3a2a');rect(-560,-300,10,600,'#5a3a2a');rect(550,-300,10,600,'#5a3a2a')
    rect(-100,-300,10,360,'#5a3a2a');rect(200,-60,360,10,'#5a3a2a')
    rect(-500,-240,300,140,K.blue,20);rect(-500,-100,120,140,K.blue,20)    // sofa
    rect(-40,-240,220,160,'#ff7ab8',20);rect(-40,-240,220,40,'#fff',14)     // giường
    dot(380,140,80,'#c8622e');dot(380,140,50,'#e8a21a')                     // bàn
    rect(260,-260,260,140,'#3fefc0',14)                                       // bếp
    end()}
  if(u<.6){for(let i=0;i<16;i++)dot(-500+i*66,0,30*(1-u),'#ff5aa8',60*(1-u))}
  end()
  title('≈ 70 m²',960,180,110,K.navy,S(9.6,10.0,t),'#ffffff')
  chip(960,1000,'rộng cỡ một căn hộ',ramp(t,9.0,9.4,10.4,10.73),K.navy,K.white,40)
}
// ---------- 10.7–19.7: bức tường mỏng chưa tới 1 micromet ----------
function wall(t,s){
  let z=mix(1,1.1,S(10.7,19.7,t))
  save(960,540,0,z);c.translate(-960,-540)
  rect(0,0,W,520,'#9fd8ff');for(let i=0;i<8;i++)dot(mod(i*300+t*40,W+200)-100,180+(i%3)*90,80,'#bfe6ff')
  rect(0,520,W,40,'#ff7ab8');rect(0,520,W,10,'#ffd0ea')
  rect(0,560,W,520,'#ff3d5a');rect(0,560,W,30,'#d92d4a')
  for(let i=0;i<9;i++){let x=mod(i*260-t*160,W+300)-150;dot(x,800+40*sin(i),90,'#ff6a7a',50);dot(x,800+40*sin(i),40,'#d92d4a',20)}
  // oxy đi qua
  let ox=S(15.6,16.2,t)*(1-S(17.6,18.4,t))
  for(let i=0;i<20;i++){let a=mod(t*.6+i/20,1);save();fade(ox);dot(80+i*92,mix(300,820,a),12,K.cyan);end()}
  // thước đo
  let m=ramp(t,12.9,13.3,14.0,14.3)
  if(m>0){save();fade(m);arrow(1500,420,1500,515,K.navy,10);arrow(1500,665,1500,565,K.navy,10);end();chip(1700,540,'< 1 micromet',m,K.navy,K.yellow,44)}
  // điểm yếu
  let wk=S(17.8,18.6,t)
  if(wk>0){save(960,540,0,.7+.3*out(wk));fade(wk);poly([0,-110,100,70,-100,70],K.yellow);rect(-10,-50,20,70,K.navy,10);dot(0,45,12,K.navy);end()}
  end()
  chip(500,110,'không khí',ramp(t,11.0,11.3,19.3,19.72),'#ffffff',K.navy,38)
  chip(500,1000,'dòng máu',ramp(t,12.3,12.6,19.3,19.72),'#ffffff',K.red,38)
  chip(960,110,'trao đổi oxy rất giỏi',ramp(t,15.6,16.0,17.3,17.62),K.cyan,K.navy,44)
  chip(960,110,'nhưng cũng là điểm yếu',ramp(t,18.6,19.0,19.4,19.72),K.yellow,K.navy,44)
}
// ---------- 19.7–30.4: trôi lờ đờ rồi lắng xuống ----------
function settle(t,s){
  pinkBg(t)
  let still=S(20.5,22.5,t),land=S(25.6,26.8,t)
  for(let i=0;i<14;i++){let RR=rr(i+30),x0=200+RR()*1520,y0=200+RR()*500
    let x=x0+30*sin(t*(.4+RR()*.6)+i)*(1-land),y=mix(y0+30*cos(t*(.5+RR()*.4)+i),940+40*sin(x0/300),land*S(RR()*.3,1,land))
    if(i===0){soot(x,y,24,t*.3,t,1)}else mote(x,y,8+RR()*8,i,'#3a2a78')}
  // luồng khí đứng yên: mũi tên chậm dần
  for(let k=0;k<5;k++){let a=mod(t*(1-still*.9)*.6+k/5,1);save();fade((1-still)*.6);arrow(200+a*1400,150+k*40,260+a*1400,150+k*40,'#ffffff',8);end()}
  let esc=ramp(t,27.9,28.3,30.0,30.37)
  if(esc>0){save(1560,300,0,.8);fade(esc);for(let k=0;k<5;k++)rect(-160+k*60,60-k*40,70,24,'#b4ff3c',8);c.beginPath();c.moveTo(-200,-120);c.lineTo(200,160);c.moveTo(200,-120);c.lineTo(-200,160);pen(K.red,30);end()}
  chip(960,110,'luồng khí gần như đứng yên',ramp(t,20.4,20.8,22.4,22.78),K.white,K.navy,44)
  chip(960,110,'trôi lờ đờ',ramp(t,24.6,24.9,25.5,25.8),K.white,K.navy,44)
  chip(960,110,'lắng xuống thành phế nang',ramp(t,25.9,26.2,27.5,27.8),K.magenta,K.white,44)
  chip(1560,520,'không có thang cuốn',esc,K.red,K.white,38)
}
// ---------- đại thực bào ----------
function macrophage(x,y,r,t,o={}){
  let {mood=0,swell=0,look=0,full=0,red=0}=o
  let col=mixCol('#c9b8ff','#ff8a9a',red),R=rr(3)
  save(x,y,0,1+swell*.15)
  glow(0,0,r*1.6,col.slice(0,7),.25)
  c.beginPath();for(let k=0;k<=60;k++){let a=k/60*tau,rr2=r*(1+.12*sin(a*5+t*1.6)+.06*sin(a*3-t*2.3)+(o.reach?o.reach*max(0,cos(a-(o.reachA||0)))**6*.8:0));c.lineTo(rr2*cos(a),rr2*sin(a))}c.closePath();fill(col)
  c.beginPath();for(let k=0;k<=60;k++){let a=k/60*tau,rr2=r*.8*(1+.1*sin(a*5+t*1.6));c.lineTo(rr2*cos(a)+r*.08,rr2*sin(a)+r*.1)}c.closePath();fill(dark(col,.1))
  dot(-r*.35,r*.25,r*.28,dark(col,.35))    // nhân
  for(let i=0;i<6;i++)dot(-r*.5+R()*r,-r*.5+R()*r,r*.06,light(col,.3))
  hla(0,0,r*.85,-2.6,-2.0,r*.06,'#ffffff88')
  // mặt (tế bào được phép có mặt; hạt bụi thì không)
  save(r*.15,-r*.2);person(r*.42,t,mood,look,[31.2,37.3,44.5,50.2,60.3],light(col,.08));end()
  end()
}
function macro(t,s){
  pinkBg(t)
  let come=out(S(30.4,32.0,t)),eat=S(35.3,36.6,t),dig=S(36.6,37.7,t),fail=S(38.0,38.8,t)
  let mx=mix(-300,860,come),my=760+10*sin(t*1.5)
  // hạt bụi nằm trên thành
  let px=mix(1240,mx+70,eat),py=mix(930,my+95,eat)
  if(eat<1)soot(px,py,26,t*.2,t,1)
  macrophage(mx,my,190,t,{mood:fail>.5?8:eat>.5?4:1,look:.7,reach:S(34.6,35.4,t)*(1-eat),reachA:.4})
  if(eat>0){save();fade(.85*eat);soot(px,py,26,t*.2,t,1);end()}
  if(dig>0&&fail<1){for(let k=0;k<8;k++){let a=mod(t*1.5+k/8,1);save();fade(dig*(1-fail)*(1-a));dot(mx+40+60*cos(k),my-a*80,8+a*10,'#e8ffd0');end()}}
  if(fail>0){save();fade(fail);for(const j of [-1,1])path(`M${mx+j*150} ${my-140} q${j*10} 30 0 40 q${-j*10} -10 0 -40Z`,'#9fd8ff');end()}
  title('ĐẠI THỰC BÀO',960,170,90,K.white,ramp(t,31.8,32.2,34.6,35.0),K.magenta)
  chip(960,290,'tế bào miễn dịch nuốt vật lạ',ramp(t,32.6,33.0,34.6,35.0),K.white,K.magenta,40)
  chip(960,170,'cố tiêu hoá',ramp(t,36.5,36.8,37.5,37.72),K.lime,K.navy,44)
  chip(960,170,'muội than, kim loại: không tiêu hoá được',ramp(t,38.0,38.4,40.0,40.42),K.navy,K.white,44)
}
// ---------- 40.4–47: stress oxy hoá ----------
function oxid(t,s){
  rect(0,0,W,H,'#3a1a6a')
  let z=mix(1.4,1,out(S(40.4,41.6,t)))
  save(960,560,0,z)
  dot(0,0,700,'#c9b8ff33');dot(0,0,560,'#c9b8ff44')
  // bào quan
  for(let i=0;i<7;i++){let a=i/7*tau+.3,d=380;save(d*cos(a),d*sin(a)*.8,a);rect(-70,-30,140,60,'#9fb8ff',30);for(let k=0;k<4;k++)rect(-50+k*28,-20,12,40,'#7f98e0',6);end()}
  soot(0,0,130,t*.2,t,1)
  // phân tử hoạt tính bắn ra
  let em=S(42.4,43.0,t)
  for(let i=0;i<22;i++){let a=mod(t*.7+i/22,1),ang=i*2.4,d=mix(140,560,a);save(d*cos(ang),d*sin(ang)*.8,t*4+i);fade(em*(1-a*.6))
    poly([0,-22,6,-6,22,0,6,6,0,22,-6,6,-22,0,-6,-6],i%2?K.yellow:'#ff5a5a');end()}
  end()
  chip(960,110,'phân tử hoạt tính gây hại tế bào',ramp(t,42.6,43.0,45.4,45.8),K.yellow,K.navy,44)
  title('STRESS OXY HOÁ',960,960,96,K.white,ramp(t,45.9,46.3,46.7,47.01),'#ff5a5a')
}
// ---------- 47–53.5: báo động, gọi thêm tế bào, ổ viêm ----------
function alarm(t,s){
  let inf=S(51.6,52.8,t)
  pinkBg(t,mixCol('#ff9ac8','#ff5a6a',inf*.6))
  let sw=S(47.0,48.0,t)
  macrophage(960,640,190,t,{mood:1,swell:sw,red:sw*.5+inf*.3,look:0})
  save();fade(.85);soot(1020,745,24,t*.2,t,1);end()
  // vòng báo động
  let al=S(48.4,48.8,t)
  for(let k=0;k<4;k++){let a=mod(t*.9+k/4,1);save();fade(al*(1-a));ring(960,640,220+a*700,'#ff3d5a',14);end()}
  // tế bào miễn dịch kéo tới
  let cm=S(49.6,51.2,t)
  for(let i=0;i<6;i++){let ang=i/6*tau+.5,d=mix(1300,360,cm),x=960+d*cos(ang),y=640+d*sin(ang)*.6
    macrophage(x,y,70,t+i,{mood:i%2?1:7,look:-cos(ang),red:inf*.3})}
  glow(960,640,700,'#ff3d5a',.5*inf)
  chip(960,110,'tế bào quá tải',ramp(t,47.2,47.6,48.3,48.6),K.white,K.red,44)
  chip(960,110,'phát tín hiệu báo động',ramp(t,48.6,48.9,49.6,49.9),K.red,K.white,44)
  chip(960,110,'gọi thêm tế bào miễn dịch',ramp(t,49.9,50.2,51.4,51.7),K.white,K.navy,44)
  title('MỘT Ổ VIÊM NHỎ',960,240,90,K.white,ramp(t,51.8,52.2,53.1,53.49),K.red)
}
// ---------- 53.5–59: một hạt thì không sao… nhưng ngày tím ----------
function purpleDay(t,s){
  let p=S(55.4,56.4,t)
  rect(0,0,W,H,mixCol(K.mint,'#3a1a8a',p))
  if(p<1){save();fade(1-p);soot(960,560,90,t*.3,t,1);let ok=S(54.5,54.9,t);if(ok>0){save(1240,400,0,ok);dot(0,0,80,K.lime);c.beginPath();c.moveTo(-34,0);c.lineTo(-8,26);c.lineTo(38,-24);pen(K.navy,18);end()}
    chip(960,860,'một hạt: không sao',ramp(t,53.7,54.0,55.2,55.5),K.navy,K.white,44);end()}
  if(p>0){let n=round(mix(0,2600,S(56.0,58.6,t)))
    for(let i=0;i<n;i++){let RR=rr(i+50),x=RR()*W,y=mod(RR()*H+t*(40+60*RR()),H+40)-20;mote(x,y,3+RR()*6,i,['#7a64ff','#a24ae0','#5a6aff'][i%3])}
    save();fade(.9*S(56.6,57.0,t));rect(460,420,1000,220,K.navy+'dd',60);end()
    title('HÀNG TRIỆU HẠT',960,570,96,K.yellow,S(57.4,57.8,t))
    chip(960,720,'mỗi hơi thở · một ngày tím',ramp(t,56.6,57.0,58.6,59.01),K.violet,K.white,40)}
}
// ---------- 59–64.3: có hạt nhỏ hơn nữa, người gác cổng không kịp bắt ----------
function tinier(t,s){
  pinkBg(t)
  macrophage(760,640,170,t,{mood:t>61.6?1:0,look:mix(-.5,.8,S(60,62.4,t)),reach:ramp(t,61.4,61.8,62.6,63),reachA:0})
  for(let i=0;i<14;i++){let RR=rr(i+80),a=S(59.4+i*.12,62.4+i*.12,t),x=mix(300+RR()*200,1300+RR()*400,a),y=mix(300+RR()*300,1000,a*a)
    dot(x,y,5,'#2a1050');glow(x,y,24,'#ffffff',.3)}
  chip(960,110,'những hạt còn nhỏ hơn nữa',ramp(t,59.6,60.0,60.6,60.9),K.navy,K.white,44)
  chip(960,110,'người gác cổng không kịp bắt',ramp(t,61.2,61.6,63.6,64.0),K.yellow,K.navy,44)
  save();fade(S(63.7,64.3,t));rect(0,0,W,H,K.navy);end()
}
applyTrans({3.83:{type:'zoom',d:.75,x:960,y:560},6.45:{type:'iris',d:.8,x:960,y:600,col:K.mint},10.73:{type:'stripes',d:.75},19.72:{type:'zoom',d:.75,x:960,y:540},
  30.37:{type:'whip',d:.6},40.42:{type:'zoom',d:.7,x:960,y:600},47.01:{type:'iris',d:.8,x:960,y:640,col:K.red},53.49:{type:'stripes',d:.75},59.01:{type:'whip',d:.6}})
