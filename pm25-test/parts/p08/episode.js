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
// ===== PHẦN 8 · WHO, hành trình, cách tự bảo vệ, kết (≈49 s) =====
films.custom={
  title:'PM2.5 · Phần 8',duration:49.0,
  shots:[
    [0,'WHO 70.000',who],[5.65,'Khuyến cáo 2021',guide],[14.72,'Không ngưỡng an toàn',noSafe],[16.88,'Hành trình',journey],
    [24.09,'Một hơi thở',oneBreath],[26.16,'Vô hình',invisible],[28.01,'AQI',aqi],[31.42,'Tự bảo vệ',protect],
    [36.56,'Bầu trời',sky],[38.96,'Giải pháp',fixes],[42.98,'Kết',finale]
  ],
  blur:[[5.4,6.0],[14.5,15.1],[16.7,17.2],[23.9,24.4],[27.8,28.3],[31.2,31.7],[36.3,36.9],[38.7,39.3],[42.7,43.3]],
  cues:[[3.4,'hit'],[10.6,'ping'],[15.2,'hit'],[25.4,'ping'],[30.9,'ping'],[34.0,'ping'],[38.3,'hit'],[46.0,'ping']]
}
function personIcon(x,y,s,col){dot(x,y-22*s,12*s,col);rect(x-14*s,y-6*s,28*s,34*s,col,12*s)}
// ---------- 0–5.65: ≥ 70.000 ca tử vong mỗi năm ----------
function who(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,40,60)
  let n=S(1.4,3.4,t)
  // lưới người: mỗi biểu tượng ≈ 250 người → 280 biểu tượng
  for(let i=0;i<280;i++){let col=i%20,row=floor(i/20),x=520+col*46,y=330+row*46,show=S(i/280,i/280+.05,n)
    if(show<=0)continue;save(x,y+12*(1-show),0,show);personIcon(0,0,.9,mixCol('#8a7aff',K.red,S(3.4,4.4,t)));end()}
  title('≥ '+fmtN(round(70000*n)),960,200,110,K.white,S(1.4,1.8,t),K.red)
  chip(960,980,'ca tử vong mỗi năm ở Việt Nam · liên quan ô nhiễm không khí',ramp(t,3.6,3.9,5.3,5.65),K.red,K.white,36)
  chip(300,110,'WHO',ramp(t,.2,.5,5.3,5.65),K.cyan,K.navy,44)
}
// ---------- 5.65–14.7: 2021: 10 → 5 µg/m³ ----------
function guide(t,s){
  rect(0,0,W,H,'#e8f7ff')
  title('WHO · 2021',960,140,90,K.navy,S(5.7,6.1,t),'#ffffff')
  let lev=mix(10,5,ss(S(9.9,10.9,t)))
  save(760,900)
  rect(-60,-700,120,700,'#d0e4ff',60)
  let h=lev*60
  rect(-60,-h,120,h,mixCol(K.orange,K.mint,S(9.9,10.9,t)),60)
  for(let v=0;v<=10;v+=5){rect(80,-v*60-3,40,6,K.navy,3);text(String(v),140,-v*60+14,40,K.navy,'left',800,VN)}
  end()
  save(760+200,900-600);fade(S(8.4,8.9,t)*(1-S(10.2,10.6,t)));text('10',0,0,80,K.orange,'left',900,VN);end()
  save(1080,900-lev*60);fade(S(10.0,10.5,t));arrow(140,0,20,0,K.mint,14);text('5 µg/m³',180,24,80,K.navy,'left',900,VN);end()
  chip(1260,420,'trung bình cả năm',ramp(t,8.8,9.1,14.3,14.72),K.navy,K.white,40)
  // ngay cả ở mức thấp vẫn gây hại
  let lw=S(12.4,13.0,t)
  if(lw>0){save(1650,780,0,lw);dot(0,0,110,K.red+'33');heart(0,-10,.9,K.red,.06*max(0,sin(t*8)));for(let i=0;i<5;i++)dot(-60+i*30,70,6,K.soot);end()}
  chip(1650,940,'mức thấp vẫn gây hại',ramp(t,13.0,13.3,14.3,14.72),K.red,K.white,38)
}
function heart(x,y,s,col='#ff4466',beat=0){save(x,y,0,s*(1+beat));path('M0 60 C-120 -20 -90 -110 -30 -100 C-10 -96 0 -80 0 -70 C0 -80 10 -96 30 -100 C90 -110 120 -20 0 60Z',col);hla(-40,-60,30,-2.8,-1.8,8,'#ffffff88');end()}
// ---------- 14.7–16.9: không có ngưỡng an toàn ----------
function noSafe(t,s){
  rect(0,0,W,H,K.deep);starsBg(t,30,40)
  save(460,860);rect(0,-560,8,560,'#fff');rect(0,0,1000,8,'#fff')
  text('nồng độ bụi mịn →',1000,70,34,'#c9c4ff','right',800,VN);save(-40,-280,-pi/2);text('nguy cơ →',0,0,34,'#c9c4ff','center',800,VN);end()
  let d=S(14.8,15.8,t);c.beginPath();c.moveTo(0,0);for(let k=0;k<=40*d;k++){let x=k*25;c.lineTo(x,-pow(x/1000,.7)*520)}pen(K.red,14)
  // "ngưỡng" giả bị gạch
  let th=S(15.6,16.0,t);save();fade(th);c.setLineDash([20,16]);c.beginPath();c.moveTo(200,0);c.lineTo(200,-560);pen(K.yellow,6);c.setLineDash([]);
  c.beginPath();c.moveTo(150,-330);c.lineTo(250,-230);c.moveTo(250,-330);c.lineTo(150,-230);pen(K.red,14);end()
  end()
  title('KHÔNG CÓ NGƯỠNG AN TOÀN',960,150,84,K.white,S(14.9,15.3,t),K.red)
}
// ---------- 16.9–24.1: hành trình ----------
function journey(t,s){
  rect(0,0,W,H,K.navy);starsBg(t,40,60)
  const P=[[220,760],[620,420],[960,640],[1300,380],[1700,700]]
  const L=[['ống xả',19.4,K.orange],['mũi',20.5,K.pink],['cổ họng',21.0,K.cyan],['phế nang',21.9,K.magenta],['dòng máu',23.4,K.red]]
  // đường đi
  c.beginPath();c.moveTo(...P[0]);for(let i=1;i<P.length;i++){let [x0,y0]=P[i-1],[x1,y1]=P[i];c.bezierCurveTo(x0+180,y0,x1-180,y1,x1,y1)}
  c.setLineDash([2,28]);pen('#ffffff55',12);c.setLineDash([])
  let k=0;for(let i=0;i<L.length;i++)if(t>L[i][1])k=i
  L.forEach(([lab,t0,col],i)=>{let u=out(S(t0-.25,t0+.2,t));let [x,y]=P[i];dot(x,y,70,col+'33');dot(x,y,46*max(.3,u),u>0?col:'#3a3a7a');chip(x,y+(i%2?-120:120),lab,u,col,K.white,38)})
  // hạt bụi đi theo
  let segT=[19.0,20.4,20.9,21.8,23.2],pos=P[0]
  for(let i=1;i<P.length;i++){let a=S(segT[i-1]+.1,segT[i],t);if(a>0){let [x0,y0]=P[i-1],[x1,y1]=P[i];let u=a,v=1-u
    pos=[v*v*v*x0+3*v*v*u*(x0+180)+3*v*u*u*(x1-180)+u*u*u*x1, v*v*v*y0+3*v*v*u*y0+3*v*u*u*y1+u*u*u*y1]}}
  soot(pos[0],pos[1]-10*sin(t*3),34,t*.6,t,1)
  title('MỘT QUÃNG ĐƯỜNG DÀI',960,140,84,K.white,ramp(t,17.0,17.4,18.8,19.2),K.violet)
}
// ---------- 24.1–26.2: tất cả chỉ trong một hơi thở ----------
function oneBreath(t,s){
  rect(0,0,W,H,mixCol(K.mint,'#7ad8ff',.3))
  let br=sin(mix(0,pi,S(24.1,26.0,t)))
  bust(960,760,1.0+.03*br,t,{body:K.violet,hair:'long',mood:br>.3?5:0,look:0,blinks:[24.3]})
  for(let i=0;i<14;i++){let a=mod(t*.8+i/14,1);save();fade((1-a)*.7);dot(mix(400+i*80,960,a),mix(300,700,a),8,'#ffffff');end()}
  title('MỘT HƠI THỞ',960,160,110,K.white,S(24.9,25.3,t),K.navy)
}
// ---------- 26.2–28: bạn không thể nhìn thấy nó ----------
function invisible(t,s){
  streetScene(t,{smogK:.35,go:0,moods:[0,1,0,0],look:.2})
  // kính lúp lộ ra hạt bụi
  let m=S(26.6,27.2,t),mx=mix(500,1300,S(26.4,27.9,t)),my=480
  save();c.beginPath();el(mx,my,170*m,170*m,0);c.clip();rect(0,0,W,H,'#ffffffcc');for(let i=0;i<260;i++){let RR=rr(i+1500);mote(RR()*W+20*sin(t+i),RR()*H*.9+15*cos(t*1.3+i),10+RR()*10,i)}end()
  if(m>0){ring(mx,my,170*m,K.navy,22);save(mx+130*m,my+130*m,.8);rect(0,-18,160*m,36,K.navy,18);end()}
  chip(960,110,'bạn không thể nhìn thấy nó',ramp(t,26.3,26.6,27.7,28.01),K.white,K.navy,44)
}
// ---------- 28–31.4: AQI ----------
function aqi(t,s){
  rect(0,0,W,H,K.deep);starsBg(t,30,50)
  let v=mix(60,269,S(28.6,30.0,t))
  aqiPhone(960,560+mix(500,0,out(S(28.0,28.6,t))),.95,t,v,'Hà Nội · hôm nay')
  chip(420,420,'biết khi nào bụi nhiều',ramp(t,28.6,28.9,31.0,31.42),K.white,K.navy,40)
  chip(1500,420,'nhờ chỉ số AQI',ramp(t,30.3,30.6,31.0,31.42),K.yellow,K.navy,44)
}
// ---------- 31.4–36.6: khẩu trang, phòng kín, máy lọc ----------
function protect(t,s){
  rect(0,0,W,H,'#2b2290')
  const panels=[[330,33.6,'khẩu trang đúng chuẩn',K.cyan],[960,34.7,'phòng đóng cửa',K.mint],[1590,35.8,'máy lọc không khí',K.lime]]
  panels.forEach(([x,t0,lab,col],i)=>{let u=out(S(t0-.5,t0,t));if(u<=0)return
    save(x,540+mix(300,0,u));fade(u)
    rect(-280,-360,560,720,mixCol('#2b2290',col,.18),50)
    c.save();c.beginPath();c.roundRect(-280,-360,560,720,50);c.clip()
    if(i===0)bust(0,130,.62,t,{body:K.blue,hair:'short',mask:'n95',fit:1,mood:4,blinks:[33.0,35.5]})
    if(i===1){rect(-280,-360,560,720,'#5b3dff');rect(-280,200,560,160,'#3a2a9a');windowFrame(-150,-250,300,240,0,t,'#ff8acb');chip(0,80,'đã đóng',1,K.white,K.navy,30)}
    if(i===2){rect(-280,-360,560,720,'#3b4ad0');rect(-280,220,560,140,'#2a2a9a');purifier(0,150,.9,t,1)
      for(let k=0;k<6;k++){let a=mod(t*.8+k/6,1);save();fade(1-a);ring(0,-140-a*120,40+a*60,'#ffffff88',6);end()}}
    c.restore();end()
    chip(x,940,lab,u,col,K.navy,36)})
  chip(960,90,'chặn phần lớn bụi mịn',ramp(t,31.6,32.0,36.2,36.56),K.yellow,K.navy,44)
}
// ---------- 36.6–39: nhưng không làm bầu trời sạch hơn ----------
function sky(t,s){
  streetScene(t,{smogK:.9,dusk:.3,go:.0,moods:[8,8,2,8],look:0,lookYs:[-1,-1,-1,-1]})
  smogBlobs(t,.8,'#b07ac8',200,91,14)
  chip(960,110,'những việc đó không làm bầu trời sạch hơn',ramp(t,36.7,37.0,38.6,38.96),K.white,K.navy,42)
}
// ---------- 39–43: giảm khói than, dừng đốt rơm, đổi cách di chuyển ----------
function fixes(t,s){
  rect(0,0,W,H,mixCol('#9fd8ff','#c8f0ff',S(39,43,t)))
  for(let i=0;i<6;i++)dot(mod(i*380+t*30,W+300)-150,160+(i%3)*80,110,'#ffffffaa',60)
  rect(0,800,W,280,K.mint)
  const items=[[380,39.6,'giảm khói than',K.orange],[960,40.5,'dừng đốt rơm',K.yellow],[1540,41.3,'đổi cách di chuyển',K.lime]]
  items.forEach(([x,t0,lab,col],i)=>{let u=out(S(t0-.3,t0+.3,t));if(u<=0)return
    save(x,620,0,u)
    if(i===0){rect(-160,-120,320,300,'#6a6a9a',20);rect(40,-320,70,220,'#5a5a8a');let sm=1-S(t0+.4,t0+1.6,t);for(let k=0;k<4;k++){let a=mod(t*.5+k/4,1);save();fade(sm*(1-a));dot(75+a*80,-340-a*220,40+a*40,'#55557a');end()}}
    if(i===1){for(let k=-3;k<=3;k++)rect(k*44-12,60-abs(k)*10,24,140,'#e8c050',12);let f=1-S(t0+.4,t0+1.4,t);save();fade(f);for(let k=-2;k<=2;k++)poly([k*50-30,70,k*50,-60-30*sin(t*8+k),k*50+30,70],K.orange);end()}
    if(i===2){rect(-200,-60,400,160,K.blue,40);for(let k=0;k<4;k++)rect(-170+k*90,-30,70,60,'#9fd8ff',14);dot(-120,110,34,K.navy);dot(120,110,34,K.navy);text('BUÝT',0,70,36,'#fff','center',900,VN)}
    end()
    let ok=S(t0+.5,t0+.9,t);if(ok>0){save(x+150,470,0,ok);dot(0,0,44,K.lime);c.beginPath();c.moveTo(-18,0);c.lineTo(-4,14);c.lineTo(20,-14);pen(K.navy,10);end()}
    chip(x,960,lab,u,col,K.navy,38)})
}
// ---------- 43–49: kết: người lái xe máy đeo khẩu trang đúng chuẩn ----------
function finale(t,s){
  streetScene(t,{smogK:mix(.6,.35,S(43,47,t)),go:0,moods:[0,4,0,0],look:.2,lights:t>45.5?'green':'red'})
  // người lái thứ 2 (khẩu trang vải ở cảnh 1) nay đeo N95
  let x=650,y=990,s2=.95,u=out(S(43.3,44.0,t))
  save(x-24*s2,y-300*s2-mix(80,0,u),0,s2);fade(u);maskOn(58,'n95',1,t);end()
  glow(x-24*s2,y-300*s2,200,K.cyan,.25*u)
  let fin=ramp(t,44.0,44.5,48.2,48.6)
  save();fade(.85*fin);rect(260,130,1400,230,K.navy+'dd',60);end()
  text('Phổi của bạn không phải',960,225,62,'#fff','center',900,VN)
  save();fade(fin);text('chiếc màng lọc cuối cùng của thành phố',960,310,56,K.yellow,'center',900,VN);end()
  save();fade(S(48.3,49.0,t));rect(0,0,W,H,K.navy);end()
}
applyTrans({5.65:{type:'iris',d:.75,x:960,y:540,col:'#e8f7ff'},14.72:{type:'stripes',d:.7},16.88:{type:'zoom',d:.7,x:960,y:540},24.09:{type:'iris',d:.7,x:960,y:540,col:K.mint},
  26.16:{type:'whip',d:.55},28.01:{type:'zoom',d:.7,x:960,y:560},31.42:{type:'stripes',d:.7},36.56:{type:'whip',d:.55},38.96:{type:'iris',d:.75,x:960,y:540,col:'#9fd8ff'},42.98:{type:'zoom',d:.75,x:650,y:700}})
