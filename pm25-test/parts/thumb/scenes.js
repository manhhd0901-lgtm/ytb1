films.custom={title:'Thumbnail',duration:2,shots:[[0,'thumb',thumb]],cues:[]}
function thumb(t){
  rect(0,0,W,H,radial(1300,560,1400,'#3a1690','#1a0f6a','#0a0a3c'))
  starsBg(1.2,40,80)
  smogBlobs(1.2,.55,'#ff4fa8',700,55,14)
  // dòng hạt bụi bay vào mũi
  const nx=1390,ny=640
  for(let i=0;i<26;i++){let a=i/26,x=mix(930,nx,a),y=mix(640,ny,a)-90*sin(a*pi);dot(x,y,mix(14,5,a),'#ffffff'+(i%2?'88':'55'))}
  // người lo lắng
  bust(1560,600,1.2,1.2,{body:K.blue,hair:'short',mood:1,look:-.9,lookY:.2,skin:SKINS[1]})
  glow(nx,ny,160,'#ff2bd0',.35)
  // hạt bụi khổng lồ (không có mặt)
  glow(700,660,520,'#ff2bd0',.55);glow(700,660,330,'#ffd43b',.25)
  soot(700,660,230,.4,1.2,1)
  for(let i=0;i<14;i++){let R=rr(i+40);mote(420+R()*640,330+R()*560,10+R()*16,i,'#2a1a6a')}
  // chữ
  save(0,0);c.shadowColor='#000000aa';c.shadowBlur=30
  text('PM2.5',90,230,190,K.yellow,'left',900,VN)
  text('VÀO TẬN MÁU',95,370,112,'#ffffff','left',900,VN)
  end()
  rect(100,400,720,16,K.red,8)
  // chip AQI
  save(300,950,-.06);rect(-190,-70,380,140,'#8a1f6a',70);glow(0,0,260,'#ff2bd0',.4);text('AQI 269',0,30,84,'#fff','center',900,VN);end()
}
