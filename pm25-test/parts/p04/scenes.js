// ===== PHẦN 4 · Mẹo 4–5 + bên trong hạt bụi (≈54 s) =====
films.custom={
  title:'PM2.5 · Phần 4',duration:54,
  shots:[
    [0,'Đừng chạy ngoài trời',jog],[4.48,'Hít nhiều hơn',breathe],[9.53,'Vào trong nhà',indoor],[11.26,'Đóng cửa sổ',windows],
    [18.49,'Nhóm nhạy cảm',sensitive],[23.08,'Vì sao?',inhale],[29.38,'Nhìn kỹ',anatomy],[37.58,'Hàng hoá',cargo],[45.94,'Xe chở hàng',courier]
  ],
  blur:[[4.3,5.1],[11.1,11.9],[23.0,23.6],[29.2,30.0],[45.8,46.5]],
  cues:[[2.3,'hit'],[11.8,'ping'],[22.4,'ping'],[28.5,'sweep'],[40.6,'ping'],[48.5,'ping']]
}
// người chạy bộ nhìn ngang
function runner(x,y,s,t,o={}){
  let {shirt=K.orange,pants=K.navy,skin=SKINS[0],mood=0,speed=1,look=.8,treadmill=false}=o
  let ph=t*9*speed
  save(x,y,0,s)
  dot(0,250,170,'#00000030',20)
  for(const k of [0,1]){let a=sin(ph+k*pi)*.7,b=max(0,sin(ph+k*pi+1))*1.1
    save(0,40,a);rect(-26,0,52,130,k?pants:dark(pants,.2),26);save(0,120,b);rect(-24,0,48,120,k?pants:dark(pants,.2),24);rect(-10,100,70,34,K.white,17);end();end()}
  c.beginPath();c.moveTo(0,40);c.lineTo(14,-120);pen(shirt,96);c.beginPath();c.moveTo(20,30);c.lineTo(30,-110);pen(dark(shirt,.2),40)
  for(const k of [0,1]){let a=sin(ph+k*pi+pi)*.9;save(10,-100,a);rect(-18,0,36,90,k?shirt:dark(shirt,.25),18);save(0,80,-1.2);rect(-16,0,32,80,skin,16);end();end()}
  save(24,-230,.1);person(70,t,mood,look,[],skin);path('M-70 -10 Q-72 -80 0 -82 Q72 -80 70 -10 Q30 -50 0 -50 Q-30 -50 -70 -10Z',K.hair);end()
  end()
}
// ---------- 0–4.5: AQI đỏ/tím → đừng chạy ngoài trời ----------
function jog(t,s){
  let v=round(mix(150,240,S(.6,2.0,t)))
  rect(0,0,W,H,grad(0,0,0,H,'#3a1a8a','#a03ad0','#ff7ab8'))
  smogBlobs(t,.9,'#ff8acb',200,12,16)
  save(-t*60,0)
  for(let i=0;i<14;i++){let x=i*300;rect(x+120,520,30,300,'#3a1a6a',15);dot(x+135,480,120,'#5a2a9a');dot(x+170,450,80,'#7a3ab0')}
  end()
  rect(0,820,W,260,'#3a2a9a');for(let i=0;i<12;i++)rect(mod(i*200-t*300,W+200)-100,900,120,14,'#ffffff44',7)
  specks(t,.9,33,700,'#2a1050')
  runner(820,620,1.3,t,{mood:t>2.4?1:6,shirt:K.cyan})
  aqiPhone(1500,480,.6,t,v,'AQI ngoài trời')
  let x=out(S(2.3,2.7,t))
  if(x>0){save(820,560,0,.6+.4*x);fade(x);c.beginPath();c.moveTo(-240,-240);c.lineTo(240,240);c.moveTo(240,-240);c.lineTo(-240,240);pen(K.red,60);end()}
  chip(960,110,'THỨ TƯ · AQI ĐỎ HOẶC TÍM',ramp(t,.2,.6,4.1,4.48),K.white,K.navy,44)
  chip(820,1000,'đừng chạy bộ ngoài trời',ramp(t,2.5,2.9,4.1,4.48),K.red,K.white,40)
}
// ---------- 4.5–9.5: vận động mạnh → hít nhiều không khí hơn ----------
function lungIcon(x,y,s,fill,col){
  save(x,y,0,s)
  rect(-12,-180,24,120,'#ffd0ea',12)
  for(const j of [-1,1]){path(`M${j*20} -80 Q${j*160} -150 ${j*170} 40 Q${j*170} 160 ${j*60} 150 Q${j*20} 140 ${j*20} 40Z`,'#ff7ab8')
    save();c.beginPath();c.rect(-200,160-320*fill,400,320*fill);c.clip();path(`M${j*20} -80 Q${j*160} -150 ${j*170} 40 Q${j*170} 160 ${j*60} 150 Q${j*20} 140 ${j*20} 40Z`,col);end()}
  hla(-100,20,90,-2.7,-2.0,10,'#ffffff88');end()
}
function breathe(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,4,60)
  spotlight(520,-40,200,560,980,K.mint,.35);spotlight(1400,-40,200,560,980,K.magenta,.45)
  let b1=.5+.5*sin(t*2.2),b2=.5+.5*sin(t*5.5)
  lungIcon(520,560,1.1,.25+.2*b1,'#a8ffe8')
  lungIcon(1400,560,1.1,.4+.55*b2,'#c9b8ff')
  // dòng khí mang bụi
  for(const [x,n,sp,col] of [[520,6,.8,K.mint],[1400,30,2.2,K.magenta]])for(let i=0;i<n;i++){let RR=rr(i+x),a=mod(t*sp*.5+RR(),1);mote(x+(RR()-.5)*80,250+a*300,5+RR()*4,i,'#2a1050')}
  title('NGHỈ',520,190,64,K.mint,S(4.7,5.1,t))
  title('VẬN ĐỘNG MẠNH',1400,190,64,K.pink,S(5.0,5.4,t))
  title('× nhiều lần',1400,900,64,K.white,ramp(t,6.5,6.9,9.2,9.53))
  chip(960,1010,'hít nhiều không khí hơn = hít nhiều bụi hơn',ramp(t,7.8,8.2,9.2,9.53),K.yellow,K.navy,40)
}
// ---------- 9.5–11.3: chuyển vào trong nhà ----------
function indoor(t,s){
  room(t,'#3fb0ff','#2a6ad0')
  windowFrame(1300,180,460,380,0,t,'#ff8acb')
  // máy chạy bộ
  save(860,900);rect(-330,-40,660,60,'#1c1a5a',30);rect(-300,-50,600,20,mod(t*2,1)>.5?'#3a3a9a':'#2a2a7a',10);rect(240,-420,30,400,'#1c1a5a',15);rect(150,-440,180,40,'#1c1a5a',20);end()
  runner(800,640,1.05,t,{mood:4,shirt:K.lime,speed:.8})
  chip(960,110,'hãy tập trong nhà',ramp(t,9.7,10.1,10.9,11.26),K.white,K.navy,48)
}
// ---------- 11.3–18.5: đóng cửa sổ, mở khi AQI giảm ----------
function windows(t,s){
  let night=bell(t,14.6,1.0)
  room(t,mixCol('#5b3dff','#26238f',night*.6),'#3a2a9a')
  let open=t<16.4?1-S(11.8,12.5,t):S(16.5,17.3,t)
  let v=t<16.4?186:round(mix(186,62,S(16.4,17.6,t)))
  let sky=mixCol(aqiColor(v)==='#9a1f4a'?'#ff4f9a':aqiColor(v),'#0a0a3c',night*.5)
  windowFrame(560,170,720,560,open,t,sky)
  // nắp vung bên ngoài cửa sổ
  let lid=ramp(t,13.6,14.0,15.9,16.4)
  if(lid>0){save();c.beginPath();c.rect(560,170,720,560);c.clip();fade(lid);path('M520 300 Q520 200 920 196 Q1320 200 1320 300Z',K.orange);rect(890,160,60,40,'#c8622e',20);end()}
  // bụi muốn vào phòng
  for(let i=0;i<50;i++){let RR=rr(i+70),a=mod(t*.4+RR(),1),inside=open>.3
    let x=mix(620,inside?1500:1270,a),y=230+RR()*460;if(!inside&&x>1250)continue
    save();fade(v>100?1:.3);mote(x,y,5+RR()*5,i,'#3a1050');end()}
  bust(1560,820,.8,t,{body:K.pink,hair:'bun',mood:v>100?(t<12.6?7:2):4,look:-.9,skin:SKINS[3],blinks:[13.1,17.7]})
  aqiPhone(300,560,.55,t,v,'AQI ngoài trời')
  // đồng hồ sáng sớm / đêm khuya
  let ck=ramp(t,13.8,14.1,15.8,16.1)
  if(ck>0){save(920,960);fade(ck);rect(-260,-60,520,120,K.navy+'dd',60);text('☀ 6:00   ·   ☾ 23:00',0,16,44,K.yellow,'center',900,VN);end()}
  chip(960,110,'THỨ NĂM · ĐÓNG CỬA SỔ',ramp(t,11.4,11.8,13.4,13.7),K.white,K.navy,44)
  chip(960,110,'nắp vung dày nhất',ramp(t,15.0,15.3,16.1,16.4),K.orange,K.white,44)
  chip(960,110,'chỉ mở khi chỉ số đã giảm',ramp(t,16.5,16.9,18.1,18.49),K.mint,K.navy,44)
}
// ---------- 18.5–23.1: nhóm nhạy cảm ----------
function sensitive(t,s){
  rect(0,0,W,H,K.yellow)
  let R=rr(81);for(let i=0;i<14;i++)dot(R()*W,R()*H,60+R()*140,'#ffe27aaa')
  let ps=[[18.5,{body:K.cyan,hair:'short',mood:4,skin:SKINS[3]},'trẻ nhỏ',.55],[19.0,{body:K.violet,hair:'none',mood:0,skin:SKINS[0],hairCol:'#e8ecff'},'người già',.7],
    [19.6,{body:K.pink,hair:'long',mood:4,skin:SKINS[1]},'phụ nữ mang thai',.7],[20.7,{body:K.blue,hair:'cap',mood:2,skin:SKINS[2]},'bệnh tim phổi',.7]]
  for(const [i,[t0,o,l,sc]] of ps.entries()){let u=out(S(t0,t0+.45,t)),x=290+i*450
    if(u<=0)continue
    save(x,mix(1300,0,u));bust(0,820,sc,t,{...o,look:(i-1.5)*.3,blinks:[21.5+i*.3]})
    if(i===1){save(0,820,0,sc);path('M-150 -60 Q-160 -200 0 -205 Q160 -200 150 -60 Q100 -150 0 -150 Q-100 -150 -150 -60Z','#e8ecff');end()}
    if(i===2){dot(60,820+330*sc,110*sc,light(K.pink,.1))}
    if(i===3){save(150,820+250*sc);dot(-16,0,22,K.red);dot(16,0,22,K.red);poly([-36,8,36,8,0,46],K.red);end()}
    chip(0,1010,l,1,K.navy,K.white,34)
    end()}
  title('CẨN THẬN GẤP ĐÔI',960,200,90,K.navy,ramp(t,21.9,22.3,22.8,23.08),'#ffffff')
}
// ---------- 23.1–29.4: vì sao? quay lại lúc hít một hơi ----------
function inhale(t,s){
  let z=mix(1,5.5,ss(S(27.4,29.4,t))),fx=630,fy=725
  save(fx,fy,0,z);c.translate(-fx,-fy)
  streetScene(t,{dusk:.6,smogK:.8,speck:.6,moods:[0,2,4,0],looks:[.3,.5,.4,.3]})
  end()
  title('VÌ SAO?',960,200,110,K.white,ramp(t,23.3,23.7,25.2,25.5))
  chip(960,320,'quay lại với hạt bụi',ramp(t,25.8,26.2,27.4,27.8),K.lime,K.navy,44)
  let w=S(28.6,29.38,t);if(w>0){save();fade(w);rect(0,0,W,H,K.navy);end()}
}
// ---------- 29.4–37.6: giải phẫu hạt bụi ----------
function bigSoot(x,y,r,t,cut=0,pores=0){
  soot(x,y,r,t*.15,t,1,41)
  if(cut>0){save(x,y);fade(cut);c.save();c.beginPath();c.moveTo(0,0);c.arc(0,0,r*.92,-.4,1.2);c.closePath();c.clip()
    dot(0,0,r,'#3a2a5a');dot(0,0,r*.6,'#0c0820');for(let i=0;i<30;i++){let RR=rr(i+5),a=RR()*tau,d=RR()*r*.55;dot(d*cos(a),d*sin(a),r*.05,'#1c1440')}c.restore();end()}
  if(pores>0){let R=rr(9);save();fade(pores);for(let i=0;i<40;i++){let a=R()*tau,d=Math.sqrt(R())*r*.8;dot(x+d*cos(a),y+d*sin(a),r*(.03+.05*R()),'#06041a');hla(x+d*cos(a),y+d*sin(a),r*.05,-2.6,-2,3,'#ffffff40')}end()}
}
function anatomy(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,24,90)
  spotlight(960,-40,240,900,1060,K.magenta,.4)
  let e=out(S(29.38,30.4,t))
  bigSoot(960,560,mix(60,300,e),t,S(31.6,32.4,t)*(1-S(34.8,35.3,t)),S(35.0,35.8,t))
  title('NHÌN KỸ HẠT BỤI',960,160,72,K.white,ramp(t,29.6,30.0,31.2,31.5))
  if(t>31.6&&t<35.2){let u=ramp(t,31.7,32.0,34.6,34.95);save();fade(u);arrow(1420,380,1120,520,K.yellow,14);end();chip(1500,340,'lõi muội than',u,K.yellow,K.navy,44)
    chip(1500,440,'nhiên liệu cháy không hết',ramp(t,32.9,33.2,34.6,34.95),K.white,K.navy,32)}
  chip(960,960,'bề mặt xốp như bọt biển',ramp(t,35.4,35.8,37.2,37.58),K.cyan,K.navy,44)
  // miếng bọt biển nhỏ minh hoạ
  let sp=ramp(t,36.6,36.9,37.3,37.58);if(sp>0){save(1520,700,.1,sp);rect(-140,-90,280,180,K.yellow,40);for(let i=0;i<14;i++){let RR=rr(i+9);dot(-110+RR()*220,-60+RR()*120,8+RR()*12,'#e8a21a')}end()}
}
// ---------- 37.6–45.9: hút thêm "hàng hoá" ----------
function cargo(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,27,90)
  spotlight(960,-40,240,900,1060,K.violet,.35)
  let x=960+30*sin(t*.6),y=560+20*cos(t*.5),r=240
  bigSoot(x,y,r,t,0,1)
  let items=[
    [40.6,'Fe','sắt','#ff6a3d','sq'],[40.9,'Cu','đồng','#ffa24a','sq'],[41.3,'Zn','kẽm','#9fb8ff','sq'],
    [42.0,'C₆','hợp chất hữu cơ',K.lime,'hex'],[42.3,'C₆','',K.lime,'hex'],[44.4,'NaCl','muối',K.white,'cube'],[44.7,'SO₄','',K.cyan,'cube']]
  for(const [i,[t0,sym,lab,col,shape]] of items.entries()){
    let a=i*.9-1.2,fly=out(S(t0-.2,t0+.5,t)),d=mix(900,r*.92,fly),px=x+d*cos(a),py=y+d*sin(a)*.85
    if(fly<=0)continue
    save(px,py,t*.4+i)
    if(shape==='sq')rect(-34,-34,68,68,col,14)
    else if(shape==='hex'){c.beginPath();for(let k=0;k<6;k++)c.lineTo(40*cos(k*pi/3),40*sin(k*pi/3));c.closePath();c.strokeStyle=col;c.lineWidth=12;c.stroke()}
    else{rect(-30,-30,60,60,col,8);rect(0,-30,30,60,dark(col,.2),8)}
    end()
    text(sym,px,py+12,28,K.navy,'center',900,VN)
    if(lab&&fly>.9){let lx=x+(r+260)*cos(a),ly=y+(r+180)*sin(a)*.85;chip(lx,ly,lab,ramp(t,t0+.3,t0+.6,45.6,45.94),col,K.navy,32)}
  }
  title('HÚT THÊM "HÀNG HOÁ"',960,130,64,K.white,ramp(t,38.0,38.4,39.6,40.0))
}
// ---------- 45.9–54: không phải hạt cát — một chiếc xe chở hàng tí hon ----------
function courier(t,s){
  rect(0,0,W,H,K.yellow)
  let R=rr(91);for(let i=0;i<14;i++)dot(R()*W,R()*H,60+R()*140,'#ffe27aaa')
  let ph=S(48.3,48.9,t)
  if(ph<1){save();fade(1-ph)
    // hạt cát vs hạt bụi
    save(620,560,.2);poly([-150,-80,-40,-160,120,-120,170,30,60,150,-120,120],'#e8b84a');poly([60,150,170,30,120,-120,60,-60],'#c8962a');end()
    let x=S(46.6,47.0,t);if(x>0){save(620,560,0,x);c.beginPath();c.moveTo(-200,-200);c.lineTo(200,200);c.moveTo(200,-200);c.lineTo(-200,200);pen(K.red,40);end()}
    chip(620,800,'hạt cát',1,'#c8962a',K.white,40)
    bigSoot(1300,560,180,t,0,1)
    chip(1300,800,'hạt bụi mịn',1,K.navy,K.white,40)
    end()}
  if(ph>0){save();fade(ph)
    let dx=mix(-600,960,out(S(48.4,50.0,t)))+20*sin(t*3)
    rect(0,820,W,260,'#e8a21a');for(let i=0;i<10;i++)rect(mod(i*240-t*500,W+240)-120,900,140,16,'#fff8',8)
    save(dx,760+4*sin(t*12))
    for(const wx of [-160,150]){dot(wx,40,56,K.navy);dot(wx,40,26,K.indigo);save(wx,40,t*8);rect(-4,-24,8,48,K.cyan,4);end()}
    rect(-300,-150,380,160,K.magenta,30);rect(-300,-50,380,60,dark(K.magenta,.25),30)
    path('M100 10 L100 -150 Q100 -170 120 -170 L220 -170 Q270 -160 280 -60 L280 10Z',K.cyan);rect(130,-150,90,60,K.navy,14)
    // hàng hoá: hạt bụi + các khối
    soot(-110,-240,110,t*.2,t,1,41)
    for(const [i,col] of [K.orange,K.lime,K.white,'#9fb8ff'].entries()){rect(-270+i*80,-200-(i%2)*30,60,60,col,12)}
    end()
    chip(960,200,'chở các chất gây kích ứng',ramp(t,50.6,51.0,53.4,53.8),K.magenta,K.white,46)
    title('XE CHỞ HÀNG TÍ HON',960,330,72,K.navy,ramp(t,49.0,49.4,53.4,53.8),'#ffffff')
    end()}
  title('KHÔNG PHẢI HẠT CÁT',960,190,72,K.navy,ramp(t,46.4,46.8,48.0,48.4),'#ffffff')
  save();fade(S(53.5,54,t));rect(0,0,W,H,K.navy);end()
}
applyTrans({4.48:{type:'stripes',d:.75},9.53:{type:'iris',d:.8,x:960,y:560,col:K.lime},11.26:{type:'whip',d:.6},18.49:{type:'stripes',d:.75},
  23.08:{type:'zoom',d:.7,x:960,y:540},29.38:{type:'iris',d:.8,x:960,y:540,col:K.magenta},37.58:{type:'zoom',d:.7,x:960,y:560},45.94:{type:'whip',d:.6}})
