films.custom={title:'Thumbnail',duration:2,shots:[[0,'thumb',thumb]],cues:[]}
function lungs(x,y,s,col){save(x,y,0,s);for(const j of [-1,1]){save(j*18,0,0,-j,1);path('M-8 -70 Q-70 -110 -105 -10 Q-125 95 -45 105 Q-5 108 -8 30Z',col);path('M-8 -70 Q-70 -110 -105 -10 Q-112 30 -100 50 Q-80 -40 -8 -40Z',light(col,.12));end()}
  rect(-9,-130,18,80,'#ffd0ea',9);c.beginPath();c.moveTo(0,-55);c.lineTo(-45,-5);c.moveTo(0,-55);c.lineTo(45,-5);pen('#ffd0ea',12);end()}
function thumb(t){
  rect(0,0,W,H,radial(1450,520,1500,'#5a1a8a','#24106e','#070726'))
  starsBg(1.2,40,90)
  smogBlobs(1.2,.6,'#ff4fa8',760,55,14)
  // người: sốc, viền sáng cyan
  const bx=1470,by=430,bs=1.12
  glow(bx,by+100,700,'#38e1ff',.18)
  bust(bx,by,bs,1.2,{body:'#2f5fd6',hair:'short',mood:1,look:-1,lookY:.1,skin:SKINS[1]})
  hla(bx,by,190*bs+6,-1.2,.9,14,'#38e1ffcc')
  path(`M${bx+175} ${by-120} q22 42 0 58 q-22 -16 0 -58Z`,'#9fe6ff')           // giọt mồ hôi
  // phổi "X-quang" trên ngực, bụi đỏ bên trong
  save();c.globalAlpha=.9;lungs(bx,by+560,1.75,'#ff5a8a');end()
  glow(bx,by+560,280,'#ff2244',.55)
  for(let i=0;i<22;i++){let R=rr(i+90),a=R()*tau,d=R()*140;dot(bx+d*cos(a)*1.3,by+580+d*sin(a)*.6,5+R()*5,'#1a0b2e')}
  // dòng bụi lao vào mũi
  const nx=bx-120,ny=by+70
  for(let i=0;i<30;i++){let a=i/30,x=mix(900,nx,a),y=mix(560,ny,a)-60*sin(a*pi);dot(x,y,mix(16,5,a),i%3?'#ffffffaa':'#ff5a8a')}
  for(const k of [0,1,2]){let y=500+k*60;c.beginPath();c.moveTo(860-k*30,y);c.lineTo(980-k*30,y-40);pen('#ffffff55',8)}
  // hạt bụi khổng lồ, hào quang đỏ báo nguy
  glow(640,660,560,'#ff2244',.5);glow(640,660,300,'#ffd43b',.3)
  soot(640,660,250,.4,1.2,1)
  for(let i=0;i<16;i++){let R=rr(i+40);mote(330+R()*660,360+R()*600,10+R()*18,i,'#2a1a6a')}
  // chữ
  c.shadowColor='#000000cc';c.shadowBlur=36;c.shadowOffsetY=8
  text('BỤI MỊN',70,215,180,K.yellow,'left',900,VN)
  text('ĐI ĐÂU?',75,400,160,'#ffffff','left',900,VN)
  c.shadowBlur=0;c.shadowOffsetY=0
  // nhãn sự thật gây sốc (WHO)
  save(370,950,-.05);rect(-330,-72,660,144,'#ff2244',36);glow(0,0,300,'#ff2244',.4)
  text('70.000 ca tử vong/năm',0,-4,50,'#fff','center',900,VN);text('ở Việt Nam · WHO',0,46,34,'#ffe0e6','center',800,VN);end()
  // mũi tên chỉ vào phổi
  save(1150,900,-.35);arrow(-120,0,60,0,K.yellow,22);end()
}
