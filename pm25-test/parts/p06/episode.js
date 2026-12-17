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
// máy quay "thở" nhẹ cho mọi cảnh để không có khung hình đứng yên
function drift(fn){return (t,s,u)=>{save(960,540,0,1.032+.012*sin(t*.45));c.translate(-960+10*sin(t*.37),-540+7*cos(t*.29));fn(t,s,u);end()}}
function applyTrans(TRANS,useDrift=true){
  if(useDrift)films.custom.shots=films.custom.shots.map(([a,b,f])=>[a,b,drift(f)])
  const base=films.custom.shots.map(x=>x.slice()),dur=films.custom.duration
  films.custom.shots=base.map(([t0,lab,fn],i)=>[t0,lab,(t,s,u)=>{
    let tr=TRANS[t0]
    if(!tr||i===0||s>=tr.d){fn(t,s,u);return}
    transition({fn:base[i-1][2],t0:base[i-1][0]},{fn,t0,t1:base[i+1]?.[0]??dur},t,tr)
  }])
}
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
