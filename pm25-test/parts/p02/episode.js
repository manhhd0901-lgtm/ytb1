// Thư viện phong cách dùng chung cho mọi phần (tách từ phần 1 v5)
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
// ---------- Chuyển cảnh: vẽ cả cảnh cũ và cảnh mới rồi ghép ----------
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
function applyTrans(TRANS){
  const base=films.custom.shots.map(x=>x.slice()),dur=films.custom.duration
  films.custom.shots=base.map(([t0,lab,fn],i)=>[t0,lab,(t,s,u)=>{
    let tr=TRANS[t0]
    if(!tr||i===0||s>=tr.d){fn(t,s,u);return}
    transition({fn:base[i-1][2],t0:base[i-1][0]},{fn,t0,t1:base[i+1]?.[0]??dur},t,tr)
  }])
}
// ===== PHẦN 2 · AQI 349 + biện pháp khẩn cấp + nghịch nhiệt (≈45 s) =====
films.custom={
  title:'PM2.5 · Phần 2',duration:46,
  shots:[
    [0,'Trạm đo 349',station],[7.4,'Khẩn cấp',measures],[17.45,'Vì sao?',L(why)],
    [21.15,'Ngày nắng',L(column)],[27.05,'Đêm lạnh',L(column)],[34.15,'Nghịch nhiệt',L(column)],[36.2,'Nắp vung',L(column)],
    [40.85,'Gió yếu, ẩm cao',L(stillAir)]
  ],
  blur:[[7.2,8.0],[17.25,18.1],[20.95,21.7],[40.65,41.4]],
  cues:[[4.3,'hit'],[7.4,'sweep'],[17.45,'sweep'],[21.15,'sweep'],[34.85,'hit'],[40.85,'sweep']]
}
// các cảnh sau 17 s được viết theo mốc cũ; L() dời chúng theo giọng đọc mới (+0,85 s)
function L(f){return (t,s,u)=>f(t-.85,s,u)}
const PURPLE='#9a1f4a'
function rr(k){let x=Math.imul(k+1,2654435761)>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;x^=x>>>13;x=Math.imul(x,3266489917)>>>0;x^=x>>>16;let R=rnd(x);R();return R}
function aqiColor(v){return v<50?K.mint:v<100?K.yellow:v<150?K.orange:v<200?K.red:v<300?K.violet:PURPLE}
// ---------- 1: trạm quan trắc, số nhảy tới 349 ----------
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
function station(t,s){
  let v=round(mix(118,349,S(1.2,4.3,t))),hit=S(4.2,4.5,t)
  let z=mix(1.0,1.12,S(0,8,t))+.03*bell(t,4.35,.12)
  save(960,540,0,z);c.translate(-960,-540)
  save(-230,0);streetScene(t,{dusk:1,smogK:.7+.5*S(1.5,6,t),speck:S(2,6,t),lights:'red',
    moods:t<4.3?[0,5,7,0]:[1,1,2,8],looks:t<4.3?[.3,0,-.4,.6]:[1,1,1,1],lookYs:t<4.3?[0,0,0,0]:[-1,-1,-1,-.6],tilts:[.04*sin(t),0,-.05,.06]})
  end()
  save();fade(.35*S(4.3,6,t));rect(0,0,W,H,PURPLE);end()
  monitor(1600,300+6*sin(t*1.2),1,t,v)
  end()
  // thang AQI bên trái
  let bands=[[K.mint,'Tốt',0],[K.yellow,'Trung bình',50],[K.orange,'Kém',100],[K.red,'Xấu',150],[K.violet,'Rất xấu',200],[PURPLE,'Nguy hại',300]]
  let ap=S(.6,1.3,t)
  save(60,0);fade(ap)
  rect(0,190,370,720,K.navy+'d8',44)
  for(const [i,[bc,bl,lo]] of bands.entries()){
    let y=840-i*112,on=v>=lo,last=i===5&&on
    if(last)glow(70,y,190,'#ff3d7a',.6+.3*sin(t*8))
    dot(70,y,on?40:30,on?bc:dark(bc,.6));hla(70,y,28,-2.6,-2.0,7,'#ffffffaa')
    text(bl,128,y+14,36,on?'#fff':'#ffffff66','left',900,VN)
  }
  end()
  title('TRẠM ĐO · HAI BÀ TRƯNG',960,120,58,K.white,ramp(t,.2,.6,3.2,3.6))
  chip(960,210,'ngày 12/12/2025',ramp(t,.4,.8,3.2,3.6),K.cyan,K.navy,34)
  title('349',1040,250,150,'#ff5a8a',ramp(t,4.3,4.6,6.9,7.3))
  chip(1040,380,'vượt mức tím → NGUY HẠI',ramp(t,5.1,5.5,6.9,7.3),PURPLE,K.white,40)
}
// ---------- 2: một vòng phố, các biện pháp khẩn cấp ----------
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
function measures(t,s){
  // máy quay lia ngang qua 5 điểm
  let keys=[[7.4,0],[9.9,0],[10.8,2.05],[13.3,2.05],[13.9,3],[14.6,3],[15.2,4],[17.5,4]],ci=0
  for(let i=0;i<keys.length-1;i++){let [a,p]=keys[i],[b,q]=keys[i+1];if(t>=a&&t<=b)ci=mix(p,q,S(a,b,t))}
  if(t>17.5)ci=4
  let camX=900+ci*1100,dz=1+.05*sin(t*.7)
  rect(0,0,W,H,grad(0,0,0,H,'#2a1f9a','#7a3ad0','#ff7ab8'))
  dot(300-ci*40,220,80,K.yellow);glow(300-ci*40,220,420,'#ffd43b',.45)
  save(960,540,0,dz);c.translate(-960-(camX-900)*.25,-540)
  for(let i=-4;i<24;i++)tubeHouse(-200+i*170,700,165,300+((i*53)%5)*70,i+80,{col:'#2a1f7a',k:.55},.25,t)
  end()
  smogBlobs(t,.5,'#ff9ad0',260,61,14)
  save(960,540,0,dz);c.translate(-camX,-540)
  rect(-1200,800,8000,600,K.indigo);rect(-1200,800,8000,20,light(K.indigo,.12))
  for(let i=0;i<34;i++)rect(-800+i*220,900,130,16,'#ffffff55',8)
  // vệt đường ướt
  let wet=S(9.8,10.6,t);if(wet>0){save();fade(wet*.6);rect(-600,840,mix(0,1500,wet),70,'#7fe8ff55',35);end()}
  truck(900+mix(-200,200,S(8,16,t)),880,t)
  mistCannon(2620,880,t,S(11.9,12.3,t))
  for(let i=0;i<60;i++){let R=rr(i+300),a=mod(R()+t*.3,1);mote(2500+R()*900,300+a*560,4+R()*6,i,'#3a2a78')}
  site(3150,880,t,S(10.8,11.8,t),S(12.6,12.9,t))
  trash(4200,880,t,S(13.9,14.3,t))
  school(5300,880,t,S(15.2,16.9,t))
  end()
  title('CHỈ THỊ KHẨN CẤP',960,140,72,K.white,ramp(t,7.6,8.0,9.4,9.8))
  let lab=[[9.8,10.2,'tăng tưới nước rửa đường',K.cyan,K.navy],[10.8,11.2,'công trường phải che chắn',K.lime,K.navy],[12.0,12.3,'phun nước dập bụi',K.white,K.navy],[12.6,13.0,'lắp cảm biến giám sát bụi',K.lime,K.navy],[13.8,14.2,'xử lý nghiêm đốt rác',K.red,K.white],[15.0,17.3,'hạn chế học sinh ra ngoài trời',K.yellow,K.navy]]
  for(const [i,[a,b,str,bg,fg]] of lab.entries()){let nx=lab[i+1]?lab[i+1][0]:17.3;chip(960,140,str,ramp(t,a,a+.3,nx-.05,nx+.25),bg,fg,46)}
}
// ---------- 3: vì sao? lịch lật tháng ----------
function why(t,s){
  let k=S(17.2,19.2,t)
  rect(0,0,W,H,mixCol('#4f8bff','#3a1a8a',k))
  let R=rnd(12);for(let i=0;i<16;i++){let x=R()*W,y=R()*H;dot(x+20*sin(t*.8+i),y,60+R()*120,mixCol('#7ab0ff','#6a2aaa',k)+'77')}
  specks(t,k*.7,21,400,'#2a1050')
  // nhân vật bối rối
  let enter=out(S(16.6,17.4,t))
  save(mix(-200,560,enter),720+4*sin(t*1.6),0)
  dot(0,430,300,K.orange,280);path('M0 160 L300 300 L300 760 L0 760Z',dark(K.orange,.25))
  rect(-200,150,400,70,K.cyan,35);rect(60,150,140,70,dark(K.cyan,.2),35)   // khăn quàng
  save(0,0,.08*sin(t*1.1)-.06);person(190,t,t<18.9?2:7,.5,[17.8],SKINS[0],-1.2)
  path('M-200 -20 Q-200 -230 0 -240 Q200 -230 200 -20 Q150 -150 0 -160 Q-150 -150 -200 -20Z',K.navy);dot(0,-250,46,K.red);end()
  end()
  // dấu hỏi to
  let q=out(S(16.9,17.4,t))
  save(820,290+10*sin(t*3),.15*sin(t*2),q);path('M-60 -60 Q-60 -150 20 -150 Q100 -150 100 -80 Q100 -30 40 0 Q10 15 10 60 L-30 60 Q-30 0 20 -30 Q55 -50 55 -80 Q55 -110 20 -110 Q-15 -110 -15 -60Z',K.yellow);dot(-10,110,28,K.yellow);end()
  // lịch lật
  let ms=['THÁNG 10','THÁNG 11','THÁNG 12','THÁNG 1'],mc=[K.orange,K.red,K.violet,PURPLE],fl=[17.3,17.7,18.1,18.5]
  save(1380,560+mix(500,0,out(S(16.7,17.3,t))))
  rect(-260,-300,520,580,'#e8ecff',40);rect(-260,-300,520,120,K.red,40);rect(-260,-220,520,40,K.red)
  for(const x of [-140,140])rect(x-14,-340,28,90,K.navy,14)
  let idx=0;for(let i=0;i<4;i++)if(t>=fl[i])idx=i
  let flip=sat((t-fl[idx])/.3)
  save(0,60,0,1,mix(.2,1,out(flip)));text(ms[idx],0,-40,66,K.navy,'center',900,VN);dot(0,90,90,mc[idx]);hla(0,90,64,-2.6,-2,12,'#ffffffaa');end()
  end()
  chip(1380,180,'ngột ngạt',ramp(t,18.9,19.2,20.0,20.3),K.violet,K.white,44)
}
// ---------- 4–6: mặt cắt bầu trời (ngày → đêm → nghịch nhiệt → nắp vung) ----------
const GROUND=860
function column(t,s){
  let n=S(26.0,27.8,t),cool=S(27.6,29.3,t),inv=S(30.2,31.6,t),lid=S(35.6,37.2,t),seat=S(36.6,37.3,t)
  let z=mix(1.0,1.06,S(20.3,26,t))*mix(1,1.0,n)*mix(1,1.15,S(37.4,39.8,t)),cx=mix(960,820,S(37.4,39.8,t)),cy=mix(540,700,S(37.4,39.8,t))
  save(960,540,0,z);c.translate(-cx,-cy)
  // trời
  rect(-300,-300,W+600,GROUND+300,grad(0,0,0,GROUND,mixCol('#3f9bff','#0a0a3c',n),mixCol('#7fd4ff','#26238f',n),mixCol('#ffd8a8','#3a2a9a',n)))
  if(n>.2){save();fade(n);starsBg(t,4,90);end()}
  let sunY=mix(200,900,S(25.6,27.2,t));dot(320,sunY,90,K.yellow);glow(320,sunY,520,'#ffd43b',.55*(1-n))
  let moonY=mix(-200,200,S(26.6,28.4,t));save(1450,moonY);dot(0,0,70,'#e8ecff');dot(26,-12,60,mixCol('#26238f','#0a0a3c',.5));end()
  // tia nắng
  if(n<1)for(let i=0;i<6;i++){let a=mod(t*.4+i/6,1);save();fade((1-n)*.4*(1-a));c.beginPath();c.moveTo(320,sunY);c.lineTo(320+(400+a*700)*cos(.6+i*.12),sunY+(400+a*700)*sin(.6+i*.12));pen('#fff3b0',14);end()}
  // lớp không khí (nghịch nhiệt)
  let topY=mix(GROUND-260,GROUND-560,0),warmY=mix(GROUND-560,GROUND-740,0)
  if(inv>0&&lid<1){
    save();fade(inv*(1-lid))
    rect(-300,warmY,W+600,topY-warmY+20,'#ff8a3d88',0);hl(-200,warmY+18,W+200,warmY+18,10,'#ffd43b88')
    end()
  }
  if(inv>0){save();fade(inv);rect(-300,topY,W+600,GROUND-topY,'#38a8ff40');end()}
  // nắp vung
  if(lid>0){
    let ly=mix(warmY-300,topY-10,ss(lid))+(seat>0&&seat<1?10*sin(seat*pi*3)*(1-seat):0)
    save(860,ly,0,1,mix(.6,1,out(lid)));fade(out(lid))
    path('M-980 40 Q-980 -250 0 -260 Q980 -250 980 40 Z',K.orange)
    path('M200 -255 Q980 -250 980 40 L200 40Z',dark(K.orange,.2))
    rect(-1000,20,2000,44,'#c8622e',22)
    rect(-80,-330,160,80,'#c8622e',40);dot(0,-330,52,K.orange)
    hla(0,40,760,-2.75,-2.2,30,'#ffffff77')
    end()
  }
  // thành phố
  for(let i=-3;i<22;i++)tubeHouse(-60+i*100,GROUND,95,140+((i*37)%5)*45,i+120,{col:mixCol('#2a1f7a','#06052a',n),k:.5},.2+.5*n,t)
  rect(-300,GROUND,W+600,400,mixCol(mixCol(K.orange,'#3a2a9a',.2),'#2a5aff',cool))
  rect(-300,GROUND,W+600,16,mixCol('#ffd43b','#9fd8ff',cool))
  // mặt đất toả hơi ấm / lạnh
  if(n<1)for(let i=0;i<12;i++){let a=mod(t*.8+i/12,1);save();fade((1-n)*S(20.6,21.8,t)*(1-a)*.6);c.beginPath();let bx=80+i*160;c.moveTo(bx,GROUND-a*120);c.quadraticCurveTo(bx+20,GROUND-a*120-30,bx,GROUND-a*120-60);pen('#ffb070',8);end()}
  if(cool>0)for(let i=0;i<16;i++){let R=rr(i+70);save();fade(cool*(.4+.4*sin(t*2+i)));shine(R()*W,GROUND+40+R()*120,14+R()*10,'#cfeaff');end()}
  // bọt khí ấm bay lên (ban ngày)
  let up=S(22.6,23.6,t)*(1-S(25.8,26.8,t))
  for(let i=0;i<9;i++){let R=rr(i+200),per=4.2,a=mod((t-22.4)/per+R(),1),bx=120+i*200+40*sin(t+i),by=GROUND-60-a*1000,br=60+a*70
    if(up<=0)break
    save();fade(up*(1-a)*.85);dot(bx,by,br,'#ff8a3daa');ring(bx,by,br,'#ffd08a',8);hla(bx,by,br*.7,-2.6,-2,8,'#ffffff77')
    if(S(24.6,25.4,t)>0){let RR=rr(i+500);for(let k=0;k<5;k++)mote(bx+(RR()-.5)*br,by+(RR()-.5)*br,5+RR()*4,k+i,K.soot)}
    end()
    if(a<.2)continue
    save();fade(up*.5*(1-a));c.beginPath();c.moveTo(bx-20,by+br+30);c.lineTo(bx,by+br+10);c.lineTo(bx+20,by+br+30);pen('#fff',8);end()
  }
  // bụi: ban ngày theo bọt khí bay đi, ban đêm bị giữ lại dưới lớp ấm
  let trapK=S(29.6,31.6,t),dens=mix(120,520,S(30,39,t))
  for(let i=0;i<dens;i++){let R=rr(i+900),x0=R()*W,ph=R()*tau,h=R()
    let dayY=GROUND-20-mod(h*900+t*90,900),nightY=GROUND-20-(topY>0?(GROUND-topY-30)*(.5+.5*sin(t*(.5+R())+ph)):0)
    let y=mix(dayY,nightY,trapK),x=x0+30*sin(t*.7+ph)
    let k=mix(mix(.5,.9,S(24.6,25.4,t)),1,trapK)
    save();fade(k);mote(x,y,4+R()*6,i,trapK>.5?'#a08aff':'#5a4a9a');end()}
  // người nhỏ đi bộ ở tầm thở
  if(lid>0||t>36)for(let i=0;i<6;i++){let px=mod(180+i*300+t*(i%2?40:-40),W+200)-100
    save(px,GROUND-60,0,.9);dot(0,40,34,[K.cyan,K.pink,K.lime,K.yellow,K.orange,K.sky][i],46);person(30,t,t>38.2?6:2,i%2?.6:-.6,[],SKINS[i%4]);end()}
  end()
  // nhiệt kế bên phải
  let thY=mix(0,1,S(20.4,21.2,t))
  save(1790,0);fade(thY)
  rect(-70,150,140,700,K.navy+'d0',40)
  let top=mixCol('#4fb0ff','#4fb0ff',0),mid=mixCol('#ffd08a','#ff8a3d',inv),bot=mixCol('#ff7a3d','#38a8ff',inv)
  rect(-26,190,52,620,grad(0,190,0,810,mixCol(top,'#4fb0ff',inv),mid,bot),26)
  dot(0,810,50,bot);hla(0,810,34,-2.6,-2,8,'#ffffffaa')
  text('cao',0,180,26,'#ffffffaa','center',800,VN)
  end()
  // nhãn
  chip(960,130,'mặt đất được sưởi ấm',ramp(t,21.0,21.4,22.7,23.0),K.orange,K.white,44)
  chip(960,130,'khí nóng nhẹ, bốc lên cao',ramp(t,23.1,23.5,24.6,24.9),K.yellow,K.navy,44)
  chip(960,130,'mang bụi đi theo',ramp(t,25.0,25.3,26.0,26.3),K.lime,K.navy,44)
  chip(960,130,'đêm lạnh, lặng gió',ramp(t,27.0,27.4,28.3,28.6),K.sky,K.white,44)
  chip(960,130,'mặt đất nguội rất nhanh',ramp(t,28.7,29.0,30.0,30.3),'#9fd8ff',K.navy,44)
  chip(1500,GROUND-430,'lớp ẤM',ramp(t,30.9,31.3,35.4,35.8),K.orange,K.white,40)
  chip(1500,GROUND-160,'lớp LẠNH',ramp(t,31.6,32.0,35.4,35.8),'#38a8ff',K.white,40)
  title('NGHỊCH NHIỆT',960,170,110,K.yellow,ramp(t,34.0,34.35,35.4,35.8))
  chip(960,140,'như một chiếc nắp vung',ramp(t,36.2,36.6,37.6,37.9),K.orange,K.white,46)
  chip(960,140,'bụi bị giữ ngay tầm thở',ramp(t,38.0,38.4,39.6,40.0),K.magenta,K.white,46)
}
// ---------- 7: gió yếu, ẩm cao ----------
function windsock(x,y,t){
  rect(x-6,y,12,420,'#1c1a5a',6)
  save(x,y+10,1.25+.06*sin(t*1.3))
  for(let i=0;i<4;i++)rect(i*46,-26+i*3,48,52-i*6,i%2?'#fff':K.red,10)
  end()
}
function stillAir(t,s){
  let z=mix(1.0,1.18,S(40,45,t))
  save(960,540,0,z);c.translate(-960,-600)
  streetScene(t,{dusk:.7,smogK:1.25,speck:1,maskDirt:.6,moods:[6,8,t>42?6:2,7],looks:[.3,-.4,.2,-.2],tilts:[.06*sin(t*3),-.05,.05,0]})
  windsock(120,420,t)
  for(let i=0;i<40;i++){let R=rr(i+600),a=mod(t*.15+R(),1)
    save(R()*W,200+a*700);fade(.55*sin(pi*a));path('M0 -18 Q12 0 0 10 Q-12 0 0 -18Z','#9fd8ff');end()}
  end()
  chip(560,140,'gió đông bắc yếu',ramp(t,40.3,40.7,44.0,44.5),K.cyan,K.navy,44)
  chip(1360,140,'độ ẩm cao',ramp(t,41.3,41.7,44.0,44.5),'#9fd8ff',K.navy,44)
  title('BỤI CÀNG KHÓ TAN',960,280,80,K.white,ramp(t,42.3,42.7,44.1,44.5))
  save();fade(S(44.3,45,t));rect(0,0,W,H,K.navy);end()
}
applyTrans({7.4:{type:'whip',d:.6},17.45:{type:'iris',d:.8,x:820,y:290,col:K.yellow},21.15:{type:'zoom',d:.75,x:960,y:600},40.85:{type:'stripes',d:.75}})
