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
