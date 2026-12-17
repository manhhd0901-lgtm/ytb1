// Đạo cụ dùng chung (tách từ phần 2)
const PURPLE='#9a1f4a'
function rr(k){let x=Math.imul(k+1,2654435761)>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;x^=x>>>13;x=Math.imul(x,3266489917)>>>0;x^=x>>>16;let R=rnd(x);R();return R}
function aqiColor(v){return v<50?K.mint:v<100?K.yellow:v<150?K.orange:v<200?K.red:v<300?K.violet:PURPLE}
function monitor(x,y,s,t,v){
  let col=aqiColor(v)
  save(x,y,0,s)
  rect(-14,0,28,620,'#1c1a5a',14);rect(2,0,12,620,'#120f45',6)
  rect(-110,-40,220,40,'#c9d6ff',16)                       // pin mặt trời
  save(0,-70,-.25);rect(-140,-30,280,54,K.sky,12);for(let i=0;i<4;i++)rect(-130+i*68,-24,60,42,dark(K.sky,.25),8);hl(-120,-18,-60,-18,6,'#ffffffaa');end()
  rect(-190,40,380,330,'#e8ecff',46);rect(70,40,120,330,'#b9c2ee',46)
  rect(-160,72,320,190,K.navy,30)
  glow(0,166,260,col,.4)
  text(String(v),0,206,118,col,'center',900,VN)
  text('AQI · PM2.5',0,112,26,'#ffffffaa','center',800,VN)
  for(let i=0;i<3;i++){save(-110+i*60,316,t*(6+i));rect(-20,-4,40,8,'#7f86c8',4);rect(-4,-20,8,40,'#7f86c8',4);end()}
  dot(130,310,14,sin(t*6)>0?K.lime:'#2a4a2a');if(sin(t*6)>0)glow(130,310,60,'#b4ff3c',.6)
  hl(-160,56,-90,56,8,'#ffffffcc')
  end()
}
function truck(x,y,t){
  save(x,y)
  for(const wx of [-150,40,150]){dot(wx,0,46,K.navy);dot(wx,0,22,K.indigo);save(wx,0,t*6);rect(-3,-20,6,40,K.cyan,3);end()}
  rect(-240,-170,330,140,'#2fd0a0',40);rect(-240,-110,330,80,'#22a884',30)          // bồn nước
  hl(-200,-148,-80,-148,12,'#ffffffaa')
  path('M100 -30 L100 -190 Q100 -210 120 -210 L200 -210 Q240 -200 250 -120 L250 -30Z',K.yellow)
  rect(130,-190,80,70,K.navy,16);hl(142,-178,170,-178,6,'#ffffffaa')
  rect(-250,-36,520,30,'#1c1a5a',15)
  end()
  // tia nước phun xuống đường
  for(let i=0;i<70;i++){let R=rr(i+3),a=mod(t*1.3+R(),1),side=i%2?1:-1
    let px=x-250-a*160*R()-40,py=y-40+a*a*120+R()*10
    save();fade(1-a);dot(px+side*a*60,py,6+6*R(),'#7fe8ff');end()}
}
function mistCannon(x,y,t,on){
  save(x,y)
  rect(-90,-40,180,60,'#3a3a9a',24);dot(-60,20,30,K.navy);dot(60,20,30,K.navy)
  save(0,-60,-.55);rect(-30,-40,240,80,'#e8ecff',40);rect(170,-46,60,92,'#b9c2ee',30);hl(-10,-24,120,-24,10,'#ffffffcc');end()
  rect(-30,-80,60,50,'#b9c2ee',20)
  end()
  if(on<=0)return
  for(let i=0;i<46;i++){let R=rr(i+40),a=mod(t*.6+R(),1),ang=-.55+(R()-.5)*.5,d=200+a*900
    save();fade(on*(1-a)*.75);dot(x+cos(ang)*d,y-60+sin(ang)*d+a*a*260,30+a*110*R(),'#ffffff');end()}
}
function site(x,y,t,net,sensor){
  save(x,y)
  // khung nhà đang xây
  for(let f=0;f<5;f++)for(let k=0;k<3;k++)rect(-260+k*170,-640+f*128,150,108,'#5a4ad0',10)
  rect(-280,-660,520,16,K.yellow,8);for(let k=0;k<4;k++)rect(-280+k*170,-660,16,660,K.yellow,8)
  // lưới che (thả từ trên xuống)
  let h=640*out(net)
  if(h>4){rect(-290,-660,540,h,'#2fbf6acc',16);for(let i=0;i<h/26;i++)rect(-290,-660+i*26,540,5,'#1f8a4c99',2);hl(-270,-640,-270,-660+min(h,200),10,'#ffffff55')}
  // cần cẩu
  rect(330,-880,40,880,K.orange,14);rect(-120,-900,700,34,K.orange,16);rect(300,-960,100,80,'#ff6a3d',18)
  let hk=-860+200*sin(t*.8);c.beginPath();c.moveTo(-60,-880);c.lineTo(-60,hk);pen('#1c1a5a',5);rect(-90,hk,60,40,K.cyan,10)
  // cảm biến bụi
  rect(380,-290,14,290,'#1c1a5a',7);rect(350,-360,74,80,'#e8ecff',20);dot(387,-320,14,sensor>0?K.lime:'#335')
  for(let k=0;k<3;k++){let a=mod(t*1.2+k/3,1);if(sensor>0){save();fade(sensor*(1-a));ring(387,-320,30+a*170,K.lime,8);end()}}
  end()
}
function trash(x,y,t,ban){
  save(x,y)
  for(let i=0;i<7;i++){let R=rr(i+9);dot(-120+R()*240,-30-R()*60,50+R()*30,['#5a4ad0','#3a3a9a','#7a3dff','#2f5fd6'][i%4],40+R()*20,R())}
  let fl=1-S(.0,.5,ban)
  if(fl>0){save(0,-90,0,fl,fl*(1+.1*sin(t*14)));path('M0 -230 Q90 -120 70 -40 Q60 20 0 20 Q-60 20 -70 -40 Q-90 -120 0 -230Z',K.orange);path('M0 -150 Q45 -80 35 -30 Q30 10 0 10 Q-30 10 -35 -30 Q-45 -80 0 -150Z',K.yellow);end()
    glow(0,-160,320,'#ff8a3d',.6*fl)
    for(let i=0;i<8;i++){let a=mod(t*.5+i/8,1);save();fade(fl*(1-a)*.7);dot(sin(i*2+t)*40+a*60,-260-a*360,30+a*80,'#3a2a78');end()}}
  if(ban>0){save(0,-140,0,.6+.4*out(ban));fade(ban);ring(0,0,190,K.red,44);c.beginPath();c.moveTo(-134,134);c.lineTo(134,-134);pen(K.red,44);end()}
  end()
}
function school(x,y,t,clk){
  save(x,y)
  rect(-420,-470,840,470,K.yellow,24);rect(180,-470,240,470,dark(K.yellow,.15),24)
  path('M-460 -460 L0 -640 L460 -460Z',K.red);path('M0 -640 L460 -460 L180 -460Z',dark(K.red,.2))
  for(let f=0;f<2;f++)for(let k=0;k<4;k++)rect(-370+k*190,-420+f*200,120,110,K.sky,16)
  rect(-70,-170,140,170,K.navy,20)
  rect(-200,-520,400,70,K.navy,20);text('TRƯỜNG HỌC',0,-472,44,'#fff','center',900,VN)
  rect(470,-760,10,760,'#1c1a5a',5);path('M480 -760 Q560 '+(-740+10*sin(t*3))+' 640 -760 L640 -680 Q560 '+(-700+10*sin(t*3))+' 480 -680Z',K.red)
  // đồng hồ giờ ra chơi
  save(-560,-380,0,1);dot(0,0,110,'#e8ecff');dot(0,0,86,'#fff');save(0,0,-pi/2+clk*tau*.9);rect(-6,-6,80,12,K.navy,6);end();save(0,0,-pi/2+clk*tau*.08);rect(-8,-8,56,16,K.red,8);end();dot(0,0,12,K.navy)
  if(clk>0){c.beginPath();c.moveTo(0,0);c.arc(0,0,86,-pi/2,-pi/2+tau*.75*(1-clk));c.closePath();fill(K.lime+'66')}
  end()
  end()
  // học sinh đi vào lớp
  for(let i=0;i<5;i++){let go=S(15.4+i*.15,16.8+i*.15,t),kx=mix(x-300+i*120,x,go),sc=mix(1,.2,go)
    if(sc<.25)continue
    save(kx,y-80-abs(sin(t*9+i))*14,0,sc);dot(0,70,44,[K.blue,K.magenta,K.cyan,K.orange,K.lime][i],60);person(42,t,4,.6,[],SKINS[i%4]);end()}
}
// ---------- nhân vật bán thân (đầu + vai), có thể đeo khẩu trang ----------
// o: {body, scarf, hair:'bun'|'cap'|'short'|'long'|'none', mood, look, lookY, blinks, skin, mask:null|'cloth'|'surgical'|'n95', fit:0..1, tilt}
function bust(x,y,s,t,o={}){
  let {body=K.blue,scarf=null,hair='short',mood=0,look=0,lookY=0,blinks=[],skin=SKINS[0],mask=null,fit=1,tilt=0,hairCol=K.hair||'#1c1446'}=o
  save(x,y,0,s)
  dot(0,430,300,body,280);path('M0 160 L300 300 L300 760 L0 760Z',dark(body,.25));hl(-200,300,-150,220,16,'#ffffff55')
  if(scarf){rect(-200,150,400,70,scarf,35);rect(60,150,140,70,dark(scarf,.2),35)}
  save(0,0,tilt)
  if(hair==='long'){path('M-215 40 Q-240 -250 0 -262 Q240 -250 215 40 L180 260 L-180 260Z',hairCol)}
  person(190,t,mood,look,blinks,skin,lookY)
  if(hair==='short')path('M-198 -10 Q-205 -235 0 -245 Q205 -235 198 -10 Q160 -150 40 -165 Q-60 -120 -198 -10Z',hairCol)
  if(hair==='long'){path('M-200 -20 Q-200 -235 0 -245 Q200 -235 200 -20 Q120 -170 0 -170 Q-120 -170 -200 -20Z',hairCol)}
  if(hair==='bun'){path('M-205 30 Q-230 -250 0 -260 Q230 -250 205 30 L175 30 Q170 -120 0 -140 Q-170 -120 -175 30Z',hairCol);dot(0,-250,70,hairCol)}
  if(hair==='cap'){path('M-200 -30 Q-200 -240 0 -248 Q200 -240 200 -30 Q120 -80 0 -80 Q-120 -80 -200 -30Z',K.red);rect(-40,-80,300,40,dark(K.red,.2),20);dot(0,-245,22,K.yellow)}
  if(hair!=='none'&&hair!=='cap')hla(0,-60,175,-2.6,-2.1,14,'#ffffff40')
  if(mask)maskOn(190,mask,fit,t)
  end()
  end()
}
function maskOn(r,type,fit,t){
  save(0,type==='n95'?r*.27:r*.13)
  let col=type==='cloth'?'#5ad0ff':type==='surgical'?'#a8e6ff':'#f4f2ff'
  // dây đeo
  for(const j of [-1,1]){c.beginPath();c.moveTo(j*r*.55,r*.2);c.quadraticCurveTo(j*r*.98,r*.1,j*r*.96,-r*.05);pen(type==='n95'?'#e8e4ff':'#ffffff',r*.035)}
  if(type==='n95'){
    let gap=(1-fit)
    path(`M${-r*.62} ${r*.18} Q${-r*.6} ${-r*.08} 0 ${-r*.12-gap*r*.06} Q${r*.6} ${-r*.08} ${r*.62} ${r*.18} Q${r*.5} ${r*.78} 0 ${r*.8} Q${-r*.5} ${r*.78} ${-r*.62} ${r*.18}Z`,col)
    path(`M${r*.1} ${-r*.11} Q${r*.6} ${-r*.08} ${r*.62} ${r*.18} Q${r*.5} ${r*.78} ${r*.1} ${r*.8}Z`,'#d8d4f0')
    rect(-r*.22,-r*.13-gap*r*.06,r*.44,r*.07,'#b9c2ee',r*.035)   // kẹp mũi
    c.beginPath();c.moveTo(0,-r*.1);c.lineTo(0,r*.78);pen('#c9c4e8',r*.02)
    dot(r*.28,r*.4,r*.08,'#c9c4e8')
    hl(-r*.45,r*.05,-r*.3,r*.0,r*.05,'#ffffffcc')
    if(gap>.05){save();fade(gap);for(const j of [-1,1]){dot(j*r*.66,r*.2,r*.07,K.navy);}end()}
  }else{
    rect(-r*.6,r*.02,r*1.2,r*.62,col,r*.16);rect(r*.1,r*.02,r*.5,r*.62,dark(col,.12),r*.16)
    for(let k=0;k<3;k++)rect(-r*.55,r*.14+k*r*.15,r*1.1,r*.035,'#00000018',r*.02)
    hl(-r*.48,r*.08,-r*.2,r*.08,r*.05,'#ffffffaa')
  }
  end()
}
// biểu đồ tròn dạng vành
function pieRing(x,y,r,w,a0,frac,col){if(frac<=0)return;c.beginPath();c.arc(x,y,r,a0,a0+tau*frac);c.lineCap='butt';c.strokeStyle=col;c.lineWidth=w;c.stroke();c.lineCap='round'}
function wedge(x,y,r,a0,frac,col){if(frac<=0)return;c.beginPath();c.moveTo(x,y);c.arc(x,y,r,a0,a0+tau*frac);c.closePath();fill(col)}
function fmtN(n){return String(round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function arrow(x1,y1,x2,y2,col,w=22){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);pen(col,w);let a=Math.atan2(y2-y1,x2-x1);save(x2,y2,a);poly([w*1.6,0,-w*.6,-w*1.4,-w*.6,w*1.4],col);end()}
// điện thoại với ứng dụng AQI
function aqiPhone(x,y,s,t,v,label='Hà Nội · 7:00'){
  let col=aqiColor(v)
  save(x,y,-.05,s)
  glow(0,0,520,col,.3)
  rect(-210,-420,420,840,K.navy,64);rect(80,-420,130,840,'#05052a',64);rect(-186,-396,372,792,'#141050',46)
  text(label,0,-320,28,'#c9c4ff','center',700,VN)
  c.beginPath();c.arc(0,-80,150,pi*.75,pi*2.25);pen('#ffffff1a',32)
  c.beginPath();c.arc(0,-80,150,pi*.75,pi*.75+pi*1.5*min(1,v/300));pen(col,32)
  glow(0,-80,230,col,.45);text(String(round(v)),0,-48,120,'#fff','center',900,VN);text('AQI',0,14,34,'#ffffffaa','center',800,VN)
  chip(0,150,v<50?'TỐT':v<100?'TRUNG BÌNH':v<150?'KÉM':v<200?'XẤU':v<300?'RẤT XẤU':'NGUY HẠI',1,col,v<150&&v>=50?K.navy:K.white,40)
  for(let i=0;i<5;i++){let hv=[60,110,170,230,round(v)][i];rect(-150+i*66,330-hv*.5,44,hv*.5,aqiColor(hv),12)}
  hl(-170,-370,-170,-300,10,'#ffffff30')
  end()
}
// căn phòng phẳng
function room(t,wall='#5b3dff',floorCol='#3a2a9a'){
  rect(0,0,W,H,wall);rect(0,780,W,300,floorCol);rect(0,780,W,14,light(floorCol,.15))
  for(let i=0;i<8;i++)rect(i*260-40,0,130,780,dark(wall,.06))
}
function windowFrame(x,y,w,h,open,t,sky='#ff8acb'){
  rect(x-16,y-16,w+32,h+32,'#e8ecff',20)
  rect(x,y,w,h,sky,8)
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();for(let i=0;i<5;i++)dot(x+w*(.15+.2*i),y+h*.75,60,'#2a1f7a');c.restore()
  let pw=w/2*(1-open)
  rect(x,y,pw,h,'#bfe6ff88',6);rect(x+w-pw,y,pw,h,'#bfe6ff88',6)
  hl(x+20,y+20,x+20,y+80,8,'#ffffffaa');rect(x+w/2-6,y,12,h,'#e8ecff',6)
}
function purifier(x,y,s,t,on=1){
  save(x,y,0,s)
  rect(-120,-420,240,420,'#f4f2ff',60);rect(40,-420,80,420,'#d8d4f0',40)
  for(let i=0;i<9;i++)rect(-90,-380+i*30,150,12,'#c9c4e8',6)
  dot(-20,-80,34,on?K.mint:'#aab');if(on)glow(-20,-80,90,'#3fefc0',.5)
  text('HEPA',-20,-130,30,K.navy,'center',900,VN)
  hl(-100,-390,-100,-300,10,'#ffffffcc')
  end()
}
function bed(x,y,t){rect(x,y,700,140,'#ff7ab8',40);rect(x,y-90,180,110,'#fff',40);rect(x+200,y-40,500,60,'#ffd0ea',30);rect(x-20,y-220,40,360,'#3a1a6a',20);rect(x+20,y+120,30,80,'#3a1a6a');rect(x+640,y+120,30,80,'#3a1a6a')}
