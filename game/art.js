export const canvas = document.querySelector('#world');
export const ctx = canvas.getContext('2d');
export const GROUND = 522;
const C = ctx;
export function ellipse(x,y,rx,ry,color,rotation=0){C.fillStyle=color;C.beginPath();C.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);C.fill();}
export function line(points,color,width=3){C.strokeStyle=color;C.lineWidth=width;C.lineCap='round';C.lineJoin='round';C.beginPath();points.forEach(([x,y],i)=>i?C.lineTo(x,y):C.moveTo(x,y));C.stroke();}
export function box(x,y,w,h,color,r=0){C.fillStyle=color;C.beginPath();C.roundRect(x,y,w,h,r);C.fill();}
export function label(text,x,y,size=16,color='#fff0cd',align='left'){C.font=`bold ${size}px Trebuchet MS, sans-serif`;C.fillStyle=color;C.textAlign=align;C.fillText(text,x,y);}
function tree(x,y,s,color){C.save();C.translate(x,y);C.scale(s,s);line([[0,0],[-3,-145],[25,-182]],'#624939',13);line([[-2,-90],[-42,-145]],'#624939',7);ellipse(-25,-166,55,64,color);ellipse(20,-196,57,62,color);ellipse(52,-148,49,52,color);ellipse(-45,-130,42,38,color);line([[0,-70],[5,-170]],'#79503c',4);C.restore();}
function barn(x){box(x,316,180,147,'#a95240');C.fillStyle='#6e3c37';C.beginPath();C.moveTo(x-15,321);C.lineTo(x+90,233);C.lineTo(x+195,321);C.fill();box(x+57,365,70,98,'#673d35');line([[x+60,370],[x+123,457],[x+123,370],[x+60,457]],'#d9ad7a',5);box(x+70,301,38,35,'#e5bd84');box(x+77,307,24,23,'#553e39');for(let i=0;i<9;i++)line([[x+i*20,337],[x+i*20,355]],'#bd7152',2);}
export function scenery(state,time){const stage=state.stage||0,d=state.distance||0;
const sky=C.createLinearGradient(0,0,0,540);sky.addColorStop(0,['#a9cbc3','#e9bc8e','#696e91'][stage]);sky.addColorStop(1,['#f9d59b','#ffdc9d','#eeb291'][stage]);C.fillStyle=sky;C.fillRect(0,0,1280,640);
ellipse(1000-d*.025,150+stage*30,58,58,'#ffe8ac');ellipse(1000-d*.025,150+stage*30,77,77,'#ffe8ac22');
for(let i=0;i<7;i++){let x=((i*240-d*1.6)%1600+1600)%1600-100;ellipse(x,130+i%3*45,60,13,'#fff5d43a');ellipse(x+35,125+i%3*45,36,20,'#fff5d43a');}
for(let layer=0;layer<2;layer++){C.fillStyle=layer?'#a7ae7d':'#bcc298';C.beginPath();C.moveTo(0,450);for(let x=0;x<=1280;x+=20)C.lineTo(x,350+layer*48+Math.sin((x+d*(layer+1)*.6)/170)*28);C.lineTo(1280,540);C.lineTo(0,540);C.fill();}
if(stage<2)barn(((790-d*3.4)%1800+1800)%1800-100);
for(let i=0;i<9;i++){let x=((i*205-d*5)%1800+1800)%1800-160;tree(x,480,.65+(i%3)*.17,(stage===2?['#755a67','#ac7659','#826c65','#536f65']:['#c98547','#dca650','#b86b43','#a4a16a'])[i%4]);}
box(0,468,1280,60,'#9c9c65');
for(let i=0;i<19;i++){let x=((i*95-d*9)%1900+1900)%1900-200;box(x,451,8,65,'#d9bb83',2);line([[x,465],[x+95,465]],'#d9bb83',6);line([[x,493],[x+95,493]],'#ba9969',5);}
box(0,521,1280,119,'#775543');box(0,521,1280,9,'#ebc384');box(0,531,1280,28,'#b87b51');
for(let i=0;i<35;i++){let x=((i*71-d*22)%1400+1400)%1400-60;ellipse(x,574+(i%4)*15,8+i%5,2,'#bc8d5b');}
for(let i=0;i<15;i++){let x=((i*103-d*7+Math.sin(time+i)*20)%1400+1400)%1400;let y=210+(i*43+time*15)%305;ellipse(x,y,5,2,['#d58a43','#f0bb61','#a95c3c'][i%3],time+i);}
box(1080,418,126,52,'#374d43',3);line([[1100,467],[1100,520],[1185,467],[1185,520]],'#4c5540',5);label(stage===2?'WOODS →':'WOODS  →',1143,451,18,'#ffe0a0','center');
}
export function turkey(x,y,time,duck=false,air=false,scale=1){C.save();C.translate(x,y);C.scale(scale,scale);let bob=air?0:Math.sin(time*19)*3;C.translate(0,bob);C.scale(air?.94:1+Math.sin(time*19)*.025,duck?.58:air?1.07:1);
for(let i=0;i<7;i++){let a=-2.9+i*.31;let tx=-17+Math.cos(a)*35,ty=-23+Math.sin(a)*35;ellipse(tx,ty,15,33,['#653e39','#a85d3d','#d78f4b'][i%3],a+.9);ellipse(tx-3,ty-10,9,12,'#ebba6a',a+.9);}
ellipse(0,-27,35,30,'#703f32');ellipse(9,-23,24,23,'#a7633d');ellipse(0,-20,19,11,'#d8934a',-.3);line([[-11,-2],[-13+Math.sin(time*19)*10,13],[-1+Math.sin(time*19)*10,13]],'#f5b851',5);line([[12,-2],[15-Math.sin(time*19)*10,12],[26-Math.sin(time*19)*10,12]],'#f5b851',5);
ellipse(27,-54,14,26,'#e2b78d',.2);ellipse(36,-73,19,19,'#7aaeb0');ellipse(45,-75,9,11,'#f5ead0');ellipse(48,-76,3,4,'#252b2b');C.fillStyle='#ffc85e';C.beginPath();C.moveTo(51,-73);C.lineTo(69,-67);C.lineTo(51,-62);C.fill();ellipse(43,-55,6,13,'#ce5346',-.2);ellipse(35,-92,6,8,'#d45948');line([[27,-64],[39,-66]],'#fff0bd',4);C.restore();}
export function farmer(x,time){C.save();C.translate(x,GROUND);let swing=Math.sin(time*12)*13;line([[-7,-42],[-18+swing,-6],[-29+swing,-4]],'#283d42',13);line([[8,-42],[20-swing,-6],[31-swing,-4]],'#283d42',13);box(-19,-95,38,56,'#647d71',8);line([[-12,-89],[29,-62],[55,-83]],'#c88d69',10);ellipse(0,-115,19,24,'#e2ad7b');ellipse(10,-112,10,9,'#f4c597');box(-32,-141,64,9,'#d7b372',3);box(-18,-160,36,24,'#bd945b',6);line([[9,-123],[15,-124]],'#323b35',3);line([[14,-103],[21,-106]],'#783e34',3);line([[50,-78],[85,-139]],'#74553e',5);C.strokeStyle='#e4d3a6';C.lineWidth=3;C.beginPath();C.ellipse(93,-153,30,39,.6,0,7);C.stroke();for(let i=-2;i<3;i++)line([[70+i*8,-174],[96+i*8,-126]],'#e4d3a688',1);C.restore();}
export function hazard(o,time){C.save();C.translate(o.x,o.y);switch(o.type){
case 'fence':box(-26,-58,10,58,'#e8c28c',2);box(17,-58,10,58,'#e8c28c',2);line([[-30,-45],[31,-45]],'#dfb37b',9);line([[-30,-20],[31,-20]],'#dfb37b',9);break;
case 'hay':box(-30,-54,60,54,'#e7b756',9);for(let i=0;i<6;i++)line([[-24,-46+i*8],[24,-44+i*8]],'#bd8745',2);line([[-15,-53],[-15,0],[15,0],[15,-53]],'#8f6744',4);break;
case 'pumpkin':ellipse(0,-25,31,25,'#df7939');ellipse(-10,-25,15,24,'#f39742');ellipse(10,-25,12,24,'#e98b3d');line([[0,-48],[4,-60]],'#536747',6);break;
case 'barrel':C.translate(0,-28);C.rotate(-time*4);C.translate(0,28);ellipse(0,-28,29,29,'#a36a42');ellipse(0,-28,23,23,'#ce9a60');line([[-20,-47],[20,-9]],'#795839',4);C.strokeStyle='#5c6660';C.lineWidth=5;C.beginPath();C.arc(0,-28,28,0,7);C.stroke();break;
case 'oven':box(-35,-76,70,76,'#52676a',7);box(-28,-49,56,40,'#28393c',5);box(-21,-42,42,26,'#e79946',4);for(let i=0;i<3;i++){ellipse(-13+i*13,-26,5,12,'#ffd16c',Math.sin(time*8+i)*.4);ellipse(-19+i*19,-65,4,4,'#d7d5b0');}label('OVEN',0,-86,11,'#473d35','center');break;
case 'knife':C.rotate(-.15);box(-35,-12,28,14,'#713e35',4);C.fillStyle='#e2e9db';C.beginPath();C.moveTo(-8,-12);C.lineTo(45,-12);C.quadraticCurveTo(37,9,-8,8);C.fill();line([[-2,-9],[34,-9]],'#fff9da',2);break;
case 'hawk':line([[-47,-10],[-22,-24],[0,0],[23,-23],[47,-10]],'#65483f',11);ellipse(0,0,14,10,'#8c6046');ellipse(13,-3,7,7,'#f0c386');break;
case 'net':C.strokeStyle='#f4d7a4';C.lineWidth=4;C.beginPath();C.ellipse(0,-10,38,24,-.2,0,7);C.stroke();for(let i=-2;i<=2;i++)line([[-30,i*8-10],[30,i*8-18]],'#e8c594',2);for(let i=-2;i<=2;i++)line([[i*12-5,-32],[i*12+5,10]],'#e8c594',2);break;
}C.restore();}
export function pickup(o,time){C.save();C.translate(o.x,o.y+Math.sin(time*4+o.x)*4);if(o.type==='corn'){ellipse(0,0,10,15,'#ffe088',.4);for(let i=-1;i<2;i++)for(let j=-1;j<3;j++)ellipse(i*5,j*6-3,2,2,'#dca543');line([[-7,10],[-14,3],[-9,15],[1,14]],'#738450',4);}else if(o.type==='feather'){ellipse(0,0,8,23,'#ffcf69',.6);line([[-10,19],[10,-19]],'#fff0b4',2);}else{ellipse(0,0,22,22,'#94d7cb44');box(-16,-13,32,25,'#b0e2d1',8);label('G',0,6,19,'#335650','center');}C.restore();}
