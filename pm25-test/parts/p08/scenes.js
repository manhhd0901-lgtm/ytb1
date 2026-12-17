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
