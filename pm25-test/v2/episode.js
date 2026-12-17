// "Một hạt bụi mịn PM2.5" · bản test 1 phút · v2
// Phong cách: flat vector, no outlines, geometric shapes, vibrant colors, high contrast,
// soft gradients, subtle glow. Mốc thời gian khớp voice.wav (Edge vi-VN-NamMinhNeural, +25%).
films.custom={
  title:'Một hạt bụi PM2.5 (test v2)',duration:59,
  shots:[
    [0,'Ngã tư',crossroads],[5.3,'Sương bụi',haze],[11.0,'Ống xả',exhaust],
    [16.4,'PM2.5',scaleShot],[24.3,'Lông mũi',nose],[28.45,'Cuối năm',season],
    [33.0,'Ngày tím',phone],[40.25,'Gấp 12 lần',compare],[51.0,'Mùa đông nào',winter]
  ],
  blur:[[4.9,5.8],[10.7,11.5],[12.9,14.0],[16.2,17.4],[24.0,24.9]],
  cues:[[3.95,'ping'],[9.15,'ping'],[11.0,'sweep'],[12.4,'hit'],[16.4,'sweep'],[24.3,'sweep'],[37.6,'hit'],[49.3,'ping']]
}
const VN='Inter'
const P={navy:'#141046',indigo:'#2a1f7a',violet:'#5b2bb0',magenta:'#d93a8c',pink:'#ff6fa8',coral:'#ff7a5c',
  orange:'#ff9f3a',yellow:'#ffd23f',lime:'#c6f45a',teal:'#25d0c4',sky:'#3aa0ff',blue:'#1f5fe0',cream:'#fff4dc',soot:'#1b1530'}
function vtext(s,x,y,size,col='#fff',align='center',weight=800){text(s,x,y,size,col,align,weight,VN)}
// Nhãn không viền: viên thuốc màu đặc + ánh phát nhẹ
function label(x,y,s,u,col=P.yellow,sz=44,fg=P.navy){
  if(u<=0)return
  save(x,y+(1-u)*16,0,.84+.16*out(u));fade(u)
  c.font='800 '+sz+'px "'+VN+'",sans-serif'
  let w=c.measureText(s).width+sz*1.3,h=sz*1.65
  glow(0,0,w*.6,col.slice(0,7),.35)
  rect(-w/2,-h/2+6,w,h,'#00000040',h/2)
  rect(-w/2,-h/2,w,h,grad(0,-h/2,0,h/2,col,col),h/2)
  rect(-w/2+h*.3,-h/2+5,w-h*.6,h*.28,'#ffffff40',h*.14)
  vtext(s,0,sz*.36,sz,fg,'center',800);end()
}
function mixCol(a,b,u){let A=parseInt(a.slice(1,7),16),B=parseInt(b.slice(1,7),16),o=0;for(let k=0;k<3;k++){let sh=16-k*8,x=(A>>sh)&255,y=(B>>sh)&255;o|=round(mix(x,y,sat(u)))<<sh}return '#'+o.toString(16).padStart(6,'0')}
function bokeh(seed,n,cols,t,k=.25,spd=10){let R=rnd(seed);for(let i=0;i<n;i++){let x=mod(R()*2400-t*spd*(.5+R()),2400)-240,y=R()*H;glow(x,y,40+R()*160,cols[i%cols.length],k*(.5+.5*sin(t*.7+i)))}}
// ---------- Hạt bụi (không mặt): khối than xốp hình học, vụn kim loại, viền sáng cam ----------
const blobCache={}
function blobPts(seed,n=12){
  if(blobCache[seed+'_'+n])return blobCache[seed+'_'+n]
  let R=rnd(seed),p=[]
  for(let i=0;i<n;i++){let a=i*tau/n+R()*.15,d=.8+.26*R();p.push(d*cos(a),d*sin(a)*.94)}
  return blobCache[seed+'_'+n]=p
}
function clipPoly(p){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.clip()}
function soot(x,y,r,rot,t,rim=1,seed=41){
  let p=blobPts(seed)
  glow(x+r*.35,y-r*.35,r*3,'#ff8a3d',.3*rim);glow(x,y,r*1.8,'#7a3cff',.18)
  save(x,y,rot,r)
  poly(p,P.orange)
  c.save();clipPoly(p)
  save(-.13,.12);poly(p,grad(-.7,-.8,.6,.9,'#4b3b78','#2a1f4e','#140f2b'));end()
  // các mặt cắt hình học (low-poly) để tạo khối
  poly([-.2,-.1,.3,-.5,.55,.1,.05,.35],'#ffffff10');poly([-.8,.1,-.2,-.1,.05,.35,-.4,.8],'#00000030')
  let R=rnd(seed+7)
  for(let i=0;i<10;i++){let a=R()*tau,d=R()*.6,s=.06+R()*.1;dot(d*cos(a),d*sin(a),s,'#0b0818',s*.75,a)}
  for(let i=0;i<8;i++){
    let a=R()*tau,d=.5+R()*.38,s=.08+R()*.07,col=[P.orange,'#7fe7ff',P.yellow,P.pink][i%4]
    save(d*cos(a),d*sin(a),R()*3);poly([-s,0,0,-s*.85,s,0,0,s*.7],col);poly([-s,0,0,-s*.85,0,0],'#ffffff66');end()
  }
  dot(-.3,.25,.3,'#ffb34730',.16,.6)
  c.restore()
  shine(.55,-.55,.16,'#fff1c4')
  end()
}
function mote(x,y,r,seed,col=P.soot){let p=blobPts(seed%17+3,7);save(x,y,seed*.7,r);poly(p,col);end()}
// ---------- Nhân vật người: tròn trịa, mắt to, biểu cảm gọn ----------
// mood: 0 vui, 1 ngạc nhiên, 2 lo lắng, 3 nheo mắt/khó chịu. look: hướng nhìn (-1..1)
function face(r,t,mood=0,lookX=0,lookY=0,skin='#ffc9a0',blinkAt=[]){
  dot(0,0,r,radial(-r*.35,-r*.4,r*1.5,'#ffe3c8',skin,mixCol(skin,'#c0647a',.45)))
  arc(0,0,r*.97,-1.2,.3,'#ffffff55',r*.06)              // ánh viền
  let bl=1;for(const b of blinkAt)bl=min(bl,1-.95*bell(t,b,.06))
  let squint=mood===3?.45:1,ey=-r*.08,sz=r*(mood===1?.27:.23)
  for(const j of [-1,1]){
    let ex=j*r*.36
    dot(ex,ey,sz,'#ffffff',sz*1.15*bl*squint)
    if(bl*squint>.2){dot(ex+lookX*sz*.4,ey+lookY*sz*.4,sz*.55,P.navy,sz*.6*bl*squint);dot(ex+lookX*sz*.4+sz*.18,ey+lookY*sz*.4-sz*.2,sz*.17,'#fff')}
    let browY=ey-sz*1.5-(mood===1?sz*.4:0),tilt=mood===2?j*.35:mood===3?-j*.3:0
    save(ex,browY,tilt);rect(-sz*.6,-r*.03,sz*1.2,r*.06,'#5a2d3c',r*.03);end()
  }
  dot(-r*.6,r*.25,r*.15,'#ff6f8a66',r*.09);dot(r*.6,r*.25,r*.15,'#ff6f8a66',r*.09)
  if(mood===0)arc(0,r*.28,r*.2,.2,pi-.2,'#7a2440',r*.07)
  else if(mood===1)dot(0,r*.38,r*.12,'#7a2440',r*.16)
  else if(mood===2)arc(0,r*.5,r*.16,pi+.4,tau-.4,'#7a2440',r*.06)
  else rect(-r*.16,r*.34,r*.32,r*.07,'#7a2440',r*.035)
}
function scooter(x,y,s,t,o={}){
  let {body=P.coral,helmet=P.yellow,jacket=P.violet,mask=0,maskDirt=0,go=0,mood=0,look=0,rider=1,cough=0}=o
  save(x,y,0,s)
  dot(0,52,230,'#00000035',16)
  for(const wx of [-100,110]){dot(wx,0,48,'#1a1433');dot(wx,0,30,grad(0,-30,0,30,'#8b86b8','#4a4478'));save(wx,0,-t*12*go);rect(-4,-26,8,52,'#2a2350');end();dot(wx,0,9,'#c9c4ee')}
  // thân xe: khối hình học, gradient mềm, không viền
  path('M-150 -18 Q-160 -78 -95 -86 L25 -88 Q40 -44 75 -44 L128 -126 L156 -126 L126 -18 Q60 -8 -150 -18Z',grad(0,-126,0,-10,mixCol(body,'#ffffff',.25),body,mixCol(body,'#3a1050',.35)))
  path('M-150 -18 Q-160 -78 -95 -86 L-60 -86 Q-95 -52 -138 -20Z','#ffffff38')
  rect(-128,-104,118,24,'#2a2350',12)
  rect(-182,-32,78,16,grad(0,-32,0,-16,'#d9d4f5','#8d87bd'),8)
  dot(160,-110,16,P.yellow);glow(185,-110,90,'#ffe27a',.5)
  rect(136,-178,12,60,'#2a2350',6);rect(118,-182,60,12,'#2a2350',6)
  if(mask){
    save(162,-170,.22*sin(t*2.1),1.7)
    rect(-2,0,4,30,'#f4efff',2)
    let m=mixCol('#ffffff','#8a8296',maskDirt)
    rect(-36,26,72,52,grad(0,26,0,78,m,mixCol(m,'#b6aed0',.6)),16)
    for(let k=0;k<3;k++)rect(-30,38+k*12,60,4,'#00000014',2)
    if(maskDirt>0){let R=rnd(4);for(let k=0;k<16;k++)dot(-28+R()*56,32+R()*40,2+R()*3,'#3a2d55'+(maskDirt>.6?'':'99'))}
    end()
  }
  if(rider){
    let bob=sin(t*9+x)*2*go+(cough?sin(t*30)*4*cough:0)
    save(-10,bob)
    path('M-80 -100 Q-90 -200 -30 -240 L30 -236 Q55 -180 40 -100Z',grad(-80,-240,40,-100,mixCol(jacket,'#ffffff',.2),jacket))
    path('M25 -210 Q95 -196 140 -170',jacket,26);dot(140,-170,16,'#ffc9a0')
    save(0,-290)
    face(58,t,mood,look,0,'#ffc9a0',[2.2,7.4,19,31,45,53.5])
    path('M-64 -6 Q-66 -76 0 -80 Q66 -76 64 -6 Q34 -28 0 -28 Q-34 -28 -64 -6Z',grad(0,-80,0,-6,mixCol(helmet,'#ffffff',.3),helmet))
    rect(-30,-70,30,10,'#ffffff55',5)
    end()
    end()
  }
  end()
}
// ---------- Phố Hà Nội: nhà ống hình học, bồn inox, dây điện ----------
const houseCols=['#ff8fb1','#ffd166','#7ee0c3','#8fb8ff','#c39bff','#ffa86b','#6fd3ff']
function tubeHouse(x,base,w,h,seed,shade,dusk){
  let R=rnd(seed),col=houseCols[seed%houseCols.length]
  let face=mixCol(col,shade.col,shade.k)
  rect(x,base-h,w,h,grad(x,0,x+w,0,mixCol(face,'#ffffff',.12),face,mixCol(face,'#2a1650',.25)))
  rect(x+w*.8,base-h,w*.2,h,'#2a165026')
  rect(x-4,base-h-12,w+8,16,mixCol(face,'#2a1650',.35),4)
  for(let f=0;f<floor(h/115);f++){
    let y=base-h+38+f*115,lit=dusk&&R()>.35
    rect(x+w*.15,y,w*.7,64,lit?P.yellow:mixCol(face,'#2a1650',.45),10)
    if(lit)glow(x+w/2,y+32,w*.6,'#ffd166',.35*dusk)
    rect(x+w*.15,y,w*.7,12,'#ffffff22',6)
    if(R()>.45){rect(x+2,y+68,w-4,9,mixCol(face,'#2a1650',.4),4);for(let k=0;k<4;k++)dot(x+14+k*(w-28)/3,y+60,11,['#3fd28a','#7cf07a','#ff5d7a'][k%3])}
  }
  if(R()>.35){let tx=x+w*.28+R()*w*.3;rect(tx-30,base-h-62,60,50,grad(tx-30,0,tx+30,0,'#bfe8ff','#ffffff','#8fb3d6'),25);rect(tx-22,base-h-14,6,8,'#6c7aa0');rect(tx+16,base-h-14,6,8,'#6c7aa0')}
  if(R()>.5){let sy=base-h*.3;rect(x+6,sy,w-12,44,[P.magenta,P.blue,P.orange][seed%3],8);rect(x+16,sy+16,w-32,10,'#ffffffaa',5)}
}
function wires(t,y0,sag,n){
  for(let i=0;i<n;i++){let yy=y0+i*15;c.beginPath();c.moveTo(-900,yy);c.quadraticCurveTo(960,yy+sag+4*sin(t*.8+i)+i*6,2820,yy-20);pen('#2a1650',4)}
}
function smogBands(t,k,col='#ff9a7a'){
  if(k<=0)return
  save();fade(k)
  rect(-900,-900,W+1800,H+1800,grad(0,-200,0,H+200,col+'00',col+'aa',col+'dd',col+'55'))
  let R=rnd(55)
  for(let i=0;i<22;i++){let x=mod(R()*2600-t*(12+R()*16),2600)-340,y=R()*H;dot(x,y,280+R()*320,col+'40',50+R()*80)}
  end()
}
function specks(t,k,seed=808,n=650,col=P.soot){
  if(k<=0)return
  let R=rnd(seed);save();fade(k)
  for(let i=0;i<n;i++){let x=mod(R()*2600-t*(25+30*R()),2600)-340,y=R()*H+10*sin(t+i),r=1.6+R()*4.5;mote(x,y,r,i,col)}
  end()
}
function streetScene(t,o){
  let {dusk=0,smogK=.5,maskDirt=0,lights='red',go=0,speck=0,puffAt=99,moods=[0,0,0,0],look=0}=o
  let top=mixCol('#2b62ff','#2a1a6e',dusk),mid=mixCol('#7fb6ff','#c2408a',dusk),low=mixCol('#ffd0a8','#ff8a5c',dusk)
  rect(-900,-900,W+1800,H+1800,grad(0,-300,0,800,top,mid,low))
  glow(1500,260,620,dusk?'#ff7a4a':'#fff0a8',.6);dot(1500,260,78,dusk?'#ffb36b':'#fff6c8')
  let far={col:mixCol('#9a8cff','#7a3fa8',dusk),k:.55}
  for(let i=-4;i<18;i++)tubeHouse(-60+i*150,640,150,420+((i*73)%5)*60,i+20,far,dusk)
  smogBands(t,smogK*.55,dusk?'#d86a9a':'#ffb08a')
  let near={col:'#ffffff',k:0}
  for(let i=-3;i<14;i++)tubeHouse(-40+i*190,770,185,330+((i*41)%4)*70,i+3,near,dusk)
  wires(t,175,120,4)
  rect(-900,770,W+1800,900,grad(0,770,0,H+200,mixCol('#5b4fa8','#3b2a6e',dusk),'#2a1f5c','#1a1240'))
  for(let i=-3;i<12;i++)rect(80+i*220,868,130,16,'#ffffff55',8)
  save(1780,300);rect(-9,0,18,480,'#2a1650',9);rect(-40,-10,80,196,'#1e1440',22)
  let red=lights==='red',grn=lights==='green'
  dot(0,38,26,red?'#ff4d6d':'#5a2238');if(red)glow(0,38,150,'#ff4d6d',.7)
  dot(0,92,26,'#5a4520')
  dot(0,146,26,grn?'#3dffa0':'#1d4a3a');if(grn)glow(0,146,150,'#3dffa0',.7)
  end()
  let bikes=[[260,980,.9,P.sky,'#ff8fb1',P.teal],[640,990,.95,P.coral,P.yellow,P.violet],[1010,985,.92,P.yellow,P.teal,P.magenta],[1390,1000,1,P.lime,P.orange,P.blue]]
  for(const [i,[bx,by,bs,bc,hc,jc]] of bikes.entries()){
    let mv=go*max(0,go-.1*i)*600
    scooter(bx+mv,by,bs,t,{body:bc,helmet:hc,jacket:jc,mask:i===1,maskDirt:i===1?maskDirt:0,go,mood:moods[i],look,cough:i===1&&dusk?ramp(t,55.5,55.8,56.6,57):0})
    if(go>0&&i===1)puff(bx+mv-180*bs,by-24*bs,t,puffAt,bs)
  }
  smogBands(t,smogK*.35,dusk?'#e07aa8':'#ffc2a0')
  specks(t,speck)
}
function puff(x,y,t,t0,scale=1){
  let age=t-t0;if(age<0)return
  let R=rnd(91)
  for(let i=0;i<34;i++){
    let d=R(),a=age-d*.6;if(a<0)continue
    let px=x-(60+a*280*(.5+R()))*scale,py=y-a*(40+R()*90)*scale+sin(a*3+i)*20
    let r=(30+a*150*R())*scale,k=sat(1-a/3)
    save();fade(k*.85);dot(px,py,r,i%3?'#4a3a7a':'#6a4f9a',r*.82);dot(px-r*.25,py-r*.3,r*.45,'#8a70c044',r*.35);end()
  }
}
// ---------- Cảnh 1 ----------
function crossroads(t,s){
  let z=mix(.78,1.35,out(S(0,5.3,t))),cy=mix(330,700,S(0,5,t)),cx=mix(960,700,S(.5,5.3,t))
  let sur=S(3.9,4.4,t)
  save(960,540,0,z);c.translate(-cx,-cy)
  streetScene(t,{smogK:.85-.2*S(0,3,t),speck:S(3.6,5.2,t),moods:[0,sur,0,sur],look:-.6*sur})
  end()
  label(300,140,'6:30 sáng · Hà Nội',ramp(t,.4,1,3.4,3.9),P.cream,40)
  label(960,140,'không phải sương',ramp(t,4.0,4.4,4.9,5.3),P.yellow,48)
}
// ---------- Cảnh 2 ----------
function haze(t,s){
  rect(0,0,W,H,grad(0,0,W,H,'#ff9a7a','#d94a8c','#5b2bb0'))
  bokeh(21,26,['#ffd166','#ff6fa8','#7fe7ff'],t,.22,18)
  let push=s*.38,R=rnd(17),hero=S(9.0,9.8,t)
  for(let i=0;i<850;i++){
    let d=R(),x0=(R()-.5)*3200,y0=(R()-.5)*1900,depth=.2+d*1.6+push,k=1/(1.9-min(1.85,depth*.9))
    let x=960+x0*k*.5+sin(t*.6+i)*14,y=540+y0*k*.5+cos(t*.5+i)*10
    if(x<-60||x>W+60||y<-60||y>H+60)continue
    let r=min(34,(1.5+R()*3)*k)
    save();fade((d<.3?.4:.9)*(1-.75*hero));mote(x,y,r,i,d<.3?'#9a5aa8':'#2a1640');end()
  }
  let hx=mix(1130,960,S(8.6,10.6,t)),hy=mix(470,540,S(8.6,10.6,t)),hr=mix(28,80,S(8.8,10.9,t))
  if(hero>0){glow(hx,hy,hr*5,'#ffd166',.35*hero);dot(hx,hy,hr*1.9+10*sin(t*5),'#ffd16633');dot(hx,hy,hr*2.6,'#ffd16618')}
  soot(hx,hy,hr,t*.4,t,.6+.4*hero)
  label(960,150,'hàng tỉ hạt bụi',ramp(t,5.9,6.4,8.4,8.9),P.cream,52)
  label(hx,hy-hr*2.8-30,'theo dõi một hạt',ramp(t,9.3,9.7,10.6,10.95),P.yellow,42)
}
// ---------- Cảnh 3 ----------
function exhaust(t,s){
  let into=S(12.5,13.9,t),z=1+into*5.5,px=700,py=700
  save(px,py,0,z);c.translate(-px,-py)
  save(960,540,0,1.6);c.translate(-640,-868)
  streetScene(t,{smogK:.5,lights:t>11.35?'green':'red',go:S(11.6,13.8,t),puffAt:12.2,moods:[0,0,0,0]})
  end();end()
  let k=S(12.9,13.7,t)
  if(k>0){
    save();fade(k)
    rect(0,0,W,H,grad(0,0,W,H,'#2a1a6e','#5b2bb0','#1b1450'))
    glow(1650,120,700,'#ff9f3a',.7);dot(1650,120,46,'#ffe2a8')
    let R=rnd(77)
    for(let i=0;i<240;i++){let a=R()*tau,d=(R()*1300)*(1+(t-13)*.35);mote(960+d*cos(a),540+d*sin(a)*.7,3+R()*10,i,'#140c2e')}
    // người lái: mắt dõi theo hạt bụi đang bay về phía mình
    let fc=S(14.1,15.0,t),hx=mix(900,1290,S(14.4,16.4,t)),hy=mix(560,610,S(14.4,16.4,t))
    if(fc>0){
      save(mix(2250,1640,out(fc)),620);fade(fc)
      dot(0,420,330,grad(0,100,0,700,P.violet,'#2a1a6e'),260)
      save(0,0,-.08);face(260,t,t>15.3?1:2,-.9,.2,'#ffc9a0',[14.9]);path('M-280 -40 Q-290 -330 0 -340 Q290 -330 280 -40 Q140 -120 0 -120 Q-140 -120 -280 -40Z',grad(0,-340,0,-40,'#fff1a8',P.yellow));end()
      end()
    }
    soot(hx,hy,mix(150,95,S(14.4,16.4,t)),t*.5,t,1)
    label(780,200,'nó vừa thoát ra từ ống xả',ramp(t,13.5,13.9,14.5,14.9),P.cream,42)
    end()
  }
}
// ---------- Cảnh 4: so sánh kích thước, nền xanh tươi ----------
function hair(x,y,len,w,a){
  save(x,y,a)
  rect(-len/2,-w/2,len,w,grad(0,-w/2,0,w/2,'#ffcf8a','#e0884a','#b8582e','#7a3320'),w*.1)
  for(let i=0;i<len/80;i++){let xx=-len/2+i*80;poly([xx,-w/2,xx+60,-w/2,xx+22,w/2,xx-38,w/2],'#ffffff12')}
  rect(-len/2,-w/2+8,len,w*.1,'#fff2c855',w*.05)
  end()
}
function pollen(x,y,r,t){
  save(x,y,t*.15)
  for(let i=0;i<24;i++){let a=i*tau/24;poly([cos(a-.08)*r*.95,sin(a-.08)*r*.95,cos(a)*r*1.22,sin(a)*r*1.22,cos(a+.08)*r*.95,sin(a+.08)*r*.95],P.orange)}
  dot(0,0,r,radial(-r*.35,-r*.35,r*1.5,'#fff3a0',P.yellow,'#f08a1a'))
  for(let i=0;i<16;i++){let a=i*2.4,d=(i%5)/5*r*.75;dot(d*cos(a),d*sin(a),r*.09,'#f0a020')}
  end()
}
function scaleShot(t,s){
  rect(0,0,W,H,grad(0,0,0,H,'#1e6bff','#2a8cff','#1748c8'))
  bokeh(401,18,['#7fe7ff','#ffffff','#ff6fa8'],t,.18,6)
  let pull=out(S(20.6,23.2,t)),z=mix(4.2+.9*S(16.4,20.6,t),1,pull),hx=980+40*sin(t*.7),hy=600+25*cos(t*.6)
  save(hx,hy,0,z);c.translate(-hx,-hy)
  hair(960,290,2600,600,-.04)
  pollen(1520,770,120,t)
  dot(400,800,220,radial(330,700,300,'#ffe0f0',P.pink,'#c03a7a'),180,.4)
  dot(330,740,60,'#ffffff40',30,.4)
  glow(hx,hy,60,'#ffd166',.6)
  soot(hx,hy+sin(t*1.3)*4,10,t*.6,t,1)
  end()
  label(980,190,'PM2.5',ramp(t,17.2,17.7,20.4,20.9),P.yellow,62)
  label(980,310,'đường kính ≤ 2,5 micromet',ramp(t,18.7,19.2,20.4,20.9),P.cream,42)
  if(pull>.5){
    let u=ramp(t,22.6,23.0,24.0,24.3)
    label(960,90,'sợi tóc ≈ 70 µm',u,P.cream,40)
    label(1520,560,'phấn hoa',u,P.yellow,34)
    label(400,540,'hạt cát mịn',u,P.pink,34,'#fff')
    label(980,760,'nhỏ hơn ~30 lần',u,P.yellow,46)
  }
}
// ---------- Cảnh 5: trong mũi, màu hồng san hô rực ----------
function nose(t,s){
  rect(0,0,W,H,radial(960,540,1150,'#5a0f3c','#c22a6a','#ff6f8f','#ffb0a8'))
  glow(960,540,520,'#2a0626',.6)
  let fly=s/4.15
  for(let i=0;i<36;i++){let R=rnd(i+900),a=R()*tau,d=mod(R()*1200-t*900*(.5+R()),1200),l=60+R()*80;save(960+cos(a)*d,540+sin(a)*d*.7,a);fade(.35);rect(0,-3,l,6,'#ffe0ec',3);end()}
  for(let L=0;L<2;L++){
    let R=rnd(70+L)
    for(let i=0;i<24;i++){
      let side=i%2?1:-1,bx=R()*W,len=(260+R()*300)*(1+L*.3),sway=sin(t*2+i)*.1
      save(bx,side>0?H+20:-20,(side>0?0:pi)+(R()-.5)*.6+sway)
      poly([-16,0,0,-len,16,0],L?'#3a0a2e':'#7a1a4a');poly([-16,0,0,-len,0,0],L?'#5a1a44':'#a0306a')
      end()
    }
  }
  for(let i=0;i<9;i++){let R=rnd(i+300),x=R()*W,y=R()>.5?R()*90+10:H-R()*90-10,r=50+R()*60;dot(x,y,r,grad(0,y-r,0,y+r,'#fff2a0','#ffc93f'),r*.38,(R()-.5)*.5);dot(x-r*.3,y-r*.12,r*.18,'#ffffffdd',r*.07)}
  let R=rnd(5)
  for(let i=0;i<7;i++){
    let tx=R()*W,ty=R()>.5?150+R()*120:H-150-R()*120,arrive=S(24.5+i*.25,25.6+i*.25,t)
    let x=mix(960+(R()-.5)*300,tx,arrive),y=mix(540,ty,arrive)
    mote(x,y,mix(4,32,S(24.3,25.2,t)),i+40,'#8a6a9a')
    if(arrive>.95)glow(x,y,60,'#ffd166',.5)
  }
  let hx=960+120*sin(t*1.7),hy=540+70*cos(t*1.3),hr=mix(72,32,fly)
  soot(hx,hy,hr,t*.8,t,.9)
  label(960,140,'lông mũi: không giữ được ✕',ramp(t,24.6,25.0,25.9,26.2),P.cream,42)
  label(960,140,'chất nhầy: không giữ được ✕',ramp(t,26.3,26.7,27.8,28.2),P.yellow,42)
}
// ---------- Cảnh 6: tháng 10 → tháng 1 ----------
function season(t,s){
  let m=S(28.8,32.4,t)
  rect(0,0,W,H,grad(0,0,0,H,mixCol('#1e6bff','#5b2bb0',m),mixCol('#8fd0ff','#ff8a6b',m)))
  glow(1500,260,420,mixCol('#fff6c8','#ff9f3a',m),.6);dot(1500,260,70,mixCol('#fffbe0','#ffb36b',m))
  for(let i=0;i<9;i++){let x=60+i*210,h=300+((i*67)%5)*90,col=mixCol(['#4a6fe0','#5a58d8','#3f86e8'][i%3],'#6a3a9a',m)
    rect(x,700-h,150,h,grad(x,0,x+150,0,mixCol(col,'#ffffff',.15),col));for(let f=0;f<h/60;f++)rect(x+20,700-h+20+f*60,110,22,mixCol(col,'#ffffff',.3),6)}
  for(let i=0;i<20;i++)tubeHouse(-30+i*100,820,100,200+((i*29)%4)*60,i+60,{col:'#6a3a9a',k:.35*m},0)
  rect(0,820,W,260,grad(0,820,0,H,mixCol('#36c6e8','#6a4a9a',m),mixCol('#1e5bc8','#2a1a5e',m)))
  for(let i=0;i<14;i++)rect(80+i*130,860+(i%3)*40,90,6,'#ffffff55',3)
  specks(t,.2+.8*m,12,round(200+800*m))
  smogBands(t,.1+.7*m,'#ff9a8a')
  let months=['Tháng 10','Tháng 11','Tháng 12','Tháng 1'],mc=[P.yellow,P.orange,'#ff4d6d','#a64dff']
  for(let i=0;i<4;i++){
    let on=S(28.9+i*.9,29.3+i*.9,t),x=420+i*360
    save(x,130,0,.88+.12*out(on));fade(.3+.7*on);if(on>.5)glow(0,0,180,mc[i],.4)
    rect(-150,-50,300,100,on>.5?mc[i]:'#ffffff40',50);vtext(months[i],0,16,40,on>.5?P.navy:'#fff')
    end()
  }
}
// ---------- Cảnh 7: một nhân vật cầm điện thoại, AQI tăng lên 269 ----------
function aqiColor(v){return v<50?'#3ddc84':v<100?P.yellow:v<150?P.orange:v<200?'#ff4d6d':v<300?'#a64dff':'#9a1f4a'}
function phone(t,s){
  let fog=S(33.4,39.5,t)
  rect(0,0,W,H,grad(0,0,0,H,mixCol('#2b62ff','#5b2bb0',fog),mixCol('#8fd0ff','#d86a9a',fog)))
  save();fade(1-fog*.8)
  for(let i=0;i<5;i++){let x=100+i*380,h=520+(i%3)*150,col=['#4a6fe0','#5a58d8','#3f86e8'][i%3];rect(x,H-h,300,h,col);for(let r=0;r<h/72;r++)for(let q=0;q<4;q++)rect(x+20+q*70,H-h+22+r*72,46,40,mixCol(col,'#ffffff',.35),6)}
  end()
  smogBands(t,.25+.7*fog,'#ff9aaa')
  rect(0,0,W,46,'#1e1440');rect(0,H-46,W,46,'#1e1440');rect(W/2-12,0,24,H,'#1e1440')
  let v=round(mix(42,269,S(34.6,37.4,t))),col=aqiColor(v)
  // nhân vật bên trái: cầm điện thoại, biểu cảm đổi dần sang lo lắng
  let enter=out(S(33,33.8,t)),mood=v<120?0:v<220?2:1
  save(mix(-300,470,enter),640+sin(t*1.4)*5)
  dot(0,420,300,grad(0,120,0,700,P.teal,'#0f7f86'),280)
  save(0,-10);face(190,t,mood,.7,.15,'#ffc9a0',[35.5,39.2]);end()
  path('M-200 -60 Q-210 -270 0 -280 Q210 -270 200 -60 Q160 -170 0 -170 Q-120 -170 -200 -60Z','#3a1d5a')
  end()
  // điện thoại
  let px=1060,py=560+sin(t*1.4)*6+mix(320,0,enter)
  save(px,py,-.06)
  glow(0,0,520,col,.3)
  rect(-210,-420,420,840,grad(-210,0,210,0,'#3a2d6e','#1e1440'),60)
  rect(-188,-398,376,796,grad(0,-398,0,398,mixCol(col,'#1e1440',.55),'#120c2c'),44)
  vtext('Hà Nội · tối 01/12',0,-320,28,'#e8e2ff','center',600)
  arc(0,-80,150,pi*.75,pi*2.25,'#ffffff1e',30)
  arc(0,-80,150,pi*.75,pi*.75+pi*1.5*min(1,v/300),col,30)
  glow(0,-80,220,col,.4)
  vtext(String(v),0,-50,118,'#fff','center',900)
  vtext('AQI',0,12,34,'#ffffffaa','center',700)
  vtext(v<50?'Tốt':v<100?'Trung bình':v<150?'Kém':v<200?'Xấu':'Rất xấu',0,140,48,col,'center',800)
  label(0,250,'rất có hại cho sức khỏe',ramp(t,38.6,39.0,40.0,40.25),'#a64dff',28,'#fff')
  // tay cầm (khối tròn, không viền)
  dot(-170,260,70,'#ffc9a0',90,.3);dot(170,260,70,'#ffc9a0',90,-.3)
  end()
  let bands=[['#3ddc84','Tốt'],[P.yellow,'Trung bình'],[P.orange,'Kém'],['#ff4d6d','Xấu'],['#a64dff','Rất xấu'],['#9a1f4a','Nguy hại']]
  for(const [i,[bc,bl]] of bands.entries()){
    let y=840-i*112,on=v>=[0,50,100,150,200,300][i]?1:.3
    save(1520,y);fade(S(33.6,34.2,t)*on);rect(0,-40,80,80,bc,40);if(on===1&&i===4&&v>=200)glow(40,0,140,bc,.7*ramp(t,37.5,37.9,39.6,40.2));vtext(bl,110,14,38,'#fff','left',800);end()
  }
}
// ---------- Cảnh 8: chia đôi màn hình — sạch vs ô nhiễm ----------
function compare(t,s){
  let split=out(S(40.25,40.9,t))
  save(960,540,0,1.03+.02*sin(t*.5));c.translate(-960,-540);rect(-100,-100,W/2+100,H+200,grad(0,0,0,H,'#19b38a','#0f7f86'))
  rect(W/2,0,W/2,H,grad(0,0,0,H,'#5b2bb0','#2a1a6e'))
  bokeh(701,16,['#7cf0c0','#ffffff','#c08aff'],t,.3,40)
  rect(W/2-6,0,12,H,'#ffffff30',6)
  let floorY=930,unit=3.6
  rect(0,floorY,W,H-floorY,'#120c2c55')
  vtext('Khuyến cáo WHO',W/4,120,46,'#eafff5','center',900)
  vtext('Hà Nội, tối 01/12',W*.75,120,46,'#f2e6ff','center',900)
  let g=out(S(40.6,42.8,t)),h=176*unit*g,x=1340,w=250
  glow(x,floorY-h/2,h*.7,'#a64dff',.35*g)
  rect(x-w/2,floorY-h,w,h,grad(x-w/2,0,x+w/2,0,'#c08aff','#a64dff','#6a2bc8'),24)
  save();c.beginPath();c.roundRect(x-w/2,floorY-h,w,h,24);c.clip()
  let R=rnd(3);for(let i=0;i<240;i++)mote(x-w/2+R()*w+sin(t*1.5+i)*10,floorY-mod(R()*h+t*40,max(1,h)),2+R()*4.5,i,'#2a1040')
  end()
  if(g>.05)vtext(round(176*g)+' µg/m³',x,floorY-h-40,66,'#fff','center',900)
  label(x,floorY+70,'đo theo giờ',ramp(t,41.2,41.7,50.6,51),'#c08aff',32,'#fff')
  let wu=out(S(45.8,47.2,t)),wh=15*unit*wu,wx=480
  glow(wx,floorY,200,'#7cf0c0',.4*wu)
  rect(wx-w/2,floorY-wh,w,wh,grad(0,floorY-wh,0,floorY,'#b8ffd8','#3ddc84'),20)
  if(wu>.05)vtext('15 µg/m³',wx,floorY-wh-34,66,'#fff','center',900)
  label(wx,floorY+70,'trung bình 1 ngày',ramp(t,46.4,46.9,50.6,51),'#7cf0c0',32)
  // 12 khối xanh xếp chồng bên cạnh cột tím
  let n=floor(S(49.1,50.6,t)*12+.0001)
  for(let i=0;i<n;i++){let y=floorY-(i+1)*15*unit;rect(x+w/2+34,y+4,96,15*unit-8,grad(0,y,0,y+60,'#b8ffd8','#3ddc84'),14);vtext(String(i+1),x+w/2+82,y+44,28,'#0d3a26','center',900)}
  label(1720,300,'≈ 12 lần',ramp(t,49.6,50.0,50.7,51),P.yellow,62)
  end()
}
// ---------- Cảnh 9: hoàng hôn, khẩu trang quay lại và đã bám bụi ----------
function winter(t,s){
  let z=mix(1.05,1.55,S(51,57,t)),cx=mix(900,700,S(51,57,t)),cy=mix(560,690,S(51,57,t))
  save(960,540,0,z);c.translate(-cx,-cy)
  streetScene(t,{dusk:1,smogK:.95,maskDirt:S(52.5,56,t),speck:.75,moods:[3,3,2,3],look:.2})
  end()
  let weeks=['T10','T11','T12','T1','T2'],wc=['#ff4d6d','#a64dff','#a64dff','#9a1f4a','#ff4d6d']
  for(let i=0;i<5;i++){
    let on=S(53.4+i*.45,53.8+i*.45,t)
    save(560+i*200,110,0,.8+.2*out(on));fade(on);glow(0,0,120,wc[i],.35);rect(-80,-44,160,88,wc[i],44);vtext(weeks[i],0,14,38,'#fff');end()
  }
  label(960,240,'mùa đông nào cũng vậy',ramp(t,54.2,54.7,57.8,58.4),P.cream,48)
  save();fade(S(57.9,59,t));rect(0,0,W,H,P.navy);end()
}
