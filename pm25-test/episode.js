// "Một hạt bụi mịn PM2.5" · bản test 1 phút · v3
// Bám theo video mẫu: nền navy đậm, đèn sân khấu magenta, bảng màu neon (lime, cyan, magenta),
// khối hình học bo tròn, màu phẳng 2 tông, điểm sáng là vệt ngắn bo tròn, không nét viền, glow nhẹ.
films.custom={
  title:'Một hạt bụi PM2.5 (test v5)',duration:59,
  shots:[
    [0,'Ngã tư',crossroads],[5.3,'Sương bụi',haze],[11.0,'Ống xả',exhaust],
    [16.4,'PM2.5',scaleShot],[24.3,'Lông mũi',nose],[28.45,'Cuối năm',season],
    [33.0,'Ngày tím',phone],[40.25,'Gấp 12 lần',compare],[51.0,'Mùa đông nào',winter]
  ],
  blur:[[4.9,5.8],[10.7,11.5],[12.9,14.0],[16.2,17.4],[24.0,24.9]],
  cues:[[3.95,'ping'],[9.15,'ping'],[11.0,'sweep'],[12.4,'hit'],[16.4,'sweep'],[24.3,'sweep'],[37.6,'hit'],[49.3,'ping']]
}
const VN='Inter'
const K={navy:'#0a0a3c',deep:'#13116a',indigo:'#26238f',blue:'#3554ff',sky:'#4f8bff',cyan:'#38e1ff',mint:'#3fefc0',
  lime:'#b4ff3c',magenta:'#ff2bd0',pink:'#ff6fb8',violet:'#8a3dff',yellow:'#ffd43b',orange:'#ff8a3d',red:'#ff4466',
  white:'#ffffff',skin:'#ffb48a',skinD:'#e98a6a',hair:'#2b1a4a',soot:'#1a1238'}
function mixCol(a,b,u){let A=parseInt(a.slice(1,7),16),B=parseInt(b.slice(1,7),16),o=0;for(let k=0;k<3;k++){let sh=16-k*8,x=(A>>sh)&255,y=(B>>sh)&255;o|=round(mix(x,y,sat(u)))<<sh}return '#'+o.toString(16).padStart(6,'0')}
const dark=(c0,k=.3)=>mixCol(c0,'#0a0a3c',k),light=(c0,k=.35)=>mixCol(c0,'#ffffff',k)
// vệt sáng bo tròn (đặc trưng của phong cách mẫu)
function hl(x,y,x2,y2,w,col='#ffffff99'){c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);pen(col,w)}
function hla(x,y,r,a,b,w,col='#ffffff99'){c.beginPath();c.arc(x,y,r,a,b);pen(col,w)}
// chữ: đậm, trắng, có bóng phẳng
function title(s,x,y,size,col=K.white,u=1,shadow=K.navy){
  if(u<=0)return
  save(x,y+(1-u)*20,0,.9+.1*out(u));fade(u)
  text(s,5,size*.36+6,size,shadow+'aa','center',900,VN);text(s,0,size*.36,size,col,'center',900,VN)
  end()
}
function chip(x,y,s,u,bg=K.yellow,fg=K.navy,sz=40){
  if(u<=0)return
  save(x,y+(1-u)*16,0,.86+.14*out(u));fade(u)
  c.font='900 '+sz+'px "'+VN+'",sans-serif'
  let w=c.measureText(s).width+sz*1.3,h=sz*1.7
  glow(0,0,w*.55,bg.slice(0,7),.3)
  rect(-w/2,-h/2,w,h,bg,h/2);hl(-w/2+h*.45,-h*.26,-w/2+h*.45+min(w*.3,90),-h*.26,h*.12,'#ffffff77')
  text(s,0,sz*.36,sz,fg,'center',900,VN);end()
}
function spotlight(x,y0,w0,w1,y1,col=K.magenta,k=.55){
  save();fade(k)
  c.beginPath();c.moveTo(x-w0/2,y0);c.lineTo(x+w0/2,y0);c.lineTo(x+w1/2,y1);c.lineTo(x-w1/2,y1);c.closePath()
  c.fillStyle=grad(0,y0,0,y1,col+'00',col+'aa',col+'ff');c.fill()
  end()
  dot(x,y1,w1*.55,col+'66',w1*.09)
}
function starsBg(t,seed=3,n=70){let R=rnd(seed);for(let i=0;i<n;i++){let x=R()*W,y=R()*H*.7,s=1+2*R();dot(x,y,s*(.8+.2*sin(t*2+i)),'#7f86ff')}}
// ---------- Hạt bụi (không mặt) ----------
const blobCache={}
function blobPts(seed,n=11){
  let key=seed+'_'+n;if(blobCache[key])return blobCache[key]
  let R=rnd(seed),p=[];for(let i=0;i<n;i++){let a=i*tau/n+R()*.18,d=.8+.24*R();p.push(d*cos(a),d*sin(a)*.95)}
  return blobCache[key]=p
}
function clipPoly(p){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.clip()}
function roundPoly(p,f){ // đa giác bo góc mềm
  c.beginPath();let n=p.length/2
  for(let i=0;i<=n;i++){let a=i%n,b=(i+1)%n,mx=(p[a*2]+p[b*2])/2,my=(p[a*2+1]+p[b*2+1])/2;if(i===0)c.moveTo(mx,my);else c.quadraticCurveTo(p[a*2],p[a*2+1],mx,my)}
  c.closePath();c.fillStyle=f;c.fill()
}
function soot(x,y,r,rot,t,lit=1,seed=41){
  let p=blobPts(seed)
  glow(x,y,r*2.6,'#ff2bd0',.28*lit);glow(x+r*.3,y-r*.3,r*1.8,'#38e1ff',.18*lit)
  save(x,y,rot,r)
  roundPoly(p,'#8a6cff')
  c.save();clipPoly(p.map(v=>v*1.2))
  save(-.16,.14);roundPoly(p,'#3d2e8c');end()
  let R=rnd(seed+7)
  for(let i=0;i<9;i++){let a=R()*tau,d=R()*.55,s=.07+R()*.09;dot(d*cos(a),d*sin(a)+.05,s,'#0a0620',s*.8,a)}
  for(let i=0;i<7;i++){let a=R()*tau,d=.45+R()*.35,s=.07+R()*.06;dot(d*cos(a),d*sin(a),s,[K.lime,K.cyan,K.orange,K.magenta][i%4],s*.8,a)}
  c.restore()
  hla(0,0,.72,-2.3,-1.5,.12,'#b9a8ffaa');hla(0,0,.72,-1.25,-1.05,.12,'#b9a8ffaa')
  end()
}
function mote(x,y,r,seed,col=K.soot){let p=blobPts(seed%17+3,7);save(x,y,seed*.7,r);roundPoly(p,col);end()}
// ---------- Người: đầu tròn, mắt chấm, biểu cảm gọn ----------
// mood: 0 bình thường, 1 ngạc nhiên, 2 lo, 3 nheo mắt khó chịu
// Người kiểu video mẫu: đầu tròn, mắt chấm nhỏ đặt gần nhau, gần như không miệng, bóng phẳng 1 bên.
// mood: 0 bình thường, 1 ngạc nhiên, 2 lo, 3 nheo mắt khó chịu
const SKINS=['#f2b48c','#c98a62','#8a5a3c','#ffcfa8']
// mood: 0 bình thường, 1 ngạc nhiên, 2 lo, 3 nheo mắt, 4 vui, 5 buồn ngủ/ngáp, 6 ho, 7 khó chịu, 8 buồn
function person(r,t,mood=0,look=0,blinks=[],skin=SKINS[0],lookY=0){
  let sd=mixCol(skin,'#3a1450',.28),ink=K.navy,lip='#5a1838'
  dot(0,0,r,skin)
  c.save();el(0,0,r);c.clip();dot(r*.62,r*.1,r*.8,sd,r*1.1);c.restore()
  let bl=1;for(const b of blinks)bl=min(bl,1-bell(t,b,.06))
  let lx=look*r*.16,ly=lookY*r*.1,er=r*(mood===1?.1:.078)
  for(const j of [-1,1]){
    let ex=j*r*.21+lx,ey=r*.04+ly
    if(mood===4){c.beginPath();c.arc(ex,ey+r*.03,r*.07,pi+.3,tau-.3);pen(ink,r*.04)}
    else if(mood===6){save(ex,ey,0);c.beginPath();c.moveTo(-j*r*.07,-r*.05);c.lineTo(j*r*.03,0);c.lineTo(-j*r*.07,r*.05);pen(ink,r*.035);end()}
    else if(mood===3||bl<.3)rect(ex-r*.08,ey-r*.02,r*.16,r*.04,ink,r*.02)
    else if(mood===5){c.save();c.beginPath();c.rect(ex-r,ey-r*.01,r*2,r);c.clip();dot(ex,ey,er,ink,er*1.15);c.restore();rect(ex-er*1.2,ey-r*.025,er*2.4,r*.03,mixCol(sd,ink,.3),r*.015)}
    else dot(ex,ey,er,ink,er*1.15)
    let brow=mood===2||mood===8?j*.45:mood===7?-j*.5:null
    if(brow!==null){save(ex,ey-r*.2,brow);rect(-r*.09,-r*.02,r*.18,r*.04,mixCol(sd,ink,.6),r*.02);end()}
    if(mood===1){save(ex,ey-r*.24,0);rect(-r*.08,-r*.02,r*.16,r*.04,mixCol(sd,ink,.6),r*.02);end()}
  }
  let mx=lx,my=r*.36+ly
  if(mood===1)dot(mx,my,r*.07,lip,r*.09)
  else if(mood===2||mood===8){c.beginPath();c.arc(mx,my+r*.06,r*.09,pi+.6,tau-.6);pen(lip,r*.035)}
  else if(mood===4){c.beginPath();c.arc(mx,my-r*.06,r*.11,.35,pi-.35);pen(lip,r*.04)}
  else if(mood===5)dot(mx,my,r*.09*(.6+.4*abs(sin(t*1.3))),lip,r*.12*(.5+.5*abs(sin(t*1.3))))
  else if(mood===6)dot(mx,my,r*.1,lip,r*.08)
  else if(mood===7)rect(mx-r*.1,my-r*.015,r*.2,r*.035,lip,r*.017)
  if(mood===6){for(let k=0;k<3;k++){let a=(t*3+k*.33)%1;save();fade(1-a);dot(mx+r*(.2+.5*a),my-r*.1*k,r*(.05+.08*a),'#c9c2e8');end()}}
  if(mood===4||mood===0)dot(-r*.45,r*.24,r*.09,'#ff6f8a55',r*.06)
  hla(0,0,r*.78,-2.55,-2.0,r*.06,'#ffffff66')
}
function scooter(x,y,s,t,o={}){
  let {body=K.red,helmet=K.yellow,jacket=K.violet,mask=0,maskDirt=0,go=0,mood=0,look=0,cough=0,tilt=0,lookY=0,blinks=[2.2,7.4,19,45,53.5]}=o
  save(x,y,0,s)
  dot(0,50,220,'#00000040',14)
  for(const wx of [-100,110]){dot(wx,0,48,K.navy);dot(wx,0,26,K.indigo);save(wx,0,-t*12*go);rect(-4,-24,8,48,K.cyan,4);end();hla(wx,0,38,-2.6,-1.8,7,'#ffffff40')}
  path('M-150 -18 Q-160 -78 -95 -86 L25 -88 Q40 -44 75 -44 L128 -126 L156 -126 L126 -18 Q60 -8 -150 -18Z',body)
  path('M-20 -50 Q40 -44 75 -44 L128 -126 L156 -126 L126 -18 Q60 -8 -20 -16Z',dark(body,.25))
  hl(-120,-62,-60,-74,9,'#ffffff88');hl(-40,-76,-20,-77,9,'#ffffff88')
  rect(-128,-104,118,24,K.navy,12)
  rect(-182,-32,78,16,'#9aa3d8',8);hl(-172,-28,-130,-28,4,'#ffffffaa')
  dot(160,-110,16,K.yellow);glow(185,-110,100,'#ffe27a',.55)
  rect(136,-178,12,60,K.navy,6);rect(118,-182,60,12,K.navy,6)
  if(mask){
    save(162,-170,.22*sin(t*2.1),1.7)
    rect(-2,0,4,30,'#e8e4ff',2)
    let m=mixCol('#f4f2ff','#6d6490',maskDirt)
    rect(-36,26,72,52,m,16);rect(6,26,30,52,dark(m,.12),16)
    for(let k=0;k<3;k++)rect(-30,38+k*12,60,4,'#00000016',2)
    hl(-26,32,-8,32,5,'#ffffffaa')
    if(maskDirt>0){let R=rnd(4);for(let k=0;k<18;k++)dot(-28+R()*56,32+R()*40,2+R()*3,K.soot+(maskDirt>.6?'':'99'))}
    end()
  }
  let bob=sin(t*9+x)*2*go+(cough?sin(t*30)*4*cough:0)
  save(-10,bob)
  // thân dạng viên thuốc + tay là ống tròn dày
  c.beginPath();c.moveTo(-18,-215);c.lineTo(-30,-130);pen(jacket,92)
  c.beginPath();c.moveTo(8,-215);c.lineTo(-4,-130);pen(dark(jacket,.22),40)
  hl(-50,-200,-56,-150,9,'#ffffff55')
  c.beginPath();c.moveTo(0,-200);c.quadraticCurveTo(70,-196,132,-170);pen(dark(jacket,.12),30);dot(138,-168,17,o.skin||SKINS[0])
  c.beginPath();c.moveTo(-40,-120);c.quadraticCurveTo(10,-110,30,-62);pen('#1c1a5a',34)
  save(-14,-300,tilt);person(58,t,mood,look,blinks,o.skin||SKINS[0],lookY)
  path('M-64 -22 Q-66 -90 0 -94 Q66 -90 64 -22 Q34 -38 0 -38 Q-34 -38 -64 -22Z',helmet)
  path('M14 -93 Q66 -90 64 -22 Q42 -34 14 -37Z',dark(helmet,.2))
  rect(-70,-30,140,13,dark(helmet,.3),7)
  hla(0,-28,52,-2.6,-2.0,8,'#ffffffaa')
  end()
  end()
  end()
}
// ---------- Phố Hà Nội: nhà ống bo góc, màu phẳng 2 tông ----------
const houseCols=['#3554ff','#5b3dff','#2a8bff','#7a3dff','#2f5fd6','#4a2fd0','#1f9bd6']
function tubeHouse(x,base,w,h,seed,tint,litK,tm=0){
  let R=rnd(seed),col=mixCol(houseCols[seed%houseCols.length],tint.col,tint.k)
  rect(x,base-h,w,h+40,col,10)
  rect(x+w*.72,base-h,w*.28,h+40,dark(col,.28),10)
  rect(x-6,base-h-10,w+12,18,light(col,.18),9)
  for(let f=0;f<floor(h/115);f++){
    let y=base-h+40+f*115,rr=R(),lit=rr<litK!==(sin(tm*.9+seed*3.1+f*1.7)>.93)
    rect(x+w*.16,y,w*.5,62,lit?K.yellow:dark(col,.45),12)
    if(lit){glow(x+w*.41,y+31,w*.55,'#ffd43b',.3);hl(x+w*.22,y+12,x+w*.3,y+12,6,'#ffffffaa')}
    if(R()>.5){rect(x+4,y+70,w-8,10,dark(col,.4),5);for(let k=0;k<3;k++)dot(x+18+k*(w-36)/2,y+62,12,[K.mint,K.lime,K.pink][k%3])}
  }
  if(R()>.35){let tx=x+w*.3+R()*w*.25;rect(tx-30,base-h-62,60,50,'#c9d6ff',25);rect(tx+4,base-h-62,26,50,'#93a3e8',13);hl(tx-18,base-h-50,tx-18,base-h-30,6,'#ffffffcc')}
  if(R()>.5){let sy=base-h*.3;rect(x+6,sy,w-12,44,[K.magenta,K.mint,K.orange][seed%3],10);hl(x+18,sy+12,x+48,sy+12,6,'#ffffff99')}
  hl(x+10,base-h+16,x+10,base-h+60,7,'#ffffff40')
}
function birds(t){
  for(let i=0;i<5;i++){
    let x=mod(-300+t*(70+i*9)+i*420,2600)-300,y=120+i*38+12*sin(t*1.5+i),fl=sin(t*12+i*2)
    save(x,y,0,1.2);c.beginPath();c.moveTo(-16,-8*fl);c.quadraticCurveTo(-6,-4,0,2);c.quadraticCurveTo(6,-4,16,-8*fl);pen('#140f4a',5);end()
  }
}
function bgTraffic(t,dusk){ // xe nhỏ chạy qua ở hậu cảnh, giữa hai dãy nhà
  for(let i=0;i<6;i++){
    let dir=i%2?1:-1,x=mod(i*530+dir*t*(160+i*25),2800)-400,y=735+(i%2)*14,col=[K.pink,K.mint,K.yellow,K.cyan,K.orange,K.lime][i]
    save(x,y,0,.32*dir,.32);rect(-140,-70,260,60,col,28);rect(-60,-120,80,60,dark(col,.25),28);dot(-90,0,34,K.navy);dot(90,0,34,K.navy)
    if(dir>0)glow(140,-40,90,'#ffe27a',.5+.3*dusk);end()
  }
}
function wires(t,y0,sag,n){for(let i=0;i<n;i++){let yy=y0+i*15;c.beginPath();c.moveTo(-900,yy);c.quadraticCurveTo(960,yy+sag+4*sin(t*.8+i)+i*6,2820,yy-20);pen('#07072a',5)}}
// sương bụi: các khối tròn phẳng trong suốt
function smogBlobs(t,k,col,y0=300,seed=55,n=18){
  if(k<=0)return
  let R=rnd(seed);save();fade(k)
  for(let i=0;i<n;i++){let x=mod(R()*2800-t*(14+R()*14),2800)-440,y=y0+R()*700,r=220+R()*260;dot(x,y,r,col+'55',r*.42)}
  end()
}
function specks(t,k,seed=808,n=600,col=K.soot){
  if(k<=0)return
  let R=rnd(seed);save();fade(k)
  for(let i=0;i<n;i++){let x=mod(R()*2600-t*(25+30*R()),2600)-340,y=R()*H+10*sin(t+i),r=1.8+R()*4.5;mote(x,y,r,i,col)}
  end()
}
function streetScene(t,o){
  let {dusk=0,smogK=.5,maskDirt=0,lights='red',go=0,speck=0,puffAt=99,moods=[0,0,0,0],look=0,looks=null,lookYs=[0,0,0,0],tilts=[0,0,0,0]}=o
  rect(-900,-900,W+1800,H+1800,grad(0,-200,0,760,K.navy,mixCol('#2a1f9a','#5a1a8a',dusk),mixCol('#ff5fb0','#ff3d7a',dusk)))
  starsBg(t,9,60)
  dot(1500,300,90,mixCol(K.yellow,K.orange,dusk));glow(1500,300,520,mixCol('#ffd43b','#ff6a3d',dusk),.55)
  birds(t)
  save(-t*9,0);for(let i=-4;i<20;i++)tubeHouse(-60+i*150,650,150,420+((i*73)%5)*60,i+20,{col:'#2a1f7a',k:.55},.25+.4*dusk,t);end()
  smogBlobs(t,smogK,dusk?'#ff4fa8':'#ff8acb',250)
  save(-t*16,0);for(let i=-3;i<16;i++)tubeHouse(-40+i*190,780,185,330+((i*41)%4)*70,i+3,{col:'#000000',k:0},.15+.5*dusk,t);end()
  bgTraffic(t,dusk)
  wires(t,175,120,4)
  rect(-900,770,W+1800,900,K.indigo);rect(-900,770,W+1800,22,light(K.indigo,.12))
  for(let i=-3;i<12;i++)rect(80+i*220,870,130,16,'#ffffff55',8)
  save(1780,300);rect(-10,0,20,480,K.navy,10);rect(-42,-12,84,200,K.navy,26)
  let red=lights==='red',grn=lights==='green'
  dot(0,38,26,red?K.red:'#3a1a3a');if(red)glow(0,38,160,'#ff4466',.75)
  dot(0,92,26,'#3a3020')
  dot(0,146,26,grn?K.lime:'#203a20');if(grn)glow(0,146,160,'#b4ff3c',.75)
  end()
  let bikes=[[270,990,.95,K.cyan,K.pink,K.blue],[650,990,.95,K.red,K.yellow,K.violet],[1030,990,.95,K.yellow,K.mint,K.magenta],[1410,990,.95,K.lime,K.orange,K.sky]]
  for(const [i,[bx,by,bs,bc,hc,jc]] of bikes.entries()){
    let mv=go*max(0,go-.1*i)*600
    scooter(bx+mv,by,bs,t,{skin:SKINS[i],body:bc,helmet:hc,jacket:jc,mask:i===1,maskDirt:i===1?maskDirt:0,go,mood:moods[i],look:looks?looks[i]:look,lookY:lookYs[i],tilt:tilts[i],blinks:[[1.3,6.1,19.5,44.2,53.1],[2.2,7.4,19,45,53.5],[2.9,8.2,20.3,46,54.4],[0.8,5.6,18.2,47.1,55.2]][i],cough:i===1&&dusk?ramp(t,55.5,55.8,56.6,57):0})
    if(go>0&&i===1)puff(bx+mv-180*bs,by-24*bs,t,puffAt,bs)
  }
  smogBlobs(t,smogK*.6,dusk?'#ff6fb8':'#ffa6d8',600,77,10)
  specks(t,speck)
}
function puff(x,y,t,t0,scale=1){
  let age=t-t0;if(age<0)return
  let R=rnd(91)
  for(let i=0;i<30;i++){
    let d=R(),a=age-d*.6;if(a<0)continue
    let px=x-(60+a*280*(.5+R()))*scale,py=y-a*(40+R()*90)*scale+sin(a*3+i)*20,r=(30+a*150*R())*scale,k=sat(1-a/3)
    save();fade(k*.9);dot(px,py,r,i%3?'#3a2a78':'#5a3fa8');hla(px,py,r*.7,-2.6,-2.0,r*.12,'#ffffff30');end()
  }
}
// ---------- 1 ----------
function crossroads(t,s){
  let z=mix(.78,1.35,out(S(0,5.3,t))),cy=mix(330,700,S(0,5,t)),cx=mix(960,700,S(.5,5.3,t)),sur=S(3.9,4.4,t)
  save(960,540,0,z);c.translate(-cx,-cy)
  let m=sur>.5
  streetScene(t,{smogK:.9-.2*S(0,3,t),speck:S(3.6,5.2,t),
    moods:m?[1,1,2,1]:[5,4,0,t<2?0:4],
    looks:m?[-.3,.4,-.2,.6]:[0,.6,mix(-1,1,S(1,2.4,t)),-.4],
    lookYs:m?[-1,-1,-1,-1]:[0,0,0,0],
    tilts:m?[-.08,.06,-.05,.08]:[.12*sin(t*1.2),.05*sin(t*3),0,-.08]})
  end()
  title('6:30 SÁNG · HÀ NỘI',960,150,64,K.white,ramp(t,.4,1,3.3,3.8))
  title('KHÔNG PHẢI SƯƠNG',960,150,78,K.yellow,ramp(t,4.0,4.35,4.9,5.3))
}
// ---------- 2 ----------
function haze(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,5,90)
  let hero=S(9.0,9.8,t)
  spotlight(960,-40,260,mix(900,700,hero),1060,K.magenta,.25+.45*hero)
  let push=s*.38,R=rnd(17)
  for(let i=0;i<1600;i++){
    let d=R(),x0=(R()-.5)*3200,y0=(R()-.5)*1900,depth=.2+d*1.6+push,k=1/(1.9-min(1.85,depth*.9))
    let x=960+x0*k*.5+sin(t*.6+i)*14,y=540+y0*k*.5+cos(t*.5+i)*10
    if(x<-60||x>W+60||y<-60||y>H+60)continue
    let r=min(34,(3+R()*4)*k)
    save();fade((d<.3?.5:1)*(1-.7*hero));mote(x,y,r,i,d<.3?'#4a46b8':['#7a64ff','#a24ae0','#5a6aff'][i%3]);end()
  }
  let hx=mix(1130,960,S(8.6,10.6,t)),hy=mix(470,560,S(8.6,10.6,t)),hr=mix(28,90,S(8.8,10.9,t))
  soot(hx,hy,hr,t*.4,t,.5+.5*hero)
  title('HÀNG TỈ HẠT BỤI',960,170,84,K.white,ramp(t,5.9,6.3,8.4,8.9))
  chip(hx,hy-hr*2.4-30,'theo dõi một hạt',ramp(t,9.3,9.7,10.6,10.95),K.lime)
}
// ---------- 3 ----------
function exhaust(t,s){
  let into=S(12.5,13.9,t),z=1+into*5.5,px=700,py=700
  save(px,py,0,z);c.translate(-px,-py)
  save(960,540,0,1.6);c.translate(-640,-868)
  streetScene(t,{smogK:.55,lights:t>11.35?'green':'red',go:S(11.6,13.8,t),puffAt:12.2,moods:t>11.35?[4,4,0,4]:[7,0,5,0],looks:[.8,.8,.6,.8]})
  end();end()
  let k=S(12.9,13.7,t)
  if(k>0){
    save();fade(k)
    rect(0,0,W,H,K.navy);starsBg(t,8,50)
    glow(1650,110,700,'#ff8a3d',.6);dot(1650,110,44,K.yellow)
    let R=rnd(77)
    for(let i=0;i<220;i++){let a=R()*tau,d=(R()*1300)*(1+(t-13)*.35);mote(960+d*cos(a),540+d*sin(a)*.7,3+R()*10,i,['#5a4ad0','#7a3ad0'][i%2])}
    let fc=S(14.1,15.0,t),hx=mix(880,1250,S(14.4,16.4,t)),hy=mix(560,600,S(14.4,16.4,t))
    if(fc>0){
      save(mix(2250,1640,out(fc)),640);fade(fc)
      dot(0,470,330,K.violet,280);path('M0 190 L330 330 L330 760 L0 760Z',dark(K.violet,.25))
      save(0,0,-.06);person(270,t,t>15.3?1:2,-.8,[14.9],SKINS[1])
      path('M-290 -30 Q-300 -330 0 -340 Q300 -330 290 -30 Q150 -120 0 -120 Q-150 -120 -290 -30Z',K.yellow)
      path('M40 -338 Q300 -330 290 -30 Q190 -100 40 -116Z',dark(K.yellow,.18));hla(0,-60,250,-2.7,-2.1,22,'#ffffffaa')
      end();end()
    }
    soot(hx,hy,mix(160,100,S(14.4,16.4,t)),t*.5,t,1)
    title('TỪ ỐNG XẢ XE MÁY',760,190,64,K.white,ramp(t,13.5,13.9,14.6,15))
    end()
  }
}
// ---------- 4: nền vàng phẳng, so sánh kích thước ----------
function hair(x,y,len,w,a){
  save(x,y,a)
  rect(-len/2,-w/2,len,w,'#c8622e',w/2)
  rect(-len/2,0,len,w/2,'#a24a22',w/4)
  for(let i=0;i<len/90;i++){let xx=-len/2+i*90;hl(xx,-w*.32,xx+40,-w*.32,w*.05,'#ffb07a')}
  hl(-len/2+80,-w*.4,len/2-80,-w*.4,w*.06,'#ffd2a8aa')
  end()
}
function pollen(x,y,r,t){
  save(x,y,t*.15)
  for(let i=0;i<22;i++){let a=i*tau/22;save(cos(a)*r,sin(a)*r,a);rect(-6,-12,40,24,K.orange,12);end()}
  dot(0,0,r,K.yellow);c.save();el(0,0,r);c.clip();dot(r*.4,r*.4,r*.85,dark(K.yellow,.12));c.restore()
  for(let i=0;i<12;i++){let a=i*2.4,d=(i%4)/4*r*.7;dot(d*cos(a),d*sin(a),r*.09,'#e8a21a')}
  hla(0,0,r*.72,-2.6,-1.9,r*.12,'#ffffffaa')
  end()
}
function scaleShot(t,s){
  rect(0,0,W,H,K.yellow)
  let R=rnd(4);for(let i=0;i<14;i++)dot(R()*W,R()*H,40+R()*120,'#ffe27a88')
  let pull=out(S(20.6,23.2,t)),z=mix(4.2+.9*S(16.4,20.6,t),1,pull),hx=980+40*sin(t*.7),hy=600+25*cos(t*.6)
  save(hx,hy,0,z);c.translate(-hx,-hy)
  hair(960,290,2600,600,-.04)
  pollen(1520,770,120,t)
  dot(400,800,220,K.pink,180,.4);c.save();el(400,800,220,180,.4);c.clip();dot(500,880,220,dark(K.pink,.15),180,.4);c.restore();hla(400,800,160,-2.7,-2.0,22,'#ffffffaa')
  glow(980,600,70,'#ff2bd0',.5)
  soot(980,600+sin(t*1.3)*4,11,t*.6,t,1)
  end()
  title('PM2.5',980,190,120,K.navy,ramp(t,17.2,17.6,20.4,20.9),'#ffffff')
  chip(980,340,'đường kính ≤ 2,5 micromet',ramp(t,18.7,19.1,20.4,20.9),K.navy,K.yellow,40)
  if(pull>.5){
    let u=ramp(t,22.6,23.0,24.0,24.3)
    chip(960,90,'sợi tóc ≈ 70 µm',u,K.navy,K.white,38)
    chip(1520,570,'phấn hoa',u,K.orange,K.white,32)
    chip(400,540,'hạt cát mịn',u,dark(K.pink,.2),K.white,32)
    chip(980,760,'nhỏ hơn ~30 lần',u,K.magenta,K.white,46)
  }
}
// ---------- 5: trong mũi, các lớp hồng phẳng lồng nhau ----------
function nose(t,s){
  rect(0,0,W,H,'#ff7ab8')
  let rings=['#ff5aa8','#f23f96','#d92d86','#b51f74','#8a1460','#5a0c48','#2e0634']
  for(const [i,col] of rings.entries()){let k=1-i*.13,wob=8*sin(t*1.5+i);dot(960+wob,540,1150*k,col,700*k)}
  let fly=s/4.15
  for(let i=0;i<30;i++){let R=rnd(i+900),a=R()*tau,d=mod(R()*1200-t*900*(.5+R()),1200),l=60+R()*80;save(960+cos(a)*d,540+sin(a)*d*.6,a);fade(.4);rect(0,-4,l,8,'#ffd0ea',4);end()}
  for(let L=0;L<2;L++){
    let R=rnd(70+L)
    for(let i=0;i<22;i++){
      let side=i%2?1:-1,bx=R()*W,len=(240+R()*300)*(1+L*.3),sway=sin(t*2+i)*.1
      save(bx,side>0?H+20:-20,(side>0?0:pi)+(R()-.5)*.6+sway)
      path('M-18 0 Q-6 '+(-len*.6)+' 0 '+(-len)+' Q6 '+(-len*.6)+' 18 0Z',L?'#2a0630':'#5a0c48')
      hl(-6,-30,-3,-len*.5,5,'#ffffff22')
      end()
    }
  }
  for(let i=0;i<8;i++){let R=rnd(i+300),x=R()*W,y=R()>.5?R()*90+10:H-R()*90-10,r=60+R()*50;dot(x,y,r,K.lime,r*.4,(R()-.5)*.4);dot(x+r*.2,y+r*.12,r*.7,'#8ee02a',r*.22);hl(x-r*.5,y-r*.15,x-r*.2,y-r*.22,r*.1,'#ffffffcc')}
  let R=rnd(5)
  for(let i=0;i<7;i++){
    let tx=R()*W,ty=R()>.5?150+R()*120:H-150-R()*120,arrive=S(24.5+i*.25,25.6+i*.25,t)
    let x=mix(960+(R()-.5)*300,tx,arrive),y=mix(540,ty,arrive),r=mix(4,32,S(24.3,25.2,t))
    mote(x,y,r,i+40,'#6a5aa0')
    if(arrive>.95){dot(x,y+r*.4,r*1.2,K.lime+'cc',r*.5)}
  }
  soot(960+120*sin(t*1.7),540+70*cos(t*1.3),mix(76,34,fly),t*.8,t,1)
  chip(960,130,'lông mũi: không giữ được',ramp(t,24.6,25.0,25.9,26.2),K.white,K.magenta,42)
  chip(960,130,'chất nhầy: không giữ được',ramp(t,26.3,26.7,27.8,28.2),K.lime,K.navy,42)
}
// ---------- 6 ----------
function season(t,s){
  let m=S(28.8,32.4,t)
  rect(0,0,W,H,grad(0,0,0,H,K.navy,mixCol('#2a3fd0','#5a1a8a',m),mixCol('#4fb0ff','#ff4fa8',m)))
  starsBg(t,6,60)
  dot(1500,260,70,mixCol(K.yellow,K.orange,m));glow(1500,260,420,mixCol('#ffd43b','#ff6a3d',m),.5)
  for(let i=0;i<9;i++){let x=60+i*210,h=300+((i*67)%5)*90,col=mixCol(['#2f4fe0','#4a3ad8','#2a7ae8'][i%3],'#4a1a7a',m)
    rect(x,700-h,150,h+20,col,12);rect(x+100,700-h,50,h+20,dark(col,.3),12);for(let f=0;f<h/60;f++)rect(x+20,700-h+20+f*60,70,22,(f+i)%3?dark(col,.4):K.yellow,8)}
  for(let i=0;i<20;i++)tubeHouse(-30+i*100,820,100,200+((i*29)%4)*60,i+60,{col:'#3a1a6a',k:.4*m},.3)
  rect(0,820,W,260,mixCol('#2a8bff','#3a1a6a',m));for(let i=0;i<14;i++)rect(80+i*130,860+(i%3)*40,90,8,'#ffffff44',4)
  specks(t,.2+.8*m,12,round(200+800*m))
  smogBlobs(t,.15+.75*m,'#ff6fb8',200,31,22)
  let months=['THÁNG 10','THÁNG 11','THÁNG 12','THÁNG 1'],mc=[K.yellow,K.orange,K.red,K.violet]
  for(let i=0;i<4;i++){let on=S(28.9+i*.9,29.3+i*.9,t);chip(420+i*360,140,months[i],.35+.65*on,on>.5?mc[i]:'#ffffff55',on>.5&&i<2?K.navy:K.white,38)}
}
// ---------- 7: nền vàng phẳng → tím, nhân vật cầm điện thoại ----------
function aqiColor(v){return v<50?K.mint:v<100?K.yellow:v<150?K.orange:v<200?K.red:v<300?K.violet:'#9a1f4a'}
function phone(t,s){
  let v=round(mix(42,269,S(34.6,37.4,t))),col=aqiColor(v),bgk=S(35.5,38,t)
  rect(0,0,W,H,mixCol(K.mint,'#3a1a8a',bgk))
  let R=rnd(8);for(let i=0;i<18;i++){let x=R()*W,y=R()*H;dot(x+sin(t+i)*20,y,30+R()*90,mixCol('#7affd8','#6a2aaa',bgk)+'88')}
  specks(t,bgk*.8,44,300,'#2a1050')
  let enter=out(S(33,33.8,t)),mood=t<34.6?4:v<150?0:v<230?2:t<38.8?1:8
  save(mix(-300,520,enter),700+sin(t*1.4)*5)
  dot(0,430,300,K.blue,280);path('M0 160 L300 300 L300 760 L0 760Z',dark(K.blue,.25));hl(-200,300,-150,220,16,'#ffffff55')
  person(190,t,mood,.8,[35.5,39.2],SKINS[2])
  path('M-205 30 Q-230 -250 0 -260 Q230 -250 205 30 L175 30 Q170 -120 0 -140 Q-170 -120 -175 30Z',K.hair)
  dot(0,-250,70,K.hair)
  dot(150,-150,60,dark(K.hair,.1),70)
  hla(0,-60,175,-2.6,-2.1,14,'#ffffff40')
  end()
  let px=1060,py=560+sin(t*1.4)*6+mix(320,0,enter)
  save(px,py,-.06)
  glow(0,0,560,col,.35)
  rect(-210,-420,420,840,K.navy,64);rect(80,-420,130,840,'#05052a',64)
  rect(-186,-396,372,792,'#141050',46)
  text('Hà Nội · tối 01/12',0,-320,28,'#c9c4ff','center',700,VN)
  c.beginPath();c.arc(0,-80,150,pi*.75,pi*2.25);pen('#ffffff1a',32)
  c.beginPath();c.arc(0,-80,150,pi*.75,pi*.75+pi*1.5*min(1,v/300));pen(col,32)
  glow(0,-80,230,col,.45)
  text(String(v),0,-48,120,'#fff','center',900,VN)
  text('AQI',0,14,34,'#ffffffaa','center',800,VN)
  chip(0,150,v<50?'TỐT':v<100?'TRUNG BÌNH':v<150?'KÉM':v<200?'XẤU':'RẤT XẤU',1,col,v<150?K.navy:K.white,40)
  chip(0,270,'rất có hại cho sức khỏe',ramp(t,38.6,39.0,40.0,40.25),K.white,K.violet,26)
  hl(-170,-370,-170,-300,10,'#ffffff30')
  dot(-180,250,70,SKINS[2],95,.3);dot(180,250,70,mixCol(SKINS[2],'#3a1450',.28),95,-.3)
  end()
  let bands=[[K.mint,'Tốt'],[K.yellow,'Trung bình'],[K.orange,'Kém'],[K.red,'Xấu'],[K.violet,'Rất xấu'],['#9a1f4a','Nguy hại']]
  for(const [i,[bc,bl]] of bands.entries()){
    let y=840-i*112,on=v>=[0,50,100,150,200,300][i]?1:.3
    save(1520,y);fade(S(33.6,34.2,t)*on);if(on===1&&i===4&&v>=200)glow(40,0,150,bc,.7*ramp(t,37.5,37.9,39.6,40.2));dot(40,0,40,bc);hla(40,0,28,-2.6,-2.0,7,'#ffffffaa');text(bl,100,14,38,'#fff','left',900,VN);end()
  }
}
// ---------- 8: hai đèn sân khấu trên nền navy ----------
function compare(t,s){
  save(960,540,0,1.03+.02*sin(t*.5));c.translate(-960,-540)
  rect(-100,-100,W+200,H+200,K.navy);starsBg(t,11,80)
  let floorY=930,unit=3.6,x=1340,w=250,wx=520
  spotlight(wx,-40,200,560,floorY,K.mint,.35)
  spotlight(x,-40,200,560,floorY,K.magenta,.45)
  rect(-100,floorY,W+200,300,K.deep);rect(-100,floorY,W+200,14,K.indigo)
  title('KHUYẾN CÁO WHO',wx,110,50,K.mint)
  title('HÀ NỘI · TRƯA 01/12',x,110,50,K.pink)
  let g=out(S(40.6,42.8,t)),h=176*unit*g
  rect(x-w/2,floorY-h,w,h,K.magenta,30);rect(x+w*.15,floorY-h,w*.35,h,dark(K.magenta,.25),30)
  save();c.beginPath();c.roundRect(x-w/2,floorY-h,w,h,30);c.clip()
  let R=rnd(3);for(let i=0;i<220;i++)mote(x-w/2+R()*w+sin(t*1.5+i)*10,floorY-mod(R()*h+t*40,max(1,h)),2+R()*4.5,i,'#4a0a4a')
  end()
  if(h>60)hl(x-w/2+30,floorY-h+40,x-w/2+30,floorY-h+min(h-30,200),14,'#ffffff77')
  if(g>.05)title(round(176*g)+' µg/m³',x,floorY-h-50,70,K.white)
  chip(x,floorY+70,'đo theo giờ',ramp(t,41.2,41.7,50.6,51),K.magenta,K.white,30)
  let wu=out(S(45.8,47.2,t)),wh=15*unit*wu
  rect(wx-w/2,floorY-wh,w,wh,K.mint,20);hl(wx-w/2+24,floorY-wh+16,wx-w/2+60,floorY-wh+16,8,'#ffffffaa')
  if(wu>.05)title('15 µg/m³',wx,floorY-wh-50,70,K.white)
  chip(wx,floorY+70,'trung bình 1 ngày',ramp(t,46.4,46.9,50.6,51),K.mint,K.navy,30)
  let n=floor(S(49.1,50.6,t)*12+.0001)
  for(let i=0;i<n;i++){let y=floorY-(i+1)*15*unit;rect(x+w/2+34,y+4,96,15*unit-8,K.mint,16);text(String(i+1),x+w/2+82,y+38,26,K.navy,'center',900,VN)}
  title('≈ 12 LẦN',960,520,96,K.yellow,ramp(t,49.6,50.0,50.7,51))
  end()
}
// ---------- 9 ----------
function winter(t,s){
  let z=mix(1.05,1.55,S(51,57,t)),cx=mix(900,700,S(51,57,t)),cy=mix(560,690,S(51,57,t))
  save(960,540,0,z);c.translate(-cx,-cy)
  streetScene(t,{dusk:1,smogK:1,maskDirt:S(52.5,56,t),speck:.8,moods:[t>55?6:3,t>55.4?6:7,8,t<54?3:7],looks:[.2,-.3,.1,-.5],tilts:[.05,-.06,.1*sin(t*2),0]})
  end()
  let weeks=['T10','T11','T12','T1','T2'],wc=[K.red,K.violet,K.violet,'#9a1f4a',K.red]
  for(let i=0;i<5;i++)chip(560+i*200,110,weeks[i],S(53.4+i*.45,53.8+i*.45,t),wc[i],K.white,38)
  title('MÙA ĐÔNG NÀO CŨNG VẬY',960,250,72,K.white,ramp(t,54.2,54.7,57.8,58.4))
  save();fade(S(57.9,59,t));rect(0,0,W,H,K.navy);end()
}
// ---------- Chuyển cảnh: vẽ cả cảnh cũ và cảnh mới rồi ghép ----------
const TRANS={5.3:{type:'zoom',d:.75,x:960,y:380},11.0:{type:'iris',d:.8,x:960,y:560,col:K.lime},16.4:{type:'stripes',d:.75},
  24.3:{type:'zoom',d:.7,x:980,y:600},28.45:{type:'whip',d:.6},33.0:{type:'stripes',d:.75},40.25:{type:'iris',d:.8,x:1060,y:480,col:K.violet},51.0:{type:'whip',d:.6}}
const trA=layer(),trB=layer()
function paint(lay,fn,t,start,stop){into(lay,()=>{rect(0,0,W,H,K.navy);fn(t,t-start,(t-start)/(stop-start))})}
function transition(prev,cur,t,tr){
  let e=sat((t-cur.t0)/tr.d),ee=ss(e)
  paint(trA,prev.fn,t,prev.t0,cur.t0);paint(trB,cur.fn,t,cur.t0,cur.t1)
  if(tr.type==='zoom'){
    save(tr.x,tr.y,0,mix(.82,1,ee));c.drawImage(trB,-tr.x,-tr.y);end()
    save(tr.x,tr.y,0,1+3.5*ee*ee);fade(1-ee);c.drawImage(trA,-tr.x,-tr.y);end()
    glow(tr.x,tr.y,900,'#ffffff',.5*bell(e,.45,.2))
  }else if(tr.type==='iris'){
    c.drawImage(trA,0,0)
    let r=2300*ee*ee
    save();c.beginPath();c.arc(tr.x,tr.y,max(1,r),0,tau);c.clip();c.drawImage(trB,0,0);end()
    if(e<1){c.beginPath();c.arc(tr.x,tr.y,max(1,r),0,tau);pen(tr.col,40*(1-e)+6);glow(tr.x,tr.y,r+200,tr.col.slice(0,7),.35*(1-e))}
  }else if(tr.type==='whip'){
    let off=ee*W,bl=round(45*sin(pi*e))
    c.save();if(bl>1)c.filter='blur('+bl+'px)';c.drawImage(trA,-off,0);c.drawImage(trB,W-off,0);c.restore()
    let R=rnd(5);save();fade(sin(pi*e)*.6);for(let i=0;i<24;i++){let y=R()*H,l=300+R()*600;rect(mod(R()*W-off*2,W+l)-l,y,l,6+R()*10,'#ffffff',8)}end()
  }else{
    c.drawImage(e<.5?trA:trB,0,0)
    let cols=[K.magenta,K.yellow,K.cyan,K.violet]
    for(let i=0;i<4;i++){
      let r=mix(-500,W+700,S(.04*i,.46,e)),l=mix(-700,W+500,S(.54,.96-.04*(3-i),e))
      if(r-l<2)continue
      poly([l+250,0,r+250,0,r-250,H,l-250,H],cols[i])
      if(r-l>40)hl(l+260,30,l+320,30,10,'#ffffff55')
    }
  }
}
{
  const base=films.custom.shots.map(x=>x.slice()),dur=films.custom.duration
  films.custom.shots=base.map(([t0,lab,fn],i)=>[t0,lab,(t,s,u)=>{
    let tr=TRANS[t0]
    if(!tr||i===0||s>=tr.d){fn(t,s,u);return}
    transition({fn:base[i-1][2],t0:base[i-1][0]},{fn,t0,t1:base[i+1]?.[0]??dur},t,tr)
  }])
}
