let artFocus=160,cine=true;const printMode={value:1};const sunup={value:0};// tree groups are regional design estimates, not an inventory
const crown={
 camphor:['255945','39744c','538d55','39724c'],
 cedar:['275550','2c6957','377963','29574a'],
 maple:['df8b38','e6b757','bd6735','dd9f3e'],
 cherry:['ea8caa','ffc1c5','ffcede','e870a5'],
 pear:['f8f3df','e8e8bc','f7eee8','c2d899'],
 ginkgo:['d3ac34','f7c849','ffdb61','b6ae43'],
 jacaranda:['775dbe','8b77d7','c6a3ff','7563af'],
 willow:['7caa46','699448','a5ba57','83ab4e'],
 hackberry:['548046','70a154','9db85d','629056']
}
function plant(x,y,z,h,k,detail=false){
 const pal=crown[k],broad=['pear','cherry','jacaranda'].includes(k),r=(broad?.45:.32)*h
 box(x,y+.24*h,z,.046*h,.61*h,.045*h,'50352d')
 if(k==='cedar'){
  for(let j=0;j<4;j++)obj(coneG,x,y+(.38+.16*j)*h,z,(.68-j*.107)*h,h*.47,(.64-j*.1)*h,pal[j],0,rnd()*2)
  return
 }
 if(k==='ginkgo'){obj(coneG,x,y+h*.63,z,h*.61,h*.75,h*.61,pal[0],PI);obj(leaf,x,y+.86*h,z,h*.65,h*.45,h*.68,pal[2]);return}
 let n=detail?8:broad?5:3
 for(let j=0;j<n;j++){
 let a=j*2.4+x,t=j/n,dx=r*.65*Math.cos(a),dz=r*.65*Math.sin(a),u=(.53+t*.38)*h
 if(detail&&j%2===0)line(x,y+h*.28,z,x+dx,y+u,z+dz,.17,'574033')
 obj(leaf,x+dx,y+u,z+dz,r*1.42,h*(broad?.325:.445),r*1.35,pick(pal),rnd()*.68,rnd(),rnd()*.57)
 if(k==='willow')obj(leaf,x+dx*1.6,y+u-h*.24,z+dz*1.6,.17*h,h*.58,.13*h,pick(pal),.06,rnd(),.14)
 if(detail&&broad)for(let m=0;m<4;m++)obj(leaf,x+dx+(rnd()-.5)*r,y+u+h*.12,z+dz+(rnd()-.5)*r,r*.51,r*.43,r*.52,pick(pal),rnd(),rnd())
 }
}
function tree(x,y,z,h){plant(x,y,z,h,pick(['camphor','camphor','hackberry','cedar']),true)}
function botanicalZone(x,z,h){let kindOverride=false
 if(z< -420&&Math.abs(x+141)<99)return; if(z<-268&&Math.abs(-.95106*x+.30902*z)<64)kindOverride=true; if(Math.abs(x+280)<40&&Math.abs(z-291)<48)return
 if(Math.abs(x+110)<60&&Math.abs(z-135)<44)return
 if(Math.abs(x+33)<86&&z>426&&z<564||Math.abs(x+62)<46&&z>582&&z<711)return
 let y=elevation(x,z)-.16,kind=pick(['camphor','cedar','hackberry','camphor','hackberry'])
 if(x< -370&&x> -715&&z< -105)kind=pick(['maple','willow','cherry','willow','camphor','maple'])
 else if(x<0&&x> -374&&z< -191)kind=pick(['ginkgo','cherry','cherry','cedar','ginkgo'])
 else if(x>100&&x<456&&z>384&&z<665)kind=pick(['cherry','pear','cherry','camphor','jacaranda'])
 else if(x< -170&&z>538)kind=pick(['pear','camphor','cedar','cherry','jacaranda'])
 else if(x> -380&&x< -180&&z>-175&&z<95)kind=pick(['pear','pear','camphor'])
 else if(x< -225&&z<440&&z>218)kind=pick(['jacaranda','camphor','hackberry'])
 if(kindOverride)kind=pick(['camphor','camphor','hackberry','cedar']);let selected=kind==='cherry'||kind==='jacaranda'||kind==='pear'
 plant(x,y,z,h*(selected?.86:1),kind,selected&&rnd()<.16)
}

// 雨夜云大 | metres, +X east, +Z south. Local facade normal +Z.
const T=THREE, ASPECT=2, LOOP=60000, sc=+(new URLSearchParams(location.search).get('scale')||(matchMedia('(pointer:coarse)').matches ? Math.min(.65,Math.max(.4,Math.max(innerWidth,innerHeight)/1550)):Math.min(1,Math.max(.54,innerWidth/1750)))),
PW=Math.round(2160*sc), PH=PW/2, scene=new T.Scene(), R=new T.WebGLRenderer({canvas:document.querySelector('canvas'),preserveDrawingBuffer:true});
R.setSize(PW,PH,false); R.shadowMap.enabled=true; R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
const PI=Math.PI,rad=PI/180, V=T.Vector3, TICK=[], NOINK=[],GLOW=[];
let seed=19230420;function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
const pick=a=>a[Math.floor(rnd()*a.length)];
const sun=new T.DirectionalLight(0xffffff,1),amb=new T.AmbientLight(0xffffff,1);
sun.position.set(-1100,2130,1260);sun.target.position.set(230,0,300);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-1570,right:1570,top:1250,bottom:-1250,near:1,far:5200});sun.shadow.mapSize.set(sc<.7?2048:4096,sc<.7?2048:4096);sun.shadow.normalBias=.39;
scene.add(sun,sun.target,amb)
let root=new T.Matrix4(),pool=new Map(),dummy=new T.Object3D()
function local(x,y,z,ry,fn){const save=root;root=save.clone().multiply(new T.Matrix4().makeRotationY(ry).setPosition(x,y,z));fn();root=save}
const cub=new T.BoxGeometry(),cylG=new T.CylinderGeometry(.5,.5,1,16),ball=new T.SphereGeometry(.5,10,7),leaf=new T.DodecahedronGeometry(.5,0),coneG=new T.ConeGeometry(.5,1,10)
const mat=new T.MeshBasicMaterial({side:T.DoubleSide})
mat.onBeforeCompile=s=>{s.uniforms.lightDay=sunup;s.vertexShader='varying vec3 wn,wp;\n'+s.vertexShader.replace('#include <project_vertex>',`wn=normalize(mat3(modelMatrix*instanceMatrix)*normal);wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>`);s.fragmentShader='uniform float lightDay; varying vec3 wn,wp;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`vec3 n=normalize(wn);vec3 baseCol=outgoingLight;float l=dot(n,normalize(vec3(-.5,.9,-.3))); if(baseCol.g>baseCol.r*1.12&&baseCol.g>baseCol.b*1.04)outgoingLight*=vec3(.24,.29,.48);
 if(max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b))<.85){
 outgoingLight*=mix(vec3(.58,.63,.82),vec3(1.05,1.05,1.15),smoothstep(-.15,.12,l));
 if(abs(n.y)<.2 && outgoingLight.r>outgoingLight.b*1.25){
 float u=fract(wp.y/4.4);outgoingLight*=.68+.46*u; }
 } 
vec3 d=baseCol;
 float mx=max(max(d.r,d.g),d.b);
 if(mx>1.01&&mx<1.26){d=vec3(.094,.21,.27);}else if(mx>1.01){d=d.b>d.r?vec3(.085,.31,.51):vec3(.86,.77,.58);}
 else if(d.r>.922 && d.g<.74 && d.b<.32 && abs(n.y)<.3){d=vec3(.075,.19,.28);}
 else if(d.r>d.b*1.4 && d.r>.26)d=mix(d,vec3(.82,.51,.34),.095);
 if(d.r>.785&&d.g>.38&&d.b<.31&&d.b>.148)d=vec3(.97,.846,.69); if(d.g>d.r*1.28&&d.g>d.b*.84&&mx<.21)d=d*vec3(2.1,2.4,1.08)+vec3(.027,.05,.02);
 if(d.r>.12&&d.r<.21&&d.g<.06&&d.b<.12&&n.y>.6)d=vec3(.72,.275,.154);
 if(d.b>d.r*1.45&&d.b<.16&&d.r>.027&&n.y>.9)d=vec3(.59,.585,.535);
 d*=mix(vec3(.57,.66,.82),vec3(1.12,1.05,.92),smoothstep(-.18,.43,dot(n,normalize(vec3(-.58,.94,.5)))));
 outgoingLight=mix(outgoingLight,d,lightDay);
 if(abs(n.y)<.05&&baseCol.r>baseCol.b*1.6&&baseCol.r<.67&&baseCol.r>.15){
 vec2 block=vec2(dot(wp.xz,vec2(n.z,-n.x)),wp.y)/vec2(.49,.225);
 block.x+=.5*mod(floor(block.y),2.);
 float gap=1.-smoothstep(.015,.086,min(fract(block.x),fract(block.y)));
 outgoingLight*=1.+.16*gap*(1.-smoothstep(.05,.75,length(fwidth(block))));
 }
 
 if(baseCol.r>7.5){
  vec3 ray=reflect(normalize(wp-cameraPosition),n);
  float hrz=smoothstep(-.18,.26,ray.y+.048*sin(ray.x*8.)+.06*sin(ray.z*13.));
  float sheen=pow(max(0.,dot(ray,normalize(vec3(.32,.52,.8)))),9.);
  float side=.63+.31*abs(n.z);
  vec3 reflected=mix(vec3(.032,.058,.075),vec3(.126,.224,.31),hrz)*side+vec3(.08,.14,.17)*sheen;
  reflected+=.018*sin(wp.y*1.44+wp.z*.25+wp.x*.13);
  vec3 darkGlass=mix(vec3(.009,.026,.064),vec3(.028,.1,.18),hrz);
  vec3 glow=vec3(.99,.45,.13)*(.76+.15*smoothstep(-.7,.7,sin(wp.y*1.39)));
  outgoingLight=mix(baseCol.r>8.5?glow:darkGlass,reflected,lightDay);
 }
 #include <opaque_fragment>
 if(baseCol.r>7.5)gl_FragColor.a=.35;
 `)}
const foliageMat=new T.MeshBasicMaterial({side:T.DoubleSide})
foliageMat.onBeforeCompile=prog=>{mat.onBeforeCompile(prog);prog.fragmentShader=prog.fragmentShader.replace('if(baseCol.r>7.5)gl_FragColor.a=.35;', 'gl_FragColor.a=.73;')}
foliageMat.customProgramCacheKey=()=>'canopy'
function obj(g,x,y,z,w,h,d,c,rx=0,ry=0,rz=0){
 dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(w,h,d);dummy.updateMatrix()
 let m=root.clone().multiply(dummy.matrix),a=m.elements,key=g.id+'_'+Math.floor(a[12]/90)+'_'+Math.floor(a[14]/90)
 if(!pool.has(key))pool.set(key,{g,items:[]})
 let [col,int]=String(c).split('*');pool.get(key).items.push([m,new T.Color('#'+col).multiplyScalar(+int||1)])}
function box(...a){obj(cub,...a)}function cyl(x,y,z,d,h,c){obj(cylG,x,y,z,d,h,d,c)}
function line(x,y,z,X,Y,Z,r,c){let a=new V(X-x,Y-y,Z-z),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),a.clone().normalize()));box((x+X)/2,(y+Y)/2,(z+Z)/2,r,a.length(),r,c,e.x,e.y,e.z)}
const prism=new T.BoxGeometry(),alloy=new T.BoxGeometry()
function glazeMaterial(code){
 const m=new T.MeshBasicMaterial({side:T.DoubleSide})
 m.onBeforeCompile=p=>{mat.onBeforeCompile(p);p.fragmentShader=p.fragmentShader.replace('if(baseCol.r>7.5)gl_FragColor.a=.35;', 'gl_FragColor.a='+code+';')}
 m.customProgramCacheKey=()=>String(code)
 return m
}
const glazing=glazeMaterial(.85),aluminum=glazeMaterial(.96)
function finish(){for(const {items,g} of pool.values()){let a=new T.InstancedMesh(g,g===prism?glazing:g===alloy?aluminum:g===leaf||g===coneG?foliageMat:mat,items.length);items.forEach(([m,c],i)=>{a.setMatrixAt(i,m);a.setColorAt(i,c)});a.castShadow=a.receiveShadow=true;scene.add(a)}pool.clear()}
const gold='ffbb55*2.4',light='ffdf99*2.4',cream='f2dcc0',stone='b69b8c',brick='af593e',roof='af5844',slate='394760',dark='172337',aqua='58e6ff*1.5',white='ffecc2*3',blue='238aff*3',glass='23577b';
function type(text,x,y,z,w,h,col,back){
 const cv=document.createElement('canvas');cv.width=2048;cv.height=Math.round(2048*h/w);const ctx=cv.getContext('2d')
 if(back){ctx.fillStyle=back;ctx.fillRect(0,0,2048,cv.height)}
 ctx.fillStyle=col;ctx.font='bold '+cv.height*.96+'px KaiTi, STKaiti, serif';ctx.textAlign='center';ctx.textBaseline='middle'
 ;[...text].forEach((c,i)=>ctx.fillText(c,2048*(i+.5)/text.length,cv.height*.54))
 let map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 let a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));a.position.set(x,y,z);a.applyMatrix4(root);scene.add(a);NOINK.push(a)
}
function trim(w,d,y,z=0){for(let [dy,h,b,c] of [[0,.28,.65,cream],[.32,.35,1.1,stone],[.58,.14,1.35,gold],[.8,.28,1.6,cream]])box(0,y+dy,z,w+b,h,d+b,c)}
function hip(w,d,y,h,z=0){
 let p=Math.min(w,d)*.34
 let g=new T.BufferGeometry(),A=[-w/2,0,d/2],B=[w/2,0,d/2],C=[w/2,0,-d/2],D=[-w/2,0,-d/2],E=[-w/2+p,h,d/2-p],F=[w/2-p,h,d/2-p],G=[w/2-p,h,-d/2+p],H=[-w/2+p,h,-d/2+p]
 g.setAttribute('position',new T.Float32BufferAttribute([A,B,F,F,E,A,B,C,G,G,F,B,C,D,H,H,G,C,D,A,E,E,H,D,E,F,G,G,H,E].flat(),3));g.computeVertexNormals();obj(g,0,y,z,1,1,1,roof)
 for(let [a,b] of [[A,E],[B,F],[C,G],[D,H],[E,F],[G,H]])line(a[0],a[1]+y,a[2]+z,b[0],b[1]+y,b[2]+z,.19,'e68e54')
}
function pillar(x,z,b,h,r){
 cyl(x,b+h/2,z,r,h,cream)
 for(let [v,s,k,c] of [[.24,1.55,.48,stone],[.63,1.35,.32,cream],[.88,1.2,.18,gold],[h-1,1.2,.19,cream],[h-.68,1.43,.42,cream],[h-.25,1.65,.44,stone]])cyl(x,b+v,z,r*s,k,c)
 box(x,b+h*.5,z+r*.49,.11,h-2,.04,'ffd287')
}
function pane(amount){return rnd()<amount?'ff0000*9':'ff0000*8'}
function win(x,y,z,w,h,lit=.52,frame=true){
 let c=pane(lit)
 if(frame)box(x,y,z,w+.42,h+.4,.24,cream)
 box(x,y,z+.16,w+.17,h+.17,.18,dark);box(x,y,z+.265,w,h,.06,c)
 box(x,y,z+.32,.092,h,.08,dark);box(x,y+h*.2,z+.33,w,.096,.08,dark)
 if(frame)box(x,y-h*.5-.12,z+.21,w+.58,.17,.49,cream)
}
function block(w,d,h,n,lib=false,cap=true){
 box(0,h/2,0,w,h,d,brick);box(0,1.85,0,w+.16,3.7,d+.16,lib?'824434':stone)
 for(let a=0;a<4;a++)local(0,0,0,a*PI/2,()=>{
 let L=a%2?d:w,Z=(a%2?w:d)/2,N=a%2?Math.round(d/3.9):n,dx=L/N
 for(let j=0;j<N;j++){let x=dx*(j+.5)-L/2
 for(let i=0;i<5;i++){let y=2.05+i*(h-4.2)/4;win(x,y,Z,Math.min(dx*.48,1.7),i===0?2.12:i===4?2.35:3.02,a?.36:.62,!lib)
 if(i===4&&!lib){obj(ball,x,y+1.1,Z+.08,2,1.7,.3,cream);obj(ball,x,y+1.1,Z+.19,1.56,1.32,.29,dark)}}
 if(j%2===0||lib)box(x-dx/2+.12,h*.49,Z+.2,.36,h-.2,.35,lib?'e99658':'d98350')
 if(!lib)box(x-dx/2,h-2.2,Z+.4,.54,4,.52,cream)
 }
 for(let x of [-L/2+.25,L/2-.25]){box(x,h*.5,Z+.2,.67,h,.48,cream);box(x,h*.49,Z+.46,.14,h-.9,.06,gold)}
 })
 for(let v of [3.9,h-4.4]){box(0,v,0,w+.8,.32,d+.8,cream);box(0,v+.23,0,w+.85,.1,d+.85,gold)}
 trim(w,d,h);if(!cap)box(0,h+1,0,w,.14,d,slate);if(cap)hip(w+1.6,d+1.6,h+.95,3.35)
}
function stairs(w,z,b,h,n,depth){
 for(let i=0;i<n;i++){let a=h*(n-i)/n;box(0,b+a/2,z+depth*(i+.5)/n,w,a,depth/n+.003,i%2?'9b9998':'aaa39f')}
 for(let s of [-1,1]){let x=s*(w/2+.25);line(x,b+h+.55,z,x,b+.55,z+depth,.69,cream);line(x,b+h+.96,z,x,b+.96,z+depth,.11,gold)
 for(let i=0;i<=4;i++){box(x,b+h*(1-i/4)+.6,z+depth*i/4,1,1.24,1,'bb9172');box(x,b+h*(1-i/4)+1.25,z+depth*i/4,1.16,.14,1.16,light)}}
}
function pediment(w,y,z,h){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-w/2,0,0,w/2,0,0,0,h,0],3));g.computeVertexNormals();obj(g,0,y,z,1,1,1,'c68c64')
 for(let s of [1,-1]){line(0,y+h,z,s*w/2,y,z,.66,cream);line(0,y+h+.42,z,s*w/2,y+.42,z,.14,light);line(0,y+h-1,z+.1,s*(w/2-2),y-.2,z+.1,.24,stone)}
 box(0,y-.5,z,w+1,1.1,.86,cream);box(0,y-.97,z+.48,w+1,.17,.13,gold)
}
const M=(fn)=>local(0,0,0,-162*rad,fn), L=(fn)=>local(-33,0,506,-10*rad,fn)
M(()=>{
 box(0,4,0,141,8,126,'4a4861')
 local(0,8,0,0,()=>{
 for(let sign of [-1,1])local(28.25*sign,0,0,0,()=>block(30.43,19.6,22,8))
 for(let s of [-1,1]){local(s*53,0,0,0,()=>block(19,31,22.1,5))
 for(let i=-1.5;i<=1.5;i++)pillar(53*s+i*3.86,17.7,3.9,18.5,1.26)
 box(53*s,2,17,18,4,5,stone);box(53*s,22.1,17.5,19.5,1.3,4.9,cream);box(53*s,22.86,17.5,20,.16,5,gold)
 local(29*s,0,21,0,()=>{let dx=15*s;line(-dx,4,0,dx,.2,0,1,stone);line(-dx,5,3,dx,1.2,3,.58,cream);line(-dx,5.4,3,dx,1.6,3,.12,gold)
 for(let i=0;i<30;i++)box(-dx+s*(i+.5),(30-i)*.067,0,1,(30-i)*.134,6.2,'696477')})
 }
 local(0,0,1,0,()=>block(26,29,22.3,6))
 for(let j=-2;j<=2;j++){
 let x=j*4.67
 for(let k=0;k<2;k++){box(x,11+k*4.4,16.41,2.4,3.45,.2,cream);win(x,11+k*4.4,16.6,2.05,3.22,.6,false)}
 box(x,18,16.57,3,.2,.19,cream)
}
 box(0,2,19,27,4,9,stone);box(0,5.9,16.1,22,4.2,.52,dark)
 for(let i=-2.5;i<=2.5;i++){pillar(i*4.67,21.7,4,18.6,1.5);box(i*4.67,13.25,16.3,1.2,18.5,.5,cream)}
 for(let i=-2;i<=2;i++){obj(ball,i*4.67,19.55,16.05,3.24,3,.66,cream);obj(ball,i*4.67,19.55,16.3,2.56,2.48,.56,'733728');win(i*4.67,6,16.4,2.9,3.94,.46,false)}
 box(0,22.56,19.85,27.9,1.4,8.65,cream);pediment(28,23.79,24.23,5.1)
 for(let j=-2;j<=2;j++){box(j*4.67,8.58,16.7,2.7,.12,.18,light);box(j*4.67,7.54,16.79,2.7,.12,.08,cream)}
 stairs(26,23.52,0,4,23,12)
 })
 for(let s of [-1,1])local(47*s,0,0,0,()=>stairs(31,63,0,8,44,24))
 box(0,4,64,62,8,2,'bdb2a7');box(0,8,64,62,.38,2.5,cream);box(0,7.64,65.08,62,.12,.24,gold)
 type('会泽百家 至公天下',0,4.3,65.06,45,3.62,'#2c1c2c')
 box(0,.6,68,58,1.2,5,'194243')
})

// Dome plus perimeter ring: four corner reading halls, two north pavilions,
// glazed circulation galleries, central core, daylight courts.
L(()=>{
 box(0,1.7,-9.5,160,4.45,123,'9e8e7f')
 local(0,4,0,0,()=>{
 for(let s of [-1,1]){
 local(52*s,0,-34,0,()=>block(33,28,21.4,9,true))
 local(31*s,0,-58,0,()=>block(29,16,19.6,8,true))
 local(59*s,0,25.15,0,()=>block(33,29.5,21.4,9,true))
 local(49*s,0,46,0,()=>{
 box(0,8.92,0,43.89,17.84,11.88,'b36343')
 for(let q of [-1,1])local(0,0,0,q<0?PI:0,()=>{
 for(let j=-7;j<=7;j++){
 let x=j*2.84
 box(x,8.1,6,1.81,15.52,.29,'a66c4d')
 for(let k=0;k<4;k++)win(x,2.45+3.82*k,6.13,1.36,2.62,.32,false)
 box(x+1.42,8.25,6.18,1.06,16.5,.41,'da9e68')
 }
 box(0,16.6,6,44,.34,.83,cream)
 })
 trim(44,11.9,17.64);box(0,18.61,0,43.92,.22,11.81,slate)
 })
 local(s*35.55,0,36.6,0,()=>{
 box(0,10.38,0,13.37,20.76,5.88,'364953')
 for(let j=-3;j<=3;j++)win(j*1.85,19.63,2.97,1.68,2.21,.42,false)
 box(0,21.13,0,13.61,.46,6.47,'bab7b3')
 })
 local(s*23.26,0,42.62,0,()=>{
 box(0,8.9,0,7.4,17.8,18.72,'b96846')
 for(let j=-1;j<=1;j++)for(let k=0;k<2;k++)box(j*.9,12.5+k*.99,9.41,.44,.45,.2,'643927')
 })
 // Recessed galleries on the outer edge
 local(59*s,0,-4.8,0,()=>block(12,29.9,15.6,3,true,false))
 local(27*s,0,-41.5,0,()=>block(8,16.8,14.3,2,true,false))
 local(35.7*s,0,24.55,0,()=>block(12.5,17.92,16.4,4,true,false))
 for(let i=0;i<5;i++){let z=-21+i*6.2;tree(s*(39+Math.cos(i)*2),0,z,6+i%3);box(42*s,.16,z,15,.55,6,'577849')}
 local(76*s,0,47,0,()=>{
 box(0,13.8,0,10,27.6,12,'b95d38')
 for(let i=0;i<4;i++)local(0,0,0,i*PI/2,()=>{
 let z=i%2?5:6;box(0,10.6,z,5,21,.45,cream)
 for(let j=0;j<5;j++)win(0,j*4.1+2.18,z+.24,2.26,3.2,.38,false)
 obj(ball,0,25,z,5.3,5.2,.8,cream);obj(ball,0,25,z+.32,3.8,3.8,.85,dark)
 win(0,24.28,z+.45,3.28,2.83,.8)
 for(let x of [-4.7,4.7])box(x,14,z,.24,27,.28,gold)
 });trim(10,12,21.2);trim(10,12,27);box(0,28.08,0,9.8,.25,12,slate)
 })
 }
 // rear link and green courts
 for(let j=-4;j<=4;j++){box(j*3.45,8,-60,3.44,16,12,pane(.65));box(j*3.45,8,-53.85,.2,16,.31,cream);box(j*3.45,16,-60,.18,.35,12,stone)}
 for(let j=-3;j<=3;j++)tree(5.7*j,0,-44,6+(j%2))
 box(0,12.6,0,57.5,25.2,66,'234461');trim(57.5,66,25.2);box(0,26.25,0,57.6,.2,66,'c7b598')
 for(let i of [-1,1])for(let j=-2;j<=2;j++){box(i*25,26.6,j*11,2.5,.6,4.7,'8b837a');box(i*25,27,j*11,1.7,.16,3.2,'596668')}
 for(let a=0;a<4;a++)local(0,0,0,a*PI/2,()=>{
 let z=a%2?28.76:33,n=a%2?16:14,w=a%2?66:57.5,u=w/n
 for(let j=0;j<=n;j++){let x=j*u-w/2
 box(x,15.8,z+.49,.8,18.6,.99,cream);box(x,24.15,z+1.02,1,.42,.22,gold)
 if(j<n){
 box(x+u*.5,15.94,z+.12,u-.43,18.1,.15,pane(.52))
 box(x+u*.5,15.94,z+.29,.12,18.1,.12,'193444')
 for(let k=0;k<5;k++){
 box(x+u*.5,7.2+k*3.62,z+.28,u-.47,.26,.15,'183142')
 box(x+u*.5,8.08+k*3.62,z+.28,u-.47,.073,.15,'305064')
 }}
 }
 })
 box(0,5,37,39,10,9,'273951')
 for(let i=-6;i<=6;i++)win(i*2.8,4.2,41.51,2.62,7.83,.66,false)
 for(let i=-4;i<=4;i++)pillar(i*5,49,0,9,1.14)
 box(0,9.42,46,46,1.35,11.7,'d4ae87');box(0,10.23,46,46.4,.25,12,cream);box(0,8.7,46,46,.12,11,light)
 box(0,10.44,46,45,.17,11.4,'997f6d');box(0,10.38,52,46.6,.14,.18,light)
 box(-11,1.95,49.96,7,3.88,.28,'1a5570');for(let n=0;n<3;n++)box(-11,2.53-n*.48,50.12,5.12-n*.63,.094,.063,'5982a4')
 
 local(0,-1.55,0,0,()=>{

 cyl(0,28.9,0,19,2.5,glass)
 obj(new T.SphereGeometry(1,48,24,0,2*PI,0,PI/2),0,30,0,9.4,8.45,9.4,'396898')
 for(let j=0;j<=6;j++){let a=j*PI/14,r=9.42*Math.cos(a),y=30+8.45*Math.sin(a)
 obj(new T.TorusGeometry(r,.083,6,64),0,y,0,1,1,1,blue,PI/2)
 for(let k=0;k<40;k++){let b=k*PI/20;obj(ball,r*Math.sin(b),y,r*Math.cos(b),.26,.29,.26,aqua)}
 }
 for(let j=0;j<32;j++)local(0,30,0,j*PI/16,()=>{for(let k=0;k<9;k++){let a=k*PI/18,b=a+PI/18;line(0,8.5*Math.sin(a),9.5*Math.cos(a),0,8.5*Math.sin(b),9.5*Math.cos(b),.126,'77bdfa')}})
 })
 })
 stairs(26,52,0,4,22,11)
 for(let s of [-1,1]){local(s*26,0,0,0,()=>stairs(10,52,0,4,22,11))
 box(s*17,.75,57,7,1.5,9,'285046')
 local(s*83,0,102,0,()=>{
 box(0,4.4,0,19,8.8,16,'b45e36')
 for(let i=0;i<4;i++)local(0,0,0,i*PI/2,()=>{
 let z=i%2?9.56:8.04,dx=i%2?3.18:3.79
 for(let j=-2;j<=2;j++){
 win(j*dx,2.21,z,dx-.34,3.87,.32,false)
 win(j*dx,6.6,z,dx-.34,3.51,.36,false)
 pillar(j*dx,z+1.51,0,4.16,.57)
 box(j*dx,6.55,z+1.46,.39,4.37,.55,cream)
 }
 })
 for(let h of [4.06,8.61]){box(0,h,0,23.7,.44,20.64,cream);box(0,h+.27,0,23.94,.25,20.97,'b95d37')}
 box(0,9.06,0,22.75,.31,19.6,'817b6e')
 })
 }
 for(let i=-5;i<=5;i++){box(i*2.23,.36,119,2.16,.72,14,'d18d28');for(let j=0;j<38;j++)obj(leaf,i*2.23+(rnd()-.5)*2.1,.74,113+rnd()*12,.81,.6,.91,pick(['ffc845','ffc861','ce7639']))}
 for(let i=-2;i<=2;i++){
 box(i*4.46,.85,119,3.29,.76,11.88,'532a40')
 obj(ball,i*4.46,1.39,118,3.37,1.49,4.78,'672336')
 }
})
function pond(x,z,w,d){
 box(x,.08,z,w,.13,d,'26869f')
 for(let s of [-1,1]){box(x+w*.5*s,.23,z,.54,.44,d+.6,stone);box(x,.23,z+d*.5*s,w,.44,.54,stone)}
 cyl(x,.35,z,5,.64,'998079');cyl(x,.69,z,4.5,.07,'246794')
 for(let i=0;i<26;i++){let q=i*PI/13;cyl(x+2.4*Math.cos(q),.7,z+2.4*Math.sin(q),.16,.1,aqua)}
}
const fixtureXZ=[];function lamp(x,y,z,h=5.4){let pos=new V(x,y,z).applyMatrix4(root);fixtureXZ.push([pos.x,pos.z])
 cyl(x,y+h/2,z,.14,h,'202336');cyl(x,y+.5,z,.36,1,'393245');cyl(x,y+h-.4,z,.42,.25,cream)
 obj(ball,x,y+h,z,.74,1,.74,white);cyl(x,y+h+.44,z,.81,.14,dark);obj(coneG,x,y+h+.68,z,.85,.4,.85,dark)
 cyl(x,y+.94,z,.39,.11,gold)
}
function student(x,y,z,c,rot=0){
 let before=pool;pool=new Map();let start=scene.children.length
 local(x,y,z,rot,()=>{
 for(let s of [-1,1]){line(.1*s,.84,0,.16*s,.09,s*.19,.15,dark);box(.16*s,.081,s*.19,.17,.16,.33,'afa4a0')}
 box(0,1.14,0,.47,.69,.33,'424157');obj(ball,0,1.63,0,.34,.46,.35,'271821');box(0,1.16,.2,.38,.5,.23,'834537')
 if(z<53)cyl(.23,1.64,-.1,.034,1.09,cream);obj(coneG,.23,2.025,-.1,1.68,.47,1.68,c)
 })
 finish();pool=before;let actors=scene.children.slice(start); for(let a of actors)if(a.geometry===coneG)a.userData.umbrella=true
 let axis=new V(Math.sin(rot),0,Math.cos(rot)).transformDirection(root)
 TICK.push(ms=>{let t=ms*.001,phase=t*4.7+x
 for(let a of actors){if(a.userData.umbrella){let m=T.MathUtils.smoothstep(ms,7600,9500);let k=new T.Matrix4();a.getMatrixAt(0,k);if(!a.userData.source)a.userData.source=k.clone();k.copy(a.userData.source).scale(new V(1-.98*m,1-.98*m,1-.98*m));a.setMatrixAt(0,k);a.instanceMatrix.needsUpdate=true}a.position.copy(axis).multiplyScalar((t-(z>50?28:6))*.38);a.position.y=.037*Math.abs(Math.cos(phase))}
 })
}
M(()=>{
 pond(0,87,25,9)
 for(let s of [-1,1]){
 for(let j=0;j<4;j++){let z=113+j*13;lamp(21*s,0,z);tree(31*s,0,z,7+rnd()*4);tree(46*s,0,z+5,11)}
 for(let i=0;i<10;i++){tree(72*s,0,22+i*10,14);tree(80*s,0,26+i*11,16)}
 for(let i=0;i<4;i++){lamp(s*20,8,32+i*9);lamp(s*32,0,77+i*10)}
 for(let i=0;i<6;i++){box(s*(24+i*5),8.43,42,4.88,.84,7,'285454');obj(leaf,s*(24+i*5),9.3,42,4,1.8,4,'48704c')}
 }
 for(let i=0;i<13;i++)student((rnd()-.5)*36,8,38+rnd()*20,pick(['dc343a','0d385f','f3b82c','2a4662']),rnd()*4)
 student(-5,0,115,'fa3b3b');student(-3.8,0,116,'e5ae5b')
})
L(()=>{
 for(let s of [-1,1]){
 for(let j=0;j<7;j++){let z=73+j*9;tree(s*43,0,z,5.4+rnd()*1.7);tree(s*56,0,z,6.3);lamp(s*37,0,z)}
 for(let j=0;j<4;j++){let z=83+j*9;tree(s*17,.13,z,5.7);box(s*17,.14,z,4.3,.31,5.2,'678849')}
 for(let j=0;j<7;j++){tree(s*63,0,56+j*5,11);lamp(s*(17+j*7),0,69)}
 for(let j=0;j<8;j++)student(s*(6+rnd()*13),0,65+rnd()*14,pick(['172539','528d95','81365c','efa041']),rnd()*3)
 }
 student(-4,0,72,'ef3140');student(-2.6,0,72.5,'355592')
})
// Coordinates are local metres relative to Mingyuan, +Z south
// Jingxing Square · three terraces, inset lip, scalloped corners & circular nozzles
// Black swans · Ze Lake. Animated wake follows the birds in world space
function swan(x,z,k){
 let start=scene.children.length,before=pool;pool=new Map()
 const charcoal='202432'
 obj(new T.SphereGeometry(.5,22,12),0,.105,0,1.04,.53,.55,charcoal)
 obj(ball,-.35,.19,0,.67,.32,.43,'20202b',0,0,-.24)
 for(let s of [1,-1])for(let i=0;i<6;i++)obj(leaf,-.37+i*.07,.315,.149*s,.38,.134,.195,i===0?'ccd6da':i%2?'30303f':'282936',0,.14*s,-.46+.056*i)
 let path=new T.CatmullRomCurve3([[.25,.21],[.39,.32],[.46,.48],[.46,.64],[.38,.84],[.414,.984],[.532,1.03]].map(([x,y])=>new V(x,y,0)))
 obj(new T.TubeGeometry(path,28,.066,9),0,0,0,1,1,1,charcoal)
 obj(ball,.55,1.027,0,.249,.2,.173,'181d2c')
 obj(ball,.734,.989,0,.236,.072,.092,'dc4835',0,0,-.18);obj(ball,.809,.975,0,.053,.061,.087,'ffebe4',0,0,-.18);obj(ball,.837,.969,0,.042,.047,.062,'ad392a',0,0,-.18)
 for(let s of [-1,1]){
  obj(ball,.587,1.06,s*.081,.037,.036,.025,'bd4330')
  obj(ball,.589,1.06,s*.088,.027,.028,.021,'110e1c')
  obj(ball,.593,1.065,s*.098,.009,.009,.008,'fffdeb')
  obj(ball,.718,1.009,s*.031,.031,.009,.008,'75332c',0,0,-.18)
 }
 finish();pool=before;let actors=scene.children.slice(start)
 TICK.push(ms=>{let t=ms*.001-11.2; for(let a of actors){a.position.set(x+.42*t,-31.82+.014*Math.cos(t*3+k),z+.08*Math.sin(t*1.6+k));a.rotation.y=.12*Math.sin(t*1.4+k)+k*.16}})
}
swan(-466,-226,0);swan(-467.3,-226.87,1);swan(-463.6,-228.2,2)


let spraySources=[]
function fountain(){
 const granite='aaa99f',coping='e4d7bf',water='37b6c7'
 const p=[[0,150]]
 function arc(x,z,r,a,d){for(let j=1;j<=13;j++){let b=(a+d*j/13)*rad;p.push([x+r*Math.cos(b),z+r*Math.sin(b)])}}
 arc(0,145,5,90,-90)
 p.push([10,145],[10,144],[11,144],[11,142],[30,142],[30,149],[28,149]);arc(24,149,4,0,90)
 p.push([24,155],[25.1,155],[25.1,168],[27,168],[27,181],[25,181]);arc(21,181,4,0,90)
 p.push([21,188],[4,188],[4,189])
 arc(0,189,4,0,90)
 let q=p.concat(p.slice(1,-1).reverse().map(([x,z])=>[-x,z]));q.push(q[0])
 const shape=new T.Shape(q.map(([x,z])=>new T.Vector2(x,-z)))
 obj(new T.ShapeGeometry(shape).rotateX(-PI/2),0,.19,0,1,1,1,water)
 function lip(points,h){
 for(let i=1;i<points.length;i++){
 let [x,z]=points[i-1],[x1,z1]=points[i],w=Math.hypot(x-x1,z-z1)
 local((x+x1)/2,0,(z+z1)/2,Math.atan2(z-z1,x1-x),()=>{
 box(0,h*.5,0,w+.12,h,.57,granite);box(0,h+.055,0,w+.16,.11,.72,coping);box(0,.061,0,w+.13,.12,.74,'7c7e7b')
 })
 }}
 lip(q,.37)
 for(let s of [-1,1]){
 lip([[24*s,155],[11*s,155],[11*s,157],[10*s,157],[10*s,160],[2*s,160]],.34)
 lip([[25*s,168],[11*s,168],[11*s,169.5],[10*s,169.5],[10*s,173],[2*s,173]],.3)
 for(let z of [155,168]){
 box(24*s,.49,z,2.7,.93,2.64,granite);box(24*s,1,z,3,.23,3,coping)
 cyl(s*24,1.24,z,2.14,.32,'8b6746');obj(ball,s*24,1.61,z,2.22,1.16,2.2,'54934a')
 }
 for(let z of [149,163.5,179])for(let x of [10,15,20])spraySources.push([s*x,.21,z,1.84+x*.121,rnd(),.19])
 for(let z of [153,166,179]){
 box(32*s,.19,z,3.8,.43,6.5,granite);box(32*s,.42,z,3.4,.18,6,'598744')
 cyl(32*s,2.55,z,.34,4.56,'65503a')
 for(let j=0;j<13;j++){
 let a=j*2.4
 obj(leaf,32*s+Math.sin(a)*1.15,4.9+.42*Math.cos(j*3),z+Math.cos(a)*1.15,.84,.73,3.35,pick(['34834c','549753','7baf43']),.26,a,0)}
 }
 }
 for(let z of [160,173,188.95]){
 let d=z>185?8:6
 for(let [w,y,h,c] of [[d,.26,.53,granite],[d+.11,.55,.1,coping],[d-.58,.61,.048,water],[d*.68,.67,.21,granite],[d*.695,.79,.085,coping],[d*.59,.85,.05,water]])obj(new T.CylinderGeometry(.5,.5,1,56),0,y,z,w,h,w,c)
 for(let j=0;j<9;j++){let a=j*PI*2/9;spraySources.push([Math.cos(a)*1.26,.84,z+Math.sin(a)*1.26,.92+.37*rnd(),j,.095])}
 spraySources.push([0,.87,z,z===188.95?2.15:2.48,z,.17])
 }
}
function launchSpray(){
 let pos=[],attr=[],seed2=[]
 for(let [x,y,z,h,o,w] of spraySources)for(let j=0;j<(w>.15?810:405);j++){
 let v=Math.sqrt(19.62*h)*(.78+.27*rnd()),a=rnd()*2*PI,b=w*rnd()*2.9
 pos.push(x,y,z);attr.push(v,o,rnd(),rnd()*.047+.023);seed2.push(b*Math.cos(a),b*Math.sin(a))
 }
 const geom=new T.BufferGeometry()
 for(let [k,a,n] of [['position',pos,3],['jet',attr,4],['spread',seed2,2]])geom.setAttribute(k,new T.Float32BufferAttribute(a,n))
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:{value:0},pw:{value:PW},pressFX:printMode,day:sunup},vertexShader:`
 attribute vec4 jet;attribute vec2 spread;uniform float time,pw,day;varying float alpha;
 void main(){
 float v=jet.x*(.92+.086*sin(time*4.+jet.y));float t=fract(jet.z+time*4.905/jet.x)*2.*v/9.81;
 vec3 p=position+vec3(spread.x*t,v*t-4.905*t*t,spread.y*t);
 vec4 P=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_Position=P;
 float s=jet.w*pw*projectionMatrix[0][0]/P.w;gl_PointSize=clamp(s*(1.28-.28*day),1.,11.);alpha=clamp(s*(1.55-.55*day),.0,.89);
 }`,fragmentShader:`uniform float day,pressFX;varying float alpha;
 void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(1.12,2.14,3.93),mix(vec3(.94,1.,1.),vec3(1.25,1.53,1.67),pressFX),day),alpha*(1.-smoothstep(.18,.5,r)));}`})
 let drops=new T.Points(geom,m);drops.frustumCulled=false;drops.applyMatrix4(root);scene.add(drops);NOINK.push(drops);TICK.push(ms=>m.uniforms.time.value=ms*.001)
}
L(()=>{fountain();launchSpray()})


const land=new Int16Array(Uint8Array.from(atob(GEO.heights),a=>a.charCodeAt(0)).buffer)
function elevation(x,z){
 let i=(x+1700)/5,j=(z+1050)/5,k=Math.floor(i)+781*Math.floor(j),u=i%1,v=j%1
 return ((1-u)*(land[k]*(1-v)+land[k+781]*v)+u*(land[k+1]*(1-v)+land[k+782]*v))*.1
}
for(let k=0;k<land.length;k++){
 let x=(k%781)*5-1700+33,z=Math.floor(k/781)*5-1050-506
 let u=x*.984808+z*.173648,v=-x*.173648+z*.984808
 let f=T.MathUtils.smoothstep(Math.max(Math.abs(u)-40,Math.abs(v-156)-52),0,18)
 if(f<1)land[k]=Math.round(-2*(1-f)+land[k]*f)
 let nx=x-33,nz=z+506,gateX=-.951057*nx+.309017*nz,gateZ=-.309017*nx-.951057*nz
 if(Math.abs(gateX)<26.7&&gateZ>=164&&gateZ<=407){
 let h=Math.max(-39.68,Math.min(-.31,-2.96-(gateZ-170)*3.94/23))
 land[k]=Math.min(land[k],Math.round(h*10))
 }
}
// Nanyuan: projected local metres, north up. OSM groups cross-checked against the imagery.
GEO.southCourts=[
 [-246,929,98,38,5,1,'tennis',-25.4],[-246,972,98,33,5,1,'basket',-25.4],
 [-246,1001,91,23,6,1,'volley',-26.1],[-239,1025,77,24,5,1,'volley',-26.1],
 [-221,1062,38,32,2,1,'badminton',-26.8],[-175,939,20,64,1,2,'basket',-25.4],
 [-166,994.5,37,32,2,1,'basket',-25.4],[-137,1054,94,68,5,2,'basket',-26.8]
]
for(let k=0;k<land.length;k++){
 let x=k%781*5-1700,z=Math.floor(k/781)*5-1050
 if(x< -306||x> -82||z<900||z>1099)continue
 for(let [a,b,w,d,,,,h] of GEO.southCourts){
  if(Math.abs(x-a)<w/2+5&&Math.abs(z-b)<d/2+5)land[k]=Math.round(h*10)
 }
}
GEO.trees=GEO.trees.filter(([x,z])=>!GEO.southCourts.some(([a,b,w,d])=>Math.abs(x-a)<w/2+1&&Math.abs(z-b)<d/2+1))
function nanYuan(){
 const hoop=new T.TorusGeometry(.24,.04,6,20)
 for(let [x,z,w,d,cols,rows,kind,h] of GEO.southCourts){
  let tennis=kind==='tennis',basket=kind==='basket',volley=kind==='volley',sheet=document.createElement('canvas')
  sheet.width=w*15;sheet.height=d*15
  let g=sheet.getContext('2d');g.scale(15,15);g.translate(w/2,d/2)
  g.fillStyle=tennis?'#419788':'#d18768';g.fillRect(-w/2,-d/2,w,d)
  g.strokeStyle='#fff6d2';g.lineWidth=.137
  function mark(a,b,c,e){g.beginPath();g.moveTo(a,b);g.lineTo(c,e);g.stroke()}
  function arc(r,v=0,a=0,b=PI*2){g.beginPath();g.arc(0,v,r,a,b);g.stroke()}
  let level=h+.22
  local(x,level,z,0,()=>{
   box(0,-.69,0,w,1.31,d,'ae7861')
   for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    let a=w*((i+.5)/cols-.5),b=d*((j+.5)/rows-.5)
    let [u,v]=basket?[7.5,14]:tennis?[5.485,11.885]:volley?[4.5,9]:[3.05,6.7]
    g.save();g.translate(a,b)
    g.fillStyle=tennis?'#30679e':volley?'#4b9d81':'#318877'
    g.fillRect(-u,-v,2*u,2*v);g.strokeRect(-u,-v,2*u,2*v);mark(-u,0,u,0)
    if(basket)arc(1.8)
    for(let s of [-1,1]){
     g.save();g.scale(s,s)
     if(basket){
      g.fillStyle='#ca795b';g.fillRect(-2.45,8.2,4.9,5.8);g.strokeRect(-2.45,8.2,4.9,5.8)
      arc(1.8,8.2);arc(6.75,12.425,PI+.212,2*PI-.212);mark(-6.6,11,-6.6,14);mark(6.6,11,6.6,14)
      cyl(a,1.46,b+15.2*s,.18,2.92,'176060');line(a,2.68,b+s*15.2,a,3.4,b+s*12.87,.14,'1b665e')
      box(a,3.49,b+s*12.8,1.83,1.08,.1,'eff4df');box(a,3.04,b+s*12.73,1.83,.091,.12,'da472c')
      obj(hoop,a,3.06,b+12.42*s,1,1,1,'e15236',PI/2)
     }else{
      if(tennis){mark(4.115,-v,4.115,v);mark(-4.115,6.4,4.115,6.4);mark(0,0,0,6.4)}
      else if(volley)mark(-u,3,u,3)
      else{mark(2.59,-v,2.59,v);mark(-u,1.98,u,1.98);mark(-u,5.94,u,5.94);mark(0,1.98,0,v)}
      let H=tennis?1.06:volley?2.43:1.55
      cyl(a+s*(u+.36),H*.5,b,.105,H+.14,'35575a')
      if(s===1){box(a,H,b,2*u+.75,.077,.065,'fffbea')
       for(let q=1;q<=4;q++)box(a,H-q*.19,b,2*u+.65,.028,.032,'274859')}
     }
     g.restore()
    }
    g.restore()
   }
   if(tennis)for(let side of [-1,1]){
    for(let k=0;k<=24;k++)cyl(-w/2+w*k/24,1.55,side*d/2,.105,3.1,'205962')
    for(let ht of [.5,3.05])box(0,ht,side*d/2,w,.085,.085,'215056')
   }
  })
  const tex=new T.CanvasTexture(sheet);tex.anisotropy=8;tex.colorSpace=T.SRGBColorSpace
  let courtMat=new T.MeshBasicMaterial({map:tex})
  courtMat.onBeforeCompile=s=>{s.uniforms.lightDay=sunup;s.fragmentShader='uniform float lightDay;\n'+s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight*=mix(vec3(.14,.22,.33),vec3(1.),lightDay);\n#include <opaque_fragment>\ngl_FragColor.a=.59;')}
  let pad=new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-PI/2),courtMat);pad.position.set(x,level,z);pad.receiveShadow=true;scene.add(pad)
 }
}

const groundImage=new Image();groundImage.src=GEO.map
const groundMap=new T.Texture(groundImage);groundMap.colorSpace=T.SRGBColorSpace;groundMap.anisotropy=8
const groundMat=new T.MeshBasicMaterial({map:groundMap})

groundMat.onBeforeCompile=s=>{
 s.uniforms.lightDay=sunup
 s.fragmentShader='uniform float lightDay;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 float shade=1.-smoothstep(.09,.88,lightDay);
 outgoingLight*=mix(vec3(1.02,1.0,.91),vec3(.082,.12,.23),shade);
 #include <opaque_fragment>
 gl_FragColor.a=.905;`)
}
for(let j=0;j<560;j+=80)for(let i=0;i<780;i+=78){
 let geo=new T.PlaneGeometry(390,400,78,80).rotateX(-PI/2)
 for(let b=0;b<=80;b++)for(let a=0;a<=78;a++){
  let k=b*79+a;geo.attributes.position.setY(k,land[(b+j)*781+i+a]*.1)
  geo.attributes.uv.setXY(k,(a+i)/780,1-(b+j)/560)
 }
 geo.computeVertexNormals();let mesh=new T.Mesh(geo,groundMat);mesh.position.set(-1505+i*5,0,-850+j*5);mesh.receiveShadow=true;mesh.castShadow=true;scene.add(mesh)
}
for(const [name,points,y] of GEO.water){
 let g=new T.ShapeGeometry(new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z))))
 let lake=new T.Mesh(g.rotateX(-PI/2),new T.MeshBasicMaterial({color:'#328d9f'}))
 lake.position.y=y+.18;scene.add(lake)
}
// campus buildings: brick bays, deep-set windows, roof ridges & solar collectors
const ivory='f4e1c8',sand='d1bca8',red='ad5538'
function wing(i,x,y,z,w,d,a,style,floors,id){
 let adj=GEO.joints.filter(j=>j[0]===id||j[1]===id)
 let c=Math.cos(a),sn=Math.sin(a)
 let at=(u,v,cat=null)=>adj.some(([, ,k,,,p])=>(cat===null||cat===k)&&insidePlan(p,x+c*u+sn*v,z-sn*u+c*v))
 
 local(x,y,z,a,()=>{
 if(style==='gallery'){
  for(let l=-w/2;l<w/2;l+=4)for(let q of [-1,1])cyl(l,1.85,q*2.38,.34,4.2,stone)
  box(0,3.95,0,w,.37,d,cream);hip(w+.67,d+.77,4.12,1.3);return
 }
 const dorm=style==='dorm',sport=style==='sports',west=[0,3,4,5,6,7,43,44,45,46,95,96,97,98,38,40,41,63,70,93].includes(i)
 const flat=dorm||style==='flat'||sport,step=dorm?3.38:sport?5.89:4.04,h=floors*step
 const base=west?'b96a43':dorm?'c9885f':sport?'baa68e':['b65f38','c16a40','b05c39','b77048'][i%4]
 box(0,h*.5-3.6,0,w,h+7.2,d,base)
 box(0,-.32,0,w+.31,2.58,d+.31,'aa9686')
 if(!flat){
 box(0,h-step*.51,0,w+.18,step,d+.18,'eed6b9')
 box(0,h-step,0,w+.73,.35,d+.73,ivory)
 corn(w,d,h)
 let ext=s=>[0,d*.34,-d*.34].some(v=>at(s*(w/2+.34),v,'corner'))?d*.46:0
 let l=ext(-1),r=ext(1)
 local((r-l)/2,0,0,0,()=>hip(w+1.37+l+r,d+1.37,h+.66,Math.min(d*.178,3.44)))
 }else{
 box(0,h,0,w+.77,.54,d+.71,ivory)
 box(0,h+.28,0,w,.17,d,'747a80')
 for(let s of [-1,1]){box(0,h+.51,s*(d*.5-.19),w,.69,.33,sand);box(s*(w*.5-.19),h+.51,0,.33,.69,d,sand)}
 if(dorm){
 for(let j=-w*.5+3;j<w*.5-3;j+=5.13)for(let k=-d*.5+3;k<d*.5-2;k+=4.36)box(j,h+.91,k,4.92,.16,3.62,'314354',-.21)
 box(w*.22,h+1.3,0,4.86,2.42,5.3,sand);box(w*.22,h+2.55,0,5.16,.27,5.7,ivory)
 }else if(sport)for(let j=-w*.5+1;j<w*.5;j+=1.45)box(j,h+.49,0,.11,.23,d-.4,ivory)
 }
 for(let side=0;side<4;side++)local(0,0,0,side*PI/2,()=>{
 let length=side%2?d:w,z0=(side%2?w:d)*.5,N=Math.max(2,Math.round(length/(dorm?3.8:4.52))),dx=length/N
 const tower=!west&&!flat&&side%2===0&&w>39&&[8,13,14,15,16,17,47,48,53,54,55,56,57,59,61,62,94,99,101,102].includes(i)
 for(let j=0;j<N;j++){
 let xx=dx*(j+.5)-length*.5,stair=tower&&(side?j===0:j===N-1)
 if(at(...[[xx,z0+.41],[z0+.41,-xx],[-xx,-z0-.41],[-z0-.41,xx]][side]))continue
 if(stair){
 box(xx,h*.5+1.27,z0-1.86,dx,h+2.54,4.95,base)
 box(xx,h*.5,z0+.61,dx*.71,h,.16,ivory)
 box(xx,h+2.55,z0-1.86,dx+.24,.35,5.39,ivory)
 for(let f=0;f<floors;f++)win(xx,step*(f+.54),z0+.65,1.72,2.47,.25,false)
 obj(ball,xx,h+1.11,z0+.62,2.07,2.07,.24,ivory);obj(ball,xx,h+1.11,z0+.71,1.64,1.64,.25,dark)
 continue
 }
 if(!dorm&&!sport){
  box(xx-dx/2+.22,h*.5,z0+.15,.48,h,.43,west?'d1875a':ivory)
  if(!west)box(xx,h*.51,z0+.055,dx*.83,h-.43,.17,'d7b291')
 }
 for(let k=0;k<floors;k++){
 let yy=(k+.53)*step,top=k===floors-1,ww=dx*(dorm?.66:sport?.85:west?.54:.735),hh=step*(dorm?.54:sport?.47:.59)
 if(k===0&&!(side%2)&&length>27&&Math.abs(xx)<dx*.61){
  box(xx,1.82,z0+.17,dx*.86,3.58,.4,dark)
  win(xx,1.69,z0+.37,dx*.71,3.14,.48,false)
  box(xx,3.66,z0+.67,dx,.29,1.39,ivory)
  continue
 }
 if(!dorm&&!sport)box(xx,yy,z0+.15,ww+.49,hh+.48,.24,top?ivory:sand)
 box(xx,yy,z0+.245,ww+.16,hh+.16,.171,dark)
 box(xx,yy,z0+.342,ww,hh,.052,pane(dorm?.39:.26))
 box(xx,yy+.22*hh,z0+.407,ww,.071,.086,'2b383b')
 box(xx,yy,z0+.41,.08,hh,.086,'30393c')
 if(!dorm)box(xx,yy-hh*.5-.115,z0+.27,ww+.48,.19,.61,ivory)
 if(dorm){
 box(xx,yy-.92,z0+.47,dx*.89,.42,.74,'e6cead')
 box(xx,yy-.51,z0+.75,dx*.84,.087,.1,dark)
 for(let s of [-1,1])box(xx+dx*s*.38,yy-.69,z0+.77,.084,.52,.1,dark)
 }
 }
 }
 for(let k of [1,floors-1])box(0,k*step,z0+.32,length,.25,.43,ivory)
 })
 })
}
// Clipped interface polygons. Each only occupies space outside its two linked wings.
function extrudePlan(poly,bottom,top,col){
 if(top-bottom<.03)return
 let shape=new T.Shape(poly.map(([x,z])=>new T.Vector2(x,-z)))
 let geom=new T.ExtrudeGeometry(shape,{depth:top-bottom,bevelEnabled:false,steps:1})
 geom.rotateX(-PI/2)
 obj(geom,0,bottom,0,1,1,1,col)
}
function insidePlan(p,x,z){
 let v=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
 let [a,b]=p[i],[c,d]=p[j]
 if((b>z)!=(d>z)&&x<(c-a)*(z-b)/(d-b)+a)v=!v
 }
 return v
}
for(let [i,j,cat,b,h,p] of GEO.joints){if([6,43,98,36].includes(GEO.wing[i][0]))continue;
 let dorm=GEO.wing[i][7]==='dorm',pitched=cat==='corner'&&GEO.wing[i][7]==='hall'
 if(cat==='arch'||cat==='bridge'){
 let archway=cat==='arch'
 extrudePlan(p,h-.34,h+.1,ivory)
 if(!archway)extrudePlan(p,b+4.05,h-.34,'436373')
 for(let n=0;n<p.length;n++){
 let [x,z]=p[n],[u,v]=p[(n+1)%p.length],d=Math.hypot(u-x,v-z)
 if(d<3.5)continue
 local((x+u)*.5,b,(z+v)*.5,Math.atan2(z-v,u-x),()=>{
 let k=Math.max(1,Math.round(d/4.2))
 for(let l=0;l<k;l++){
 if(archway&&d>=4.8&&d/k<=6)local((l+.5)*d/k-d*.5,0,0,0,()=>arcade(d/k,h-b-.49,.45,3.18,red))
 else{
 box((l+.5)*d/k-d*.5,2,0,.49,4.27,.52,ivory)
 if(h-b>4.69)box((l+.5)*d/k-d*.5,(h-b+4)*.5,0,.15,h-b-4,.21,ivory)
 }
 }
 if(!archway)box(0,4.23,0,d,.45,.48,ivory)
 })
 }
 }else{
 extrudePlan(p,b-3.7,h,cat==='flat'?'d3bfaa':dorm?'c9885f':'bc6c49')
 extrudePlan(p,h-.09,h+.29,ivory)
 extrudePlan(p,h+.29,h+(pitched?.66:.46),pitched?roof:'797e80')
 if(cat==='flat')for(let l=0;l<p.length;l++){
 let [x,z]=p[l],[u,v]=p[(l+1)%p.length],len=Math.hypot(u-x,v-z)
 if(len<9.3)continue
 local((x+u)*.5,b,(z+v)*.5,Math.atan2(z-v,u-x),()=>{
 for(let n=-len/2+1.58;n<len*.5-1;n+=3.22)for(let y=1.71;y<h-b-1;y+=3.38){
 box(n,y,0,2.05,1.99,.36,pane(.24));box(n,y,0,.088,2,.49,dark)
 }
 for(let y=3.38;y<h-b;y+=3.38)box(0,y,0,len,.23,.51,ivory)
 })
 }
 }
}
for(let [id,v] of GEO.wing.entries())if(![6,43,98,24,36,39,60,62].includes(v[0]))wing(...v,id)

function placeSite(i,angle,fn){let [x,y,z]=GEO.sites[i];local(x,y,z,angle*rad,fn)}


function arch(x,y,z,w,h,r,c){
 let DX=w*.5,hh=h-DX
 for(let s of [-1,1])box(x+s*DX,y+hh*.5,z,r,hh,r,c)
 for(let j=0;j<16;j++){let t=j*PI/16,b=t+PI/16
 line(x+DX*Math.cos(t),y+hh+DX*Math.sin(t),z,x+DX*Math.cos(b),y+hh+DX*Math.sin(b),z,r,c)}
}
function portal(x,y,z,w,h){
 box(x,y+(h-w*.5)*.5,z,w,h-w*.5,.18,dark)
 obj(ball,x,y+h-w*.5,z,w,w,.2,dark)
 arch(x,y,z+.13,w,h,.17,ivory)
 for(let t of [-.24,0,.24])box(x+w*t,y+h*.48,z+.12,.065,h*.94,.08,'897762')
 for(let t of [.34,.67])box(x,y+h*t,z+.13,w,.07,.09,'917962')
}
function corn(w,d,y,z=0){
 for(let [u,h,r,c] of [[0,.16,.38,sand],[.21,.29,.58,ivory],[.45,.16,.82,'b59984'],[.59,.19,1,ivory]])box(0,y+u,z,w+r,h,d+r,c)
}
function arcade(w,h,depth,spring,stonewall){
 const r=w*.431
 let shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(-r,0);shape.absarc(0,0,r,PI,0,true);shape.lineTo(w/2,0);shape.lineTo(w/2,h-spring);shape.lineTo(-w/2,h-spring);shape.closePath()
 let geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:10})
 obj(geo,0,spring,-depth/2,1,1,1,stonewall)
 for(let s of [-1,1]){
 arch(0,0,s*(depth/2+.08),r*2,spring+r,.18,ivory)
 for(let t of [-1,1]){
 let x=t*(w/2-.19)
 cyl(x,spring*.5,s*(depth*.5-.21),.4,spring,ivory)
 box(x,spring-.15,s*(depth*.5-.18),.75,.32,.88,sand)
 }}
 box(0,h+.07,0,w+.06,.22,depth+.6,ivory)
}
function northTower(large){
 let k=large?1:.78,h=11.9*k,b=5.36*k
 box(0,h*.5-.75,0,b,h+1.5,b,'c27147')
 for(let i=0;i<4;i++)local(0,0,0,i*PI/2,()=>{
  let z=b*.5
  for(let j=0;j<6;j++)box(0,k*(j+.5)*.588,z+.06,b+.27,.566*k,.27,'ebd8c5')
  portal(0,.27,z+.24,k*1.48,k*2.73)
  for(let s of [-1,1]){
   box(s*(z-.32),1.8*k,z+.23,.51,3.62*k,.38,ivory)
   box(s*(z-.28),7.52*k,z+.035,.48,7.4*k,.21,'b15f3c')
  }
  win(0,7.58*k,z,.79*k,6.09*k,.04,false)
  for(let j=-1;j<=1;j++)local(j*b/3,h+.61,z-.45,0,()=>arcade(b/3,2.25*k,.77,1.22*k,ivory))
 })
 corn(b,b,0);corn(b,b,k*3.28);box(0,k*3.93,0,b+.89,.068,b+.89,gold);corn(b,b,h-.14);corn(b,b,h+.52+2.25*k);box(0,h+.5,0,b+.77,.069,b+.77,gold)
 hip(b+1.31,b+1.31,h+1.19+2.25*k,1.45*k)
}
placeSite(35,-162,()=>{
 box(0,-2.6,8,109,5.15,59,'bcac9e')
 for(let s of [-1,1]){
 for(let i=0;i<13;i++)for(let k=0;k<7;k++){
 let x=19+i*1.3,z=19-k*1.86
 if((x-19)**2+(z-20)**2<280)box(s*x,.087,z,1.31,.24,1.87,k>1?'629638':'abb334')
 }
 for(let j=0;j<7;j++){
 let x=s*(20+j*3.16),z=-4+(j/6)**2*7
 cyl(x,2.02,z,.42,4.27,'704d39')
 for(let l=0;l<13;l++)obj(leaf,x+Math.sin(l*2.4)*1.39,4+Math.cos(l*4)*.46,z+Math.cos(l*2.4)*1.39,.71,.55,3.42,pick(['325d36','528549','46733e']),.15,l*2.4)
 }
 }
 

 for(let s of [-1,1]){
 local(s*16,0,0,0,()=>northTower(true))
 let r=21.2
 for(let i=0;i<7;i++){
 let a=(i+.5)*PI/14
 local(s*(18.63+r*Math.sin(a)),0,r*(1-Math.cos(a)),-s*a,()=>{
 arcade(4.84,5.62,1.93,2.38,'bd714b')
 for(let t of [-1,1]){obj(ball,-2.15,4.59,t*1.01,.72,.72,.21,ivory);obj(ball,-2.15,4.59,t*1.13,.49,.49,.15,'a67c61')}
 for(let q=0;q<3;q++)box((q-1)*1.45,.3,2,1.7,.6,1.31,'729332')
 })
 }
 local(s*39.83,0,23,0,()=>northTower(false))
 for(let j=0;j<18;j++){
 let a=j*PI/34
 obj(leaf,s*(19+18.3*Math.sin(a)),.46,21-18.3*Math.cos(a),3,.95,3,'759632')
 }
 for(let j=0;j<5;j++)plant(s*(23+4.7*j),-.06,-6-2*j,5.6+j*.29,'camphor')
 }
 for(let j=-29;j<=29;j++){
 let x=j*.45
 cyl(x,.85,0,.052,1.7,'313239')
 if(j<29)for(let s of [-1,1])line(x,.91+s*.71,0,x+.45,.91-s*.71,0,.047,'4a5155')
 }
 box(0,.12,19,19,.24,6,'627737')
 box(0,.4,19,15,.44,1.71,'733e37')
 box(0,1.36,19,14.89,1.69,1.56,'c58167',-.23)
 local(0,1.36,19,0,()=>{
 let m=root.clone();root.multiply(new T.Matrix4().makeRotationX(-.23))
 type('云南大学',0,.04,.801,10.1,1.49,'#291e20');root=m
 })
 for(let i=-31;i<=31;i++)obj(leaf,i*.29,.25,21.84,.41,.51,.53,pick(['be3a35','db8c1e','743642']))
})
M(()=>{
 for(let i=0;i<10;i++){
 let z=170+i*23,h=-3.94*(i+1)
 stairs(43,z,h,3.94,23,11.4)
 box(0,h-2,z+17.2,44,4,11.6,'969694')
 for(let s of [-1,1]){lamp(s*23,h,z+15);tree(s*26,h,z+14,6.2)}
 }
})
function flag(){
 const cv=document.createElement('canvas');cv.width=900;cv.height=600
 let ctx=cv.getContext('2d');ctx.fillStyle='#ed111e';ctx.fillRect(0,0,900,600)
 function star(x,y,r,t){
 ctx.fillStyle='#ffdf34';ctx.beginPath()
 for(let i=0;i<10;i++){
 let a=t+i*PI/5,l=i%2?.381966:1
 ctx.lineTo(30*(x+r*Math.cos(a)*l),30*(y+r*Math.sin(a)*l))}
 ctx.fill()
 }
 star(5,5,3,-PI/2);for(let [x,y] of [[10,2],[12,4],[12,7],[10,9]])star(x,y,1,Math.atan2(5-y,5-x))
 let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
 let geo=new T.PlaneGeometry(4.8,3.2,48,24),pos=geo.attributes.position,uv=geo.attributes.uv
 let material=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide})
 material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight*=.84+.15*sin(vMapUv.x*10.+vMapUv.y*2.);\n#include <opaque_fragment>')}
 let cloth=new T.Mesh(geo,material);cloth.position.set(0,22.45,0);cloth.applyMatrix4(root);cloth.frustumCulled=false;scene.add(cloth)
 TICK.push(ms=>{
 let t=ms*.0042
 for(let i=0;i<pos.count;i++){let u=uv.getX(i),v=uv.getY(i),a=u*8.1-t+v*.94
 pos.setXYZ(i,.095+4.53*u+.17*u*Math.cos(a),3.2*(v-1)-.39*u*u+u*.22*Math.sin(a*.93),u*(.57*Math.sin(a)+.19*Math.sin(2*a-.8*v)+.46*Math.sin(t*.62)))}
 pos.needsUpdate=true;geo.computeVertexNormals()
 })
}
placeSite(42,-70,()=>{
 // auditorium, scene house and two recessed side wings
 box(0,-4.3,-.2,133,8.6,54.4,'bdb4a2')
 box(0,-3.15,29.35,48,6.3,4.7,'b5a999')
 for(let q of [-1,1]){
 box(q*44.9,-4.82,32,41.9,.77,12.52,'a5a18f')
 box(q*49,-4.51,31.92,26.2,.88,7.36,'678446')
 for(let j=-3;j<=3;j++)obj(leaf,q*49+j*3.4,-3.61,31.92,3.81,1.64,3.72,'487343')
 }
 box(0,9,3,44,19.5,42,'a8543a');corn(44,42,18.6,3);hip(45.4,43.4,19.21,4,3)
 box(0,10.1,-23,37,21,10,red);corn(37,10,20.42,-23);hip(38,11,21,1.9,-23)
 for(let s of [-1,1]){
  local(s*43,0,-6,0,()=>{
   box(0,7,0,41.9,16,19,red);corn(42,19,14.82);hip(43.1,20.3,15.41,2.86)
   box(0,1.45,9.57,42,2.92,.48,sand)
   for(let j=-4;j<=4;j++){
   let x=j*4.49
   win(x,8.55,9.6,2.61,8.3,.23,false)
   for(let y of [7.18,10.03])box(x,y,10,2.71,.22,.31,dark)
   local(0,0,0,PI,()=>{for(let f=0;f<3;f++)win(x,2.8+4.42*f,9.58,2,2.81,.29,false)})
   }
   for(let i=-4.5;i<=4.5;i++)box(4.48*i,8.51,9.85,1.42,11.9,.88,'b35f3e')
   for(let q of [-1,1])local(q*20.98,0,0,q*PI/2,()=>{for(let j=-1;j<=1;j++)win(j*5.1,8,0,2.75,8,.26)})
   box(0,13.9,9.9,42,1.34,1.24,ivory);box(0,3.1,9.95,42,.34,1.43,ivory)
  })
  local(s*23,0,11,0,()=>{box(0,8.2,0,6,17.8,25,red);corn(6,25,17,0)
   for(let k=0;k<3;k++)win(0,3.4+k*4.85,12.6,1.63,3,.33)
  })
  for(let i=0;i<4;i++)tree(s*(32+7.7*i),0,12,8.6)
  local(s*22.11,0,6,s*PI/2,()=>{for(let j=-2;j<=2;j++)win(j*5.55,10,.05,2.24,7.4,.33)})
 }
 box(0,7.9,24.12,32,13.86,.62,'57332c')
 for(let j=-2;j<=2;j++){
 let x=j*5.23;win(x,7,24.48,4.28,11.7,.51,false)
 for(let y of [4.91,8.2,11.6])box(x,y,24.92,4.55,.18,.34,'9e927d')
 }
 for(let i=-2.5;i<=2.5;i++)pillar(i*5.23,28.6,.5,14.21,1.46)
 for(let s of [-1,1]){
 box(s*18.22,7.58,26,6.81,15.63,6.4,red)
 for(let j=0;j<2;j++)win(s*18.2,3.3+5.12*j,29.29,1.9,2.81,.32)
 portal(s*18.2,11,29.42,2.23,2.62)
 }
 box(0,15.82,26,44,2.53,9.12,ivory)
 for(let i=-4;i<=4;i++)box(i*3.17,15.86,30.61,1.79,1.17,.14,'827661')
 corn(44,9,17.05,26)
 box(0,.31,27,45,.6,9,'baab9f')
 stairs(45,31.51,-5.12,5.73,32,13.7)
 box(0,-9.25,86,80,8.21,99,'c6bcb0')
 
 
 for(let s of [-1,1]){
  for(let i=0;i<6;i++){
   let z=57+i*13.5,x=s*35
   box(x,-4.87,z,5,.51,6,ivory);box(x,-4.55,z,4.79,.27,5.7,'578638');cyl(x,-2.17,z,.57,4.69,'705343')
   for(let j=0;j<17;j++)obj(leaf,x+Math.sin(j*2.4)*1.7,.28+Math.cos(j*4)*.51,z+Math.cos(j*2.4)*1.7,.83,.64,4.32,pick(['375e37','639342','46733e']),.22,j*2.4)
   lamp(s*39,-5.1,z-4,6)
  }
  local(s*28.4,0,0,0,()=>stairs(20,135,-11,5.85,34,14))
 }
 local(0,-5.14,134,0,()=>{
 let disc=new T.CylinderGeometry(.5,.5,1,72)
 obj(disc,0,-3.89,0,36,7.75,36,'9b4e3a')
 obj(disc,0,-.3,0,36.48,.53,36.48,ivory)
 for(let j=-5;j<=5;j++)local(0,0,0,j*PI/11,()=>{
 portal(0,-5.36,18.01,3.39,4.28)
 box(2.43,-3.21,17.85,.55,5.44,.65,ivory)
 for(let k=-4;k<=4;k++)cyl(k*.55,.41,18.02,.11,.86,ivory)
 box(0,.92,18,5.18,.17,.29,ivory)
 })
 obj(disc,0,.18,4,14,.41,14,stone)
 for(let j=0;j<14;j++)local(0,.53,4,j*PI/7,()=>obj(leaf,0,0,3.7,2.51,.86,6.21,j%2?'70953a':'96ac2c'))
 local(0,0,-4,0,()=>{
 for(let k=0;k<5;k++)box(0,.106+k*.214,0,8-k*.8,.217,6-k*.6,'d2c8be')
 cyl(0,11.9,0,.187,21.74,'d3cfc1');obj(ball,0,22.81,0,.34,.34,.34,gold);flag()
 })
 })
})
placeSite(2,18,()=>{
 box(0,25,0,11.1,52,11.1,'b75836')
 for(let i=0;i<4;i++)local(0,0,0,PI*i/2,()=>{
 for(let x of [-4.67,-2,2,4.67])box(x,25.66,5.79,.93,44,.68,'a94b30')
 for(let k=0;k<9;k++)win(0,7.19+k*4.56,5.68,1.97,3.1,.23,false)
 for(let j=-1;j<=1;j++)local(j*3.8,50.95,5.21,0,()=>arcade(3.81,5.53,1.42,3.36,ivory))
 })
 box(0,1.9,0,12.72,5.81,12.72,sand);corn(13,13,4.55);corn(12,12,47.7);corn(13,13,49.94);corn(12,12,56.67);corn(12.46,12.46,57.42)
 box(0,58.19,0,12.67,.71,12.67,'79675f')
 for(let i=0;i<4;i++)local(0,0,0,i*PI/2,()=>{
 line(4.54,58.5,4.54,0,69,0,.29,'414c5a')
 for(let j=0;j<6;j++){let w=4.54*(1-j/6),h=58.5+j*1.75
 line(w,h,w,-w,h,w,.22,slate);line(w,h,w,.76-w,h+1.75,w-.76,.16,'556377')}
 })
})



for(let id of [34,68])placeSite(id,0,()=>{for(let a=0;a<6;a++)cyl(4*Math.cos(a*PI/3),2,4*Math.sin(a*PI/3),.45,5,brick);obj(coneG,0,6,0,12,4,12,roof)})
for(let [x,z] of GEO.fields){
 let y=elevation(x,z)
 local(x,y,z,0,()=>{
 for(let s of [-1,1]){
  for(let j of [-1,1]){cyl(55*s,10,68*j,.43,20,'c1c4b8');box(55*s,20,68*j,5,2.5,.45,white)}
 }
 for(let j=0;j<6;j++)box(-60-j*1.5,j*.65,0,1.5,1.5,81,'95aab1')
 for(let k=-8;k<=8;k++)for(let j=0;j<6;j++)for(let i=0;i<6;i++)box(-60-j*1.5,j*.65+.96,k*4.66+i*.68,.84,.43,.62,['386fa1','ebcd8c','87a8b6'][Math.abs(k)%3])
 for(let k=-4;k<=4;k++)box(-69,3,k*10,.31,10,.37,slate)
 box(-65,8,0,13,.36,85,'bfd8e2',0,0,.09)
 for(let s of [-1,1])for(let i=-20;i<=20;i++)line(i*.2,.08,s*54.36,i*.2,1.5,s*53,.025,'ffffff')
 
 })
}
for(let j=0;j<14;j++)for(let k=0;k<62;k++){
 let x=-155+1.72*k,z=109+2.35*j+4.5*Math.sin(k/14)-.28*(x+105)
 if(Math.abs(x+105)<11||Math.abs(z-138)<6)continue
 obj(leaf,x,elevation(x,z)+.2,z,2.16,1.42,2.7,pick(['b8658d','bf829a','ab6db4','915cab']),0,rnd()*.54)
}
function clearSite(x,z){
 for(let [i,cx,y,cz,w,d,a] of GEO.wing){
 let u=x-cx,v=z-cz;if(Math.abs(u)+Math.abs(v)>w+d+10)continue
 if(Math.abs(u*Math.cos(a)-v*Math.sin(a))<w*.5+3.2&&Math.abs(u*Math.sin(a)+v*Math.cos(a))<d*.5+3.2)return false
 }
 return true}
 for(let v of GEO.trees)if(!GEO.joints.some(j=>insidePlan(j[5],v[0],v[1])))botanicalZone(...v)
placeSite(42,-70,()=>{for(let s of [-1,1])for(let i=0;i<11;i++){
 let z=43+i*8.55,x=s*43
 box(x,-9.9,z,5.58,9.39,8.58,'55703c')
 tree(x,-5.25,z,5.86+rnd()*2.5)
}})
for(let i=0;i<22;i++)for(let a of [-1,1]){
 let x=224+i*8+a*6.96,z=618-i*6.35+a*8.75
 if(clearSite(x,z))plant(x,elevation(x,z),z,6+2.3*rnd(),i%7===0?'pear':'cherry',true)
}
for(let i=0;i<15;i++)for(let a of [-1,1]){
 let x=-186+i*7,z=264+i*9
 if(a===1){x-=145;z+=85}
 if(a===1&&i>6&&clearSite(x,z))plant(x,elevation(x,z),z,6.5,'jacaranda')
}
for(let [x,z] of GEO.lights){let y=elevation(x,z);box(x,y+2.83,z,.2,6,.2,dark);box(x,y+5.9,z,.76,.54,.75,white)}
M(()=>{
 box(0,-.58,110,45,1.11,122,'424b60')
 for(let s of [-1,1])for(let i=0;i<6;i++){tree(s*38,.2,89+i*12,9);lamp(s*23,0,94+i*13)}
})
L(()=>{box(0,-.57,177,84,1.07,81,'404b61');box(0,-.57,82,147,1.09,134,'404b61')})
// facade details on the entry terraces
L(()=>{for(let s of [-1,1]){
 for(let i=0;i<4;i++){let z=76+i*13
 box(31*s,.28,z,8,.55,9,'cbba9c');tree(31*s,.2,z,7.8)
 }
}})
// 云山观测中心。局部 +Z 指向入口，主镜指向穹顶开口。
const roundG=new T.CylinderGeometry(.5,.5,1,48), globeG=new T.SphereGeometry(.5,24,14)
function disc(x,y,z,d,h,c){obj(roundG,x,y,z,d,h,d,c)}
function incline(x,y,z,a,fn){let old=root;root=root.clone().multiply(new T.Matrix4().makeRotationX(a).setPosition(x,y,z));fn();root=old}
function ringAt(x,y,z,r,w,c){obj(new T.TorusGeometry(r,w,7,48),x,y,z,1,1,1,c,PI/2)}
function stepsFront(w,d,n,h,z){
 for(let j=0;j<n;j++)box(0,(n-j)*h/2-.1,z+d*j,w,(n-j)*h+.21,d+.018,j%2?'c6b7a5':'d9cab1')
}
function stripeWindows(w,d,N,levels,pitch,base,col){
 for(let side of [0,PI])local(0,0,0,side,()=>{
 for(let f=0;f<levels;f++)for(let j=0;j<N;j++){
 let x=w*((j+.5)/N-.5),u=w/N*.64,y=base+f*pitch
 box(x,y,d/2+.04,u,pitch*.62,.12,col)
 box(x,y,d/2+.122,.085,pitch*.62,.09,'ece2d1')
 box(x,y+.13*pitch,d/2+.122,u,.081,.09,'d1ccb6')
 box(x,y-pitch*.31,d/2+.13,u+.29,.165,.25,cream)
 }
 })
}
// Circle fit to the arc in OSM 1441886779. One common local frame for all observatory components.
const tower={x:220.028,z:137.628,y:26.5,heading:28.42*rad,offset:11.4}
local(tower.x+Math.sin(tower.heading)*tower.offset,tower.y,tower.z+Math.cos(tower.heading)*tower.offset,tower.heading,()=>{
 box(0,.13,2,51,1.47,14,stone)
 box(0,3.6,1,49,6.19,12,brick);hip(50,13,6.66,1.9,1)
 for(let side of [-1,1])for(let x of [14,18.25,22])portal(side*x,.96,7.09,2.39,4.17)
 box(0,4.21,3.7,26,7.5,12,brick);hip(27.6,13.2,7.96,1.85,3.7)
 box(0,3.16,9.83,9,5.1,.35,'594840');portal(0,.96,10.04,5,4.4)
 for(let s of [-1,1]){
 portal(8.75*s,.96,9.83,3.25,5.06)
 for(let x of [5.85,6.57,11.75,12.3]){
 box(s*x,3.78,10.09,.71,6.53,.85,cream)
 for(let y of [1.24,5.94,6.45])box(s*x,y,10.11,.92,.32,1.1,stone)
 }}
 for(let y of [6.59,7.89,8.16])box(0,y,10.1,26.6,.32,1.28,ivory)
 for(let j=-12;j<=12;j++)box(j,7.34,9.94,.93,.96,.64,'d8c8b5')
 box(0,8.67,10.12,9,1.67,.61,ivory);type('天文台',0,8.69,10.48,7,1.29,'#242224')
 stepsFront(24,.41,6,.16,10.9)
 box(0,3.06,-5.94,9.2,6.71,4.51,brick);disc(0,5.31,-11.4,12.23,11.3,ivory)
 for(let i=0;i<32;i++)local(0,0,-11.4,i*PI/16,()=>box(0,6.8,6.13,.28,6.8,.17,stone))
 for(let y of [9.4,10.44,10.91])disc(0,y,-11.4,12.59,.29,'ded7c9')
 local(0,11,-11.4,0,()=>{
 disc(0,0,0,10.7,.45,'939da2')
 // A single spherical surface with an open meridional slit and a closed back.
 let sector=Math.asin(1.02/5),sill=1.81
 function pos(u,v,r=5){return [r*Math.sin(u),r*Math.cos(u)*Math.sin(v),r*Math.cos(u)*Math.cos(v)]}
 let points=[]
 function panel(a,b,c,d,na,nb){
  for(let i=0;i<na;i++)for(let j=0;j<nb;j++){
   let x=a+(b-a)*i/na,y=c+(d-c)*j/nb,dx=(b-a)/na,dy=(d-c)/nb
   for(let p of [[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]])points.push(...pos(x+dx*p[0],y+dy*p[1]))
  }
 }
 for(let s of [-1,1]){
  panel(sector*s,s*PI/2,0,PI,32,64)
  for(let j=0;j<32;j++)line(...pos(s*sector,sill*j/32,5.014),...pos(s*sector,sill*(j+1)/32,5.014),.103,'9ca7ae')
 }
 panel(-sector,sector,sill,PI,12,38)
 let skin=new T.BufferGeometry()
 skin.setAttribute('position',new T.Float32BufferAttribute(points,3));skin.computeVertexNormals()
 obj(skin,0,0,0,1,1,1,'f8f7f1')
 for(let j=0;j<34;j++)local(0,0,0,j*PI/17,()=>{
  for(let k=0;k<20;k++){
   let angle=j*PI/17,pt=i=>[0,5.013*Math.sin(i*PI/40),5.013*Math.cos(i*PI/40)]
   let [_,h,r]=pt(k+.5)
   if(Math.abs(r*Math.sin(angle))<1.03&&Math.atan2(h,r*Math.cos(angle))<sill)continue
   line(...pt(k),...pt(k+1),.036,'b2babd')
  }
 })
 ringAt(0,.205,0,5.01,.065,'929da3')
 // APM fork, truss tube, primary cell and secondary spider
 disc(0,.4,0,2.18,.7,'244d99');disc(0,.79,0,2.24,.1,dark)
 for(let s of [-1,1]){
 box(.83*s,1.33,0,.34,1.27,.8,'154997')
 obj(roundG,.84*s,1.99,0,.83,.42,.83,'1a3877',0,0,PI/2)
 obj(roundG,1.07*s,1.99,0,.52,.11,.52,slate,0,0,PI/2)
 }
 incline(0,2.03,0,.67,()=>{
 disc(0,-.12,0,1.37,.83,'1f2c36');disc(0,.31,0,1.12,.12,'93c8ce')
 disc(0,-.73,0,.71,.38,'263c53')
 for(let y of [.38,1.97,2.12])ringAt(0,y,0,.647,.064,dark)
 for(let i=0;i<6;i++)local(0,0,0,i*PI/3,()=>{
 for(let t of [-1,1])line(0,.36,.64,.29*t,2.03,.55,.046,'202934')
 line(0,2,.64,0,2,0,.023,slate)
 })
 disc(0,1.993,0,.35,.26,dark);obj(roundG,1.02,0,0,.42,.91,.42,stone,0,0,PI/2)
 })
 for(let i=0;i<24;i++){let a=2*PI*i/24;cyl(3.95*Math.cos(a),.69,3.95*Math.sin(a),.051,1.1,slate)}
 ringAt(0,1.23,0,3.95,.048,slate)
 })
 disc(0,-.25,23,17,.86,'e7dbba')
 for(let j=0;j<10;j++){let a=j*PI/5;local(7.13*Math.sin(a),0,23+7.13*Math.cos(a),a,()=>{
 cyl(0,1.62,0,.38,3,stone);cyl(0,3.04,0,.46,.24,cream);obj(ball,0,3.36,0,.4,.48,.4,stone)
 })}
})
// Southwestern hilltop reflecting antenna, a distinct illustrative installation
local(150,24,211,.24,()=>{
 disc(0,.1,0,16,.67,'d6c4aa');disc(0,2.5,0,3.5,5,ivory)
 for(let x of [-1.6,1.6]){box(x,6.16,0,.66,3.34,1.7,'758793');obj(roundG,x,7.74,0,1.5,.94,1.5,dark,0,0,PI/2)}
 incline(0,7.8,0,.68,()=>{
 let curve=Array.from({length:16},(_,i)=>new T.Vector2(i/3,.3+1.79*(i/15)**2))
 obj(new T.LatheGeometry(curve,52),0,0,0,1,1,1,'ece9dd')
 ringAt(0,2.09,0,5,.092,'9da6a5')
 for(let j=0;j<24;j++)local(0,0,0,j*PI/12,()=>{
 for(let k=0;k<5;k++)line(0,.26+1.79*(k/5)**2,k,0,.26+1.79*((k+1)/5)**2,k+1,.071,'74828f')
 line(0,-.42,.36,0,1.4,4.2,.065,stone)
 if(j%6===0)line(0,2,4.83,0,4.9,.21,.097,'566473')})
 disc(0,4.86,0,.75,.74,slate)
 })
})
// Halls either side of an open court, eastern end left open
local(1034,-7.7,42,42*rad,()=>{
 for(let s of [-1,1])local(1,0,s*28.3,0,()=>{
 box(0,5.32,0,74,11.32,25,'b55538')
 for(let i=0;i<4;i++)box(0,.41+i*.17,0,74.4,.21,25.4,stone)
 for(let k of [-1,1]){
 for(let j=-8;j<=8;j++){
 let x=j*4.22;box(x,6.4,k*12.61,2.88,6.85,.23,'285b73')
 for(let y of [4.3,6.45,8.63])box(x,y,12.78*k,2.88,.13,.12,cream)
 box(x+1.99,5.3,12.85*k,.57,10.86,.77,ivory)
 }
 box(0,10.77,k*12.91,75,.65,1,cream)
 }
 for(let j=-10;j<=10;j++){
 let z=j*1.28,y=11.43+1.89*(1-(j/10)**2)
 box(0,y,z,75.1,.47,1.35,'e9e4ce',.029*j)
 box(0,y+.21,z,75,.11,.09,'bbc6c3')
 }
 for(let sign of [-1,1])local(sign*37.13,0,0,sign*PI/2,()=>{
 box(0,11.6,0,24,1.7,.35,ivory)
 for(let i=-2;i<=2;i++)portal(i*4,.75,.19,2.98,8.4)
 })
 })
 box(-25.8,3.61,0,20,7.83,31,brick)
 box(-25.8,7.93,0,21,.64,32,ivory)

 local(-15.65,0,0,PI/2,()=>{
 box(0,3.48,0,22,6.25,.3,'225567')
 for(let j=-3;j<=3;j++)box(j*3.5,3.7,.58,.48,7.4,1.35,cream)
 box(0,5.92,1,23,.95,2.35,brick);type('体育馆',0,5.94,2.21,6,.88,'#ffedc0')
 stepsFront(22,.4,3,.18,1)
 })
})
// Campus clinic
local(969,1.7,145,.48166,()=>{
 box(0,6.45,-3,53,13.6,16,brick);box(0,12.92,-3,54,.55,17,cream);hip(54,17,13.21,2.45,-3)
 local(0,0,-3,0,()=>stripeWindows(53,16,15,3,4,2.98,glass))
 for(let s of [-1,1])local(s*19.7,0,7.35,0,()=>{
 box(0,6.4,0,13,13.4,14,brick);stripeWindows(13,14,4,3,4,2.98,glass);hip(14,15,13.35,2.2)
 box(0,13.1,0,13.7,.46,14.3,cream)
 for(let i=-2;i<=2;i++)box(i*2.7,6.5,7.17,.43,12.85,.4,cream)
 })
 for(let j=-2;j<=2;j++)box(j*3.41,4.27,6.95,.94,7.29,3.8,brick)
 box(0,4.43,5.43,16,6.93,.51,'21546a');box(0,8.12,7,18,.66,5,cream)
 box(0,5.28,7,17,.57,5,ivory);type('云南大学校医院',0,6.74,9.65,12,1.37,'#953021','#ffebcb')
 stepsFront(16,.42,8,.14,8.23)
 for(let x of [-7.7,7.7])line(x,2.1,8,x,1,11.3,.105,stone)
 for(let s of [-1,1]){box(19.7*s,8.6,14.76,.72,2.74,.28,'e72a27');box(19.7*s,8.6,14.76,2.75,.72,.29,'e72a27')}
})
// Radial glazing, white framing and growing benches

function windowPane(...a){obj(prism,...a)}
function frameBar(...a){obj(alloy,...a)}
local(631,-4.5,-175,.41,()=>{
 let arc=PI*.52
 for(let j=0;j<19;j++){
 let a=(j/18-.5)*arc
 local(34*Math.sin(a),0,25-34*Math.cos(a),-a,()=>{
 windowPane(0,2.18,0,3.18,4.48,18,'5a96b5')
 for(let s of [-1,1]){frameBar(1.47,2.3,9.04*s,.103,4.66,.13,ivory);frameBar(0,3.1,9.06*s,3.1,.089,.12,ivory)}
 for(let s of [-1,1]){windowPane(.81*s,4.85,0,1.93,.11,18.6,'8ac2de',0,0,-s*.49);frameBar(.81*s,4.94,9.22,1.93,.11,.09,ivory,0,0,-s*.49)}
 frameBar(0,5.37,0,.127,.117,18.4,ivory)
 for(let i=-3;i<=3;i++)frameBar(0,5.32,i*2.37,3.5,.073,.09,cream)
 })
 }
 for(let j=-6;j<=6;j++)local(j*3.61,0,8,0,()=>{
 windowPane(0,2,0,3.51,4,11.6,'5893ac');frameBar(1.77,2,5.89,.103,4.1,.1,ivory)
 for(let s of [-1,1])windowPane(.93*s,4.45,0,2.15,.15,12,'b3d8e9',0,0,-s*.5)
 frameBar(0,5,0,.15,.18,12.15,cream)
 for(let i=1;i<5;i++)frameBar(0,i*.86,5.89,3.61,.08,.15,cream)
 for(let i=0;i<5;i++)obj(leaf,(i-2)*.72,.68,6.7,1,1.33,1,pick(crown.camphor))
 })
 for(let j=-13;j<=13;j++)frameBar(j*1.8,2.1,13.89,.08,4.2,.12,ivory)
 box(0,2,14.48,6,4.3,2.2,glass);frameBar(0,4.26,14.62,7,.28,3,cream);for(let j=-2;j<=2;j++)frameBar(j*1.39,2.1,15.64,.123,4.17,.125,cream);frameBar(0,3.28,15.68,6,.13,.13,cream)
})
for(let [i,x,y,z,w,d,a] of GEO.wing)if(i===62)local(x,y,z,a,()=>{
 box(0,9.99,0,w,20.37,d,'b76442')
 box(0,.33,0,w+.2,1.32,d+.4,stone)
 stripeWindows(w,d,Math.round(w/3.5),5,3.86,2.72,'214d66')
 for(let s of [-1,1]){for(let j=-2;j<=2;j++)box(j*w/5,10,s*9.26,.53,19.81,.7,cream)
 for(let j=1;j<=5;j++)box(0,.61+j*3.82,s*9.14,w,.22,.28,ivory)
 local(s*(w/2+.07),0,0,s*PI/2,()=>{
 for(let q of [-1,1]){box(q*3,10,0,4.95,17,.33,glass);for(let j=1;j<6;j++)box(q*3,j*3.57,.2,5,.26,.42,stone)}
 })}
 trim(w,d,19.94);hip(w+1.5,d+1.6,20.84,2.8)
 for(let j=-4;j<=4;j++){box(j*4.6,23.51,0,2.1,1.21,1.64,stone);cyl(j*4.6,24.59,0,.76,1.61,'b1b5b3')}
 if(x>370&&x<400){
 box(0,6,9.56,21,11.5,1.35,glass)
 for(let j=-3;j<=3;j++)pillar(j*3.18,11,0,12,.79)
 box(0,12.36,11,22.5,1.83,3.17,brick);type('云南生物资源保护与利用国家重点实验室',0,12.46,12.65,20,1,'#fff1c9')
 stepsFront(21,.44,5,.155,11.5)
 }
})


// Grass and linework share a plane. The outer run-off strip stays unpainted.
function pitch(w,d,goal,large=false){
 let geo=new T.PlaneGeometry(w+1.8,d+1.8).rotateX(-PI/2)
 let grass=new T.ShaderMaterial({
 uniforms:{size:{value:new T.Vector2(w,d)},big:{value:large?1:0}},
 vertexShader:`varying vec2 localPt;
 void main(){localPt=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec2 size;uniform float big;varying vec2 localPt;
 void main(){
 vec2 p=abs(localPt);
 float a=size.x*mix(.247,.283,big),b=.5*size.y-mix(6.,16.,big);
 float m=min(abs(length(p)-mix(3.7,9.15,big)),p.y);
 m=min(m,max(p.x-a,abs(p.y-b)));
 m=min(m,max(b-p.y,abs(p.x-a)));
 m=max(m,max(p.x-.5*size.x,p.y-.5*size.y+.05));
 float aa=clamp(.69*fwidth(m),.025,.5),th=mix(.071,.109,big);
 float paint=(1.-smoothstep(th-aa,th+aa,m))*min(1.,th/aa*2.15);
 float stripe=smoothstep(-.08,.08,sin(localPt.y*31.41593/size.y));
 vec3 sod=mix(vec3(.036,.211,.095),vec3(.062,.297,.115),stripe);
 gl_FragColor=vec4(mix(sod,vec3(.71,.83,.61),paint*.84),.648);
 }`})
 let mesh=new T.Mesh(geo,grass);mesh.position.y=.095;mesh.applyMatrix4(root);scene.add(mesh)
 for(let s of [-1,1]){
 let hh=goal*.33+(!large?.56:0),ink='e5ede0'
 for(let k of [-1,1]){
 let x=goal*.5*k
 line(x,.12,d*.5*s,x,hh,d*.5*s,.106,ink)
 line(x,hh,d*.5*s,x,.12,(d*.5+1)*s,.061,ink)
 }
 box(0,hh,d*.5*s,goal,.113,.121,ink)
 for(let k=-10;k<=10;k++)line(k*goal/20,hh,d*.5*s,k*goal/20,.1,(d*.5+1)*s,.025,ivory)
 }
}

for(let [x,z] of GEO.fields)local(x,elevation(x,z)+.09,z,0,()=>pitch(69,105,7.32,true))
for(let [x,z,deg,w,d,Y,k] of GEO.venues)local(x,Y,z,deg*rad,()=>{
 box(0,-.66,0,w,1.35,d,k==='five'?'427442':'cd7858')
 if(k==='five'){
 for(let s of [-1,1])for(let i=-1;i<=1;i++)local(s*27,.13,i*33,PI/2,()=>pitch(29,46,4))
 for(let j=-4;j<=4;j++)plant(0,.1,j*11,5.1+rnd()*2,'hackberry')
 }else{
 let basket=k==='basket',ten=k==='tennis',cols=basket?4:ten?5:4,rows=k==='shuttle'?5:1
 for(let u=0;u<cols;u++)for(let v=0;v<rows;v++)local(w*((u+.5)/cols-.5),.08,d*((v+.5)/rows-.5),0,()=>{
 let a=basket?14.8:ten?10.9:6.1,b=basket?27.7:ten?23.77:13.4
 box(0,0,0,a+.67,.1,b+.54,ten?'3d827e':basket?'337e75':'518679')
 for(let s of [-1,1]){
 box(s*a/2,.095,0,.124,.068,b,ivory);box(0,.095,s*b/2,a,.068,.143,ivory)
 box(0,.095,s*(b/2-(basket?5.8:ten?5.47:1.34)),a,.067,.133,ivory)
 if(basket){
 box(0,.07,10.82*s,4.89,.027,5.8,'ca7256')
 cyl(0,1.9,14.21*s,.25,3.74,slate);box(0,3.46,13*s,1.83,1.02,.13,ivory)
 box(0,3.38,13.62*s,.23,.22,1.19,slate);ringAt(0,3.06,12.56*s,.24,.04,'d55836')
 }else{
 box(s*(a/2-(ten?1.34:.46)),.097,0,.12,.081,b,ivory)
 cyl(s*(a/2+.38),.73,0,.115,1.53,slate)
 }}
 if(basket){box(0,.1,0,a,.1,.14,cream);ringAt(0,.128,0,1.76,.088,cream)}
 else{box(0,.109,0,.106,.081,b-3,cream);box(0,ten?1.08:1.51,0,a+.84,.11,.102,ivory)}
 })
 }
 for(let side of [-1,1]){
 for(let i=-5;i<=5;i++){cyl(i*w*.1,1.86,side*d/2,.119,3.86,'31545a');cyl(side*w/2,1.86,i*d*.1,.119,3.86,'31545a')}
 for(let h of [.57,3.75]){box(0,h,side*d/2,w,.086,.094,'4b6463');box(side*w/2,h,0,.114,.094,d,'4b6463')}
 }
})
// Stepped curved west grandstand
local(900,-6.9,-99,0,()=>{
 for(let s of [-1,1])for(let j=0;j<17;j++)local(0,0,s*43,j*.076*s,()=>{
 for(let k=0;k<9;k++)box(-58-k*1.48,k*.41,0,1.5,1.12,4.66+k*.117,k%3?'cfc4b0':'9bb3bb')
 })
})




// 晚翠园
local(-675,-35,-354,-.584,()=>{
 box(0,-.29,0,38,1,31,'d8c6a9')
 function tiles(w,d,y,rise){
 for(let side of [-1,1]){
 for(let i=-9;i<=9;i++){
 let x=i*w/19,lift=Math.pow(Math.abs(i)/9,4)*rise*.29
 for(let j=0;j<4;j++){
 let a=j/4,b=(j+1)/4,py=t=>y+rise*(1-t)**1.55+lift*(.23+.77*t)
 let mid=side*d*.25*(a+b),dy=py(a)-py(b)
 box(x,(py(a)+py(b))/2,mid,w/19+.03,.19,Math.hypot(d/8,dy)+.053,'424858',side*Math.atan2(dy,d/8))
 for(let t of [-.31,.19])line(x+t*w/19,py(a)+.12,side*a*d/2,x+t*w/19,py(b)+.12,side*b*d/2,.081,'79848a')
 }}
 box(0,y+.015,side*(d/2-.11),w*.77,.29,.22,'543128')
 }
 box(0,y+rise+.21,0,w,.21,.22,'394550')
 }
 function portico(w,d,n){
 box(0,1.98,-1.26,w,3.77,.34,'fff6d6');box(0,.44,0,w,.51,d-.35,'a9a298')
 for(let j=0;j<n;j++){
 let x=w*((j+.5)/n-.5)
 if(j===Math.floor(n/2)&&w>30)continue
 box(x,2.23,-1,1.72,1.27,.21,'432b29')
 box(x,2.23,-.878,1.5,1.09,.13,'577457')
 for(let i=-3;i<=3;i++)box(x+i*.22,2.23,-.788,.05,1.08,.05,'593a32')
 box(x,2.27,-.71,1.61,.08,.07,'735140')
 }
 for(let j=0;j<=n;j++){let x=w*(j/n-.5)
 cyl(x,2.21,1.09,.203,3.33,'613328');cyl(x,.76,1.09,.38,.39,stone)
 box(x,3.58,1.09,.68,.26,.46,'8d4c2c')
 }
 box(0,3.76,1.1,w,.24,.26,'452826');tiles(w+1,d,3.93,1.14)
 }
 for(let a of [-1,1])local(a*16,0,0,-PI/2*a,()=>portico(26,4.2,8))
 local(0,0,-12,0,()=>portico(33,4.3,10))
 local(0,0,12,PI,()=>{for(let s of [-1,1])local(s*10,0,0,0,()=>portico(13,4.3,4))})
 box(0,1.09,-9,11,2.06,7,stone);box(0,2.29,-9,11.6,.36,7.5,cream)
 box(0,4.95,-10.13,10.77,5.48,.36,'f8eac8')
 for(let a of [-1,1]){
 cyl(a*4.9,4.78,-6,.41,5.4,'6c301d');cyl(a*4.9,2.69,-6,.72,.59,stone)
 for(let i=0;i<4;i++)box(a*4.9,6.64+i*.253,-6,.58+i*.38,.24,.65+i*.33,'813c20')
 }
 local(0,0,-8.62,0,()=>tiles(14.1,8.8,7.55,2.62))
  // The view from the lake now descends into the courtyard. Detail the timberwork at this scale.
 box(0,7.41,-5.92,10.7,.48,.5,'5c392a')
 for(const s of [-1,1]){
   for(let i=0;i<9;i++)box(s*4.25,.31+i*.122,-2.16-i*.32,2.04,.25+i*.244,.34,'c4b196')
   for(const x of [3.19,5.32])line(s*x,1.03,-2.05,s*x,3.03,-4.98,.103,'7b412d')
   for(let i=0;i<=4;i++)for(const x of [3.19,5.32])cyl(s*x,.76+.49*i,-2.22-i*.668,.087,.84,'6b3a2d')
   for(let j=0;j<3;j++)box(s*4.9,2.92+.24*j,-6,.46,.061,.46,'d3aa62')
   for(let i=1;i<=6;i++){
    let z=-9.52,x=s*(i-.5)*.81
    box(x,4.9,z,.817,4.86,.17,'713923')
    box(x,4.94,z+.11,.72,2.72,.1,'384949')
    for(let j=-2;j<=2;j++)box(x+.14*j,4.94,z+.191,.029,2.72,.05,'975433')
    for(let j=-4;j<=4;j++)box(x,4.94+.31*j,z+.186,.74,.034,.053,'ad6c39')
    for(let k of [3.045,6.83]){
     box(x,k,z+.12,.67,.71,.1,'a75732')
     box(x,k,z+.18,.57,.59,.053,'612f24')
     box(x,k,z+.22,.32,.32,.05,'975432',0,0,PI/4)
    }
   }
   for(let i=0;i<8;i++){
    let x=s*(i+.5)*.565
    box(x,6.96,-5.95,.523,.36,.21,'3a605a')
    box(x,6.97,-5.812,.24,.24,.055,'cc9e53',0,0,PI/4)
   }
 }
 for(let y of [2.51,3.53,6.41,7.27])box(0,y,-9.03,10.2,.12,.25,'472826')
 box(0,6.7,-5.94,9.68,.16,.28,'77372a')
 box(0,6.89,-5.57,3.91,1.24,.21,'4a2418')
 box(0,6.89,-5.454,3.77,1.134,.04,'e9ba64')
 type('晚翠园',0,6.89,-5.414,3.66,1.03,'#fff0ad','#331913')
 const plaque=scene.children[scene.children.length-1]
 plaque.material.transparent=false;plaque.material.depthWrite=true
 plaque.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a=.59;')}


 for(let s of [-1,1]){plant(10*s,.1,-3.7,5.83,'hackberry',true);plant(10*s,.1,7,5,'camphor',true)}
})
// 云山植物园分层种植，保留林间步径、观测区与院落
;(()=>{
 const routes=[]
 for(let [,,w,p] of GEO.roads)for(let i=1;i<p.length;i++){
 let [x,z]=p[i-1],[u,v]=p[i];if(Math.min(x,u)>560||Math.max(x,u)<-95||Math.min(z,v)>410||Math.max(z,v)<-70)continue
 routes.push([x,z,u-x,v-z,w/2])
 }
 function open(x,z,r){
 if(!insidePlan(GEO.garden,x,z)||!clearSite(x,z))return false
 if(Math.abs(x-225)<37&&Math.abs(z-150)<41||Math.hypot(x-150,z-211)<18||Math.abs(x-187)<26&&Math.abs(z-228)<12||x<65&&z<138||x<35&&z<248)return false
 for(let [u,v,a,b,w] of routes){let q=T.MathUtils.clamp(((x-u)*a+(z-v)*b)/(a*a+b*b+.00001),0,1)
 if((x-u-a*q)**2+(z-v-b*q)**2<(w+r)**2)return false}
 return true
 }
 let twig=new T.ConeGeometry(.5,1,5)
 function bamboo(x,z,hi=6){
 let y=elevation(x,z)
 for(let j=0;j<4;j++){
 let p=x+rnd()*1.5,q=z+rnd()*1.5,h=hi*(.61+rnd()*.55),dx=rnd()*.93
 line(p,y-.38,q,p+dx,y+h,q,.105,'729347')
 for(let t=2;t<=6;t++)obj(leaf,p+dx*t/6+Math.sin(t*4)*.38,y+h*t/6,q+.44*Math.cos(t*4),1.74,.54,.61,pick(['62973d','93b350','3f7846','9ebc6e']),.1,t*4,.46)
 }}
 function bush(x,z,w,blooms){
 let y=elevation(x,z)
 for(let n=0;n<3;n++){
 let p=x+Math.sin(n*2.1)*w*.4,q=z+Math.cos(n*2.1)*w*.4
 obj(leaf,p,y+w*.32,q,w*1.2,w*.86,w,pick(['26634b','347146','50894e','82a341']),.5,rnd(),.2)
 if(blooms)for(let j=0;j<4;j++)obj(leaf,p+w*.38*Math.cos(j*2),y+w*(.593+rnd()*.14),q+w*.33*Math.sin(j*2),w*.376,w*.3,w*.32,pick(blooms),rnd(),rnd())
 }}
 const azalea=['dc456a','f886a1','ff90a6','ec6a76'],camellia=['d72641','ec3b45','fc6f78'],pink=['e8aacc','b781d1','f3dbcd']
 for(let i=0;i<1860;i++){
 let x=32+rnd()*430,z=36+rnd()*314
 if(!open(x,z,1.6))continue
 let y=elevation(x,z),s=Math.sin(x*.064)+.84*Math.sin(z*.054+x*.024)
 if(s>.79&&i%6===0)bamboo(x,z)
 else if(i%4===0)plant(x,y-.13,z,5+rnd()*9,s>.4?'cedar':s<-.86?'pear':pick(['camphor','hackberry','cedar']))
 else if(i%4===1)bush(x,z,1.69+rnd()*1.84,s>.51?azalea:s<-.65?camellia:null)
 else obj(leaf,x,y+.55,z,3.8,2.36,4.6,pick(crown.hackberry),.2,rnd(),0)
 }
 local(187,22.06,228,.296,()=>{
 box(0,-.43,0,40,.78,3.36,'dfbd8d')
 for(let s of [-1,1]){
 for(let j=-38;j<=38;j++)for(let k=0;k<4;k++){
 let x=j*.49+(.5-rnd())*.3,z=s*(2.31+k*.87+rnd()*.52),h=.37+rnd()*.36+(.21*k)
 obj(leaf,x,h*.39,z,.99,h*1.38,.94,pick(crown.camphor),.4,rnd(),.4)
 if(k===2&&j%5===0){
 for(let a=0;a<8;a++)obj(twig,x+.24*Math.sin(a*2),.57,z+.25*Math.cos(a*2),.28,1.47,.38,'88bc55',0,2*a,.94)
 }else{
 let c=pick(Math.sin(j*.184+s)>.4?azalea:k===3?camellia:pink)
 for(let a=-1;a<=1;a++){
 let u=x+a*.22,v=z+.14*Math.sin(a*3+j),w=h+.19*rnd()
 obj(leaf,u,w,v,.32,.27,.31,c,a,rnd(),.2)
 if(k===0&&j%3===0){
 line(u,w,v,u,w+.58,v,.021,'659244')
 for(let l=0;l<6;l++)obj(twig,u+.058*Math.sin(l*3),w+.18+.08*l,v,.137,.196,.122,pick(pink),.41,l,.66)
 }}
 }
 }
 }
 for(let i=-3;i<=3;i++)for(let s of [-1,1])if(s<0||Math.abs(i)>2)plant(i*5+rnd(),-.12,s*(6.5+rnd()),4.5+rnd()*3,i%3?'pear':'cedar',true)
 for(let a of [-1,1]){box(4+a*1.61,.85,-2.46,.19,2.1,.18,'704427');box(4+a*1.61,1.92,-2.46,.25,.18,.28,stone)}
 box(4,1.41,-2.46,3.69,.83,.19,'754631');type('云山植物园',4,1.43,-2.34,3.29,.52,'#ffefb9')
 })
 for(let j=0;j<23;j++)bamboo(163+j*1.39,220-rnd()*3-(j-13)*.319,7.5)
})()

// Small sculptures with independent neck, ear, train and grazing motion.
const animalMat=new T.MeshBasicMaterial({side:T.DoubleSide})
animalMat.onBeforeCompile=p=>{
 p.vertexShader='varying vec3 onorm;\n'+p.vertexShader.replace('#include <project_vertex>', 'onorm=mat3(modelMatrix)*mat3(instanceMatrix)*normal;\n#include <project_vertex>')
 p.fragmentShader='varying vec3 onorm;\n'+p.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight*=.67+.48*smoothstep(-.4,.9,dot(normalize(onorm),normalize(vec3(-.6,1.,.4))));\n#include <opaque_fragment>\ngl_FragColor.a=.59;')
}
function part(parent,x,y,z,make){
 const group=new T.Group(),prev=pool,save=root
 parent.add(group);group.position.set(x,y,z);pool=new Map();root=new T.Matrix4()
 make()
 for(let {items,g} of pool.values()){
 let m=new T.InstancedMesh(g,animalMat,items.length)
 items.forEach(([v,c],i)=>{m.setMatrixAt(i,v);m.setColorAt(i,c)})
 group.add(m)
 }
 root=save;pool=prev
 return group
}
function soft(...p){obj(globeG,...p)}
function animal(x,y,z,a){
 const g=new T.Group();g.position.set(x,y,z);g.rotation.y=a;scene.add(g);return g
}
function peafowl(x,z,a,open){
 let b=animal(x,-29.68,z,a+(location.search.includes('capture')?PI:0))
 const jade='117756',lapis='1042ad',sky='139fe1',beak='d4bc83'
 part(b,0,0,0,()=>{
 for(let s of [-1,1]){
 line(.063*s,.28,0,.068*s,.126,-.048,.026,beak);line(.068*s,.126,-.048,.076*s,.024,.039,.026,beak)
 for(let i=-1;i<=1;i++)line(.076*s,.023,.039,.076*s+.046*i,.011,.147,.016,beak)
 soft(.125*s,.351,-.037,.154,.223,.47,jade,-.299,0,.05)
 for(let i=0;i<9;i++)soft(.179*s,.371+i*.003,-.192+i*.038,.078,.122,.083,i%2?'d5af59':'47907c',-.4)
 }
 soft(0,.324,.013,.335,.339,.62,lapis,-.21)
 if(!open)for(let j=-5;j<=5;j++)soft(j*.036,.219,-.65,.102,.063,1.34,Math.abs(j)%2?jade:'238778',-.25,-.03*j)
 })
 let neck=part(b,0,.396,.166,()=>{
 soft(0,.075,.057,.228,.324,.231,lapis,.38)
 soft(0,.231,.094,.136,.317,.139,'194dce',-.09)
 soft(0,.365,.104,.118,.248,.119,'1352cc',.19)
 soft(0,.47,.142,.152,.164,.227,sky)
 for(let s of [-1,1]){
 soft(s*.063,.475,.161,.038,.076,.158,'fff9eb',.2)
 soft(s*.077,.479,.183,.022,.043,.081,'052951')
 soft(s*.085,.486,.194,.016,.029,.033,'050c13');soft(s*.091,.491,.201,.009,.01,.012,'fffaf3')
 }
 obj(coneG,0,.461,.285,.08,.126,.072,beak,PI/2+.13)
 for(let i=-3;i<=3;i++){
 line(0,.539,.12,i*.031,.68,.074,.006,'194563');soft(i*.031,.68,.074,.031,.058,.029,'006392',0,0,-i*.19)
 }
 })
 let fan=part(b,0,.34,-.17,()=>{
 if(!open)return
 for(let k=0;k<4;k++){
 let n=33-5*k,r=1.33-.214*k
 for(let j=0;j<=n;j++){
 let t=(j/n-.5)*(PI*1.119-.037*k),s=Math.sin(t),c=Math.cos(t),v=-.119-.14*c+.097*k
 let feather=(u,d,w,l,h,color)=>obj(ball,s*u,c*u,v*u/r+d,w,l,h,color,0,0,-t)
 feather(r*.53,0,r*.156,r*.953,.043,[jade,'138e71','329553','1d8f66'][k])
 for(let j=0;j<3;j++){
  const u=r*(.74+j*.043)
  for(let side of [-1,1])line(s*u,c*u,v*u/r+.029,s*(u+.054)+side*c*.046,c*(u+.054)-side*s*.046,v*(u+.054)/r+.026,.005,j%2?'8ac682':'47ae88')
 }
 line(0,0,0,s*r,c*r,v+.034,.011,'c7b657')
 feather(r,.026,.126,.173,.048,'7db480')
 feather(r,.046,.109,.147,.044,'ffb838')
 feather(r-.006,.065,.088,.112,.032,'0c9bb9')
 feather(r-.016,.081,.058,.073,.025,'112463')
 }
 }
 })
 TICK.push(ms=>{let t=ms*.001+a;neck.rotation.y=.62*Math.sin(t*1.79);neck.rotation.x=.11*Math.cos(t*3.46);fan.rotation.z=.037*Math.sin(4*t);fan.scale.x=.966+.032*Math.sin(t*2.77)
 if(open&&location.search.includes("capture")){
   const bloom=T.MathUtils.smootherstep(ms,12060,12750)
   fan.rotation.x=-1.12*(1-bloom)-.046*Math.sin(5*t)
   fan.scale.x*=.59+.41*bloom
   fan.rotation.z+=.014*Math.sin(t*36)*bloom
 }})
}
function alpaca(x,z,a,col,shade,sz,phase){
 let b=animal(x,-26.28,z,location.search.includes("capture")?PI+a*.35:a);b.scale.setScalar(sz)
 part(b,0,0,0,()=>{
 soft(0,.756,0,.553,.676,1.01,col);soft(0,.777,-.337,.526,.567,.533,col)
 soft(0,.811,-.589,.184,.364,.174,col,.58)
 for(let s of [-1,1])for(let h of [-1,1]){
 let i=s*.152,k=.329*h+s*.038
 soft(i,.553,k,.186,.45,.245,col);soft(i,.284,k,.117,.51,.118,shade)
 soft(i,.074,k+.029,.141,.141,.197,'493836')
 for(let j=0;j<4;j++)soft(i,.46+j*.048,k,.178+.018*j,.14,.19,col)
 }
 for(let i=0;i<110;i++){
 let t=i*2.4,v=(rnd()-.5)*.94,f=Math.sqrt(1-(v/.644)**2)
 soft(.247*f*Math.cos(t),.77+.283*f*Math.sin(t),v,.133,.127,.153,i%6?col:shade)
 }
 })
 let head=part(b,0,.875,.296,()=>{
 soft(0,.219,.093,.341,.696,.344,col,.333)
 soft(0,.484,.151,.266,.478,.272,col,.079)
 for(let j=0;j<40;j++){let k=j/40
 soft((.14-.028*k)*Math.cos(j*2.4),k*.59,.054+k*.106+.126*Math.sin(j*2.4),.099,.132,.103,col)
 }
 soft(0,.689,.196,.338,.324,.363,col)
 soft(0,.642,.353,.234,.156,.193,'f3dec1')
 soft(0,.604,.353,.178,.104,.179,shade)
 for(let s of [-1,1]){
 soft(.115*s,.879,.142,.094,.26,.136,col,-.195,0,-s*.23)
 soft(.121*s,.892,.179,.063,.201,.087,'af7f72',-.196,0,-s*.23)
 soft(.133*s,.71,.292,.045,.061,.048,'20162a')
 soft(.143*s,.721,.309,.014,.016,.018,'fffbe6')
 soft(.038*s,.679,.433,.064,.039,.034,'45302d')
 line(0,.66,.45,0,.629,.452,.007,'503330')
 line(0,.629,.452,s*.029,.621,.446,.008,'503330')
 line(s*.029,.621,.446,s*.055,.633,.434,.008,'503330')
 }
 for(let j=0;j<14;j++)soft(.135*Math.sin(1.7*j),.807+rnd()*.047,.198+.112*Math.cos(1.7*j),.102,.099,.115,col)
 })
 TICK.push(ms=>{let t=ms*.001+phase;head.rotation.y=.41*Math.sin(t*1.97);if(phase===0&&location.search.includes("capture")){
 const follow=T.MathUtils.smootherstep(ms,14700,15200)*(1-T.MathUtils.smootherstep(ms,15800,16280))
 head.rotation.y=T.MathUtils.lerp(head.rotation.y,-.25+.62*T.MathUtils.smootherstep(ms,15050,15850),follow)
 head.rotation.z=-.126*T.MathUtils.smootherstep(ms,15200,15740)*follow
 }
 head.rotation.x=.09+.09*Math.cos(t*2.39)+(phase===3?1.99*T.MathUtils.smoothstep(Math.cos(t*1.64),-.55,.72):0)})
}
peafowl(-627,-174,.18,true);peafowl(-624.33,-173.75,-.28,false)
alpaca(-865,104,-.53,'fff3da','dec19a',1,0);alpaca(-866.69,104.32,.68,'b3784d','80543c',.939,3);alpaca(-863.45,103.49,-1.38,'f5dfa6','ac7243',.769,1)
for(let [x,y,z,w] of [[-865,-26.3,104,22],[-627,-29.7,-174,17]]){
 local(x,y,z,0,()=>{
 for(let s of [-1,1])local(0,0,0,s*PI/2,()=>{for(let j=-3;j<=3;j++)box(j*2,.57,w*.5,.167,1.41,.176,'845538')
 for(let t of [.51,1.04])box(0,t,w*.5,12,.14,.12,'c59865')})
 for(let j=0;j<=10;j++){box(w*(j/10-.5),.61,-6,.18,1.42,.18,'805338');if(j%2===0)plant((j<5?-1:1)*(w*.25+Math.abs(j-5)*w*.063),-.22,-8,4+rnd()*4,'hackberry',true)}
 for(let t of [.5,1.04])box(0,t,-6,w,.13,.13,'c19b73')
 for(let i=0;i<420;i++){let u=w*(rnd()-.5),v=rnd()*9-5
 if(Math.abs(u)<2.65&&Math.abs(v)<1.26)continue
 obj(coneG,u,.048,v,.086,.192,.111,'8ea73e',.25,rnd(),.49)
 if(i%7===1)obj(ball,u,.145,v,.088,.071,.114,'ffdd78')
 }
 })
}


// Corridor lighting follows the same metric coordinates as the roads.
// Precise fixtures are illustrative. Each point paints a pool into a shared light map.
const courtLight=(()=>{
 const layer=document.createElement('canvas')
 layer.width=3000;layer.height=1920
 const g=layer.getContext('2d')
 g.fillStyle='#000';g.fillRect(0,0,3000,1920);g.translate(1200,620)
 g.globalCompositeOperation='lighter'
 function poolAt(x,z,r,p=1){
  let c=g.createRadialGradient(x,z,0,x,z,r)
  for(let [t,v] of [[0,1],[.13,.76],[.35,.4],[.68,.114],[1,0]])c.addColorStop(t,'rgba(255,166,66,'+p*v+')')
  g.fillStyle=c;g.fillRect(x-r,z-r,2*r,2*r)
 }
 function street(x,z,w,major){
  poolAt(x,z,w,major?.89:.61)
  let y=elevation(x,z)
  if(major&&Number.isFinite(y)){cyl(x,y+2.4,z,.128,4.88,'203349');obj(ball,x,y+4.95,z,.64,.69,.64,white)}
 }
 for(let [,kind,width,P] of GEO.roads){
  if(width<3.4||kind==='steps')continue
  const major=width>=6.2
  let s=8
  for(let j=1;j<P.length;j++){
   const [x,z]=P[j-1],dx=P[j][0]-x,dz=P[j][1]-z,len=Math.hypot(dx,dz)
   if(len<.01)continue
   for(;s<len;s+=major?22:31){
    for(const k of (width>=11?[-1,1]:[1])){
     let a=x+(s*dx+k*dz*(width*.5+.63))/len,b=z+(s*dz-k*dx*(width*.5+.63))/len
     if(Math.abs(a+105)<12&&Math.abs(b-138)<13)continue
     street(a,b,major?15:10,major)
    }
   }
   s-=len
  }
 }
 for(const [x,z] of fixtureXZ)poolAt(x,z,15,.93)
 for(const [id,x,y,z,w,d,az] of GEO.wing){
   for(let side of [-1,1])for(let j=-w*.43;j<w*.46;j+=17){
    let a=side*(d*.5+1)
    poolAt(x+j*Math.cos(az)+a*Math.sin(az),z-j*Math.sin(az)+a*Math.cos(az),12,.53)
   }
 }
 function row(x,z,degrees,u,v,dx,dz,n,r){
   const s=Math.sin(degrees*rad),c=Math.cos(degrees*rad)
   for(let i=0;i<n;i++,u+=dx,v+=dz)poolAt(x+c*u+s*v,z-s*u+c*v,r,.88)
 }
 for(let k of [-1,1]){
  row(0,0,-162,k*22,166,0,11,24,13)
  row(0,0,-162,k*12,26,0,13,10,15)
  row(-33,506,-10,k*36,57,0,14,11,16)
  row(-231,282,-70,k*33,42,0,12,10,18)
  row(-33,506,-10,k*11,59,0,10,9,11)
 }
 row(-33,506,-10,-80,56,6.4,0,26,14)
 row(0,0,-162,-65,21,6,0,23,13)
 row(-231,282,-70,-54,26,6,0,19,16)
 const result=new T.CanvasTexture(layer);result.anisotropy=4
 return result
})()

// The west court complex. Local u follows the long axis, v points toward the south walk.
;(()=>{
 const theta=.372,tile='cf8655',masonry='b56440'
 function facade(length,levels,pitch,datum,law=false,front=false,skip=0){
  const n=Math.round((length-2)/3.38),span=(length-1.8)/n
  for(let i=0;i<n;i++){
   let x=span*(i+.5-n/2)
   if(Math.abs(x)<skip)continue
   box(x-span/2,levels*pitch/2+datum,.09,.26,levels*pitch,.22,'d59365')
   for(let f=0;f<levels;f++){
    let y=datum+pitch*(f+.5)
    if(f===0&&front&&Math.abs(x)<4.3)continue
    win(x,y,.04,span*.61,f===0?2.57:2.24,.44,false)
    box(x,y-1.28,.22,span*.72,.16,.45,ivory)
    if(f===levels-1){box(x,y+1.24,.17,span*.74,.14,.34,cream)}
    if(law)box(x,y,.33,span*.67,.095,.06,'5b3928')
   }
  }
  if(front){
   for(let k of [-1,1]){
    let u=k*2.16
    box(u,datum+1.62,.09,3.55,3.3,.42,'492e23')
    for(let t of [-1,1])box(u+t*.75,datum+1.48,.35,1.37,2.79,.13,'233845')
    box(u,datum+3.57,.95,4.35,.3,2.45,'5e3927',.14)
    for(let a of [-1.8,1.8])line(u+a,datum+2.42,.21,u+a,datum+3.27,1.82,.13,'6f4530')
   }
   stairs(10,.44,0,datum,7,3.33)
  }
 }
 function wingBody(w,d,levels,datum,law,entrance,omit){
  const dz=3.84,h=datum+levels*dz
  box(0,h*.5,0,w,h,d,masonry);box(0,datum*.5,0,w+.14,datum,d+.14,'9f7e69')
  for(let y of [datum,h-1])box(0,y,0,w+.51,.26,d+.51,'e2c49f')
  corn(w,d,h);hip(w+1.35,d+1.35,h+.78,3.48,0)
  for(let i=0;i<4;i++){
   if(i===omit)continue
   local(0,0,0,i*PI*.5,()=>local(0,0,(i%2?w:d)*.5,0,()=>facade(i%2?d:w,levels,dz,datum,law,i===entrance)))
  }
 }
 local(-340,-15,414,theta,()=>{
  wingBody(66,19.5,4,1.27,false,2,0)
  local(9,0,9.75,0,()=>facade(43,4,3.84,1.27))
  local(-21.5,0,27.875,0,()=>wingBody(23,36.25,4,1.27,false,-1,2))
  local(-21.5,0,9.75,0,()=>box(0,8.25,0,22.98,16.5,1.02,masonry))
  local(0,0,-10,PI,()=>{
   box(0,5.89,0,12,7.34,.68,'824527')
   for(let k=-2;k<=2;k++)portal(k*2.17,1.36,.51,1.87,4.21)
   for(let k of [-5.52,-3.28,3.28,5.52])pillar(k,1.29,1.22,6.24,.62)
   box(0,7.7,1.05,12.38,.44,2.87,ivory)
   type('中山邦翰楼',0,6.42,.51,8.45,1.22,'#ffe4a7','#673524')
  })
  // Rounded terminal bay on the courtyard return.
  local(-26,0,41,0,()=>{
   cyl(0,8.12,0,15.7,16.36,'c27651')
   for(let f=0;f<4;f++){
    cyl(0,1.1+3.84*f,0,16.12,.25,ivory)
    for(let j=-5;j<=2;j++)local(0,0,0,j*.329,()=>win(0,3.05+3.84*f,7.8,1.48,2.17,.45,false))
   }
   cyl(0,16.62,0,16.62,.75,ivory);obj(coneG,0,18.44,0,16.92,3.24,16.92,tile)
  })
  local(6,.15,22,0,()=>{cyl(0,0,0,9.2,.6,'b39b81');cyl(0,.34,0,7.56,.42,'588149');obj(ball,0,1,0,3,1.8,3,'45804d')})
 })
 local(-260,-15,407,theta,()=>{
  local(10,0,5,0,()=>wingBody(20,46,3,1.23,true,-1,3))
  local(-13.75,0,-8.5,0,()=>wingBody(27.5,19,3,1.23,true,2,1))
  local(0,0,14.5,-PI/2,()=>{
    facade(25,3,3.84,1.23,true,true)
    type('云南大学法学院',0,5.16,.51,8.9,1.2,'#ffdfab','#5c2d21')
  })
  local(-14,0,-18.44,PI,()=>type('法学院',0,5.2,0,5.5,1.32,'#ffe8b3','#652e22'))
 })
 // West-facing portico sits behind its forecourt, outside the OSM canopy outline.
 local(-245.75,-15,455.3,theta-PI/2,()=>{
  box(0,1,0,20.65,2.26,42,'bca17e')
  box(0,6.73,0,20.55,9.26,42,'dca971')
  box(0,2.22,0,21.1,.39,42.45,ivory)
  for(let side of [-1,1])local(side*10.28,0,0,side*PI/2,()=>{
    for(let k=-4;k<=4;k++){
     portal(k*4.39,3.2,.15,2.53,6.67)
     for(let q of [-1,1])box(k*4.39+q*1.56,6.72,.06,.41,8.51,.32,'edcca0')
    }
    for(let y of [2.86,10.62])box(0,y,.19,42,.25,.56,ivory)
  })
  corn(20.86,42.1,11.31);hip(21.75,42.92,12.1,3.36)
  for(let j=-2;j<=2;j++){portal(j*3.34,2.51,21.19,2.27,7.47);box(j*3.34,4,21.31,2.16,3.31,.25,'523428')}
  box(0,1.2,23.5,21.6,2.45,5.5,'d2b99a')
  for(let j=-2.5;j<=2.5;j++)pillar(j*3.34,24.81,2.41,9.52,1.12)
  box(0,12,23.25,21.46,.84,6.04,ivory)
  box(0,12.77,23.35,21.5,1.05,6.05,'e2bd89')
  pediment(21.4,14.08,26.55,3.6)
  type('模拟法庭',0,12.71,26.43,6.17,.91,'#61361e')
  local(0,14.17,26.91,0,()=>{
   const metal='634226'
   cyl(0,1,0,.12,2,metal);box(0,.93,0,3.37,.116,.12,metal);box(0,.06,0,1.21,.14,.19,metal)
   for(let k of [-1,1]){for(let q of [-1,1])line(k*1.34,.99,0,k*1.34+q*.52,.2,0,.064,metal);obj(ball,k*1.34,.17,0,1.19,.29,.28,metal)}
  })
  stairs(19,26.2,0,2.43,14,8.16)
  box(0,.06,36.69,21.1,.15,4.91,'d0bba3')
  for(let k of [-1,1])for(let j=0;j<5;j++){
   let y=2.39-.49*j,z=26.84+j*1.63
   cyl(k*8.53,y+.28,z,.95,.64,'83492c');obj(leaf,k*8.53,y+.92,z,1.19,1.1,1.18,'51833d')
  }
 })
})()


nanYuan()
finish()


// Only the title changes at the listed times. The camera remains on one continuous path.
const beat=500
const itinerary=[
 [0,'云南大学 · 呈贡校区'],
 [1.5,'北门'],
 [4,'明远楼'],
 [7,'泽湖'],
 [9.5,'晚翠园'],
 [12,'孔雀园'],
 [14.5,'实验场'],
 [16.25,'梓苑'],
 [17.25,'桦苑足球场'],
 [19,'楠苑体育场'],
 [21,'楠苑'],
 [22.5,'格物楼樱花道'],
 [23.5,'东部教学区'],
 [24.75,'校医院'],
 [25.75,'东门体育馆'],
 [27,'呈东体育场与云湖'],
 [28.25,'温室'],
 [30,'国重大楼'],
 [31.5,'云山天文台'],
 [32.5,'云山植物园'],
 [34,'钟楼'],
 [39,'明远楼'],
 [42,'北门中轴'],
 [43.5,'文典广场'],
 [45.5,'云大会堂'],
 [47,'法学院'],
 [48,'模拟法庭'],
 [49,'图书馆西翼'],
 [50.5,'图书馆喷泉'],
 [53,'云南大学图书馆'],
 [55.5,'图书馆穹顶'],
 [58,'云南大学 · 呈贡校区']
]
const names=itinerary.map(v=>v[1])
function sceneTime(ms){
 const k=Math.max(0,itinerary.findLastIndex(v=>v[0]*1000<=ms)),r=ms*.001-itinerary[k][0]
 return {k,b:ms/beat,r:r*2,u:r/((itinerary[k+1]?.[0]??60)-itinerary[k][0])}
}
// Seconds, X east, Z south, altitude, bearing, dip, horizontal FOV, bank.
// The fifth column is unwrapped below, so a north crossing takes the short arc.
const pathKeys=[
 [0,55,-226,2250,162,74,78,0],
 [1,-137,-535,737,162,65,88,-6],
 [1.76,-193,-596,155,162,39,97,-4],
 [2.5,-174,-535,-6,162,14,91,0],
 [3,-158,-487,-30,162,3,85,0],
 [3.65,-139,-427,-33,162,-5,95,0],
 [4.55,-99,-305,-14,162,-9,99,1],
 [5.5,-54,-166,10,164,-1,94,4],
 [6.15,-39,-92,26,180,8,88,10],
 [6.48,-59,-52,37,218,20,96,23],
 [7.02,-175,-85,46,262,19,103,18],
 [7.62,-346,-178,9,289,18,96,6],
 [8.03,-446,-215,-26,293,13,85,2],
 [8.28,-462.6,-223.4,-30.43,300,10,65,1],
 [8.54,-465.2,-223.55,-30.99,305,7,55,0],
 [9,-466.42,-223.25,-31.13,340,5,56,0],
 [9.36,-467.15,-223.35,-30.84,326,9,63,-3],
 [9.54,-486,-234,-22,304,12,91,-6],
 [9.89,-601,-298,-5,304,18,98,-4],
 [10.15,-649,-333,-16.4,305,27,84,2],
 [10.38,-668.9,-344.6,-24.5,342,15,78,7],
 [10.68,-675.5,-347,-28.1,17,2,77,3],
 [11.03,-679.15,-350,-28.78,40,3,73,0],
 [11.29,-680.7,-350.35,-25.1,55,18,77,5],
 [11.57,-685,-334,-12,110,33,99,20],
 [11.92,-656,-237,-4,159,27,96,12],
 [12.09,-631,-193,-17,167,32,88,5],
 [12.24,-627.63,-180,-26.64,173,17,77,1],
 [12.46,-627.61,-177.32,-28.53,170,5,70,1],
 [12.82,-627.13,-176.4,-28.77,177,1,80,0],
 [13.23,-626.58,-176.20,-28.83,191,0,79,0],
 [13.46,-626.22,-176.46,-28.1,198,14,76,4],
 [13.78,-633,-162,-14,213,24,98,11],
 [14.18,-736,-39,35,222,23,105,9],
 [14.55,-845,64,1,211,28,99,-3],
 [14.83,-864.47,97,-23,191,16,76,-5],
 [15.05,-864.2,100.99,-24.84,199,4,69,-2],
 [15.38,-864.48,101.54,-24.84,193,1,62,0],
 [15.73,-865.09,101.85,-24.78,177,0,59,0],
 [16.02,-865.88,101.24,-24.36,161,12,66,-4],
 [16.29,-858,113,-10,134,22,95,-17],
 [16.69,-730,250,84,132,28,104,-4],
 [17.51,-527,525,68,151,27,95,5],
 [18.06,-474,636,46,143,19,98,-11],
 [18.84,-354,802,110,133,31,100,-12],
 [19.64,-231,923,134,112,43,96,-17],
 [20.36,-58,1010,95,74,41,98,-23],
 [21,65,941,103,35,29,99,-20],
 [21.8,181,789,85,27,31,93,-6],
 [22.53,245,625,43,38,24,89,9],
 [23.05,307,553,31,52,21,94,10],
 [23.84,455,444,80,61,20,102,5],
 [24.55,687,314,97,60,21,100,-5],
 [25.29,898,219,57,47,22,95,-14],
 [26,1048,117,65,3,29,96,-18],
 [26.62,1124,-5,83,333,41,97,-18],
 [27.26,1067,-148,113,273,30,98,-23],
 [27.95,887,-180,96,257,36,94,1],
 [28.83,684,-134,39,290,28,89,12],
 [29.55,550,-118,68,240,28,98,-16],
 [30.52,432,-20,73,223,37,96,2],
 [31.46,308,97,69,233,19,90,11],
 [32.16,244,136,52,248,23,84,10],
 [32.75,204,165,49,232,23,93,-8],
 [33.46,138,212,57,265,22,96,15],
 [34.14,30,188,78,289,19,94,11],
 [34.95,-62,143,56,270,21,93,-5],
 [35.48,-88,141,38,286,9,94,9],
 [35.72,-96.5,143.1,33,320,2,91,12],
 [35.88,-102.84,144.65,31.9,342,0,87,10],
 [36.05,-110.1,147.35,31,4,-3,93,12],
 [36.52,-131,155,28,54,-12,90,17],
 [37.26,-161,137,44,89,-5,79,10],
 [38,-175,85,81,119,25,91,5],
 [38.57,-158,14,97,110,27,96,-13],
 [39.42,-129,-72,64,126,20,87,4],
 [40.24,-48,-119,28,158,6,78,10],
 [41.08,23,-90,19,199,1,89,18],
 [41.65,71,-68,44,259,17,99,23],
 [42.37,75,-32,86,315,20,96,12],
 [43.2,-66,6,123,284,35,101,-18],
 [44,-265,119,81,222,24,99,-17],
 [44.8,-373,267,29,143,19,93,-21],
 [45.42,-370,341,8,82,6,82,-10],
 [46.14,-320,321,4,67,1,81,-4],
 [46.82,-295,307,23,97,17,96,16],
 [47.37,-308,376,33,133,32,88,8],
 [48,-303,453,17,98,25,86,-14],
 [48.42,-285,488,8,50,24,87,-13],
 [48.92,-225,551,64,84,19,96,14],
 [49.66,-181,653,52,71,16,98,-14],
 [50.34,-133,696,25,51,11,93,-17],
 [51.2,-75,727,10,16,5,88,-10],
 [52.02,-55,712,4.8,3,1,85,0],
 [52.93,-57,670,6.7,9,0,90,4],
 [53.8,-51,618,16,9,1,87,2],
 [54.44,-49,582,36,11,16,94,6],
 [55.26,-72,540,61,44,27,88,13],
 [56.05,-66,489,77,111,37,93,17],
 [56.87,-7,461,121,161,54,94,11],
 [57.65,66,411,319,184,64,94,6],
 [58.5,149,207,902,172,72,91,-5],
 [59.36,129,-87,1871,161,74,83,-2],
 [60,55,-226,2250,162,74,78,0]
]
for(let i=1;i<pathKeys.length;i++){
 let a=pathKeys[i],h=pathKeys[i-1][4]
 a[4]=h+((a[4]-h+900)%360)-180
}


const cam=new T.PerspectiveCamera(30,2,.1,7200)
// Shape-preserving cubic tangents give continuous speed and bounded altitude.
// The heading differs by one revolution at the seam, but its rate also matches.
const tangent=pathKeys.map((p,i,K)=>p.map((z,j)=>{
 if(!j)return 1
 if(i===0||i===K.length-1){let a=K[i===0?0:i-1],b=K[i===0?1:i];return (b[j]-a[j])/(b[0]-a[0])*.47}
 let last=K.length-1,a=K[i-1],b=K[i+1],h=p[0]-a[0],g=b[0]-p[0]
 let u=(z-a[j]-(i===0&&j===4?360:0))/h,v=(b[j]-z-(i===last&&j===4?360:0))/g
 if(u*v<=0)return 0
 return 3*(h+g)/((2*g+h)/u+(g+2*h)/v)
}))
function poseAt(ms){
 const t=ms*.001,i=Math.max(0,Math.min(pathKeys.length-2,pathKeys.findLastIndex(v=>v[0]<=t)))
 const a=pathKeys[i],b=pathKeys[i+1],dt=b[0]-a[0],u=(t-a[0])/dt,q=1-u
 return a.map((v,j)=>v+(b[j]-v)*u*u*(3-2*u)+dt*u*q*(q*tangent[i][j]-u*tangent[i+1][j]))
}
// Short symmetric shutter smoothing suppresses sharp acceleration around pivots.
function shotAt(ms){
 const v=poseAt(ms),w=1-T.MathUtils.smoothstep(Math.abs(ms-35880),80,510)
 const reach=Math.min(192-141*w,ms,60000-ms,192-90*T.MathUtils.smoothstep(ms,7660,8100)*(1-T.MathUtils.smoothstep(ms,16100,16600)))
 if(reach<1)return v
 const out=v.map(x=>x*20)
 for(let i=1;i<=3;i++){
  const a=poseAt(ms-i*reach/3),b=poseAt(ms+i*reach/3)
  const c=[0,15,6,1][i]
  for(let j=0;j<v.length;j++)out[j]+=c*(a[j]+b[j])
 }
 const view=out.map(x=>x/64)
 const [t,x,z,y,h,d]=view
 // Follow a moving subject on an arc. Fade to the outbound heading before overtaking it.
 for(const [a,b,c,e,tx,ty,tz] of [
  [7.64,8.22,9.17,9.43,-465.89+.42*(t-11.2),-31.24,-226+.08*Math.sin(1.6*(t-11.2))],
  [10.06,10.44,10.98,11.37,-671.92,-29.18,-358.65],
  [11.97,12.31,13.24,13.49,-627,-28.79,-174],
  [14.51,15.01,15.82,16.08,-864.94,-25.09+.33*T.MathUtils.smoothstep(t,14.92,15.5),103.53]
 ]){
   const k=T.MathUtils.smoothstep(t,a,b)*(1-T.MathUtils.smoothstep(t,c,e))
   if(!k)continue
   const dir=Math.atan2(tx-x,z-tz)/rad
   view[4]+=((dir-h+900)%360-180)*k
   view[5]+=(Math.atan2(y-ty,Math.hypot(tx-x,z-tz))/rad-d)*k
 }
 return view
}
const JIT=[0,0];window.setJitter=(x,y)=>{JIT[0]=x*2/PW;JIT[1]=y*2/PH}
function place([t,x,z,y,heading,dip,hf,roll]){
 const agl=Math.max(3,y-(elevation(x,z)||0))
 artFocus=T.MathUtils.clamp(agl/Math.max(.22,Math.sin(dip*rad)),23,3800);cine=true
 for(const [start,end,ax,az] of [[8.33,9.39,-466+.42*(t-11.2),-226],[12.33,13.42,-627,-174],[14.99,16.03,-865,103.54]]){
   const w=T.MathUtils.smoothstep(t,start-.34,start)*(1-T.MathUtils.smoothstep(t,end,end+.29))
   artFocus=T.MathUtils.lerp(artFocus,Math.hypot(x-ax,z-az),w)
 }
 cam.position.set(x,y,z);cam.rotation.set(-dip*rad,-heading*rad,-roll*rad,'YXZ')
 cam.fov=2*Math.atan(Math.tan(hf*rad*.5)/ASPECT)/rad
 cam.near=Math.max(.14,agl*.016);cam.far=7200;cam.updateProjectionMatrix()
 cam.projectionMatrix.elements[8]+=JIT[0];cam.projectionMatrix.elements[9]+=JIT[1]
 cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.updateMatrixWorld()
}


window.probe=ms=>{place(shotAt(ms));return [[0,30,0],[-37,40,520],[-120,60,210]].map(a=>new V(...a).project(cam).toArray())}
let manualDay=null
function weather(t){
 let {k,u}=sceneTime(t*1000)
 let day=t<35.89?1:0
 let v=manualDay??day;sunup.value=v;post.uniforms.day.value=v;post.uniforms.tl.value=t;post.uniforms.cloudTime.value=9.55*Math.sin(t*PI/30)
 post.uniforms.morning.value=manualDay===null?1:0
}
TICK.push(t=>weather(t*.001))

// ---------- illustration pass ----------
// Colour, surface direction + depth, and a shadow mask are rendered separately; a final pass draws the ink lines
// wherever depth or surface direction changes (so lines also appear where things meet, e.g. a cone on the road),
// with noise-varied weight and a slight wobble, and hatches the cast shadows with light strokes, like the reference.
const colorRT = new THREE.WebGLRenderTarget(PW, PH, { samples: 0, type: THREE.HalfFloatType });
const nrmRT = new THREE.WebGLRenderTarget(PW, PH, { type: THREE.HalfFloatType }); nrmRT.depthTexture = new THREE.DepthTexture(PW, PH, THREE.FloatType);
const shdRT = new THREE.WebGLRenderTarget(PW, PH);
const albRT = colorRT;   // flat colours only (no sun): where one colour meets another, ink a line, like the reference
const normalMat = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide });
const shadowMat = new THREE.MeshLambertMaterial({ color: "#ffffff" });
const outline=document.createElement('canvas');outline.width=1950;outline.height=1400
const oc=outline.getContext('2d');oc.fillStyle='#000';oc.fillRect(0,0,1950,1400);oc.fillStyle='#fff';oc.beginPath()
for(let [x,z] of GEO.bounds)oc.lineTo((x+1700)*.5,(z+1050)*.5)
oc.closePath();oc.shadowColor='white';oc.shadowBlur=15;oc.fill()
const border=new T.CanvasTexture(outline)
const post = new THREE.ShaderMaterial({ uniforms: { press:printMode,focusD:{value:160}, morning:{value:0},cloudTime:{value:0},courtIllum:{value:courtLight},zoneMap:{value:border},day:{value:0}, tC: { value: colorRT.texture }, tN: { value: nrmRT.texture }, tD: { value: nrmRT.depthTexture }, tS: { value: shdRT.texture }, tA: { value: albRT.texture }, invVP: { value: new THREE.Matrix4() }, sunDir: { value: new THREE.Vector3() }, camPos: { value: new THREE.Vector3() }, VP: { value: new THREE.Matrix4() }, tl: { value: 0 }, camRot: { value: new THREE.Matrix3() },
    res: { value: new THREE.Vector2(PW, PH) }, sky: { value: new THREE.Color("#DA3704") }, dbg: { value: 0 }, near: { value: .1 }, far: { value: 100 }, ink: { value: new THREE.Color("#0b0b14") } },
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",
  fragmentShader: `
    uniform sampler2D tC, tN, tD, tS, tA; uniform mat4 invVP; uniform mat3 camRot; uniform vec3 sunDir; uniform vec3 camPos; uniform mat4 VP; uniform sampler2D courtIllum;uniform sampler2D zoneMap;uniform float cloudTime;uniform float morning;uniform float day;uniform float tl; uniform vec2 res; uniform float near, far; uniform vec3 ink, sky; uniform float dbg; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    float lin(float d){ return near * far / (far - d * (far - near)); }
    vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1./2.4)) - .055, step(.0031308, c)); }
    // Lines where depth or surface direction changes. Depth uses the second difference (z+ + z- - 2z): a flat surface,
    // even one seen almost edge-on like the road from knee height, has none, so it isn't inked by mistake.
    float ecol;   // colour-boundary part of the last edgeAt, kept apart so ground markings can be drawn lighter
    float edgeAt(vec2 uv, float r, float cdens){
      vec2 px = r / res; vec3 ac = texture2D(tA, uv).rgb; float dc = texture2D(tD, uv).r; bool skyC = dc > .99999; float zc = lin(dc); vec3 nc = texture2D(tN, uv).xyz * 2. - 1.;
      float e = 0.; ecol = 0.;
      for (int k = 0; k < 4; k++) { float a = float(k) * .785398; vec2 o = vec2(cos(a), sin(a)) * px;
        float d1 = texture2D(tD, uv + o).r, d2 = texture2D(tD, uv - o).r;
        bool s1 = d1 > .99999, s2 = d2 > .99999;
        if (skyC != s1 || skyC != s2) { e = 1.; continue; }
        if (skyC) continue;
        float z1 = lin(d1), z2 = lin(d2);
        float kz = 1. + zc / 12.;                                       // far away, depth precision drops: demand a bigger jump
        e = max(e, smoothstep(.006 * kz, .02 * kz, abs(z1 + z2 - 2. * zc) / zc));
        vec3 n1 = texture2D(tN, uv + o).xyz * 2. - 1., n2 = texture2D(tN, uv - o).xyz * 2. - 1.;
        e = max(e, smoothstep(.25, .5, 1. - min(dot(nc, n1), dot(nc, n2))));
        vec3 a1 = texture2D(tA, uv + o).rgb, a2 = texture2D(tA, uv - o).rgb;   // colour boundaries (window bars, frames, trim, stripes)
        float dcol = max(length(a1 - ac), length(a2 - ac));
        ecol = max(ecol, smoothstep(.07, .11, dcol) * cdens); }
      return e; }
    // Dusk sky looked up by view DIRECTION (not screen position), so clouds stay put in the world while the camera moves:
    // deep blue overhead to a warm peach horizon, flat anime clouds with pink undersides and a lit rim.
    float fbm(vec2 p){ float a = .5, v = 0.; for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 17.1; a *= .5; } return v; }

// 滇印 · colours below are mixed as printing inks in display space
uniform float press;
uniform float focusD;
float grain(vec2 v){
 vec3 u=fract(v.xyx*vec3(.1031,.1030,.0973));u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);
}
float fleck(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(grain(i),grain(i+vec2(1,0)),u.x),mix(grain(i+vec2(0,1)),grain(i+1.),u.x),u.y);
}
float wash(vec2 p){
 return .56*fleck(p)+.28*fleck(p*2.21+5.34)+.16*fleck(p*4.79+3.1);
}
float value(vec3 a){return dot(a,vec3(.26,.65,.09));}
float stepInk(float v,float k){return smoothstep(k-.04,k+.04,v);}
vec3 layers(vec3 a,vec3 b,vec3 c,float x){
 return mix(mix(a,b,smoothstep(.08,.6,x)),c,smoothstep(.55,.98,x));
}
vec3 airColor(float h){
 vec3 m=vec3(.118,.196,.37);
 vec3 apricot=vec3(1.,.76,.55);
 vec3 aqua=vec3(.77,.896,.875);
 return layers(m,apricot,aqua,h);
}
vec3 lithoSky(vec3 ray,float m){
 float y=ray.y;
 vec3 base=airColor(m);
 vec3 top=layers(vec3(.009,.024,.10),vec3(.20,.43,.58),vec3(.042,.434,.626),m);
 vec3 c=mix(base,top,smoothstep(-.018,.335,y));
 vec2 az=ray.xz;
 float turn=dot(az,vec2(.914,.406));
 vec2 p=vec2(turn*.73+ray.x*.125,y);
 float bank=wash(p*vec2(5.,19.)+vec2(tl*.019,7.4));
 float wisps=wash(p*vec2(22.,74.)+bank*1.8+vec2(tl*.047,7.4));
 float cl=bank*.76+wisps*.24-.12*smoothstep(.20,.55,y);
 vec3 cloud=layers(vec3(.149,.226,.401),vec3(1.,.873,.684),vec3(1.,.978,.856),m);
 c=mix(c,cloud,.54*smoothstep(.46,.479,cl)+.37*smoothstep(.54,.551,cl));
 vec3 axis=normalize(mix(vec3(.645,.29,1.),vec3(.50,.266,-1.),smoothstep(.56,.88,m)));
 float dd=length(ray-axis),sun=1.-smoothstep(.064,.0655,dd);
 c+=vec3(.205,.119,.05)*exp(-dd*7.);
 c=mix(c,mix(vec3(.935,.946,1.),vec3(1.,.935,.667),m),sun*(1.-.68*stepInk(cl,.555)));
 c+=.044*vec3(1.,.86,.65)*(1.-smoothstep(.0,.0018,abs(dd-.077)));
 float ridge=.008+.055*wash(az*8.+3.5)+.018*wash(az*38.);
 vec3 farRidge=layers(vec3(.115,.21,.314),vec3(.57,.55,.628),vec3(.354,.67,.73),m);
 c=mix(c,mix(base,farRidge,.63),1.-smoothstep(ridge+.018,ridge+.0195,y));
 float hill=.009+.056*wash(az*11.+23.)+.008*fleck(az*81.);
 c=mix(c,farRidge,1.-smoothstep(hill,hill+.001,y));
 return c;
}
// Two banks at different depths. Blend only outside the campus distance mask.
vec2 billow(vec2 p){
 vec2 cell=floor(p);
 float height=-2.,tone=0.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
  vec2 id=cell+vec2(float(i),float(j));
  vec2 q=p-id-.14-.72*vec2(grain(id+7.5),grain(id-18.33));
  float r=.29+.43*grain(id+14.61);
  float h=r*r-dot(q,q);
  float a=smoothstep(-.065,.065,h-height);
  tone=mix(tone,dot(q,vec2(-.63,-.94))+.32*r,a);
  height=mix(height,h,a)+.048*a*(1.-a);
 }
 return vec2(height,tone);
}
vec3 seaOfClouds(vec3 color,vec3 w,vec3 ray,bool sk,bool linearSpace){
 if(ray.y>-.002||camPos.y< -42.)return color;
 vec2 uv=(w.xz+vec2(1700.,1050.))/vec2(3900.,2800.);
 float zone=sk?0.:texture2D(zoneMap,vec2(uv.x,1.-uv.y)).r;
 float alpha=(1.-smoothstep(.12,.91,zone))*smoothstep(-42.,12.,camPos.y);
 if(alpha<.001)return color;
 vec2 p=(camPos.xz-ray.xz*(camPos.y+64.)/ray.y+vec2(-2.6,1.04)*cloudTime)/294.;
 vec2 f=p-ray.xz*1.12/ray.y+.002*cloudTime;
 float sw=wash(.65*p);
 vec2 back=billow(f*.78+3.);
 vec2 nearCloud=billow(p+.15*sw);
 vec2 whorl=billow(2.33*p+.16*sw);
 float rim=nearCloud.x+.36*whorl.x+.62*(sw-.51);
 float shade=.5+nearCloud.y+.39*whorl.y+.27*rim;
 float detail=wash(6.6*p);
 vec3 blue=vec3(.32,.679,.825);
 vec3 mist=vec3(.726,.884,.927);
 vec3 ivory=vec3(1.,.995,.918);
 vec3 base=mix(blue,mist,.39+.45*back.y+.14*detail);
 base=mix(base,mix(mist,ivory,.50+.39*back.y),smoothstep(-.15,.22,back.x)*.88);
 vec3 bank=layers(vec3(.465,.73,.852),vec3(.879,.955,.943),ivory,shade+.16*(detail-.5));
 bank=mix(bank,ivory,(1.-smoothstep(-.017,.057,rim))*.81);
 vec3 skybank=mix(base,bank,smoothstep(-.03,.004,rim));
 skybank=mix(skybank,vec3(.87,.937,.896),1.-smoothstep(.01,.21,-ray.y));
 skybank=mix(skybank*vec3(.064,.142,.285),skybank,smoothstep(.07,.65,day));
 skybank=mix(skybank,vec3(1.,.676,.481),.31*(1.-smoothstep(.04,.35,abs(day-.5))));
 return mix(color,linearSpace?pow(skybank,vec3(2.2)):skybank,alpha*smoothstep(.002,.052,-ray.y));
}


vec3 printAt(vec3 processed, vec3 world, vec3 n, float z, bool skyPix, float edges, float shadow, float foot){
 vec2 px=vUv*res;
 float dawn=smoothstep(.09,.91,day);
 float light=smoothstep(.14,.39,day);
 float golden=1.-smoothstep(.05,.36,abs(day-.49));
 vec3 paper=vec3(1.,.953,.805);
 vec3 darkInk=mix(vec3(.026,.075,.164),vec3(.048,.184,.234),light);
 vec3 inkBlue=vec3(.07,.337,.42);
 vec3 fog=airColor(dawn);
 vec3 dir=normalize(world-camPos);
 vec4 cr=texture2D(tC,vUv);
 vec3 rgb=toSRGB(clamp(cr.rgb,0.,1.));
 float lum=value(rgb);
 float plane=1.-smoothstep(.036,.265,abs(n.y));
 float lum2=value(toSRGB(clamp(processed,0.,1.)));
 vec2 q=world.xz+world.y*vec2(.47,.69);
 float a=wash(q*.075);
 float fine=wash(q*1.47+17.4);
 float feathers=wash(q*vec2(2.32,4.31)+fine*2.35);
 float fade=1.-smoothstep(.15,1.25,foot);
 float b=mix(a,fine,.55*fade);
 float wood=dot(normalize(vec3(-.725,.79,.15)),n)*.5+.5;
 float l=smoothstep(.06,1.37,shadow);
 float tone=clamp(.55*lum+.23*wood+.22*l+(b-.5)*.29,0.,1.);
 bool warm=rgb.r>rgb.b*1.16&&rgb.r>rgb.g*1.05;
 bool skyGlass=rgb.b>rgb.r*1.17&&rgb.g>rgb.r*1.17;
 bool leafGreen=rgb.g>rgb.r*1.045&&rgb.g>rgb.b*.974;
 bool bloom=rgb.b>rgb.g*1.092&&rgb.r>rgb.g*1.115;
 bool waterPlane=n.y>.93&&((world.y< -31.72&&world.y> -32.1&&world.z< -110.&&world.x< -384.)||(world.y>.17&&world.y<.216&&world.z>625.));
 bool glass=cr.a<.56;
 bool foliage=cr.a>.68&&cr.a<.792;
 bool stoneFloor=n.y>.92&&((world.y>-.31&&world.y<.1)||abs(world.y-8.)<.064||abs(world.y+39.46)<.136||abs(world.y+13.15)<.092);
 vec3 sunCol=mix(vec3(.985,.464,.203),vec3(.935,.808,.55),light);
 vec3 C=layers(darkInk,vec3(.29,.495,.535),paper,tone);
 vec3 nocturne=layers(darkInk,vec3(.09,.225,.34),vec3(.51,.687,.729),tone);
 float weight=.45;
 if(skyPix){
  C=lithoSky(dir,dawn);
 }else{
 if(foliage||leafGreen){
  float paint=clamp(.56*wood+.36*l+.38*(lum-.42)+.32*(a-.47)+.27*fade*(fine-.5)+.43*fade*(feathers-.5),0.,1.);

  if(leafGreen&&!foliage)paint=.32+.49*lum+.34*(a-.45)+.26*l;
  vec3 shadowGreen=vec3(.034,.238,.258);
  vec3 pine=vec3(.068,.40,.381);
  vec3 jade=vec3(.22,.563,.437);
  vec3 lime=vec3(.62,.734,.398);
  vec3 tip=vec3(.955,.858,.457);
  if(bloom||(rgb.r>rgb.g*1.12&&rgb.b>rgb.g*.88&&rgb.b>.32)){
   shadowGreen=vec3(.371,.189,.307);pine=vec3(.642,.267,.388);
   jade=vec3(.909,.423,.478);lime=vec3(1.,.683,.608);tip=vec3(1.,.891,.74);
  }else if(warm){
   shadowGreen=vec3(.463,.204,.153);pine=vec3(.764,.345,.158);
   jade=vec3(.937,.515,.172);lime=vec3(1.,.757,.277);tip=vec3(1.,.927,.573);
  }else if(rgb.b>1.12*rgb.g){
   shadowGreen=vec3(.157,.204,.369);pine=vec3(.32,.329,.539);
   jade=vec3(.518,.461,.708);lime=vec3(.766,.643,.80);tip=vec3(1.,.84,.85);
  }else if(lum>.75&&foliage){
   jade=vec3(.559,.726,.612);lime=vec3(.932,.919,.712);tip=vec3(1.,.952,.802);
  }
  C=mix(shadowGreen,pine,stepInk(paint,.317));C=mix(C,jade,stepInk(paint,.526));
  C=mix(C,lime,stepInk(paint,.743));C=mix(C,tip,stepInk(paint,.902));
  C=mix(C,layers(shadowGreen,jade,lime,paint),.24);
  nocturne=mix(darkInk,mix(vec3(.079,.352,.392),C,.19),smoothstep(.02,1.02,paint));
  weight=.135;
 }else if(glass||skyGlass){
  float glassL=clamp(.24*wood+.57*lum+.10*l+.21*(a-.48),0.,1.);
  C=layers(vec3(.045,.171,.223),vec3(.123,.359,.402),vec3(.667,.79,.733),glassL);
  nocturne=mix(darkInk,vec3(.085,.316,.405),glassL);
  if(skyGlass&&rgb.b>rgb.g*1.28&&rgb.b>.58)C=mix(C,vec3(.02,.39,.63),.78);
  C+=vec3(.071,.097,.084)*smoothstep(.31,.78,a+.16*sin((q.x+q.y)*.12));
  weight=.27;
 }else if(warm){
  float brick=stepInk(rgb.r-rgb.g,.158)*stepInk(rgb.r-rgb.b,.218);
  vec3 ochre=layers(vec3(.36,.202,.218),vec3(.808,.319,.186),vec3(1.,.668,.367),tone);
  vec3 stucco=layers(vec3(.178,.277,.344),vec3(.862,.622,.406),paper,tone);
  C=mix(stucco,ochre,brick);
  nocturne=mix(layers(darkInk,vec3(.116,.236,.32),vec3(.61,.72,.698),tone),
    layers(vec3(.105,.11,.21),vec3(.455,.201,.199),vec3(.949,.435,.174),tone),brick*.84);
  weight=.4;
 }
 if(stoneFloor&&!foliage&&!leafGreen&&!waterPlane){
  float patt=wash(world.xz*vec2(.046,.124));
  float lineMask=smoothstep(.18,.23,patt);
  C=layers(vec3(.319,.463,.50),vec3(.92,.801,.598),vec3(1.,.941,.772),.27+.46*l+.24*patt+.19*(a-.5));
  nocturne=layers(vec3(.042,.13,.214),vec3(.048,.261,.373),vec3(.246,.62,.633),lum2*.93+.13*(patt-.5));
  vec3 rimRgb=max(processed,0.);
  float warmRef=smoothstep(.022,.195,rimRgb.r-rimRgb.b*.81);
  nocturne=mix(nocturne,vec3(1.,.606,.188),warmRef*.88);
  float streak=wash(world.xz*vec2(1.,4.)+vec2(tl*.11,0.));
  nocturne+=vec3(.069,.124,.122)*stepInk(streak,.648);
  weight=.135;
 }
 if(waterPlane||(!foliage&&n.y>.9&&skyGlass&&world.y<-.6&&rgb.g>.43&&rgb.b>rgb.g*1.04)){
  float wave=wash(q*vec2(.56,5.62)+vec2(tl*.16,tl*.56));
  float flash=smoothstep(.60,.81,lum2);
  C=layers(vec3(.019,.241,.341),vec3(.039,.567,.616),vec3(.578,.872,.795),.09+.59*lum2+.37*wave);
  C+=vec3(.142,.188,.13)*stepInk(wave,.64);
  C=mix(C,vec3(1.,.902,.612),flash*.98);
  nocturne=mix(darkInk,inkBlue,lum2);weight=.22;
 }
 if(world.z>465.&&world.z<811.&&abs(world.x+62.)<138.&&rgb.b>=rgb.r&&lum>.62)C=mix(C,vec3(.886,.995,1.),.86*smoothstep(.61,.938,lum));
 if(lum<.165&&!foliage&&!leafGreen&&!stoneFloor&&!glass&&!waterPlane){
  C=mix(darkInk,C,smoothstep(.025,.18,lum)*.42);
  nocturne=mix(darkInk,nocturne,.42);
 }
 if(cr.a>.879&&cr.a<.929){
  if(rgb.b>rgb.r&&rgb.b>rgb.g*1.015&&rgb.r>.36){
   C=mix(vec3(.327,.384,.437),vec3(.595,.589,.571),.13+.44*l+.25*lum+.22*(b-.5));
   nocturne=mix(vec3(.048,.116,.187),vec3(.135,.257,.349),.67*l+.21*lum);weight=.061;
  }else if(rgb.r>rgb.g*1.015&&rgb.g>rgb.b*1.05){
   C=mix(vec3(.62,.52,.422),vec3(.986,.896,.704),.51*l+.37*lum+.33*(b-.5));
   if(rgb.r>rgb.g*1.4)C=mix(vec3(.659,.251,.17),vec3(.956,.498,.324),.59*l+.28*b);
   weight=.103;
  }else if(lum>.758&&rgb.r>=rgb.g)C=vec3(.997,.951,.794);
 }
 if(cr.a>.815&&cr.a<.871){C=mix(vec3(.15,.277,.425),vec3(.748,.871,.98),.51*lum+.31*wood+.23*l+.145*(fine-.5)+.057*sin(q.x*.72+q.y*.17));weight=.115;}
 if(cr.a>.941&&cr.a<.971){C=vec3(.95,.953,.90)*(.86+.16*wood);weight=.12;}
 if(cr.a>.57&&cr.a<.606){
  C=mix(rgb,rgb*vec3(1.06,.974,.897),.76);nocturne=rgb*vec3(.57,.674,.783);weight=.071;
 }
 if((world.x>204.&&world.x<232.&&world.z>125.&&world.z<149.&&world.y>36.)||(world.x>139.&&world.x<163.&&world.z>199.&&world.z<224.&&world.y>28.)){
 C=mix(rgb,rgb*vec3(.96,.975,1.)+.06,.53);weight=.19;
 }
 if(world.x>1080.&&world.x<1240.&&world.z<26.&&world.z> -143.&&n.y>.94&&lum>.74)C=paper;
 if(cr.a>.632&&cr.a<.66){
  C=rgb*(.915+.063*l+.061*fine);nocturne=rgb*vec3(.33,.42,.54);weight=.01;
 }
 if((cr.a>.882&&cr.a<.928||cr.a>.989)&&abs(world.y+14.12)<.19&&world.x>900.&&world.z<0.&&skyGlass&&n.y>.98){
  C=mix(vec3(.067,.467,.613),vec3(.41,.858,.829),.35+.37*b);
 }
 if(cr.a>.885&&cr.a<.925&&world.y< -24.){
 vec2 uv=world.xz;
 float shade=max(exp(-dot((uv-vec2(-627.,-174.))*vec2(1.67,3.6),(uv-vec2(-627.,-174.))*vec2(1.67,3.6))),exp(-9.*pow(distance(uv,vec2(-625.43,-174.61)),2.)));
 shade=max(shade,exp(-3.5*pow(distance(uv,vec2(-865.,104.)),2.)));
 shade=max(shade,exp(-3.7*pow(distance(uv,vec2(-866.69,104.32)),2.)));
 shade=max(shade,exp(-5.1*pow(distance(uv,vec2(-863.45,103.49)),2.)));
 C*=1.-shade*.64;
 }
 if(cr.a>.578&&cr.a<.605){C=rgb*(.96+.04*l);weight=.03;nocturne=rgb;}
 float amber=stepInk(rgb.r,.809)*stepInk(rgb.r-rgb.b,.276)*stepInk(rgb.g,.335);
 if(glass&&rgb.r>.58)amber=1.;
 float fire=smoothstep(1.,1.68,max(cr.r,max(cr.g,cr.b)));
 nocturne=mix(nocturne,vec3(1.,.69,.235),amber*.97);
 nocturne=mix(nocturne,vec3(1.,.91,.581),fire);
 vec2 ng=world.xz+vec2(141.228,434.647);
 float gu=dot(ng,vec2(-.95106,.30902)),gv=dot(ng,vec2(-.30902,-.95106));
 if(abs(gu)<44.&&abs(gv-9.)<18.){
  float beam=exp(-.112*pow(abs(abs(gu)-16.),2.))*exp(-.085*abs(world.y+33.));
  nocturne+=vec3(.427,.161,.035)*beam*stepInk(lum,.24);
  if(abs(gv-19.7)<1.35&&abs(gu)<7.6&&world.y> -39.13){
   nocturne=mix(darkInk,vec3(.90,.484,.283),smoothstep(.095,.475,lum));
  }
 }
 // Honour the red and gold cloth colours.
 if(distance(world.xz,vec2(-353.16,326.46))<6.3&&world.y>4.)C=rgb;
// Night palette in world coordinates. Keep the unlit faces dark between the fixtures.
 if(light<.999){
 vec2 p=world.xz;float h=world.y;
 vec3 brass=vec3(1.,.552,.175),ivoryLight=vec3(1.,.835,.519);
 vec3 street=texture2D(courtIllum,vec2((p.x+1200.)/3000.,1.-(p.y+620.)/1920.)).rgb;
 vec2 L=p-vec2(-33.,506.);L=vec2(dot(L,vec2(.98481,.17365)),dot(L,vec2(-.17365,.98481)));
 vec2 M=vec2(dot(p,vec2(-.95106,.30902)),dot(p,vec2(-.30902,-.95106)));
 vec2 H=p-vec2(-231.,282.);H=vec2(dot(H,vec2(.342,.93969)),dot(H,vec2(-.93969,.342)));
 vec2 B=p-vec2(-105.,138.);B=vec2(dot(B,vec2(.95106,-.30902)),dot(B,vec2(.30902,.95106)));
 bool library=abs(L.x)<82.&&L.y<55.&&L.y> -72.&&h>3.85;
 bool hall=abs(H.x)<65.&&H.y<33.&&H.y> -33.&&h> -1.;
 bool mainBlock=abs(M.x)<65.&&M.y<27.&&M.y> -25.&&h>7.8;
 bool tower=max(abs(B.x),abs(B.y))<7.55&&h>5.8;
 bool land=abs(cr.a-.905)<.021;
 bool hero=library||hall||mainBlock;
 bool litPane=glass&&cr.r>.45;
 vec3 nightBase=mix(vec3(.024,.046,.115),vec3(.145,.235,.377),.84*lum+.16*a);
 vec3 lamp=street*vec3(1.,.87,.76);
 nocturne=nightBase;
 if(land)nocturne=vec3(.024,.048,.102)+vec3(.10,.177,.25)*lum+lamp*.81;
 else if(foliage)nocturne=mix(vec3(.012,.044,.078),vec3(.046,.244,.231),tone*.93)+lamp*vec3(.36,.52,.22);
 else if(glass){
  float row=grain(floor(vec2((p.x+p.y)*.062,h*.19)));
  nocturne=litPane?mix(vec3(1.,.553,.182),vec3(1.,.907,.68),row)*(.73+.22*row):vec3(.027,.093,.17);
  weight=.08;
 }else if(waterPlane){
  nocturne=vec3(.021,.139,.218)+vec3(.06,.12,.28)*b;
 }else if(hero){
   float u=library?L.x:mainBlock?M.x:H.x;
   float height=library?h-4.:mainBlock?h-8.:h;
   float period=library?2.84:mainBlock?4.67:4.48;
   float stripe=abs(fract(u/period)-.5);
   float washUp=exp(-stripe*stripe*mix(65.,9.,smoothstep(0.,20.,height)));
   float wall=1.-smoothstep(.1,.94,abs(n.y));
   float lip=smoothstep(.68,.92,lum);
   float up=1.-smoothstep(.5,21.,height);
   nocturne=nightBase*.81+wall*(brass*(.23+.35*washUp+.24*up)+ivoryLight*.43*lip);
   if(n.y>.6)nocturne+=lamp*.17;
   if(warm&&n.y>.4)nocturne+=vec3(.19,.049,.018);
   float cornice=library?min(abs(h-22.08),abs(h-29.74)):mainBlock?min(abs(h-30.45),abs(h-11.94)):min(abs(h-15.15),abs(h-19.));
   nocturne+=ivoryLight*.57*exp(-2.85*cornice);
 }else{
   nocturne+=lamp*.35+vec3(.106,.046,.009)*float(warm);
 }
 if(tower){
   float ribs=abs(abs(B.x)>abs(B.y)?B.y:B.x);
   if(!glass)nocturne=brass*(.43+.24*lum+.11*sin(ribs*3.1))+.46*ivoryLight*smoothstep(.47,.85,lum);
   nocturne+=brass*.4*(exp(-abs(h-9.)*.19)+exp(-abs(h-53.)*.38));
   if(h>62.3)nocturne=vec3(.53,.419,1.)*(.73+.46*lum);
   if(h>54.&&h<61.&&lum>.53)nocturne+=ivoryLight*.45;
 }
 if(cr.r>1.15&&cr.r>cr.b)nocturne=ivoryLight*1.2;
 if(cr.b>1.1&&cr.b>cr.r)nocturne=vec3(.149,.682,1.);
 if(library&&length(L)<10.&&h>31.7){
   nocturne=mix(vec3(.019,.186,.577),vec3(.1,.65,.983),smoothstep(31.4,41.,h));
   if(cr.b>.63||rgb.b>.84)nocturne=vec3(.44,.925,1.);
 }
 if(abs(L.x)<32.&&L.y>140.&&L.y<195.&&h<6.){
   float wave=wash(vec2(L.x*.74,L.y*3.14+tl*1.34));
   if(!land&&skyGlass&&h<1.02&&cr.b>.22){
    float ribbon=pow(abs(sin(.75*L.x+3.*wave)),7.);
    float bounce=smoothstep(.38,.72,wave+.11*cos(L.x*1.04));
    nocturne=mix(vec3(.014,.146,.271),vec3(.04,.386,.581),wave);
    nocturne+=bounce*(.25+ribbon)*vec3(.86,.51,.18);
    nocturne+=vec3(.12,.56,.83)*pow(max(0.,1.-abs(sin((L.y-160.)*.241))),6.)*exp(-.14*abs(L.x));
   }else if(land){
    nocturne=nightBase+lamp*.65;
   }
   if(cr.b>.79&&cr.b>cr.r*1.36&&cr.g>.48)
     nocturne=mix(vec3(.068,.51,.875),vec3(.86,.994,1.),smoothstep(.78,1.81,cr.b));
 }
 if(!land&&!foliage&&!glass&&p.x> -389.&&p.x< -214.&&p.y>373.&&p.y<488.&&h> -14.2){nocturne+=vec3(.46,.28,.11)*(.2+.68*lum)*(.53+.57*abs(n.y)+.52*pow(max(0.,cos(p.x*1.13+p.y*.51)),4.));}
 if(hero&&!glass)nocturne*=vec3(.91,.817,.77);
 if(library&&h<31.)nocturne+=.18*brass*step(.35,lum)*(1.-smoothstep(95.,180.,160.-z));
 if(tower&&h<62.3)nocturne*=h>54.?.72:.86;
 if(mainBlock&&abs(M.x)<14.&&M.y>16.)nocturne*=.89;
 if(library&&abs(L.x)<29.&&h<31.)nocturne*=.87;
 if(library&&h>31.5&&length(L)<10.3)nocturne+=vec3(.024,.116,.29);
 if((tower||hero)&&!glass)nocturne-=vec3(.027,.028,.022);
 if(abs(cr.a-.648)<.018)nocturne=rgb*vec3(.21,.46,.47)+lamp*.33;
 if(abs(cr.a-.59)<.018)nocturne=rgb*.51+lamp*.47;
 if(distance(p,vec2(-353.16,326.46))<6.3&&h>4.)nocturne=rgb;
 weight*=.45;
 }


 C=mix(nocturne,C,light);
 C=mix(C,vec3(.974,.502,.278),golden*.117);
 float inkPress=clamp(.56+.45*fleck(px*.031)+.105*fleck(px*.72),.4,1.);
 float engraving=1.-smoothstep(.016,.18,abs(fract(dot(px,vec2(.105,.134))+.24*fine)-.5));
 C=mix(C,darkInk,engraving*(1.-l)*.094*fade);
 C=mix(C,darkInk,weight*edges*inkPress*(1.-.78*fire));
 float ds=max(0.,z-focusD*.91);
 float depth=1.-exp(-ds/(86.+focusD*.53));
 float mist=depth*mix(.39,.665,light)*(1.-smoothstep(340.,1120.,camPos.y));
 C=mix(C,mix(fog,vec3(.27,.62,.678),.24*light),mist);
 if(camPos.y<420.){
  float farfade=smoothstep(490.,1140.,z-max(focusD-236.,0.));
  if(farfade>.001)C=mix(C,lithoSky(dir,dawn),farfade*(1.-smoothstep(193.,420.,camPos.y)));
 }
 }
 if(!skyPix&&world.y>41.&&world.y<54.&&world.z>457.&&world.z<534.&&world.x<0.&&world.x> -177.&&lum<.21)C=mix(C,darkInk,.67);
 if(!skyPix&&day<.45){
   float aerialMix=smoothstep(240.,1150.,camPos.y)*(1.-smoothstep(.03,.45,day));
   vec2 coord=(world.xz+vec2(1200.,620.))/vec2(3000.,1920.);
   C+=aerialMix*(texture2D(courtIllum,vec2(coord.x,1.-coord.y)).rgb*vec3(.42,.31,.14)+C*.19);
 }
 C=seaOfClouds(C,world,dir,skyPix,false);
 // While the clock pier fills the view, preserve the same shaded brick on both sides of the beat.
 if(morning>.5&&abs(tl-35.882)<.222&&!skyPix){
  float cover=(1.-smoothstep(.032,.215,abs(tl-35.882)))*(1.-smoothstep(3.,11.,z));
  C=mix(C,vec3(.065,.030,.042)+vec3(.103,.056,.042)*lum+.044*b,cover);
 }
 return clamp(C,0.,1.);
}



    vec3 skyAt(vec3 dir){ float e = dir.y;   // night over a lit city: deep blue overhead, a warm pink-orange glow at the horizon, clouds lit from below
      vec3 hor = vec3(.26,.30,.48), low = vec3(.12,.18,.33), mid = vec3(.02,.049,.15), zen = vec3(.02, .03, .1);
      vec3 c = mix(hor, low, smoothstep(-.01, .06, e)); c = mix(c, mid, smoothstep(.06, .22, e)); c = mix(c, zen, smoothstep(.22, .7, e));
      vec2 q = dir.xz / (max(e, 0.) + .1);
      float n = fbm(q * 1.1 + vec2(3.1, 7.7)), band = smoothstep(.02, .1, e) * (1. - smoothstep(.5, .8, e));
      float cl = smoothstep(.47, .55, n) * band;
      vec3 ccol = mix(vec3(.12,.205,.34), vec3(.034,.053,.126), smoothstep(.5, .68, n) * smoothstep(.0, .3, e));   // undersides glow with the city's light
      c = mix(c, ccol, cl * .85);
      float st = step(.997, hash(floor(dir.xz / (e + .2) * 140.))) * smoothstep(.25, .5, e) * (1. - cl); c += st * 0.;   // a few stars through the light pollution
      vec3 daySky=mix(vec3(.64,.854,.996),vec3(.034,.297,.81),smoothstep(-.02,.48,e));
 float cloud=fbm(q*.58+vec2(tl*.025,1.37));
 float bank=smoothstep(.48,.59,cloud)*smoothstep(.0,.097,e);
 daySky=mix(daySky,vec3(.985,.992,1.),bank*.94);
 float disc=length(dir-normalize(vec3(.41,.23,-1.)));
 daySky+=vec3(.88,.64,.34)*exp(-disc*7.)+vec3(1.)*(1.-smoothstep(.043,.047,disc));
 float range=.015+.045*fbm(dir.xz*8.)+.011*fbm(dir.xz*43.);
 daySky=mix(daySky,vec3(.29,.46,.575),1.-smoothstep(range-.002,range+.002,e));
 vec3 dawn=mix(vec3(1.,.48,.22),vec3(.22,.34,.64),smoothstep(.0,.24,e));
 float sunrise=4.*day*(1.-day);
 return mix(mix(c,daySky,day),dawn,sunrise*.63);
 }
    void main(){
      vec2 p = vUv * res;
      // wobble: displace the lookup a little along slow noise, so lines are not ruler-straight
      vec2 wob = vec2(0.);   // no screen-space wobble: noise fixed to the screen made lines crawl when the camera moved
      float zl = lin(texture2D(tD, vUv).r);
      float w = mix(1.9, 1.35, smoothstep(6., 40., zl)) * (res.x / 2880.);            // half-width in px at 2880: ~2.4 px shown close up, ~1.8 far                                               // steady weight (2.1 px at 2880 = 1.4 px shown)
      vec4 wp0 = invVP * vec4(vUv * 2. - 1., texture2D(tD, vUv).r * 2. - 1., 1.); wp0 /= wp0.w;
      float foot = length(fwidth(wp0.xyz));                          // metres per pixel here
      float cdens = 1. - smoothstep(.022, .05, foot);                 // colour lines (tiles, seams) fade before they crowd together and shimmer
      float e = edgeAt(vUv + wob, w, cdens);
      vec3 c = texture2D(tC, vUv).rgb;
      float d = texture2D(tD, vUv).r; bool isSky = d > .99999;
      if (isSky) { vec4 fp = invVP * vec4(vUv * 2. - 1., 1., 1.); fp /= fp.w; c = skyAt(normalize(fp.xyz - camPos)); }
      float lit = texture2D(tS, vUv).r;
      if (!isSky) {
        vec3 nC = texture2D(tN, vUv).xyz * 2. - 1.;
        float graze = smoothstep(.18, .4, abs(nC.z));                    // no hatching on surfaces seen nearly edge-on (ground from knee height)
        vec3 nw = normalize(camRot * nC), an = abs(nw);
        float thr = an.y > .7 ? .35 : .62;                             // upright and rounded things (cones, poles) turn to shade sooner, like the drawn reference
        float sh = (1. - smoothstep(thr - .05, thr + .05, lit)) * graze;           // 1 only where no direct sun reaches (cast shadow / turned away)
        c *= mix(vec3(1.), mix(vec3(.6,.63,.82),vec3(.55,.68,.86),day), sh);                  // two-tone: the shadow side is a clear cool step darker, like the reference
        // hatching anchored to the world (not the screen), so it moves with surfaces and can't crawl or blink.
        vec4 wp = invVP * vec4(vUv * 2. - 1., d * 2. - 1., 1.); wp /= wp.w;
        vec2 q = an.y > .7 ? wp.xz : (an.x > an.z ? wp.zy : wp.xy);    // the plane the surface lies in
        float hv = (q.x + q.y) * 2.2;                                  // diagonal strokes ~6.5 cm apart
        float fw = fwidth(hv);                                         // stripes per pixel: fade out before they get too fine to draw cleanly
        float st = 1. - smoothstep(.0, fw * 1.5 + .08, abs(fract(hv) - .5) - .32);
        float castOnly = smoothstep(.12, .22, dot(nw, sunDir));          // faces the sun but is in shade = a cast shadow; turned-away sides stay plain two-tone
        float hatchOn = sh * castOnly * (1. - smoothstep(.3, .65, fw));
        c = mix(c, c * vec3(.62, .64, .80), st * hatchOn * .7);
        // hatching: fine diagonal strokes, broken up by noise, only inside shadow
        float hx = (p.x - p.y) * .18 + noise(p * .03) * 3.;
        float stroke = smoothstep(.86, .97, abs(sin(hx * 3.14159))) * step(.45, noise(p * vec2(.012, .05) + 3.));
        // (screen-space hatching removed: it slid over moving surfaces and read as blinking)
      }
      if(!isSky){
 float lamps=smoothstep(.56,.98,c.r)*smoothstep(.26,.49,c.r-c.b)*(1.-smoothstep(.59,.77,c.g));
 float wetDusk=1.-smoothstep(.14,.44,day);
 c*=mix(vec3(1.),mix(vec3(.28,.385,.63),vec3(1.23,1.03,.83),lamps),wetDusk);
 vec2 door=wp0.xz-vec2(-141.228,-434.647);
 vec2 gate=vec2(dot(door,vec2(-.95106,.30902)),dot(door,vec2(-.30902,-.95106)));
 float level=wp0.y+39.4;
 float tower=abs(abs(gate.x)-16.);
 if(gate.y>-3.&&gate.y<30.&&abs(gate.x)<43.){
 float beam=exp(-.19*tower*tower/(1.+.39*max(level,0.)))*exp(-.15*abs(level-3.))*(1.-smoothstep(3.,7.,abs(gate.y)));
 float nameplate=1.-smoothstep(.4,2.7,abs(gate.y-19.8));
 nameplate*=1.-smoothstep(6.,9.,abs(gate.x));
 float accent=beam*.81+nameplate*1.84;
 c+=c*vec3(1.64,.84,.34)*accent*wetDusk;
 }
 
 }
 vec3 nUp = normalize(camRot * (texture2D(tN, vUv).xyz * 2. - 1.));
      // wet ground: screen-space reflection along the mirrored view ray, so every screen and sign shows in the road.
      // Puddles are world-anchored noise (they stay put as the camera moves); fresnel makes grazing views more mirror-like.
      if (!isSky && nUp.y > .9 && ((wp0.y>-.16 && wp0.y < .3) || abs(wp0.y-8.)<.06||abs(wp0.y+39.45)<.078)) {
        vec3 P = wp0.xyz, V = normalize(P - camPos), Rd = reflect(V, vec3(0., 1., 0.));
        float pud = smoothstep(.42, .6, fbm(P.xz * .3 + 7.));
        float wet = ((P.y < .08 ? .5 : .3) + pud * .45)*(1.-day*.95), fres = .2 + .8 * pow(1. - max(dot(-V, vec3(0., 1., 0.)), 0.), 3.);
        vec3 refl = skyAt(Rd) * .6; float stp = .25 + length(P - camPos) * .015; vec3 Q = P + Rd * .05;
        for (int i = 0; i < 48; i++) { Q += Rd * stp; stp *= 1.07; vec4 sp = VP * vec4(Q, 1.); sp /= sp.w; vec2 su = sp.xy * .5 + .5;
          if (su.x < 0. || su.x > 1. || su.y < 0. || su.y > 1. || sp.z > 1.) break;
          float sz = lin(texture2D(tD, su).r), qz = lin(sp.z * .5 + .5);
          if (qz > sz && qz - sz < stp * 3.) { vec2 rip = vec2(noise(P.xz * 9.) - .5, 0.) * .004 * pud, px1 = 1.5 / res;
            vec3 hitc = (texture2D(tC, su + rip + vec2(px1.x, 0.)).rgb + texture2D(tC, su + rip - vec2(px1.x, 0.)).rgb + texture2D(tC, su + rip + vec2(0., px1.y)).rgb + texture2D(tC, su + rip - vec2(0., px1.y)).rgb) * .25;
            float edge = smoothstep(0., .08, su.x) * smoothstep(1., .92, su.x) * smoothstep(1., .9, su.y) * (1. - float(i) / 56.);
            refl = mix(refl, hitc*mix(vec3(.37,.51,.76),vec3(1.),day), edge); break; } }
        float atten=1.-.75*smoothstep(270.,800.,zl)*(1.-smoothstep(-120.,-72.,P.z)); c = mix(c * (1. - .3 * wet), refl, atten*clamp(wet * fres, 0., .6));
        vec2 cl2 = floor(P.xz * 1.6), fc = fract(P.xz * 1.6) - .5; float hh = hash(cl2), rph = fract(tl * 1.8 + hh);
        vec2 oc = (vec2(hash(cl2 + 3.1), hash(cl2 + 7.7)) - .5) * .4; float rr = length(fc - oc);
        float ring = (1. - smoothstep(0., .04, abs(rr - rph * .45))) * (1. - rph) * step(.3, hh) * (1. - smoothstep(.025, .18, foot));
        c += ring * wet * .35 * vec3(.75, .8, 1.);
      }
if(!isSky){
 if(day>.0&&nUp.y>.8&&wp0.y<-.15&&c.r<.49&&morning<.5){vec2 coord=wp0.xz;float grain=fbm(coord*.072);c*=mix(vec3(.79,.84,.78),vec3(1.12,1.12,1.08),smoothstep(.32,.69,grain));} float dist=length(wp0.xz-vec2(260.,310.));
 float aerial=smoothstep(100.,1600.,camPos.y);
 float haze=smoothstep(464.,1570.,dist)*.33;
 if(wp0.y>.17&&wp0.y<.216&&nUp.y>.96&&wp0.z>625.){
 float fn=fbm(wp0.xz*vec2(2.,11.)+vec2(.1,tl*2.));
 c=mix(c,vec3(.016,.27,.34)+fn*fn*vec3(.14,.48,.53),.9);
 c+=vec3(.23,.32,.36)*smoothstep(.625,.784,fn);
 }
 if(morning>.5){
 float fog=.004+.28*smoothstep(35.,297.,zl)+.065*fbm(wp0.xz*.046+tl*.35);
 c=mix(c,vec3(.96,.77,.64),fog*.48);
 }
 if(wp0.y< -31.72&&wp0.y> -32.1&&wp0.z< -110.&&wp0.x< -384.&&nUp.y>.82){
 vec2 lakeUV=wp0.xz*.29;
 float ripple=fbm(lakeUV*vec2(2.4,1.2)+vec2(.0,tl*.5));
 float glint=smoothstep(.52,.68,ripple)*exp(-abs(wp0.x+508.+(wp0.z+228.)*.27)*.05);
 c=mix(c,vec3(.035,.18,.245)+glint*vec3(.96,.68,.36)+.14*ripple,.8);
 float time=tl-11.2;
 for(int bird=0;bird<3;bird++){
 vec2 b=bird==0?vec2(-466.,-226.):bird==1?vec2(-467.3,-226.87):vec2(-463.6,-228.2);
 vec2 delta=wp0.xz-b-vec2(.42*time,.08*sin(time*1.6+float(bird)));
 float radius=length(delta*vec2(.64,1.));
 float waves=pow(.5+.5*sin(radius*45.-tl*6.),5.);
 c+=vec3(.17,.21,.23)*waves*(1.-smoothstep(.26,1.6,radius))*(1.-smoothstep(.02,.71,delta.x));
 c*=1.-.61*(1.-smoothstep(.05,.58,radius));}
 
 }
 float air=smoothstep(260.,1470.,zl-max(.0,camPos.y*1.03))*.064;
 vec3 mist=mix(vec3(.07,.12,.21),vec3(.57,.807,.97),day);
 c=mix(c,mist,mix(min(haze+air,.84),.04,aerial));
 if(day>.04)c+=vec3(.067,.035,.013)*4.*day*(1.-day);
  if(nUp.y>.96 && wp0.z<625. && (abs(wp0.y+39.45)<.08 || abs(wp0.y+13.15)<.08 || (wp0.y<8.2 && wp0.y>-.1))){
 vec2 g=wp0.xz*.65;vec2 k=abs(fract(g)-.5)/max(fwidth(g),vec2(.001));
 float seam=1.-smoothstep(.15,.77,min(k.x,k.y));
 c*=1.-.46*seam*(1.-smoothstep(.12,.7,foot));
 c+=vec3(.012,.023,.044)*smoothstep(.34,.72,noise(wp0.xz*1.6));
 }
}

if(press>.5){
 vec3 C=printAt(c,wp0.xyz,nUp,zl,isSky,max(e,.38*ecol),lit,foot);
 vec3 scatter=vec3(0.);
 for(int k=0;k<16;k++){
  float a=float(k)*2.39996, r=(4.+float(k)*2.1)*(res.x/2160.);
  vec3 source=texture2D(tC,vUv+vec2(cos(a),sin(a))*r/res).rgb;
  scatter+=min(max(source-.54,0.),vec3(1.))*(1.-float(k)/17.);
 }
 C+=scatter*vec3(.057,.046,.033)*(1.-smoothstep(.1,.49,day));
 float rain=(1.-morning)*(1.-smoothstep(.101,.47,day));
 if(rain>.01)for(int i=0;i<3;i++){
  float l=float(i);
  vec2 r=vec2(vUv.x*2.-vUv.y*(.234+l*.033),vUv.y+tl*(1.16+.33*l))*vec2(68.-l*13.,21.-l*6.);
  vec2 uv=fract(r)-.5;float h=grain(floor(r));
  uv.x+=.7*(h-.5);
  C+=rain*vec3(.51,.81,1.)*(1.-smoothstep(.007,.044,abs(uv.x)))*(1.-smoothstep(.06,.33,abs(uv.y)))*smoothstep(.49,1.,h)*.44;
 }
 gl_FragColor=vec4(C,1.);return;
}

      float colW = isSky ? 0. : (nUp.y > .7 ? .38 : 1.);            // tile joints and paint edges on the ground: thin grey, like the reference; on objects: full ink
      e = max(smoothstep(.35, .65, e), smoothstep(.35, .65, ecol) * colW);                                   // crisp: a line is either there or not
      c = mix(c, mix(ink,vec3(.024,.042,.072),day), e * (isSky ? .9 : .74)*mix(1.,.38,smoothstep(100.,520.,camPos.y)) * (1.-smoothstep(.58,1.2,max(c.r,c.b))));
      // glow: bright pixels (screens, neon, lamps, lit windows) bloom softly into their surroundings
      vec3 gsum = vec3(0.); for (int k = 0; k < 16; k++) { float a = float(k) * 2.39996, r = (5. + float(k) * 2.2) * (res.x / 2880.); vec3 sc = texture2D(tC, vUv + vec2(cos(a), sin(a)) * r / res).rgb; gsum += max(sc - .73, 0.) * (1. - float(k) / 20.); }
      c += gsum * .118*(1.-day); c=min(c,vec3(1.18));
      if (dbg > .5) c = texture2D(tC, vUv).rgb; if (dbg > 1.5) c = vec3(texture2D(tS, vUv).r); if (dbg > 2.5) c = texture2D(tA, vUv).rgb; if (dbg > 3.5) c = vec3(1. - e);
      c *= mix(1., .64+.32*day, smoothstep(.55, 1.08, length((vUv - .5) * vec2(1.6, 1.))));   // vignette
      // night grade: a little more saturation and a gentle S-curve so neon and screens pop
      float lum = dot(c, vec3(.2126, .7152, .0722)); c = max(mix(vec3(lum), c, 1.07), 0.); c = c * c * (3. - 2. * c) * .35 + c * .65;
      for(int i=0;i<3;i++){
 float f=float(i);
 vec2 q=vUv*vec2(2.,1.);q.x-=q.y*(.18+.036*f);
 q.y+=tl*(.88+.49*f);
 q*=vec2(56.-f*12.,15.-f*4.);
 vec2 cell=floor(q);
 vec2 delta=fract(q)-.5;
 delta.x+=.83*(hash(cell+f)-.5);
 float r=(1.-smoothstep(.0,.035,abs(delta.x)))*(1.-smoothstep(.0,.29,abs(delta.y)));
 c+=vec3(.54,.73,.99)*r*.182*(1.-smoothstep(.04,.42,day))*step(.58,hash(cell+9.5));
}

      if(!isSky){
 vec2 uvLand=(wp0.xz+vec2(1700.,1050.))/vec2(3900.,2800.);
 float rim=smoothstep(.432,.498,max(abs(uvLand.x-.5),abs(uvLand.y-.5)));
 c=mix(c,mix(vec3(.046,.073,.159),vec3(.29,.46,.575),day),rim);
 }
 if(!isSky&&camPos.y<610.){
 float hazeRange=smoothstep(510.,1020.,distance(wp0.xz,camPos.xz)-max(0.,near/.028-385.));
 c=mix(c,skyAt(normalize(wp0.xyz-camPos)),hazeRange*(1.-smoothstep(223.,610.,camPos.y)));
 }
 c=seaOfClouds(c,wp0.xyz,normalize(wp0.xyz-camPos),isSky,true);
 vec2 vign=(vUv-.5)*vec2(1.,.83);
 c*=1.03-.39*dot(vign,vign);
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.078);
 c+=vec3(.003,.006,.014)*(1.-smoothstep(.08,.74,c.r));
 gl_FragColor = vec4(toSRGB(clamp(c, 0., 1.)), 1.);
    }` });
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post); quad.frustumCulled = false;
const postScene = new THREE.Scene(); postScene.add(quad); const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
function draw(target = null) {
  const bg = scene.background;
  R.setRenderTarget(colorRT); R.render(scene, cam);
  NOINK.forEach((o) => { o.visible = false; }); scene.background = null; scene.overrideMaterial = normalMat; R.setRenderTarget(nrmRT); R.setClearColor(0x000000, 0); R.clear(); R.render(scene, cam);
  const si = sun.intensity; sun.intensity = 2 * Math.PI;   // mask pass (three divides Lambert by pi): lit = 2 x (sun . normal), so surfaces turned more than ~80 deg from the sun read as shade (crisp two-tone on cones and poles)
  scene.overrideMaterial = shadowMat; amb.visible = false; if(!window.shadowDone){R.shadowMap.needsUpdate=true;window.shadowDone=true} R.setRenderTarget(shdRT); R.setClearColor(0x000000, 1); R.clear(); R.render(scene, cam);
  sun.intensity = si; amb.visible = true; scene.overrideMaterial = null; scene.background = bg; GLOW.forEach((o) => { o.visible = true; }); NOINK.forEach((o) => { o.visible = true; });
  post.uniforms.near.value = cam.near; post.uniforms.far.value = cam.far;
  post.uniforms.camPos.value.copy(cam.position); post.uniforms.VP.value.copy(cam.projectionMatrix).multiply(cam.matrixWorldInverse); post.uniforms.sunDir.value.copy(sun.position).sub(sun.target.position).normalize(); post.uniforms.invVP.value.copy(cam.matrixWorld).multiply(cam.projectionMatrixInverse); post.uniforms.camRot.value.setFromMatrix4(cam.matrixWorld);
  post.uniforms.focusD.value=artFocus
  if(printMode.value===1){
   R.setRenderTarget(pageRT);R.render(postScene,postCam)
   let p=pageMat.uniforms;p.focus.value=artFocus;p.nearZ.value=cam.near;p.farZ.value=cam.far;p.day.value=sunup.value;p.aperture.value=(cine?.29+.89*(1-T.MathUtils.smoothstep(artFocus,4,18)):.27)*(1-T.MathUtils.smoothstep(cam.position.y,400,1260))
   R.setRenderTarget(target);R.render(pageScene,postCam)
  }else{R.setRenderTarget(target);R.render(postScene,postCam)}
}
window.__info = () => { let meshes = 0; scene.traverse((o) => { if (o.isMesh) meshes++; }); return { meshes, calls: R.info.render.calls, tris: R.info.render.triangles }; };
window.dbg = (v) => { post.uniforms.dbg.value = v; };
// ---------- speed: average a frame's jittered / motion-blur renders on the GPU, so only one image leaves the page ----------
const frameRT = new THREE.WebGLRenderTarget(PW, PH, { type: THREE.HalfFloatType }), accRT = new THREE.WebGLRenderTarget(PW, PH, { type: THREE.FloatType });
const quadOf = (frag, uniforms, extra = {}) => { const m = new THREE.ShaderMaterial({ uniforms, vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }", fragmentShader: frag, depthTest: false, depthWrite: false, ...extra });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; const sc = new THREE.Scene(); sc.add(q); return [sc, m]; };
const pageRT=new T.WebGLRenderTarget(PW,PH,{type:T.HalfFloatType})
const [pageScene,pageMat]=quadOf(`
 uniform sampler2D plate;
 uniform sampler2D zMap;
 uniform vec2 dims;
 uniform float focus,nearZ,farZ,day,aperture;
 varying vec2 vUv;
 float pebble(vec2 p){vec3 u=fract(p.xyx*vec3(.1031,.1030,.0973));u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);}
 float fibre(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(pebble(i),pebble(i+vec2(1,0)),u.x),mix(pebble(i+vec2(0,1)),pebble(i+1.),u.x),u.y);}
 void main(){
 vec2 uv=vUv,px=vUv*dims;
 float depth=texture2D(zMap,uv).r;
 float z=nearZ*farZ/(farZ-depth*(farZ-nearZ));
 float outOfFocus=smoothstep(.15,.91,abs(z-focus)/max(focus,2.));
 float edge=smoothstep(.294,.542,abs(uv.y-.508));
 float falloff=(outOfFocus*.58+edge*.4)*aperture;
 vec2 paperJitter=vec2(fibre(px*.071),fibre(px*.095+12.))-.5;
 uv+=paperJitter*vec2(.63,.41)/dims;
 vec3 main=texture2D(plate,uv).rgb;
 vec3 ink=vec3(0.);
 float rr=(1.24+falloff*7.5)/1080.;
 for(int i=0;i<15;i++){
 float a=float(i)*2.39996,r=sqrt((float(i)+.5)/15.)*rr;
 ink+=texture2D(plate,uv+vec2(.5*cos(a),sin(a))*r).rgb;
 }
 ink/=15.;
 vec3 c=mix(main,ink,clamp(.27+falloff*1.6,.0,.968));
 float grain=(pebble(px)-.5)*.063+(fibre(px*vec2(.34,.92))-.5)*.043+(fibre(px*.052)-.5)*.022;
 float v=dot(uv-.5,uv-.5);
 c*=1.044-.26*v;
 c+=grain*vec3(.98,.94,.84)*(.58+.42*day);
 if(day<.39){
   vec3 halo=vec3(0.);
   for(int i=0;i<22;i++){
    float u=(float(i)+.5)/22.,phi=float(i)*2.39996;
    vec2 d=vec2(cos(phi),sin(phi))*(2.+u*u*41.)/1080.*vec2(dims.y/dims.x,1.);
    vec3 q=texture2D(plate,uv+d).rgb;
    halo+=max(q-.49,0.)*smoothstep(.61,.95,max(q.b,q.r));
   }
   c+=halo*.031*(1.-smoothstep(.04,.39,day));
 }
 c+=vec3(.047,.018,0.)*smoothstep(.37,.92,day)*uv.y*(1.-uv.x);
 gl_FragColor=vec4(c,1.);
 }`,{plate:{value:pageRT.texture},zMap:{value:nrmRT.depthTexture},dims:{value:new T.Vector2(PW,PH)},focus:{value:100},nearZ:{value:1},farZ:{value:6000},day:{value:1},aperture:{value:1}})


const [accScene, accMat] = quadOf("uniform sampler2D t; uniform float w; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(t, vUv).rgb * w, 1.); }", { t: { value: frameRT.texture }, w: { value: 1 } }, { transparent: true, blending: THREE.AdditiveBlending });
const [outScene] = quadOf("uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(t, vUv).rgb, 1.); }", { t: { value: accRT.texture } });
window.renderMany = (list) => { R.setRenderTarget(accRT); R.setClearColor(0x000000, 1); R.clear(); accMat.uniforms.w.value = 1 / list.length;
  for (const [ms, jx, jy] of list) { window.setJitter(jx, jy); const t = ((ms % LOOP) + LOOP) % LOOP; TICK.forEach((f) => f(t)); place(shotAt(t)); draw(frameRT);
    const ac = R.autoClear; R.autoClear = false; R.setRenderTarget(accRT); R.render(accScene, postCam); R.autoClear = ac; }
  R.setRenderTarget(null); R.render(outScene, postCam); window.setJitter(0, 0); };

window.render=ms=>{TICK.forEach(f=>f(ms));place(shotAt(ms));draw()}
window.READY=groundImage.decode().then(()=>{groundMap.needsUpdate=true;render(0)})

function letterFrame(){return R.domElement}
// Small kinetic details specific to the print edition.
;(()=>{
 let seed=227
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const petals=new T.BufferGeometry()
 petals.setAttribute('position',new T.Float32BufferAttribute([0,0,0,.49,.21,0,.91,.14,.04,1.,.01,.12,.81,-.23,.06,.32,-.18,0],3))
 petals.setIndex([0,1,5,1,2,5,2,4,5,2,3,4])
 const scatter=new T.InstancedMesh(petals,new T.MeshBasicMaterial({side:T.DoubleSide,transparent:false,opacity:.73}),1940)
 const sy=new T.Object3D(),parts=[]
 for(let i=0;i<scatter.count;i++){
  let j=rand()*19-2,x=224+j*8+(rand()-.5)*36,z=618-j*6.35+(rand()-.5)*36,h=elevation(x,z)
  parts.push([x,z,h+rand()*7,rand(),rand()*6.28,.072+rand()*.21])
  scatter.setColorAt(i,new T.Color([0xff96a9,0xff6086,0xffd8cf,0xffb4b1][i%4]))
 }
 scatter.frustumCulled=false;scene.add(scatter)
 let v=new T.BufferGeometry(),birds=Array.from({length:7},(_,i)=>[i*6+rand()*3,rand()*6,i*1.7+rand()*5,rand()*5,.76+rand()*.46])
 const xy=new T.BufferAttribute(new Float32Array(7*12*3),3)
 v.setAttribute('position',xy)
 let flock=new T.Mesh(v,new T.MeshBasicMaterial({color:0x162935,side:T.DoubleSide}))
 flock.frustumCulled=false;scene.add(flock)
 TICK.push(ms=>{
  scatter.visible=flock.visible=printMode.value===1
  if(!scatter.visible)return
  const t=ms*.001
  for(let i=0;i<parts.length;i++){
   let [x,z,h,a,b,w]=parts[i],u=(a+t*.062)%1,k=w*Math.min(1,12*u,12*(1-u))
   sy.position.set(x+Math.sin(b+t)*1.1+u*7,h+17*(1-u)+.66*Math.cos(b+t*2),z+2*Math.cos(b+.68*t))
   sy.rotation.set(b+2.03*t,t*1.47+b,b+1.14*t);sy.scale.setScalar(k);sy.updateMatrix()
   scatter.setMatrixAt(i,sy.matrix)
  }
  scatter.instanceMatrix.needsUpdate=true
  let i=0
  for(let [dx,dy,dz,b,w] of birds){
   let x=-124+dx+7.6*(t-52),y=46+dy+Math.sin(b+t),z=488+dz+(t-52)*2.7,wing=.61*Math.cos(t*5.4+b)+.17
   for(let s of [-1,1]){
    for(let [l,h,p] of [[0,0,.15],[.73,.43+wing*.40,.05],[.31,-.12,-.46],[.31,-.12,-.46],[.73,.43+wing*.40,.05],[1.77,wing,-.49]])xy.setXYZ(i++,x+s*l*w+p*.48,y+h*w,z+s*l*.55-p)
   }
  }
  xy.needsUpdate=true
 })
})()


