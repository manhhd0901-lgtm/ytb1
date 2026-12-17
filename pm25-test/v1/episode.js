// "Một hạt bụi mịn PM2.5" · bản test 1 phút (cảnh 1–3 của kịch bản).
// Mọi mốc thời gian khớp với voice.wav (Edge vi-VN-NamMinhNeural, +25%).
films.custom={
  title:'Một hạt bụi PM2.5 (test)',duration:59,
  shots:[
    [0,'Ngã tư',crossroads],[5.3,'Sương bụi',haze],[11.0,'Ống xả',exhaust],
    [16.4,'PM2.5',scaleShot],[24.3,'Lông mũi',nose],[28.45,'Cuối năm',season],
    [33.0,'Ngày tím',phone],[40.25,'Gấp 12 lần',compare],[51.0,'Mùa đông nào',winter]
  ],
  blur:[[4.9,5.8],[10.7,11.5],[13.0,14.2],[16.2,17.4],[24.0,24.9]],
  cues:[[3.95,'ping'],[9.15,'ping'],[11.0,'sweep'],[12.4,'hit'],[16.4,'sweep'],[24.3,'sweep'],[37.6,'hit'],[49.3,'ping']]
}
const VN='Inter'
function vtext(s,x,y,size,col='#fff',align='center',weight=800){text(s,x,y,size,col,align,weight,VN)}
function label(x,y,s,u,col=cream,sz=44,bg='#1a1622e6'){
  if(u<=0)return
  save(x,y+(1-u)*14,0,.86+.14*u);fade(u)
  c.font='800 '+sz+'px "'+VN+'",sans-serif'
  let w=c.measureText(s).width+sz*1.2,h=sz*1.6
  rect(-w/2,-h/2,w,h,bg,sz*.5);c.beginPath();c.roundRect(-w/2,-h/2,w,h,sz*.5);pen(col,3)
  vtext(s,0,sz*.36,sz,col,'center',800);end()
}
// ---------- Nhân vật: hạt bụi (khối than xốp, vụn kim loại, ánh dầu hổ phách) ----------
const blobCache={}
function blobPts(seed,n=18){
  if(blobCache[seed])return blobCache[seed]
  let R=rnd(seed),p=[]
  for(let i=0;i<n;i++){let a=i*tau/n,d=.78+.3*R()+(i%3===0?.08:0);p.push(d*cos(a),d*sin(a)*.92)}
  return blobCache[seed]=p
}
function soot(x,y,r,rot,t,rim=1,seed=41){
  let p=blobPts(seed)
  glow(x+r*.3,y-r*.3,r*2.6,'#ff9a3c',.22*rim)
  save(x,y,rot,r)
  dot(.12,.95,.9,'#00000033',.18)
  poly(p,'#ffb05a')                       // viền sáng (bị phủ gần hết)
  c.save();c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.clip()
  save(-.1-.05*(1-rim),.1);poly(p,grad(-.6,-.8,.6,.9,'#4a4450','#25212b','#0f0d14'));end()
  let R=rnd(seed+7)
  for(let i=0;i<13;i++){let a=R()*tau,d=R()*.7,s=.05+R()*.11;dot(d*cos(a)+.03,d*sin(a)+.03,s,'#3f3a47',s*.7);dot(d*cos(a),d*sin(a),s,'#07060b',s*.7)}
  dot(-.25,.15,.38,'#ffb34724',.22,.5)
  for(let i=0;i<9;i++){
    let a=R()*tau,d=.55+R()*.35,s=.07+R()*.07,col=['#d9894a','#b9c3cc','#e7a45e','#8f99a6'][i%4]
    save(d*cos(a),d*sin(a),R()*3);poly([-s,0,0,-s*.8,s,-.1*s,.2*s,s*.7],col);poly([-s,0,0,-s*.8,.1*s,-.3*s],'#ffffffaa');end()
  }
  arc(0,0,.86,-1.5,-.1,'#ffd9a080',.05)
  c.restore()
  end()
}
function mote(x,y,r,seed,col='#3b3641'){
  let p=blobPts(seed%23+3,10)
  save(x,y,seed*.7,r);poly(p,col);end()
}
// ---------- Phố Hà Nội ----------
const palettes=['#d8c38c','#b9cdb7','#d9a9a1','#a9bfd1','#e1d3b4','#c4b2d3','#d6b98f']
function tubeHouse(x,base,w,h,seed,haze,dusk){
  let R=rnd(seed),col=palettes[seed%palettes.length]
  rect(x,base-h,w,h,col)
  rect(x+w*.82,base-h,w*.18,h,'#00000022')
  rect(x-4,base-h-10,w+8,14,'#7d746c')
  for(let f=0;f<floor(h/110);f++){
    let y=base-h+40+f*110
    rect(x+w*.14,y,w*.72,62,dusk?(R()>.5?'#ffd27a':'#3d3a44'):'#4b5160')
    rect(x+w*.14,y,w*.72,10,'#00000030')
    if(R()>.45){rect(x+4,y+66,w-8,8,'#6a625d');for(let k=0;k<4;k++)dot(x+12+k*(w-24)/3,y+58,10,['#4f8a5a','#6aa86a','#c95b5b'][k%3])}
  }
  if(R()>.4){let tx=x+w*.25+R()*w*.3;rect(tx-30,base-h-58,60,48,grad(tx-30,0,tx+30,0,'#c9d2da','#f3f6f8','#9aa4ae'),24);rect(tx-24,base-h-12,6,8,'#777');rect(tx+18,base-h-12,6,8,'#777')}
  if(R()>.5){let sy=base-h*.32;rect(x+6,sy,w-12,44,['#c23a35','#1f6fb5','#e2a92a'][seed%3]);rect(x+14,sy+14,w-28,8,'#ffffffaa')}
  rect(x,base-h,w,h,'#9a96a0'+haze)
}
function wires(t,y0,sag,cols,thick=3){
  for(let i=0;i<cols;i++){
    let yy=y0+i*14,sw=4*sin(t*.8+i)
    c.beginPath();c.moveTo(-900,yy);c.quadraticCurveTo(960,yy+sag+sw+i*6,2820,yy-20);pen('#1d1a22',thick)
  }
  c.beginPath();c.moveTo(500,y0+30);for(let k=0;k<6;k++)c.quadraticCurveTo(520+k*30,y0+70+20*sin(k),540+k*30,y0+40);pen('#1d1a22',2)
}
function smog(t,amount,tint='#b9b2b8'){
  if(amount<=0)return
  save();fade(amount)
  rect(-900,-900,W+1800,H+1800,grad(0,0,0,H,tint+'00',tint+'cc',tint+'ee',tint+'88'))
  let R=rnd(55)
  for(let i=0;i<26;i++){let x=mod(R()*2400-t*(14+R()*18),2400)-240,y=R()*H;dot(x,y,260+R()*300,tint+'55',60+R()*90)}
  end()
}
function scooter(x,y,s,t,mask,rider=1,ink='#24212b',body='#c7473f',maskDirt=0,go=0){
  save(x,y,0,s)
  let wob=sin(t*9+x)*1.2*go
  for(const wx of [-95,105]){dot(wx,0,46,'#141218');dot(wx,0,26,'#6f6a75');save(wx,0,-t*12*go);rect(-3,-24,6,48,'#2e2b33');end()}
  path('M-140 -20 Q-150 -70 -95 -80 L20 -82 Q40 -40 70 -40 L130 -120 L150 -120 L120 -20 Q60 -10 -140 -20Z',body)
  path('M-140 -20 Q-150 -70 -95 -80 L-60 -80 Q-90 -50 -130 -22Z','#ffffff33')
  rect(-120,-96,110,22,'#2a2730',10)
  rect(-170,-30,70,14,'#8a8590',7)     // ống xả
  dot(-172,-23,8,'#3a3640')
  poly([140,-120,150,-172],'#2a2730',8);poly([125,-172,175,-172],'#2a2730',8)
  dot(178,-180,10,'#cfd6dc')
  if(mask){ // khẩu trang vải treo trên tay lái
    let sw=.25*sin(t*2.1)
    save(150,-168,sw,1.6)
    poly([0,0,-14,40,14,40],'#e9e2d6',3)
    let m=mask===2?'#8f8a86':'#f1ece2'
    rect(-40,36,80,58,m,18);for(let k=0;k<3;k++)rect(-34,48+k*14,68,4,'#00000018')
    if(maskDirt>0){save();fade(maskDirt);rect(-40,36,80,58,'#5f5a5c',18);for(let k=0;k<14;k++)dot(-30+(k*37)%60,44+(k*23)%44,3,'#2b2730');end()}
    end()
  }
  if(rider){
    save(0,wob)
    path('M-70 -96 Q-80 -190 -30 -230 L20 -225 Q40 -170 30 -96Z',ink)
    path('M20 -205 Q90 -190 130 -160',ink,22)
    dot(0,-270,44,'#f0d6b8',46)
    path('M-48 -280 Q-40 -330 10 -324 Q58 -318 52 -276 Q20 -290 -48 -280Z','#e8c33c')
    rect(-46,-282,98,12,'#b38f22',6)
    end()
  }
  end()
}
function puff(x,y,t,t0,dir=-1,n=26,scale=1){
  let age=t-t0;if(age<0)return
  let R=rnd(91)
  for(let i=0;i<n;i++){
    let d=R(),a=age-d*.6;if(a<0)continue
    let px=x+dir*(60+a*260*(.5+R()))*scale,py=y-a*(40+R()*80)*scale+sin(a*3+i)*20
    let r=(30+a*160*R())*scale,k=sat(1-a/3.2)
    save();fade(k*.8);dot(px,py,r,'#5e5862',r*.8);end()
  }
}
function streetScene(t,o){
  let {dusk=0,smogK=.5,maskDirt=0,lights='red',go=0,speck=0}=o
  rect(-900,-900,W+1800,H+1800,grad(0,-400,0,H,dusk?'#5b5870':'#b7b0b8',dusk?'#8a7c8d':'#d8cfc8',dusk?'#a8938e':'#e6ddd3'))
  glow(1540,250,520,dusk?'#ff9a5a':'#ffe2b0',.45)
  dot(1540,250,70,dusk?'#ffc28acc':'#fff2d8aa')
  for(let i=-4;i<18;i++)tubeHouse(-60+i*150,640,150,420+((i*73)%5)*60,i+20,'cc',dusk)
  smog(t,smogK*.7)
  for(let i=-3;i<14;i++)tubeHouse(-40+i*190,770,185,330+((i*41)%4)*70,i+3,'55',dusk)
  wires(t,180,120,4,3)
  rect(-900,770,W+1800,900,grad(0,770,0,H+300,'#59545e','#3c3842','#2c2931'))
  for(let i=0;i<9;i++)rect(80+i*220,868,120,14,'#e8e2d0aa')
  // đèn giao thông
  save(1780,300);rect(-8,0,16,480,'#2a2730');rect(-36,-10,72,190,'#1b1920',16)
  let red=lights==='red',grn=lights==='green'
  dot(0,36,24,red?'#ff4b3e':'#4a2020');if(red)glow(0,36,120,'#ff4b3e',.6)
  dot(0,90,24,'#4a3a18')
  dot(0,144,24,grn?'#4bff8a':'#1e3a25');if(grn)glow(0,144,120,'#4bff8a',.6)
  end()
  // hàng xe máy chờ đèn
  let bikes=[[260,980,.9,'#3c6fb5'],[640,990,.95,'#c7473f'],[1010,985,.92,'#e2c13c'],[1390,1000,1,'#5f9e6e']]
  for(const [i,[bx,by,bs,bc]] of bikes.entries()){
    let mv=go*max(0,go-.1*i)*600
    scooter(bx+mv,by,bs,t,i===1?(maskDirt>0?2:1):0,1,'#2a2631',bc,i===1?maskDirt:0,go)
    if(go>0&&i===1)puff(bx+mv-170*bs,by-23*bs,t,o.puffAt??99,-1,20,bs)
  }
  smog(t,smogK*.45,'#c4bcc0')
  if(speck>0){let R=rnd(808);save();fade(speck);for(let i=0;i<700;i++){let x=mod(R()*W-t*(20+30*R()),W),y=R()*H+8*sin(t+i);mote(x,y,1.5+R()*4,i,'#3a3540cc')}end()}
}
// ---------- Cảnh 1: ngã tư 6:30 sáng ----------
function crossroads(t,s){
  let z=mix(.78,1.35,out(S(0,5.3,t))),cy=mix(330,700,S(0,5,t)),cx=mix(960,700,S(.5,5.3,t))
  save(960,540,0,z);c.translate(-cx,-cy)
  streetScene(t,{smogK:.8-.25*S(0,3,t),speck:S(3.6,5.2,t)})
  end()
  label(300,140,'6:30 sáng',ramp(t,.4,1,3.6,4.2),cream,40)
  if(t>3.8){ // "không phải sương" — làn sương lộ ra là hạt
    let u=S(3.8,5.2,t)
    save(960,540,0,1+u*.6);fade(u)
    let R=rnd(3)
    for(let i=0;i<160;i++){let a=R()*tau,d=200+R()*900;mote(d*cos(a)*u,d*sin(a)*.6*u,2+R()*7*u,i,'#2f2b35')}
    end()
  }
}
// ---------- Cảnh 2: hàng tỉ hạt ----------
function haze(t,s){
  rect(0,0,W,H,grad(0,0,0,H,'#cfc6c4','#b2aab0','#8f8794'))
  let push=s*.22,R=rnd(17),hero=S(9.0,9.8,t)
  for(let i=0;i<900;i++){
    let d=R(),x0=(R()-.5)*3200,y0=(R()-.5)*1900,depth=.2+d*1.6+push,k=1/(1.9-min(1.85,depth*.9))
    let x=960+x0*k*.5+sin(t*.6+i)*14,y=540+y0*k*.5+cos(t*.5+i)*10
    if(x<-60||x>W+60||y<-60||y>H+60)continue
    let r=min(30,(1.5+R()*3)*k)
    save();fade((d<.3?.35:.85)*(1-.7*hero));mote(x,y,r,i,d<.3?'#8a8290':'#2e2a33');end()
  }
  for(let i=0;i<10;i++)glow(mod(i*311-t*40,2400)-200,200+i*80,300,'#efe8e4',.25)
  let hx=mix(1130,960,S(8.6,10.6,t)),hy=mix(470,540,S(8.6,10.6,t)),hr=mix(26,70,S(8.8,10.9,t))
  soot(hx,hy,hr,t*.4,t,.6+.4*hero)
  if(hero>0){ring(hx,hy,hr*1.7+12*sin(t*5),'#ffb05a',4);ring(hx,hy,hr*2.4,'#ffb05a55',2)}
  label(960,150,'hàng tỉ hạt bụi',ramp(t,5.9,6.4,8.4,8.9),cream,50)
  label(hx,hy-hr*2.6-30,'một hạt',ramp(t,9.3,9.7,10.6,10.95),'#ffb05a',42)
}
// ---------- Cảnh 3: đèn xanh, ống xả, hạt bụi lộ diện ----------
function exhaust(t,s){
  let into=S(12.6,13.9,t),z=1+into*5.5
  let px=700,py=700
  save(px,py,0,z);c.translate(-px,-py)
  save(960,540,0,1.6);c.translate(-640,-868)
  streetScene(t,{smogK:.55,lights:t>11.35?'green':'red',go:S(11.6,13.8,t),puffAt:12.25})
  end()
  end()
  // bên trong luồng khói
  let k=S(12.9,13.9,t)
  if(k>0){
    save();fade(k)
    rect(0,0,W,H,grad(0,0,W,H,'#4a4450','#6d6570','#3a3540'))
    let R=rnd(77)
    for(let i=0;i<260;i++){let a=R()*tau,d=(R()*1300)*(1+(t-13)*.4);mote(960+d*cos(a),540+d*sin(a)*.7,3+R()*10,i,'#23202a')}
    glow(1600,120,620,'#ff9a3c',.55);dot(1600,120,40,'#ffd29a')
    // gương mặt người lái ở bên phải, hạt bụi trôi về phía mũi
    let face=S(14.2,15.4,t)
    if(face>0){save(mix(2300,1760,face),520);fade(face);path('M0 -400 Q-120 -380 -150 -200 Q-160 -120 -200 -60 Q-230 0 -175 20 Q-150 30 -160 70 Q-170 150 -60 170 L0 400 L400 400 L400 -400Z','#d9a58a');path('M-205 -55 Q-232 0 -178 18 Q-200 10 -205 -55','#8a4f45');end()}
    let hx=mix(960,mix(960,1560,S(14.6,16.4,t)),1),hy=mix(560,540,S(14.6,16.4,t))
    soot(hx,hy,mix(150,90,S(14.6,16.4,t)),t*.5,t,1)
    label(960,180,'hạt bụi',ramp(t,13.6,14,14.6,15),'#ffb05a',46)
    end()
  }
}
// ---------- Cảnh 4: thước đo — sợi tóc, phấn hoa, hạt bụi ----------
function hair(x,y,len,w,a,t){
  save(x,y,a)
  rect(-len/2,-w/2,len,w,grad(0,-w/2,0,w/2,'#2a1a12','#6b4a32','#9b7552','#4e3322','#1d120c'))
  for(let i=0;i<len/70;i++){let xx=-len/2+i*70+((i*13)%20);c.beginPath();c.moveTo(xx,-w/2);c.quadraticCurveTo(xx+40,0,xx,w/2);pen('#c79b6c55',4)}
  rect(-len/2,-w/2,len,w*.12,'#ffd9a044')
  end()
}
function pollen(x,y,r,t){
  save(x,y,t*.1)
  for(let i=0;i<28;i++){let a=i*tau/28;poly([cos(a-.05)*r,sin(a-.05)*r,cos(a)*r*1.18,sin(a)*r*1.18,cos(a+.05)*r,sin(a+.05)*r],'#e0b13a')}
  dot(0,0,r,radial(-r*.3,-r*.3,r*1.4,'#ffe58a','#e0a62c','#9c6a16'))
  for(let i=0;i<20;i++){let a=i*2.4,d=(i%5)/5*r*.8;dot(d*cos(a),d*sin(a),r*.08,'#b98320')}
  end()
}
function scaleShot(t,s){
  rect(0,0,W,H,grad(0,0,W,H,'#1b2440','#2b3a5e','#1a2238'))
  for(let i=0;i<50;i++){let R=rnd(i+400);glow(R()*W,R()*H,40+R()*120,'#6d86c4',.12)}
  // camera kéo lùi: từ cận hạt bụi ra toàn cảnh
  let pull=out(S(20.6,23.2,t)),z=mix(4.2,1,pull)
  let hx=980,hy=600
  save(hx,hy,0,z);c.translate(-hx,-hy)
  hair(960,300,2600,600,-.04,t)                 // sợi tóc ~70 µm → 600 px
  pollen(1520,760,120,t)                        // phấn hoa ~25 µm
  dot(400,790,230,radial(330,700,300,'#efe0c0','#c9b48a','#8a7655'),190,.4) // hạt cát mịn
  soot(hx,hy+sin(t*1.3)*4,10,t*.6,t,1)         // PM2.5 → ~20 px
  end()
  label(980,190,'PM2.5',ramp(t,17.2,17.7,20.4,20.9),'#ffb05a',58)
  label(980,300,'đường kính ≤ 2,5 micromet',ramp(t,18.7,19.2,20.4,20.9),cream,42)
  if(pull>.5){
    let u=ramp(t,22.6,23.0,24.0,24.3)
    label(960,90,'sợi tóc ≈ 70 µm',u,cream,40)
    label(1520,560,'phấn hoa',u,'#ffe58a',34)
    label(400,520,'hạt cát mịn',u,cream,34)
    tag(980,600,t,23.0,24.3,'nhỏ hơn ~30 lần',120,170,'#ffb05a')
  }
}
// ---------- Cảnh 5: lông mũi & chất nhầy không giữ được ----------
function nose(t,s){
  rect(0,0,W,H,radial(960,540,1100,'#3a0c1c','#8e2f45','#d86a7a','#f0a0a6'))
  let fly=s/4.15
  // dòng khí
  for(let i=0;i<40;i++){let R=rnd(i+900),a=R()*tau,d=mod(R()*1200-t*900*(.5+R()),1200);save();fade(.25);poly([960+cos(a)*d,540+sin(a)*d*.7,960+cos(a)*(d+80),540+sin(a)*(d+80)*.7],'#ffe0e8',3);end()}
  // lông mũi từ mép vào trong (song song tiền cảnh/hậu cảnh)
  for(let layerI=0;layerI<2;layerI++){
    let R=rnd(70+layerI)
    for(let i=0;i<26;i++){
      let side=i%2?1:-1,base=R()*W,len=280+R()*300,sway=sin(t*2+i)*.12
      let bx=side>0?base:base,by=side>0?H+20:-20
      save(bx,by,(side>0?0:pi)+(R()-.5)*.6+sway,1+layerI*.4)
      path('M-10 0 Q-20 '+(-len*.5)+' 8 '+(-len)+' Q22 '+(-len*.5)+' 10 0Z',layerI?'#2a0d14':'#4a1a22')
      end()
    }
  }
  // chất nhầy
  for(let i=0;i<9;i++){let R=rnd(i+300),x=R()*W,y=R()>.5?R()*90+10:H-R()*90-10,r=50+R()*60;dot(x,y,r,'#e9b98acc',r*.38,(R()-.5)*.5);dot(x-r*.3,y-r*.12,r*.18,'#fff6e8dd',r*.07)}
  // hạt bụi to bị giữ lại
  let R=rnd(5)
  for(let i=0;i<7;i++){
    let tx=R()*W,ty=R()>.5?150+R()*120:H-150-R()*120,arrive=S(24.5+i*.25,25.6+i*.25,t)
    let x=mix(960+(R()-.5)*300,tx,arrive),y=mix(540,ty,arrive)
    mote(x,y,mix(4,30,S(24.3,25.2,t)),i+40,'#6d655f')
    if(arrive>.95)ring(x,y,34,'#ffffff66',3)
  }
  // hạt của chúng ta lướt qua, đi sâu hơn
  let hx=960+120*sin(t*1.7),hy=540+70*cos(t*1.3),hr=mix(70,30,fly)
  soot(hx,hy,hr,t*.8,t,.8)
  label(960,140,'lông mũi: không giữ được',ramp(t,24.6,25.0,25.9,26.2),cream,42)
  label(960,140,'chất nhầy: không giữ được',ramp(t,26.3,26.7,27.8,28.2),cream,42)
}
// ---------- Cảnh 6: những tháng cuối năm, bụi dày dần ----------
function season(t,s){
  let m=S(28.8,32.4,t)
  rect(0,0,W,H,grad(0,0,0,H,mixCol('#8fb4d8','#8b7f86',m),mixCol('#cfe0ea','#b5a7a3',m)))
  glow(1500,260,400,'#fff1c9',.5-.3*m)
  // đường chân trời Hà Nội: nhà ống, cao ốc, mặt hồ
  for(let i=0;i<9;i++){let x=60+i*210,h=300+((i*67)%5)*90;rect(x,700-h,150,h,'#6f7a8a');for(let f=0;f<h/60;f++)rect(x+20,700-h+20+f*60,110,22,'#8e99a8')}
  for(let i=0;i<20;i++)tubeHouse(-30+i*100,820,100,200+((i*29)%4)*60,i+60,'00',0)
  rect(0,820,W,260,grad(0,820,0,H,'#5c7180','#33414c'))
  for(let i=0;i<14;i++)rect(80+i*130,860+(i%3)*40,90,4,'#ffffff44')
  // bụi dày dần theo tháng
  let R=rnd(12)
  save();fade(.2+.8*m)
  for(let i=0;i<round(200+900*m);i++){mote(mod(R()*W-t*20,W),R()*820,1.5+R()*3.5,i,'#3b3540cc')}
  end()
  smog(t,.15+.75*m,'#a89a98')
  let months=['Tháng 10','Tháng 11','Tháng 12','Tháng 1']
  for(let i=0;i<4;i++){
    let on=S(28.9+i*.9,29.3+i*.9,t),x=420+i*360
    save(x,130,0,.9+.1*on);fade(.35+.65*on)
    rect(-150,-50,300,100,on>.5?['#e8c33c','#e0782f','#c9363a','#7d3a9b'][i]:'#ffffff55',20)
    vtext(months[i],0,16,40,'#fff')
    end()
  }
}
function mixCol(a,b,u){let A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),o=0;for(let k=0;k<3;k++){let sh=16-k*8,x=(A>>sh)&255,y=(B>>sh)&255;o|=round(mix(x,y,u))<<sh}return '#'+o.toString(16).padStart(6,'0')}
// ---------- Cảnh 7: điện thoại, AQI tăng tới 269 ----------
function aqiColor(v){return v<50?'#4fc36a':v<100?'#e8c33c':v<150?'#f08a2c':v<200?'#d8333a':v<300?'#8a3fae':'#7a1f2b'}
function phone(t,s){
  // cửa kính văn phòng, tòa nhà bên kia đường mờ dần
  let fog=S(33.4,39.5,t)
  rect(0,0,W,H,grad(0,0,0,H,'#7c8794','#a9b2b9'))
  save();fade(1-fog*.85)
  for(let i=0;i<5;i++){let x=100+i*380,h=500+(i%3)*150;rect(x,H-h,300,h,'#4b5868');for(let r=0;r<h/70;r++)for(let q=0;q<4;q++)rect(x+20+q*70,H-h+20+r*70,46,40,'#8fa0b5')}
  end()
  smog(t,.3+.7*fog,'#b4a9ad')
  rect(0,0,W,40,'#2b2a30');rect(0,H-40,W,40,'#2b2a30');rect(W/2-10,0,20,H,'#2b2a30')
  // bàn tay + điện thoại
  let bob=sin(t*1.4)*6,px=960,py=600+bob+mix(300,0,out(S(33,33.8,t)))
  save(px,py,-.05)
  path('M-210 520 Q-240 200 -170 120 L-120 60 Q-80 40 -60 90 L-40 300 L200 300 L240 520Z','#e2b293')
  rect(-200,-430,400,820,'#17151c',52);rect(-184,-412,368,784,'#0e0d12',40)
  let v=round(mix(42,269,S(34.6,37.4,t))),col=aqiColor(v)
  rect(-184,-412,368,784,grad(0,-412,0,372,col+'55','#0e0d12'),40)
  vtext('Hà Nội · tối 01/12',0,-330,28,'#e8e6ee','center',600)
  arc(0,-90,140,pi*.75,pi*2.25,'#ffffff22',26)
  arc(0,-90,140,pi*.75,pi*.75+pi*1.5*min(1,v/300),col,26)
  glow(0,-90,200,col,.35)
  vtext(String(v),0,-60,110,'#ffffff','center',900)
  vtext('AQI',0,0,34,'#ffffffaa','center',700)
  let lbl=v<50?'Tốt':v<100?'Trung bình':v<150?'Kém':v<200?'Xấu':'Rất xấu'
  vtext(lbl,0,120,44,col,'center',800)
  label(0,230,'rất có hại cho sức khỏe',ramp(t,38.6,39.0,40.0,40.25),'#d9a5ff',28,'#2a1438ee')
  end()
  // thang màu bên cạnh
  let bands=[['#4fc36a','Tốt'],['#e8c33c','Trung bình'],['#f08a2c','Kém'],['#d8333a','Xấu'],['#8a3fae','Rất xấu'],['#7a1f2b','Nguy hại']]
  for(const [i,[bc,bl]] of bands.entries()){
    let y=820-i*110,on=v>=[0,50,100,150,200,300][i]?1:.35
    save(1500,y);fade(S(33.6,34.2,t)*on);rect(0,-40,70,80,bc,12);vtext(bl,100,14,36,'#fff','left',700);end()
  }
  if(v>=200)glow(1535,380,160,'#8a3fae',.6*ramp(t,37.5,37.9,39.6,40.2))
}
// ---------- Cảnh 8: 176 so với 15 — gấp gần 12 lần ----------
function compare(t,s){
  rect(0,0,W,H,grad(0,0,0,H,'#211c2e','#3a2f48','#2a2236'))
  for(let i=0;i<30;i++){let R=rnd(i+700);glow(R()*W,R()*H,60+R()*120,'#8a3fae',.1)}
  let floorY=930,unit=4.2                       // 1 µg/m³ = 4.2 px
  rect(0,floorY,W,H-floorY,'#18141f')
  // cột 176
  let g=out(S(40.6,42.8,t)),h=176*unit*g,x=1080,w=260
  rect(x-w/2,floorY-h,w,h,grad(x-w/2,0,x+w/2,0,'#5b2a74','#8a3fae','#4a1f60'),8)
  rect(x+w/2-30,floorY-h,30,h,'#00000033')
  let R=rnd(3)
  save();c.beginPath();c.rect(x-w/2,floorY-h,w,h);c.clip()
  for(let i=0;i<260;i++)mote(x-w/2+R()*w,floorY-R()*h+sin(t*2+i)*4,2+R()*4,i,'#1a1222')
  end()
  if(g>.05)vtext(round(176*g)+' µg/m³',x,floorY-h-40,64,'#e6c6ff','center',900)
  label(x,floorY+70,'bụi mịn đo được (theo giờ)',ramp(t,41.2,41.7,50.6,51),'#e6c6ff',32)
  // cột WHO 15
  let wu=out(S(45.8,47.2,t)),wh=15*unit*wu,wx=560
  rect(wx-w/2,floorY-wh,w,wh,'#4fc36a',6)
  if(wu>.05)vtext('WHO: 15',wx,floorY-wh-30,54,'#b6f5c4','center',900)
  label(wx,floorY+70,'mức khuyến cáo / ngày',ramp(t,46.4,46.9,50.6,51),'#b6f5c4',32)
  // xếp 12 khối WHO cạnh cột 176
  let n=floor(S(49.1,50.6,t)*12+.0001)
  for(let i=0;i<n;i++){let y=floorY-(i+1)*15*unit;rect(x+w/2+30,y+3,90,15*unit-6,'#4fc36a',6);vtext(String(i+1),x+w/2+75,y+44,28,'#0d2a16','center',900)}
  label(1560,280,'≈ 12 lần',ramp(t,49.6,50.0,50.7,51),'#ffb05a',64)
  if(t<41){label(960,150,'01/12 · Hà Nội',ramp(t,40.25,40.6,42,42.4),cream,40)}
}
// ---------- Cảnh 9: mùa đông nào cũng vậy — khẩu trang quay lại, bám bụi ----------
function winter(t,s){
  let z=mix(1.05,1.55,S(51,57,t)),cx=mix(900,700,S(51,57,t)),cy=mix(560,690,S(51,57,t))
  save(960,540,0,z);c.translate(-cx,-cy)
  streetScene(t,{dusk:1,smogK:.95,maskDirt:S(52.5,56,t),speck:.7})
  end()
  let weeks=['T10','T11','T12','T1','T2']
  for(let i=0;i<5;i++){
    let on=S(53.4+i*.45,53.8+i*.45,t)
    save(560+i*200,110);fade(on);rect(-80,-44,160,88,['#c9363a','#8a3fae','#8a3fae','#7a1f2b','#c9363a'][i],18);vtext(weeks[i],0,14,38,'#fff');end()
  }
  label(960,240,'mùa đông nào cũng vậy',ramp(t,54.2,54.7,57.8,58.4),cream,46)
  save();fade(S(57.9,59,t));rect(0,0,W,H,'#0c0a10');end()
}
