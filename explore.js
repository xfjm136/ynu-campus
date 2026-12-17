if(!location.search.includes('capture'))window.READY.then(()=>{
const $=id=>document.getElementById(id),board=$('frame')
const sites={nanCourts:[-205,-25,995,'楠苑球场'],peacock:[-627,-29.7,-174,'孔雀园'],alpaca:[-865,-26.3,104,'羊驼试验场'],gardenwalk:[190.6,22,224.74,'云山花径'],scope:[220.4,37.5,138.28,'光学望远镜'],soccer:[-478,-27.3,613,'桦苑足球场'],courts:[1139,-8.2,-51,'东门球场'],fountain:[-41.3,0,553,'图书馆喷泉'],atrium:[-31,0,504,'图书馆内院'],birds:[-466,-31,-226,'泽湖黑天鹅'],blossom:[304,3,555,'格物楼樱花道'],...GEO.sites,lake:[-512,-32,-249,'泽湖'],east:[900,-7,-98,'呈东体育场'],south:[-19,-20,969,'楠苑田径场'],mount:[167,22,185,'云山植物园'],flag:[-353.16,-13.14,326.46,'文典广场国旗台'],square:[-317,-13,313,'文典广场'],blue:[1010,-4,-162,'云湖']}
delete sites[98]
sites.insidepool=[1041,-11.4,-224,'游泳馆 · 泳池']
let free=true,last=performance.now(),cursor,orbit,dirty=true,pinned=false,active='',rainClock=0
let featured=['nanCourts','peacock','alpaca','soccer','courts','111','39','24','62','60','90','87','42','2','lake','square','mount','east','south','blue','30','35','11','70','1','10','36','37','80','82','64']
let choices=Array.from(new Set(['43','6','90','87','fountain','square','south','nanCourts','mount','gardenwalk','111','insidepool','30','scope','31','peacock','alpaca','39','60','62','24','36','courts','east','soccer','35','90','square','flag','42','87','fountain','atrium','birds','blossom','49','71','78','4',...featured,...Object.keys(sites)])).filter(k=>![23,29,32,89,92,98].includes(+k))
$('poi').append(new Option('当前位置','here'));$('poi').lastChild.disabled=true;for(let k of choices){if(sites[k][3].startsWith('未知'))continue;let o=document.createElement('option');o.value=k;o.textContent=sites[k][3];$('poi').append(o)}
let markers=choices.map(k=>{let b=document.createElement('button');b.className='pin';b.textContent=sites[k][3];b.hidden=false;b.style.display='none';b.onclick=()=>go(k);$('pins').append(b);return [k,b]})
let walk=false,sky=1,fly=null,pressed=new Set(),touches=new Map(),stick=[0,0],lift=0,fast=false
const clamp=T.MathUtils.clamp
const fineLoc=['scope','alpaca','peacock','birds','gardenwalk']
const frameEl=document.querySelector('main')
function stopMotion(){
 pressed.clear();stick=[0,0];lift=0;cursor=null;touches.clear()
 $('knob').style.transform=''
}
function altitude(x,z){
 let m=elevation(x,z)+1.55
 for(let [id,bx,by,bz,w,d,a,style,n] of GEO.wing){
  let u=x-bx,v=z-bz
  if(Math.abs(u)+Math.abs(v)>w+d+7)continue
  if(Math.abs(u*Math.cos(a)-v*Math.sin(a))<w/2+1&&Math.abs(u*Math.sin(a)+v*Math.cos(a))<d/2+1)m=Math.max(m,by+n*(style==='sports'?5.89:style==='dorm'?3.38:4.04)+5)
 }
 for(let [,,tag,low,high,p] of GEO.joints)if(insidePlan(p,x,z))m=Math.max(m,high+2)
 for(let [a,b,w,d,deg,h] of [[0,0,132,35,18,37],[-33,506,133,121,-10,40],[-231,282,133,48,-70,34],[224,149,53,27,28,44],[-105,138,13,13,0,73],[631,-175,63,37,24,4]]){
 let u=x-a,v=z-b,t=deg*rad
 if(Math.abs(u*Math.cos(t)-v*Math.sin(t))<w/2&&Math.abs(u*Math.sin(t)+v*Math.cos(t))<d/2)m=Math.max(m,h)
 }
 return m
}
function toWalk(){
 if(walk)return
 let h=cam.position.clone(),dir=cam.getWorldDirection(new V())
 let a=Math.atan2(-dir.x,-dir.z),b=clamp(-Math.asin(dir.y),-1.38,1.38)
 if(h.y>800||!isFinite(h.x)||h.z>1230||h.z< -565){h.set(145,111,368);a=-.35;b=.39}
 if(active==='scope'){h.set(248,52,192);a=.49;b=.33}
 fly={x:h.x,y:Math.max(h.y,altitude(h.x,h.z)),z:h.z,a,b}
 walk=free=true;manualDay=sky;active='';pinned=false;dirty=true
 stopMotion();ui()
}
function toFocus(){
 if(!free){go('fountain');return}
 if(!walk)return
 let {x,y,z,a,b}=fly,r=clamp((y-elevation(x,z))/.42,7,184)
 let ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(0,0),cam)
 let hit=ray.intersectObjects(scene.children.filter(o=>o.material===groundMat))[0]
 if(hit)r=clamp(hit.distance*.95,5,500)
 orbit={x:x-Math.sin(a)*Math.cos(b)*r,z:z-Math.cos(a)*Math.cos(b)*r,y:y-Math.sin(b)*r,r,a,b}
 walk=false;dirty=true;stopMotion();ui()
}
function flyTo(x,z){
 let h=clamp(fly.y-elevation(fly.x,fly.z),7,95)
 fly.x=clamp(x,-1100,1620);fly.z=clamp(z,-540,1200);fly.y=Math.max(altitude(fly.x,fly.z),h+elevation(fly.x,fly.z));dirty=true;ui()
}
function drive(dt){
 let key=(k)=>Number(pressed.has(k))
 let x=stick[0]+key('d')-key('a')+key('arrowright')-key('arrowleft')
 let z=stick[1]+key('w')-key('s')+key('arrowup')-key('arrowdown')
 let h=lift+key('e')-key('q')
 if(!(x||z||h))return
 let {a}=fly
 let speed=(pressed.has('shift')||fast?76:clamp(6+(fly.y-elevation(fly.x,fly.z))*.25,7,39))*dt
 let d=speed/Math.max(1,Math.hypot(x,z))
 fly.x=clamp(fly.x+d*(Math.cos(a)*x-Math.sin(a)*z),-1100,1620)
 fly.z=clamp(fly.z-d*(Math.sin(a)*x+Math.cos(a)*z),-540,1200)
 fly.y=clamp(fly.y+speed*h,altitude(fly.x,fly.z),880);dirty=true
}
window.addEventListener('keydown',e=>{
 let k=e.key.toLowerCase()
 if(root.classList.contains('intro'))return
 if(k==='escape'&&!invitation.hidden){menuPage(false);return}
 if(root.classList.contains('cinema')){e.preventDefault();leaveFilm();return}
 if(k==='escape'){
  guide(false);root.classList.remove('clean')
  if(panel.classList.contains('big'))$('enlarge').click()
  return
 }
 if(!menu.hidden)return
 if(!walk||!['w','a','s','d','q','e','shift','arrowleft','arrowright','arrowup','arrowdown'].includes(k)||e.target.tagName==='SELECT'&&k.startsWith('arrow'))return
 e.preventDefault();pressed.add(k)
})
window.addEventListener('keyup',e=>pressed.delete(e.key.toLowerCase()))
window.addEventListener('blur',stopMotion)
function held(el,move,end){
 let id=-1
 el.onpointerdown=e=>{e.preventDefault();id=e.pointerId;el.setPointerCapture(id);move(e)}
 el.onpointermove=e=>{if(e.pointerId===id)move(e)}
 el.onpointerup=el.onlostpointercapture=el.onpointercancel=e=>{if(e.pointerId===id){id=-1;end()}}
}
held($('stick'),e=>{
 let r=$('stick').getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dz=e.clientY-r.top-r.height/2,m=Math.max(r.width*.34,Math.hypot(dx,dz))
 stick=[dx/m,-dz/m];$('knob').style.transform='translate('+dx/m*r.width*.29+'px,'+dz/m*r.width*.29+'px)'
},()=>{stick=[0,0];$('knob').style.transform=''})
for(let [id,dir] of [['ascend',1],['descend',-1]])held($(id),()=>lift=dir,()=>lift=0)
$('speed').onclick=()=>{fast=!fast;$('speed').classList.toggle('active',fast)}
$('roam').onclick=toWalk;$('focus').onclick=toFocus
function zoom(f){
 if(walk){
 let dist=clamp((1-f)*Math.max(7,fly.y-elevation(fly.x,fly.z))*1.72,-72,72)
 fly.x=clamp(fly.x-Math.sin(fly.a)*Math.cos(fly.b)*dist,-1100,1620)
 fly.z=clamp(fly.z-Math.cos(fly.a)*Math.cos(fly.b)*dist,-540,1200)
 fly.y=clamp(fly.y-Math.sin(fly.b)*dist,altitude(fly.x,fly.z),880)
 }else orbit.r=clamp(orbit.r*f,active==='scope'?2.56:fineLoc.includes(active)?2.1:active==='flag'?9:5,active==='scope'?3.84:3400)
 dirty=true
}
board.oncontextmenu=e=>e.preventDefault()
function gap(){let [p,q]=[...touches.values()];return q?Math.max(3,Math.hypot(q.x-p.x,q.y-p.y)):0}
board.onpointerdown=e=>{
 if(!free)return;board.setPointerCapture(e.pointerId)
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.button===2||e.shiftKey})
}
board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>touches.delete(e.pointerId)
board.onpointermove=e=>{
 let p=touches.get(e.pointerId);if(!p||!free)return
 let dx=e.clientX-p.x,dy=e.clientY-p.y,d=gap()
 p.x=e.clientX;p.y=e.clientY
 if(touches.size>1){zoom(d/gap());return}
 dirty=true
 if(walk){fly.a-=dx*.005;fly.b=clamp(fly.b+dy*.005,-1.53,1.53);return}
 if(p.pan){active='';ui()
 let az=orbit.a+(orbit.overview&&cam.aspect<.81?1.54:0),k=orbit.r*1.22/board.clientWidth,c=Math.cos(az),s=Math.sin(az)
 orbit.x=clamp(orbit.x-k*(c*dx+s*dy),-1090,1670);orbit.z=clamp(orbit.z-k*(c*dy-s*dx),-500,1160)
 orbit.y=elevation(orbit.x,orbit.z)+9
 }else{orbit.a-=dx*.006;orbit.b=clamp(orbit.b+dy*.005,active==='scope'?-.25:-.085,active==='scope'?.47:1.54)}
}
board.onwheel=e=>{if(free){e.preventDefault();zoom(Math.exp(clamp(e.deltaY,-360,360)*.001))}}
board.ondblclick=e=>{if(!free)return;let r=board.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera(new V((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2,0),cam)
 let hit=ray.intersectObjects(scene.children.filter(a=>a.material===groundMat))[0]
 if(hit){let p=hit.point;if(walk){flyTo(p.x,p.z);return}active='';ui();orbit.x=p.x;orbit.y=p.y+6;orbit.z=p.z;orbit.r=Math.max(95,orbit.r*.46);dirty=true}
}
$('expand').onclick=async()=>{
 guide(false);try{if(document.fullscreenElement)await document.exitFullscreen()
 else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()
 else document.body.classList.toggle('clean')}catch{document.body.classList.toggle('clean')}
 dirty=true
}
document.onfullscreenchange=()=>{$('expand').textContent=document.fullscreenElement?'退出':'全屏';dirty=true}
board.onclick=()=>{if(!free||document.body.classList.contains("clean"))document.body.classList.toggle('clean')}
window.onresize=()=>{dirty=true;ui()}



const panel=$('locator'),map=$('map'),ctx=map.getContext('2d'),nav=$('maptoggle')
let mapView,nearby=[],mini=true,checkMode=false
const places=['43','6','alpaca','peacock','111','39','nanCourts','35','90','87','square','42','2','lake','east','south','blue','mount','fountain','blossom','30','70','1','3','4','6','10','11','36','37','80','82','64','14','54','53','62','85','45','17','51','63','0','5','41','44','12','13','22','71','72','73','8','52','16','15','38','26','20','60','91']
const roads=GEO.roads.map(([name,type,width,points])=>({name,type,width:width*.86,points}))
function mapPaint(){
 const night=sky<.39
 panel.classList.toggle('byNight',night)
 panel.hidden=!free||!mini
 nav.hidden=!free
 nav.classList.toggle('active',mini)
 if(panel.hidden)return
 let W=map.clientWidth,H=map.clientHeight
 if(!W||!H)return
 map.width=2*W;map.height=2*H
 let g=ctx;g.scale(2,2)
 const {x,z}=cam.position,dir=cam.getWorldDirection(new V()),angle=Math.atan2(dir.x,-dir.z),heading=(Math.round(angle/rad)+360)%360
 $('bearing').textContent=['北','东北','东','东南','南','西南','西','西北'][Math.round(heading/45)%8]+' '+String(heading).padStart(3,'0')+'°'
 const all=!walk&&orbit.r>1780
 let range=walk?clamp((cam.position.y-elevation(x,z))*3,190,950):orbit.r
 let cx=all?248:walk?x:(orbit.x+x)*.5,cz=all?344:walk?z:(orbit.z+z)*.5
 let scale=Math.min(W/(all?3030:Math.max(341,range*1.95)),H/(all?1940:Math.max(211,range*1.53)),(W*.5-21)/(Math.abs(x-cx)+.01),(H*.5-21)/(Math.abs(z-cz)+.01))
 let X=a=>W*.5+(a-cx)*scale,Z=b=>H*.5+(b-cz)*scale
 let px=X(x),pz=Z(z),tx=walk?px:X(orbit.x),tz=walk?pz:Z(orbit.z)
 mapView={W,H,cx,cz,scale}
 function shape(p,fill,stroke,w=1){
  g.beginPath();for(let [a,b] of p)g.lineTo(X(a),Z(b))
  if(fill){g.closePath();g.fillStyle=fill;g.fill()}
  if(stroke){g.lineWidth=w;g.strokeStyle=stroke;g.stroke()}
 }
 function rect(a,b,w,d,rot,c,stroke){
 g.save();g.translate(X(a),Z(b));g.rotate(-rot);g.beginPath();g.rect(-w*scale/2,-d*scale/2,w*scale,d*scale);g.fillStyle=c;g.fill()
 if(stroke){g.strokeStyle=stroke;g.lineWidth=.68;g.stroke()}
 g.restore()}
 g.fillStyle=(night?'#0a162b':'#f5f2e8');g.fillRect(0,0,W,H)
 shape(GEO.bounds,(night?'#183539':'#deeed4'),(night?'#3d6767':'#a7c6a0'),1.3)
 for(let [a,b] of GEO.trees){let u=X(a),v=Z(b);if(u<0||u>W||v<0||v>H)continue;g.fillStyle=(night?'#2b555274':'#a2cf984f');g.beginPath();g.arc(u,v,Math.max(1.1,scale*5.5),0,2*PI);g.fill()}
 for(let [,p] of GEO.water)shape(p,(night?'#16456a':'#9ed4e4'),(night?'#28668c':'#81b9cf'))
 g.lineCap='round';g.lineJoin='round'
 for(let c of [1,0])for(let {points,width} of roads){
 if(scale<.17&&width<5)continue
 shape(points,null,c?(night?'#14202b':'#d1caba'):width>=7?(night?'#eabe79':'#ffdda0'):(night?'#7a8789':'#fffffc'),Math.max(width*scale,width>=7?1.65:.84)+c*(width>5?1.62:.55))}
 for(let [a,b] of GEO.fields){
 g.beginPath();g.roundRect(X(a-55),Z(b-94),110*scale,188*scale,51*scale);g.fillStyle=(night?'#875c58':'#e7ac99');g.fill();rect(a,b,73,109,0,(night?'#358373':'#80bd87'))}
 for(let [x,z,deg,w,d,y,k] of GEO.venues){
 let a=deg*rad,n=k==='shuttle'?4:k==='tennis'?5:k==='basket'?4:2,m=k==='shuttle'?5:k==='five'?3:1
 rect(x,z,w,d,a,k==='five'?(night?'#37685a':'#90c189'):(night?'#994f46':'#d88f70'))
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
 let u=w*((i+.5)/n-.5),v=d*((j+.5)/m-.5)
 rect(x+u*Math.cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*Math.cos(a),w/n*.9,d/m*.88,a,k==='five'?(night?'#267268':'#5bab73'):(night?'#368880':'#6eb6a6'))
 }}
 for(let [x,z,w,d,n,m,k] of GEO.southCourts){
  rect(x,z,w,d,0,k==='tennis'?(night?'#3e7c73':'#76bbab'):(night?'#8f5949':'#e2a18a'))
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)rect(x+w*((i+.5)/n-.5),z+d*((j+.5)/m-.5),w/n*.74,d/m*.78,0,k==='tennis'?(night?'#3c709b':'#5589bb'):(night?'#35816d':'#60ab8c'))
 }
 for(let region of [GEO.alpaca,GEO.peacock])shape(region,(night?'#886f49':'#eac68c'),(night?'#b58b63':'#b59562'),1)
 for(let [,,type,,,path] of GEO.joints)shape(path,type==='bridge'||type==='arch'?(night?'#6e5955':'#ae9486'):(night?'#505465':'#d9ccc1'),(night?'#81818a':'#ac9f97'),.48)
 for(let [i,a,,b,w,d,r] of GEO.wing)rect(a,b,w,d,r,(night?'#505465':'#d9ccc1'),(night?'#85818a':'#ae9e93'))
 rect(-271,465.15,11,21.6,.372,(night?'#364256':'#eee8db'),(night?'#817067':'#b7aaa0'))
 g.beginPath();g.arc(X(-349.3),Z(461.65),7.85*scale,0,2*PI);g.fillStyle=(night?'#505465':'#d9ccc1');g.fill()
 let site=(a,b,r,blocks)=>{let t=r*rad;for(let [u,v,w,d,c] of blocks)rect(a+Math.cos(t)*u+Math.sin(t)*v,b-Math.sin(t)*u+Math.cos(t)*v,w,d,t,c||(night?'#825c47':'#d3bcae'),c?null:(night?'#daa367':'#987c6d'))}
 site(-673.73,-347.27,-124,[[0,0,30,22,(night?'#384333':'#f5e5ce')],[0,-8.62,14,8.8]])
 site(1041,-224,-46,[[0,0,63,38,(night?'#496680':'#88a2ae')],[37,0,10,23,(night?'#30425c':'#658394')]])
 site(0,0,-162,[[0,0,108,20],[0,0,26,32],[53,0,19,31],[-53,0,19,31],[0,85,25,9,(night?'#16456a':'#9ed4e4')],[0,255,41,325,(night?'#404956':'#f8f4e9')]])
 site(-33,506,-10,[[0,38,168,230,(night?'#364556':'#efeadc')],[0,0,58,67],[0,-55,123,18],[0,45,157,15],[-58,-2,21,91],[58,-2,21,91],[-83,102,24,20],[83,102,24,20],[0,167,52,41,(night?'#307ab4':'#88c6e3')]])
 site(-231,282,-70,[[0,86,80,118,(night?'#394357':'#efe8de')],[0,-6,128,19],[0,3,44,55]])
 for(let xSign of [-1,1]){
 let poly=[]
 for(let j=0;j<=12;j++){let q=j*PI/24,a=(18.6+Math.sin(q)*21.2)*xSign,b=21.2*(1-Math.cos(q))
 poly.push([-141.23-.95106*a-.30902*b,-434.65+.30902*a-.95106*b])}
 shape(poly,null,(night?'#c7895c':'#a48072'),Math.max(1.1,3.4*scale))
 }
 site(-141.23,-434.65,-162,[[-16,0,6,6],[16,0,6,6],[-40,23,5,5],[40,23,5,5],[0,19,15,2]])
 rect(-105,138,13,13,18*rad,(night?'#eea556':'#d19f82'),(night?'#ecb37a':'#906858'))
 for(let [j,path] of GEO.outlines)if(j===30)shape(path,(night?'#ad7559':'#d8b596'),(night?'#d9a372':'#a4816c'),1)
 g.beginPath();g.arc(X(220),Z(137.63),Math.max(2,scale*5.1),0,Math.PI*2);g.fillStyle=(night?'#86c9f0':'#fbf6ed');g.fill()
 if(checkMode){
  for(let [i,a,,b,w,d,r] of GEO.wing)rect(a,b,w,d,r,(active!==''&&i==active||active==='41'&&i===40)?(night?'#8efced':'#037468'):(night?'#398b8c':'#46a999'),(night?'#61a9ad':'#22635b'))
  for(let [,,type,,,path] of GEO.joints)shape(path,(night?'#f5bc55':'#efac49'),(night?'#c28036':'#a07130'),.64)
  g.save();g.setLineDash([4,2.4])
  for(let [i,path] of GEO.outlines)shape(path,null,(night?'#ff828c':'#b73538'),scale<.4?1:1.6)
  g.restore()
 }
 const occupied=[[px-15,pz-14,px+15,pz+14],[W-33,2,W,48],[1,H-23,87,H]]
 nearby=[]
 g.font='600 11px "Microsoft YaHei",sans-serif';g.textAlign='center';g.textBaseline='middle'
 for(let k of [...new Set([active,...places,...choices])]){
 if(!k||!sites[k]||sites[k][3].startsWith('未知')||checkMode&&k!==active&&scale>.71)continue
 let [a,,b,name]=sites[k],u=X(a),v=Z(b)
 if(k==='insidepool'&&active!==k)continue; if(scale<.18&&!['39','111','35','90','87','42','2','lake','south','east','mount','alpaca',active].includes(k))continue
 if(u<0||u>W||v<0||v>H)continue
 let w=g.measureText(name).width/2+4
 for(let offset of [-13,14,-26,26]){
 let top=v+offset
 if(u-w<1||u+w>W-1||top<9||top>H-8)continue
 if(occupied.some(([l,y,r,h])=>u+w>l&&u-w<r&&top+8>y&&top-8<h))continue
 g.lineWidth=3;g.strokeStyle=(night?'#0b1927':'#fffffb');g.strokeText(name,u,top);g.fillStyle=active===k?(night?'#ffd58e':'#a13b22'):k==='lake'||k==='blue'?(night?'#83d8f5':'#207ca2'):(night?'#e5e7ed':'#534742');g.fillText(name,u,top)
 occupied.push([u-w,top-8,u+w,top+8]);nearby.push([u,top,w,k]);break
 }}
 panel.querySelector('i').style.transform='rotate('+heading+'deg)';g.save();g.translate(px,pz);g.rotate(angle)
 let far=Math.max(46,Math.min(152,Math.hypot(px-tx,pz-tz)*1.13)),half=Math.atan(Math.tan(cam.fov*rad*.5)*cam.aspect)
 let cone=g.createRadialGradient(0,0,0,0,0,far)
 cone.addColorStop(0,(night?'#4adaffe0':'#1473ffac'));cone.addColorStop(1,(night?'#2cc2ff14':'#1473ff18'))
 g.fillStyle=cone;g.beginPath();g.moveTo(0,0);g.arc(0,0,far,-PI/2-half,-PI/2+half);g.closePath();g.fill()
 g.shadowColor=(night?'#3bcafdce':'#12376799');g.shadowBlur=4
 g.lineWidth=2.2;g.strokeStyle=night?'#d7fcff':'white';g.fillStyle=(night?'#1aa5ec':'#1466dc');g.beginPath();g.moveTo(0,-12);g.lineTo(8.4,8);g.lineTo(0,5);g.lineTo(-8.4,8);g.closePath();g.stroke();g.fill();g.restore()
 if(Math.hypot(px-tx,pz-tz)>16){
 g.beginPath();g.arc(tx,tz,4.2,0,2*PI);g.strokeStyle=(night?'#ffe8c2':'#ffffff');g.lineWidth=2;g.stroke();g.fillStyle=(night?'#ff8c3c':'#db522b');g.fill()}
 let size=[10,20,50,100,200,500,1000,2000].filter(a=>a*scale<68).pop()||10
 g.fillStyle=(night?'#08182ce0':'#fffffff2');g.fillRect(6,H-25,size*scale+11,20);g.fillStyle=(night?'#dce7f4':'#28464b');g.font='600 10px Arial';g.fillText(size+' m',11+size*scale*.5,H-17);g.fillRect(11,H-10,size*scale,1.8)
 g.save();g.translate(W-19,24);g.fillStyle=(night?'#15223a':'#fff');g.beginPath();g.arc(0,0,15,0,2*PI);g.fill();g.fillStyle=(night?'#ff8568':'#c44731');g.beginPath();g.moveTo(0,-12);g.lineTo(5,2);g.lineTo(0,-1);g.lineTo(-5,2);g.fill();g.fillStyle=(night?'#c2d7e7':'#223c45');g.fillText('N',0,7);g.restore()
}
map.onclick=e=>{
 let {W,H,cx,cz,scale}=mapView,{left,top}=map.getBoundingClientRect(),u=e.clientX-left,v=e.clientY-top
 if(walk){if(panel.classList.contains('big'))$('enlarge').click();flyTo(cx+(u-W*.5)/scale,cz+(v-H*.5)/scale);return}
 if(checkMode){
 let ex=cx+(u-W*.5)/scale,ez=cz+(v-H*.5)/scale
 for(let [i,a,,b,w,d,r] of GEO.wing)if(Math.abs((ex-a)*Math.cos(r)-(ez-b)*Math.sin(r))<w/2&&Math.abs((ex-a)*Math.sin(r)+(ez-b)*Math.cos(r))<d/2){
 go(String(i===40&&ez>b?41:i));return
 }}
 let pick=nearby.find(([x,z,w])=>Math.abs(u-x)<w&&Math.abs(v-z)<8)
 if(pick){go(pick[3]);if(panel.classList.contains('big')&&!checkMode)$('enlarge').click();return}
 let x=cx+(u-W*.5)/scale,z=cz+(v-H*.5)/scale
 if(x< -1210||x>1740||z< -540||z>1280)return
 orbit={x,z,y:(elevation(x,z)||0)+8,a:orbit.a,b:.85,r:Math.max(153,Math.min(351,orbit.r*.71))}
 active='';dirty=true;ui()
}
$('layer').onclick=()=>{
 checkMode=!checkMode;$('layer').classList.toggle('active',checkMode)
 $('key').hidden=!checkMode
 if(checkMode){
 panel.classList.add('big');$('enlarge').textContent='缩小'
 if(!walk&&active&&GEO.wing.some(v=>v[0]==active))go(active)
 }else{
 panel.classList.remove('big');$('enlarge').textContent='放大'
 }
 dirty=true;mapPaint()
}
nav.onclick=()=>{mini=!mini;dirty=true;mapPaint()}
$('enlarge').onclick=()=>{let big=panel.classList.toggle('big');if(!big){checkMode=false;$('key').hidden=true;$('layer').classList.remove('active')}dirty=true;$('enlarge').textContent=big?'缩小':'放大';mapPaint()}
function bearingFor(i){if(i==41)i=40;
 let group=GEO.wing.filter(v=>v[0]==i).sort((a,b)=>b[4]-a[4])
 if(!group.length)return 0
 let [,x,,z,,,a]=group[0],best=Infinity,sign=1
 for(let {width,points} of roads){
 if(width<4)continue
 for(let j=1;j<points.length;j++){
 let [x0,z0]=points[j-1],[x1,z1]=points[j],dx=x1-x0,dz=z1-z0,t=T.MathUtils.clamp(((x-x0)*dx+(z-z0)*dz)/(dx*dx+dz*dz||1),0,1)
 let u=x0+t*dx-x,v=z0+t*dz-z,dist=Math.hypot(u,v),side=u*Math.sin(a)+v*Math.cos(a)
 if(dist<best&&Math.abs(side)>dist*.6){best=dist;sign=Math.sign(side)}
 }}
 return a/rad+(sign<0?180:0)
}

function updatePins(){
 let rect=board.getBoundingClientRect(),used=[]
 for(let [i,b] of markers){
  b.style.display='none'
  if(!free||!pinned||sites[i][3].startsWith('未知'))continue
  if(!walk&&orbit.r>700&&!featured.includes(i))continue
  let [x,y,z]=sites[i],p=new T.Vector3(x,y+(i==2?68:i==87||i==90?45:28),z).project(cam)
  if(p.z>1||p.z< -1||Math.abs(p.x)>.92||Math.abs(p.y)>.85)continue
  let u=(p.x+1)*rect.width*.5,v=(1-p.y)*rect.height*.5-12
  if(!panel.hidden&&u-49<panel.getBoundingClientRect().right-rect.left&&v+9>panel.getBoundingClientRect().top-rect.top)continue; if(used.some(([a,b])=>Math.abs(u-a)<106&&Math.abs(v-b)<41))continue
  used.push([u,v]);b.style.left=u+'px';b.style.top=v+'px';b.style.display='block'
 }
}
function go(k=''){
 stopMotion();walk=false;active=k;free=true;manualDay=sky;dirty=true
 let [x,y,z]=sites[k]||[276,0,395],az=!k?0:k==90||k==35?-162:k==42||k==='square'?-70:k==87||k==86||k==88?-10:bearingFor(k)
 orbit={overview:!k,x,y:y+(k?12:0),z,a:az*rad,b:k?(k==87||k==90?.24:.48):1.429,r:k?(['lake','east','south','mount','blue'].includes(k)?494:230):3340}
 if(['49','78','79','71','72','73','52','75','76','77','80','81','50','51','64','83','84','85','19','18','20','21','37'].includes(k)){orbit.b=.925;orbit.r=214}
 if(checkMode&&k&&GEO.wing.some(w=>w[0]==k)){orbit.b=1.428;orbit.a=0;orbit.r=k==='49'||k==='81'?325:259}
 if(k==='35')orbit={x,y:y+6.6,z,r:70,b:.017,a:-162*rad}
 if(k==='90')orbit={x:0,y:18,z:0,r:154,b:.09,a:-162*rad}
 if(k==='42')orbit={x:-246,y:2.34,z:287,r:127,b:.184,a:-61*rad}
 if(k==='square')orbit={x,y:-6,z,r:183,b:.48,a:-54*rad}
 if(k==='flag')orbit={x,y:5.96,z,r:28,b:.065,a:-76*rad}
 if(k==='87')orbit={x:-40,y:14,z:545,r:184,b:.164,a:-10*rad}
 if(k==='2')orbit={x,y:y+31,z,r:146,b:.24,a:-134*rad}
 if(k==='fountain')orbit={x:-41.3,y:15.5,z:553,r:163,b:-.071,a:-10*rad}
 if(k==='atrium')orbit={x:-31,y:12,z:504,r:266,b:1.39,a:-10*rad}
 if(k==='blossom')orbit={x:304,y:10,z:555,r:104,b:.31,a:-51*rad}
 if(k==='birds')orbit={x:-466,y:-31.48,z:-226,r:6.5,b:.19,a:6*rad}
 const angles={
  '6':[-342,-6.75,421,100,.48,-137],

  '43':[-256,-7.6,459,63,.255,-68.65],
  '30':[225.46,32.63,148,55,.17,28.42],
  '31':[150,31.7,211,29,.29,28],
  '39':[-670,-30.6,-344.5,15.5,.12,-123], '111':[1041,-5,-224,97,.265,-40],insidepool:[1041,-11.38,-224,22,.116,45.9],
  '36':[1034,-1,42,124,.55,121],
  '24':[969,9,145,77,.31,28],
  '60':[631,-1,-175,81,.35,10],
  '62':[388,20,15,75,.181,155],
  mount:[188,23.2,227.7,13.5,.119,107],gardenwalk:[190.1,23.28,225.1,6.91,.061,89],
  scope:[220.4,39.69,138.28,3.4,-.034,58],
  alpaca:[-865,-25.43,104,5.1,.106,-12],
  peacock:[-626.76,-28.88,-174,4.72,.052,12],
  soccer:[-478,-27,613,175,1.03,122.4],courts:[1139,-8,-51,184,.94,43],
  east:[908,-7,-105,264,1.05,81],south:[-119,-21,984,406,1.18,4],nanCourts:[-201,-25,997,319,1.23,4]
 }
 if(angles[k]&&!(checkMode&&GEO.wing.some(v=>v[0]==k))){
 let [x,y,z,r,b,az]=angles[k];orbit={x,y,z,r,a:az*rad,b}
 }
 rainClock=k==='birds'?11100:k==='alpaca'?13000:k==='peacock'?11000:53000
 ui()
}
const root=document.body,menu=$('menu'),pet=$('mascot'),reel=$('reel')
function guide(open){
 if(open)stopMotion()
 invitation.hidden=true;$('guidePage').hidden=false
 $('about').setAttribute('aria-expanded','false')
 root.classList.toggle('open',open);menu.hidden=!open
 pet.setAttribute('aria-expanded',String(open))
 pet.setAttribute('aria-label',open?'獬豸，收起菜单':'獬豸，打开漫游菜单')
 if(open)menu.scrollTop=0
 dirty=true
}
pet.onclick=()=>guide(menu.hidden)
document.addEventListener('pointerdown',e=>{
 if(!menu.hidden&&!menu.contains(e.target)&&!pet.contains(e.target))guide(false)
},true)
// Captions share the camera itinerary, independently of video frame rate.

const invitation=$('invitation'),caption=$('sceneCaption')
let shownShot=-1,frameTicket=null
function captionAt(time){
 if(!root.classList.contains('cinema'))return
 const i=Math.max(0,Math.min(names.length-1,sceneTime(time*1000+.01).k))
 const edge=(itinerary[i+1]?.[0]??119.47)-time
 caption.style.opacity=String(Math.max(0,Math.min(1,(time-itinerary[i][0]-(i?.22:0))/.17,(edge-.12)/.16)))
 if(i===shownShot)return
 shownShot=i
 $('sceneName').textContent=names[i]

 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(let part of caption.children)part.animate([{opacity:.45,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:165})
 }
}
function onPicture(_,frame){
 if(!root.classList.contains('cinema')||reel.ended)return
 captionAt(frame.mediaTime)
 frameTicket=reel.requestVideoFrameCallback(onPicture)
}
function stopTitles(){
 if(frameTicket!==null)reel.cancelVideoFrameCallback(frameTicket)
 frameTicket=null;shownShot=-1
}
reel.addEventListener('seeked',()=>captionAt(reel.currentTime))
if(!reel.requestVideoFrameCallback)reel.addEventListener('timeupdate',()=>captionAt(reel.currentTime))
function menuPage(show){
 invitation.hidden=!show;$('guidePage').hidden=show
 $('about').setAttribute('aria-expanded',String(show))
 menu.scrollTop=0
 if(show)invitation.querySelector('a').focus({preventScroll:true})
 else $('about').focus({preventScroll:true})
}
$('about').onclick=()=>menuPage(true)
$('backToCampus').onclick=()=>menuPage(false)
function leaveFilm(){
 stopTitles();caption.hidden=true;reel.pause();reel.muted=true;root.classList.remove('cinema');dirty=true
}
$('theatre').onclick=()=>{if(root.classList.contains('cinema'))leaveFilm()}
$('play').onclick=()=>{
 guide(false);stopMotion();root.classList.add('cinema');reel.currentTime=0;reel.muted=false;reel.loop=false
 caption.hidden=false;captionAt(0)
 if(reel.requestVideoFrameCallback)frameTicket=reel.requestVideoFrameCallback(onPicture)
 reel.onended=leaveFilm
 reel.play().catch(leaveFilm)
}



$('full').onclick=()=>{go();guide(false)}
$('poi').onchange=e=>{go(e.target.value);guide(false);e.target.blur()}
$('focus').onclick=()=>{toFocus();guide(false)}
$('roam').onclick=()=>{toWalk();guide(false)}
$('tags').onclick=()=>{pinned=!pinned;ui();dirty=true}
$('weather').oninput=e=>{sky=manualDay=+e.target.value/100;dirty=true;ui()}
$('styleBtn').onclick=()=>{
 printMode.value=1-printMode.value
 $('styleBtn').classList.toggle('active',!!printMode.value)
 $('styleBtn').textContent=printMode.value?'绘本':'原色'
 $('styleBtn').setAttribute('aria-pressed',String(Boolean(printMode.value)))
 dirty=true
}
function ui(){
 document.body.classList.toggle('walking',walk)
 $('focus').classList.toggle('active',!walk)
 $('roam').classList.toggle('active',walk)
 $('tags').classList.toggle('active',pinned)
 $('poi').value=active||(!walk&&orbit.r>1780?'':'here')
 panel.hidden=!mini;$('flight').hidden=!walk
 $('help').textContent=matchMedia('(pointer:coarse)').matches?
 (walk?'左侧摇杆移动，右侧升降，拖动环视':'拖动旋转，双指缩放，双击定位'):
 (walk?'WASD 移动　Q / E 降升　Shift 加速':'拖动旋转　滚轮缩放　双击定位')
}
const touchView=matchMedia('(pointer:coarse)').matches
let budget=1,avgDelta=17,framesMeasured=0
function resizeScene(){
 let w=board.clientWidth,h=board.clientHeight
 if(!w||!h)return
 const scale=Math.min(devicePixelRatio,1.85,Math.sqrt(((touchView?1110000:2880000)*budget)/(w*h)))
 w=Math.round(w*scale);h=Math.round(h*scale)
 if(board.width!==w||board.height!==h){
  R.setSize(w,h,false)
  for(let rt of [colorRT,nrmRT,shdRT,pageRT])rt.setSize(w,h)
  post.uniforms.res.value.set(w,h);pageMat.uniforms.dims.value.set(w,h)
 }
 cam.aspect=w/h
}
let first=true,lastRender=-100
function frame(now){
 const delta=now-last;last=now
 requestAnimationFrame(frame)
 if(!first&&(root.classList.contains('intro')||root.classList.contains('cinema')||document.hidden))return
 if(delta>0&&delta<110){
   avgDelta=avgDelta*.948+.052*delta
   if(++framesMeasured===80){
    framesMeasured=0
    const prev=budget
    if(avgDelta>(touchView?35:23)) budget=Math.max(.45,budget*.78)
    else if(avgDelta<(touchView?24:18.4))budget=Math.min(1,budget+.09)
    if(prev!==budget)dirty=true
   }
 }
 if(walk)drive(Math.min(.085,delta*.001))
 if(!dirty&&now-lastRender<(touchView?28:15.5))return
 if(dirty)resizeScene()
 rainClock=active==='birds'?9100+1560*Math.sin(now*.0004):(rainClock+Math.min(150,now-lastRender))%120000
 lastRender=now
 TICK.forEach(f=>f(rainClock))
 post.uniforms.cloudTime.value=now*.001

 if(walk){
 let {x,y,z,a,b}=fly
 cam.position.set(x,y,z);cam.rotation.set(-b,a,0,'YXZ');cam.near=.105;cam.far=7200;cam.fov=cam.aspect<1?68:48
 cam.updateProjectionMatrix();cam.updateMatrixWorld()
 cine=false;artFocus=clamp((y-elevation(x,z))*2.16,45,1550);draw()
 }else{
 let {x,y,z,r,a,b}=orbit
 if(orbit.overview&&cam.aspect<.81){
   a+=1.54;b=Math.min(1.54,b+.072)
   r*=clamp(2150/(3340*cam.aspect*2*Math.tan(16.5*rad)*Math.min(2.72,1.76/cam.aspect)),.64,1.34)
  }else if(cam.aspect<.97&&active!=='scope'&&active!=='insidepool')r*=clamp(.84/cam.aspect,1,1.61)
  if(active==='insidepool'){
    const theta=a-46*rad
    b=clamp(b,-.04,1.5)
    r=Math.min(r,28/Math.abs(Math.cos(theta)),16/Math.abs(Math.sin(theta)),9/Math.max(.01,Math.sin(b)))
  }
  let xx=x+Math.sin(a)*r*Math.cos(b),zz=z+Math.cos(a)*r*Math.cos(b),yy=Math.max(y+r*Math.sin(b),(elevation(xx,zz)||0)+(fineLoc.includes(active)?.36:2.4))
  for(let [,,tag,low,high,p] of GEO.joints)if(insidePlan(p,xx,zz))yy=Math.max(yy,high+3)
  for(let [id,bx,by,bz,w,d,ang,style,n] of GEO.wing){
   let U=xx-bx,V=zz-bz
   if(Math.abs(U)+Math.abs(V)>w+d+5)continue
   if(id===111&&active==='insidepool')continue; if(Math.abs(U*Math.cos(ang)-V*Math.sin(ang))<w/2+2&&Math.abs(U*Math.sin(ang)+V*Math.cos(ang))<d/2+2)yy=Math.max(yy,by+n*(style==='sports'?5.89:style==='dorm'?3.38:4.04)+6.2)
  }
  artFocus=Math.hypot(xx-x,yy-y,zz-z);cine=false;cam.position.set(xx,yy,zz);cam.lookAt(x,y,z);cam.near=Math.max(.064,r*.016);cam.far=8000;cam.fov=active==='39'?46:active==='insidepool'?53:active==="scope"?68:active==="fountain"?35:33;
  cam.fov=Math.min(90,2*Math.atan(Math.tan(.5*cam.fov*rad)*clamp(1.76/cam.aspect,1,2.72))/rad)
  cam.updateProjectionMatrix()
  if(checkMode&&mini&&panel.classList.contains('big')&&active&&board.clientWidth>740){
   let r=board.getBoundingClientRect(),space=panel.getBoundingClientRect().right-r.left
   cam.projectionMatrix.elements[8]=-T.MathUtils.clamp(space/r.width,0,.58)
   cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
  }
  cam.updateMatrixWorld();draw()
  }

 if(dirty){updatePins();mapPaint()}
 dirty=false
 if(first){first=false;window.campusReady()}
}
go();requestAnimationFrame(frame)
})
