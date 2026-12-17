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
 if(x>363&&x<438&&z<15&&z> -52){
  let u=.902*(x-388)+.431*(z-15),v=.431*(x-388)-.902*(z-15)
  if(Math.abs(u)<21&&v>4){x+=.902*(Math.sign(u||1)*23-u);z+=.431*(Math.sign(u||1)*23-u)}
 }
 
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
const T=THREE, ASPECT=2, LOOP=120000, sc=+(new URLSearchParams(location.search).get('scale')||(matchMedia('(pointer:coarse)').matches ? Math.min(.65,Math.max(.4,Math.max(innerWidth,innerHeight)/1550)):Math.min(1,Math.max(.54,innerWidth/1750)))),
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
const cub=new T.BoxGeometry(),cylG=new T.CylinderGeometry(.5,.5,1,16),ball=new T.SphereGeometry(.5,10,7),leaf=new T.SphereGeometry(.5,8,6),coneG=new T.ConeGeometry(.5,1,10)
;(()=>{
 const p=leaf.attributes.position
 for(let j=0;j<p.count;j++){
  let x=p.getX(j),y=p.getY(j),z=p.getZ(j),u=1+.105*Math.cos(x*12.7+y*3.72)*Math.sin(z*14.3-3*y)+.048*Math.sin(y*12.1+x*5)
  p.setXYZ(j,x*u,y*u,z*u)
 }
 leaf.computeVertexNormals()
})()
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
  float fres=pow(1.-abs(dot(n,normalize(cameraPosition-wp))),3.);
 float panel=fract(sin(dot(floor(wp*vec3(.39,.26,.36)),vec3(7.5,23.6,14.4)))* 217.3);
 float bld=smoothstep(-.09,.015,ray.y+.09*sin(ray.x*10.)-.075*sin(ray.z*18.));
 vec3 glassSky=mix(vec3(.043,.079,.081),vec3(.32,.49,.61),bld);
 reflected=mix(reflected,glassSky,.20+.52*fres)*(.82+.18*panel);
 glow*=vec3(1.,.78+.32*panel,.69+.55*panel)*(.62+.38*panel);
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
 box(0,4,64,62,8,2,'d5cec0');box(0,8,64,62,.38,2.5,cream);box(0,7.64,65.08,62,.12,.24,gold)
 type('会泽百家 至公天下',0,4.3,65.06,45,3.62,'#2c1c2c')
 box(0,.58,67.5,60,1.16,4.6,'d1c6b3')
 for(let j=-10;j<=10;j++){
   box(2.78*j,1.44,67,2.74,.63,2.8,'697435')
   for(let k=0;k<5;k++)obj(leaf,2.78*j+(k-2)*.54,1.8+.11*Math.cos(k*j),67.52,.8,.42,1.34,['dca131','9a9a34','c67927'][Math.abs(j+k)%3])
 }
 for(let j=-40;j<=40;j++){
   let x=j*.76,r=j%5===0
   box(x,8.68,64,r?.42:.16,1.1,r?.5:.22,cream)
   if(r)box(x,9.26,64,.54,.16,.63,cream)
 }
 box(0,9.15,64,61.3,.18,.39,cream)
 for(let i=-25;i<=25;i++)box(i*.54,30.1,24.26,.27,.36,.25,'eee0c9')
 for(let sign of [-1,1]){
   for(let j=0;j<=8;j++)box(sign*(13.11+j*3.79),27.91,10.3,.57,4,.64,cream)
   for(let j=0;j<36;j++)box(sign*(43.65+j*.54),30.1,20.05,.23,.38,.24,cream)
   for(let j=-1;j<=1;j++){
     let x=sign*53+j*3.86
     for(let k=0;k<12;k++){let a=k*PI/12,b=a+PI/12;line(x+1.69*Math.cos(a),28+1.86*Math.sin(a),17.74,x+1.69*Math.cos(b),28+1.86*Math.sin(b),17.74,.35,cream)}
   }
 }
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
 box(0,9.42,46,46,1.35,11.7,'dbcbb6');box(0,10.23,46,46.4,.25,12,cream);box(0,8.7,46,46,.12,11,light)
 box(0,10.44,46,45,.17,11.4,'997f6d');box(0,10.38,52,46.6,.14,.18,light)
 for(let k=0;k<4;k++)box(0,8.97+.28*k,51.93,46+.1*k,.08,.19,'eee3cc')
 for(let j=-4;j<=4;j++)box(j*5,8.52,49,1.63,.43,1.63,cream)
 for(let j=-7;j<=7;j++)box(j*4.106,15.8,34.025,.22,18.58,.12,'bc9250')
 for(let j=0;j<2;j++)box(0,24.44+j*.68,34,58.24,.31,.58,'dcb578')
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
 box(i*4.46,.85,119,2.94,.54,8.68,'552c40')
 obj(ball,i*4.46,1.21,118,2.67,.53,4.78,'672336')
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
 TICK.push(ms=>{let t=ms*.001-(location.search.includes("capture")?16.42:11.2); for(let a of actors){a.position.set(x+.42*t,-31.82+.014*Math.cos(t*3+k),z+.08*Math.sin(t*1.6+k));a.rotation.y=.12*Math.sin(t*1.4+k)+k*.16}})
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
// XY comes from the local Overpass extract (OSM ways 1448378174 and 1448352110).
// The entrance and stage share the courtyard's axis. Positive local z looks north-west.
const westCourt=[-673.73,-35,-347.27,-124*rad]
const swimHall=[1041,-12.6,-224,-46*rad]
GEO.sites[39]=[...westCourt.slice(0,3),'晚翠园']
GEO.sites[111]=[...swimHall.slice(0,3),'云大游泳馆']
GEO.outlines.push([111,[[1091.689,-202.853],[1067.958,-178.572],[1034.603,-195.166],[991.021,-244.303],[1024.082,-273.391],[1091.689,-202.853]]])
function siteUV(x,z,[cx,,cz,a]){
 const dx=x-cx,dz=z-cz,c=Math.cos(a),s=Math.sin(a)
 return [dx*c-dz*s,dx*s+dz*c]
}
function measuredWing(id,[x,y,z,a],u,v,w,d,n){
 return [id,x+Math.cos(a)*u+Math.sin(a)*v,y,z-Math.sin(a)*u+Math.cos(a)*v,w,d,a,'sports',n]
}
const courtWings=[[-16,0,4.2,27],[16,0,4.2,27],[0,-12,28,4.3],[-9.9,12,12.7,4.3],[9.9,12,12.7,4.3],[0,-8.6,14,8.8]]
GEO.wing[GEO.wing.findIndex(w=>w[0]===39)]=measuredWing(39,westCourt,...courtWings[0],1)
for(let dims of courtWings.slice(1))GEO.wing.push(measuredWing(39,westCourt,...dims,1))
GEO.wing.push(measuredWing(111,swimHall,0,0,91,39.4,2))
function reservedGarden(x,z){
 if(Math.abs(x+674)<38&&Math.abs(z+347)<38){
  let [u,v]=siteUV(x,z,westCourt)
  if(Math.abs(u)<22.2&&Math.abs(v)<19.6)return true
 }
 if(Math.abs(x-1041)<60&&Math.abs(z+224)<60){
  let [u,v]=siteUV(x,z,swimHall)
  if(Math.abs(u)<51&&Math.abs(v)<24)return true
 }
 return false
}
for(let [loc,w,d,fade] of [[westCourt,20,17,6],[swimHall,46,19.7,4.7]]){
 for(let i=-60;i<=60;i+=5)for(let j=-60;j<=60;j+=5){
  const x=Math.round(loc[0]/5)*5+i,z=Math.round(loc[2]/5)*5+j
  const [u,v]=siteUV(x,z,loc)
  const mix=1-T.MathUtils.smoothstep(Math.max(Math.abs(u)-w,Math.abs(v)-d),0,fade)
  const k=(x+1700)/5+781*(z+1050)/5
  land[k]=Math.round(T.MathUtils.lerp(land[k],loc[1]*10,mix))
 }
}

// Grade the bank on both sides of the surveyed shoreline.
for(let z=-285;z<=-15;z+=5)for(let x=900;x<=1090;x+=5){
 let p=GEO.water[4][1],k=(x+1700)/5+781*(z+1050)/5
 if(insidePlan(p,x,z)){land[k]=-143;continue}
 let r=24
 for(let j=1;j<p.length;j++){
  let [a,b]=p[j-1],dx=p[j][0]-a,dz=p[j][1]-b
  let t=T.MathUtils.clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1),0,1)
  r=Math.min(r,Math.hypot(x-a-t*dx,z-b-t*dz))
 }
 let [u,v]=siteUV(x,z,swimHall)
 if(r<24&&(Math.abs(u)>46||Math.abs(v)>21))
   land[k]=Math.round(T.MathUtils.lerp(-143,land[k],T.MathUtils.smoothstep(r,5,24)))
}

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
 const base=west?['ac664a','b87754','a75940'][i%3]:dorm?['b97c59','c8936c','cd936c','af704f'][i%4]:sport?'baa68e':['b65f38','c16a40','b05c39','b77048'][i%4]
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
 let bay=(i*7+j*13+side*3)%11
 box(xx,yy,z0+.41,.067,hh,.098,'30393c')
 if(!dorm&&ww>2.05)for(let edge of [-1,1])box(xx+edge*ww*.362,yy,z0+.401,.055,hh,.071,'4d5552')
 if(!sport){
  box(xx,yy+hh*.5+.095,z0+.32,ww+.23,.105,.48,west?'ba8f71':ivory)
  if(dorm&&bay<4)box(xx-dx*.41,yy,z0+.37,.125,hh+.4,.81,'dbc5a9')
 }
 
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
for(let [id,v] of GEO.wing.entries())if(![6,43,98,24,36,39,60,62,111].includes(v[0]))wing(...v,id)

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
 for(let k=0;k<9;k++){
   let y=7.62+k*4.56
   box(0,y,5.57,2.64,3.72,.11,'59312b')
   win(0,y,5.69,2.2,3.24,.19,false)
   box(0,y-1.69,5.86,2.7,.18,.59,'995033')
 }
 for(let x of [-5.31,-2.55,2.55,5.31])box(x,26.26,5.59,.2,42,.19,'d78756')
 for(let j=-1;j<=1;j++) {
   box(j*3.8,52.62,4.32,3.72,4.95,.21,'2e2830')
   box(j*3.8,53.97,5.88,3.63,.24,.28,'c7bda8')
 }
 for(let h of [48.24,49.55,55.96,57.92])box(0,h,6.27,13.08,.26,.43,cream)
 for(let j=-12;j<=12;j++)box(j*.51,56.37,6.18,.24,.42,.39,cream)
 
 for(let j=-1;j<=1;j++)local(j*3.8,50.95,5.21,0,()=>arcade(3.81,5.53,1.42,3.36,ivory))
 })
 box(0,1.9,0,12.72,5.81,12.72,sand);corn(13,13,4.55);corn(12,12,47.7);corn(13,13,49.94);corn(12,12,56.67);corn(12.46,12.46,57.42)
 box(0,58.19,0,12.67,.71,12.67,'79675f')
 for(let i=0;i<4;i++)local(0,0,0,i*PI/2,()=>{
 line(4.54,58.5,4.54,0,69,0,.29,'414c5a')
 for(let j=0;j<6;j++){let w=4.54*(1-j/6),h=58.5+j*1.75
 line(w,h,w,-w,h,w,.22,slate)
 line(-w,h,w,w-.76,h+1.75,w-.76,.13,'495662')
 line(w,h,w,.76-w,h+1.75,w-.76,.16,'556377')}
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
 for(let v of GEO.trees)if(!GEO.joints.some(j=>insidePlan(j[5],v[0],v[1]))){
   const prior=pool,hide=reservedGarden(v[0],v[1])
   if(hide)pool=new Map()
   botanicalZone(...v)
   pool=prior
 }
 GEO.trees=GEO.trees.filter(([x,z])=>!reservedGarden(x,z))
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
 const centre=Math.abs(x-388)<5,N=centre?16:Math.round(w/4.05),pitch=w/N
 box(0,10,0,w,20,d,'ba6546')
 box(0,1.12,0,w+.26,2.41,d+.19,'bcab95')
 for(let dir of [0,PI])local(0,0,0,dir,()=>{
  const f=d/2
  for(let j=0;j<N;j++){
   let u=(j+.5)*pitch-w/2
   if(centre&&Math.abs(u)<10)continue
   if(j%4===0)box(u-pitch*.5+.16,10,f+.16,.46,19.96,.55,'e3c29e')
   for(let k=0;k<5;k++){
    let h=2.23+k*3.86
    box(u,h,f+.07,pitch*.763,2.58,.18,'5c3d3a')
    win(u,h,f+.18,pitch*.67,2.32,.38+.14*Math.sin(j*8+k*3),false)
    box(u,h-1.28,f+.21,pitch*.83,.17,.66,'f7ddbb')
    if(k===4)box(u,h+1.4,f+.16,pitch*.82,.2,.5,cream)
   }
  }
  for(let h of [3.97,15.61,19.6])box(0,h,f+.23,w,.28,.59,'f3dabb')
  local(w/2,0,0,PI/2,()=>{
   box(0,10,.06,6.83,19.53,.5,'804634')
   for(let j=-2;j<=2;j++){
    box(1.23*j,10,.36,1.17,18.93,.29,pane(.4+.18*(j%2)))
    box(1.23*j-.62,10,.55,.084,19,.15,'ecd5af')
   }
   for(let i=0;i<10;i++)box(0,i*1.93+.85,.58,6.45,.13,.22,'846c51')
   for(let j of [-1,1])box(3.5*j,10,.29,.65,19.84,.72,cream)
  })
  if(centre){
   box(0,10,f+.42,18.6,19.65,1.06,'edd6b5')
   for(let j=-5;j<=5;j++){
    box(1.48*j,10,f+1.02,1.42,18.2,.4,pane(.29+.17*Math.cos(j)))
    box(1.48*j+.73,10,f+1.27,.09,18.3,.15,'9c896c')
   }
   for(let k=0;k<10;k++)box(0,1.29+k*1.91,f+1.26,16.44,.17,.31,'674a3a')
   for(let j of [-1,1]){
    box(j*9.14,10,f+1.36,1.19,20,1.9,'bc6446')
    box(j*9.14,19.68,f+1.58,1.45,.57,2.35,cream)
   }
   for(let j of [-3,-1,1,3])box(j*2.45,3.39,f+4.6,.76,6.6,.88,cream)
   box(0,6.87,f+3,19,1.36,5.93,'78402e')
   box(0,7.68,f+3,19.65,.31,6.32,cream)
   type('云南生物资源保护与利用国家重点实验室',0,6.89,f+6.05,17.95,.84,'#ffedb5')
   if(dir>0){
    const trav='edd8bd',rail='5d4b43'
    box(0,1.34,13,20,2.68,6.2,'b5a08c')
    box(0,2.71,13,20.3,.18,6.5,trav)
    for(let j=-3;j<=3;j++){box(j*1.66,4.32,10.48,1.56,3.08,.34,'2b5161');box(j*1.66+.78,4.26,10.73,.083,3.14,.18,cream)}
    for(let j=0;j<16;j++){
      let z=16.39+j*.425+(j>=8?1.26:0),h=2.8-.165*j
      box(0,h/2,z,18.85,h,.444,j%2?'b9ac99':'d0bda4')
      box(0,h-.019,z+.19,18.91,.058,.113,'ffebcd')
    }
    box(0,.784,20.17,18.9,1.5,1.4,trav)
    box(0,.065,29,16,.35,10.1,'dcc9ac')
    for(let xx of [-9.4,-3.18,3.18,9.4]){
     for(let [z,h] of [[16.16,2.84],[20.81,1.52]]){
      line(xx,h+.91,z,xx,h-.46,z+3.4,.095,rail)
      for(let k=0;k<=5;k++)box(xx,h+.44-.271*k,z+k*.68,.066,.91,.066,rail)
      if(Math.abs(xx)>9)line(xx,h+.112,z,xx,h-1.25,z+3.4,.52,trav)
     }
     line(xx,2.4,19.56,xx,2.4,20.81,.099,rail)
    }
    for(let u of [-1,1]){
     for(let j=0;j<9;j++){
      obj(leaf,u*10.8,.59,17+j,1.9,1.26,1.7,['75953f','8aa043','63904a'][j%3])
      obj(leaf,u*10.8,1.05,17+j,1,.46,.93,j%2?'ffcd57':'fff4ce')
     }
    }
   }else stepsFront(18,.44,5,.155,f+5.4)
  }
 })
 trim(w,d,19.99);hip(w+1.3,d+1.15,20.9,2.19)
 box(0,23.15,0,w-12,.21,6.14,'78685b')
 for(let j of [-1,1])box(0,23.36,3.04*j,w-12,.51,.23,'d49c67')
 for(let j=0;j<8;j++){
  let u=(j-3.5)*(w-16)/8
  box(u,23.72,j%2-.4,3.34,1.13,2.78,'bdbaaa')
  for(let m of [-1,1])cyl(u+m*.78,24.35,j%2-.4,1.12,.17,'585a57')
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
local(...westCourt,()=>{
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
 local(16,0,0,-PI/2,()=>portico(26,4.2,8));local(-16,0,0,PI/2,()=>{for(let side of [-1,1])local(side*7.55,0,0,0,()=>portico(10.9,4.2,3))})
 local(0,0,-12,0,()=>portico(33,4.3,10))
 local(0,0,12,PI,()=>{for(let s of [-1,1])local(s*10,0,0,0,()=>portico(13,4.3,4))})
 // The lake-facing gate is independent of the stage inscription.
 local(-16,0,0,PI/2,()=>{
   let gate=new T.Shape()
   gate.moveTo(-2.11,0);gate.lineTo(2.11,0);gate.lineTo(2.11,3.91);gate.lineTo(-2.11,3.91);gate.closePath()
   let hole=new T.Path();hole.absarc(0,1.52,1.47,0,PI*2,true);gate.holes.push(hole)
   obj(new T.ExtrudeGeometry(gate,{depth:.32,bevelEnabled:false}),0,0,-.16,1,1,1,'f7efe1')
   for(let side of [0,PI])local(0,0,0,side,()=>{
    for(let j=0;j<32;j++){
     let a=j*PI/16,b=a+PI/16
     line(1.47*Math.sin(a),1.52+1.47*Math.cos(a),.2,1.47*Math.sin(b),1.52+1.47*Math.cos(b),.2,.15,'514f51')
    }
    type('晚翠园',0,3.4,.21,2.18,.49,'#352633','#f7ebcd')
   })
   tiles(5.2,4.2,3.94,1.14)
 })
 box(0,1.09,-9,11,2.06,7,stone);box(0,2.29,-9,11.6,.36,7.5,cream)
 box(0,4.95,-10.13,10.77,5.48,.36,'f8eac8')
 for(let a of [-1,1]){
 cyl(a*4.9,4.78,-6,.41,5.4,'6c301d');cyl(a*4.9,2.69,-6,.72,.59,stone)
 for(let i=0;i<4;i++)box(a*4.9,6.64+i*.253,-6,.58+i*.38,.24,.65+i*.33,'813c20')
 }
 local(0,0,-8.62,0,()=>tiles(14.1,8.8,7.55,2.62))
  // The view from the lake now descends into the courtyard. Detail the timberwork at this scale.
 box(0,4.75,-9.41,9.32,4.59,.19,'f5eee3')
 for(let j=0;j<10;j++)box(0,.14+.112*j,-2.08-j*.355,6.28,.28+.224*j,.36,'c9c0aa')

 box(0,7.41,-5.92,10.7,.48,.5,'5c392a')
 for(const s of [-1,1]){
   for(let i=0;i<9;i++)box(s*4.25,.31+i*.122,-2.16-i*.32,2.04,.25+i*.244,.34,'c4b196')
   for(const x of [3.19,5.32])line(s*x,1.03,-2.05,s*x,3.03,-4.98,.103,'7b412d')
   for(let i=0;i<=4;i++)for(const x of [3.19,5.32])cyl(s*x,.76+.49*i,-2.22-i*.668,.087,.84,'6b3a2d')
   for(let j=0;j<3;j++)box(s*4.9,2.92+.24*j,-6,.46,.061,.46,'d3aa62')
   box(s*4.78,4.64,-9.31,.38,4.84,.4,'603023')
   box(s*5.01,4.68,-9.13,.16,4.92,.12,'976029')
   for(let i=0;i<8;i++){
    let x=s*(i+.5)*.565
    box(x,6.96,-5.95,.523,.36,.21,'3a605a')
    box(x,6.97,-5.812,.24,.24,.055,'cc9e53',0,0,PI/4)
   }
 }
 for(let y of [2.51,7.27])box(0,y,-9.03,10.2,.12,.25,'472826')
 box(0,6.7,-5.94,9.68,.16,.28,'77372a')
 box(0,6.89,-5.57,3.91,1.24,.21,'4a2418')
 box(0,6.89,-5.454,3.77,1.134,.04,'e9ba64')
 type('香今色古',0,6.89,-5.414,3.66,1.03,'#fff0be','#9b5229')
 const plaque=scene.children[scene.children.length-1]
 plaque.material.transparent=false;plaque.material.depthWrite=true
 plaque.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a=.59;')}


 for(let s of [-1,1]){plant(10*s,.1,-3.7,5.83,'hackberry',true);plant(10*s,.1,7,5,'camphor',true)}
})
// Swimming centre: tiled deck, 50 m tank, overhead trusses, arched metal roof.
// The structural width is 39.4 m; pool equipment and interior are illustrative.
local(...swimHall,()=>{
 const sandstone='e4cdb1',clay='b85239',deep='81382d',metal='718b95'
 box(0,-.63,21.68,92,1.43,3.18,'dfc8a4')
 for(let j=-7;j<=7;j++){
  box(j*6,.096,21.68,.069,.03,3.16,'afa390')
  if(j%2===0){
   cyl(j*6,.81,22.83,.11,1.52,deep)
   cyl(j*6,1.68,22.83,.28,.51,light)
   cyl(j*6,1.96,22.83,.36,.12,deep)
  }
 }
 box(0,-2.44,0,93,4.91,40.4,'ac9881')
 box(0,.045,0,91,.14,38.6,'f0ddbc')
 box(0,.145,0,51,.14,25.7,'f5eede')
 box(0,.245,0,50,.12,25,'2dbbc8')
 for(let j=-4;j<=4;j++){
  let z=j*2.7
  box(0,.32,z,47,.019,.16,'16658b')
  for(let s of [-1,1])box(s*23.5,.32,z,.18,.022,1.73,'116189')
  if(j<4){
   box(0,.38,z+1.35,50,.104,.105,j%2?'f8c231':'495fd6')
   for(let i=-24;i<=24;i+=2)box(i,.4,z+1.35,.77,.124,.121,Math.abs(i)>19?'ea4a32':'ffe9bb')
  }
  for(let s of [1,-1]){
   box(s*25.7,.47,z,.51,.59,.54,sandstone)
   box(s*25.7,.84,z,.83,.18,.88,'2f80ad')
  }
 }
 for(let s of [-1,1]){
  let u=38.5*s
  box(u,5,0,14,10,39.4,clay)
  for(let front of [-1,1]){
   box(u,1.08,front*19.78,14,2.16,.23,'ae9684')
   for(let j=-2;j<=2;j++)for(let k=0;k<2;k++)win(u+j*2.46,3.12+k*4.32,19.78*front,1.64,3.3,.49,false)
   for(let j=-3;j<=3;j++)box(u+j*2.16,5,19.94*front,.39,9.9,.45,'dc8057')
  }
  for(let i=0;i<3;i++)box(u,9.87+i*.33,0,14.42+i*.18,.23,40+i*.32,i===1?deep:sandstone)
  box(u,10.81,0,13.77,.25,39.07,'b5b5ac')
  if(s>0)for(let j=-6;j<=6;j++){
   box(38.6,11.37,j*1.91,10,.14,1.68,'334f64',.22)
   for(let k=-2;k<=2;k++)box(38.6+2*k,11.45,j*1.91,.061,.06,1.74,'92acb2',.22)
  }
  else for(let k=-2;k<=2;k++){
    box(u,11.64,k*5,7.9,1.86,3.89,'acb5ae')
    for(let j=-1;j<=1;j++)cyl(u+2.39*j,12.62,k*5,1.76,.17,'42555c')
  }
  local(45.55*s,0,0,s*PI/2,()=>{
   box(0,4.44,.08,28,8.88,.35,'42687a')
   for(let j=-6;j<=6;j++)box(j*2.24,4.54,.32,.17,8.94,.24,cream)
   for(let j=0;j<5;j++)box(0,1+j*1.8,.32,28,.12,.2,'bfc4b8')
   box(0,5.85,1.38,26,1.24,3.87,deep)
   box(0,6.59,1.4,27,.21,4.1,cream)
   type('云南大学游泳馆',0,5.96,3.36,12.15,1.08,'#fff2c4','#863b2e')
   for(let j of [-11,-7,7,11])box(j,2.74,2.4,.7,5.48,.74,sandstone)
  })
 }
 for(let side of [-1,1])local(0,0,0,side===1?0:PI,()=>{
  box(0,1.06,19.3,64,2.12,.74,clay)
  for(let j=-7;j<=7;j++){
   let x=j*4.25
   box(x,6.16,19.32,.62,12.34,.97,clay)
   box(x,6.36,19.93,.22,12.53,.29,'ed9a6b')
   for(let i=0;i<3;i++)box(x,4.49+i*2.61,19.38,4.25,.124,.29,'73939a')
   for(let i of [-1,1])box(x+1.37*i,6.4,19.4,.092,9.84,.13,'577786')
   if(j<7){
     windowPane(x+2.12,7.54,19.01,3.56,8.22,.12,'568694')
     box(x+2.12,2.67,19.28,3.71,1.11,.15,'204961')
   }
  }
  for(let i of [0,1,2])box(0,11.21+i*.37,19.68,65,.36,.85,i===1?sandstone:clay)
  box(0,8.23,20.15,19,2.1,.42,deep)
  type('云南大学游泳馆',0,8.28,20.4,14.96,1.56,'#ffecb4','#873923')
  for(let x of [-28,-22,-16,-10,10,16,22,28])box(x,2.17,19.88,.38,.22,.38,light)
 })
 const roofY=z=>12.17+3.7*(1-(z/20.3)**2)
 for(let i=-12;i<12;i++){
  let z=i*20.3/12,z2=(i+1)*20.3/12,h=roofY(z),h2=roofY(z2)
  box(0,(h+h2)/2,(z+z2)/2,65.6,.37,Math.hypot(z-z2,h-h2)+.04,metal,-Math.atan2(h2-h,z2-z))
  box(0,h+.2,z,65.8,.075,.09,'a3bac4')
  for(let j=-5;j<=5;j++){
    let x=j*6.45
    line(x,h+.24,z,x,h2+.24,z2,.105,'b6c3c9')
    line(x,h-1.09,z,x,h2-1.09,z2,.17,sandstone)
    line(x,h-.24,z,x,h2-1.09,z2,.113,'cddee1')
    if(j===5||j===-5)box(x,(h+h2)*.25+4.86,(z+z2)/2,.68,(h+h2)/2-9.68,1.74,'617d89')
  }
 }
 for(let j=-6;j<=6;j++)for(let side of [-1,1])box(j*4.6,11.83,side*12,2.64,.13,.34,white)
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
 obj(ball,u,w,v,.33,.278,.33,c,a,rnd(),.2)
 if(k<2)for(let m=0;m<5;m++)obj(ball,u+.128*Math.sin(1.256*m),w+.076,v+.128*Math.cos(m*1.256),.133,.102,.131,c)
 obj(ball,u,w+.137,v,.095,.058,.093,'ffc255')
 if(k===0&&j%3===0){
 line(u,w,v,u,w+.58,v,.021,'659244')
 for(let l=0;l<6;l++)obj(twig,u+.058*Math.sin(l*3),w+.18+.08*l,v,.137,.196,.122,pick(pink),.41,l,.66)
 }}
 }
 }
 }
 for(let i=-3;i<=3;i++)for(let s of [-1,1])if(s<0||Math.abs(i)>2)plant(i*5+rnd(),-.12,s*(6.5+rnd()),4.5+rnd()*3,i%3?'pear':'cedar',true)
 local(4,0,-2.46,.73,()=>local(-4,0,2.46,0,()=>{
 for(let a of [-1,1]){box(4+a*1.61,.85,-2.46,.19,2.1,.18,'704427');box(4+a*1.61,1.92,-2.46,.25,.18,.28,stone)}
 box(4,1.41,-2.46,3.69,.83,.19,'754631');type('云山植物园',4,1.43,-2.34,3.29,.52,'#ffefb9')
 }))
 })
 local(187,22.06,228,.296,()=>{
  let bud=new T.SphereGeometry(.5,7,5)
  for(let j=0;j<74;j++){
   let s=j%2?1:-1,x=-11+j*.411+.22*Math.cos(j*3),z=s*(1.96+.28*Math.sin(7*j)),h=.53+.56*(.5+.5*Math.cos(j*8))
   let color=['ff7581','fff3c7','faf6e6','e060a5','f293bf','c08ae4'][Math.floor(j/5)%6]
   let dx=.19*Math.sin(j)
   line(x,0,z,x+dx,h,z-.17*s,.019,'467437')
   for(let a of [-1,1])obj(bud,x+.095*a,h*.49,z-s*.1,.32,.056,.12,'98bd46',.43,j*.33,a*.69)
   local(x+dx,h,z-s*.17,j*.71,()=>{
    for(let k=0;k<5;k++){
     let p=k*PI*.4+.14*j
     obj(bud,.074*Math.cos(p),.036,.074*Math.sin(p),.101,.047,.168,color,-.45,PI/2-p)
    }
    obj(bud,0,.048,0,.107,.086,.112,'ffb12b')
   })
  }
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
   const bloom=T.MathUtils.smootherstep(ms,21510,23140)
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
 
 
 
 
 soft(.038*s,.679,.433,.064,.039,.034,'45302d')
 line(0,.66,.45,0,.629,.452,.007,'503330')
 line(0,.629,.452,s*.029,.621,.446,.008,'503330')
 line(s*.029,.621,.446,s*.055,.633,.434,.008,'503330')
 }
 for(let j=0;j<14;j++)soft(.135*Math.sin(1.7*j),.807+rnd()*.047,.198+.112*Math.cos(1.7*j),.102,.099,.115,col)
 })
 for(let s of [-1,1]){
  const ear=part(head,.098*s,.78,.16,()=>{
    soft(.017*s,.099,-.018,.094,.26,.136,col,-.195,0,-s*.23)
    soft(.023*s,.112,.019,.063,.201,.087,'af7f72',-.196,0,-s*.23)
  })
  const eye=part(head,.133*s,.71,.292,()=>{
    soft(0,0,0,.045,.061,.048,'20162a')
    soft(.01*s,.011,.017,.014,.016,.018,'fffbe6')
  })
  TICK.push(ms=>{let t=ms*.001+phase;ear.rotation.z=s*.115*Math.sin(4*t+s)*Math.sin(2*t);eye.scale.y=1-.94*Math.pow(Math.max(0,Math.cos((t-27.46)*1.73)),155)})
 }
 TICK.push(ms=>{let t=ms*.001+phase;head.rotation.y=.41*Math.sin(t*1.97);if(phase===0&&location.search.includes("capture")){
 const follow=T.MathUtils.smootherstep(ms,25730,26400)*(1-T.MathUtils.smootherstep(ms,28100,28600))
 head.rotation.y=T.MathUtils.lerp(head.rotation.y,-.25+.62*T.MathUtils.smootherstep(ms,26300,27900),follow)
 head.rotation.z=-.126*T.MathUtils.smootherstep(ms,26400,27850)*follow
 }
 head.rotation.x=.056+.06*Math.cos(t*2.39)+(phase===3?1.99*T.MathUtils.smoothstep(Math.cos(t*1.64),-.55,.72):0)})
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
const itinerary=[[0.0,"云南大学·呈贡校区"],[4.0,"北门"],[7.0,"明远楼"],[12.0,"泽湖"],[16.0,"晚翠园"],[21.0,"孔雀园"],[25.0,"羊驼试验场"],[29.0,"梓苑"],[32.0,"桦苑足球场"],[35.0,"楠苑体育场"],[38.0,"楠苑"],[40.5,"格物楼樱花道"],[43.5,"东部教学区"],[46.0,"校医院"],[48.5,"东门体育馆"],[50.5,"呈东体育场"],[52.5,"云大游泳馆"],[54.5,"云湖"],[56.0,"温室"],[59.0,"国重大楼"],[62.0,"云山天文台"],[66.5,"云山植物园"],[71.0,"钟楼"],[80.0,"明远楼"],[84.0,"北门中轴"],[87.0,"文典广场"],[91.0,"云大会堂"],[95.0,"中山邦翰楼"],[99.0,"模拟法庭"],[103.0,"图书馆西翼"],[106.0,"图书馆喷泉"],[110.0,"云南大学图书馆"],[114.0,"图书馆穹顶"],[117.0,"云南大学·呈贡校区"]]
const names=itinerary.map(v=>v[1])
function sceneTime(ms){
 const k=Math.max(0,itinerary.findLastIndex(v=>v[0]*1000<=ms)),r=ms*.001-itinerary[k][0]
 return {k,b:ms/beat,r:r*2,u:r/((itinerary[k+1]?.[0]??120)-itinerary[k][0])}
}
const cam=new T.PerspectiveCamera(30,2,.1,7200)
const flight=[[0.0,55.0,-226.0,2250.0,161.9973,73.8923,85.9989,-0.0056,140.0],[0.0333,50.2874,-237.729,2200.1245,161.9962,73.8876,85.998,-0.0057,140.0],[0.0667,48.1268,-243.0932,2177.3073,161.9946,73.8769,85.9967,-0.0059,140.0],[0.1,45.6324,-249.276,2151.0016,161.9925,73.86,85.9948,-0.0063,140.0],[0.1333,42.9206,-255.9833,2122.4535,161.9898,73.8371,85.9923,-0.0067,140.0],[0.1667,40.0938,-262.9567,2092.758,161.9864,73.8081,85.9892,-0.0073,140.0],[0.2,37.2236,-270.0161,2062.6766,161.9824,73.7732,85.9855,-0.008,140.0],[0.2333,34.3507,-277.0582,2032.6439,161.9777,73.7324,85.981,-0.0087,140.0],[0.2667,31.4946,-284.033,2002.8681,161.9723,73.6858,85.976,-0.0095,140.0],[0.3,28.6632,-290.9197,1973.4341,161.9663,73.6334,85.9702,-0.0104,140.0],[0.3333,25.8593,-297.7105,1944.3708,161.9595,73.5752,85.9639,-0.0113,140.0],[0.3667,23.0834,-304.4032,1915.6842,161.9522,73.5114,85.9569,-0.0122,140.0],[0.4,20.3351,-310.9979,1887.3701,161.9442,73.4419,85.9493,-0.0131,140.0],[0.4333,17.6134,-317.4962,1859.4176,161.9355,73.3669,85.941,-0.0141,140.0],[0.4667,14.9167,-323.9011,1831.8113,161.9263,73.2863,85.9322,-0.015,140.0],[0.5,12.2431,-330.2163,1804.5318,161.9164,73.2004,85.9227,-0.016,140.0],[0.5333,9.5904,-336.4462,1777.556,161.9059,73.109,85.9127,-0.0169,140.0],[0.5667,6.9559,-342.5961,1750.8578,161.8948,73.0124,85.9021,-0.0178,140.0],[0.6,4.3368,-348.6718,1724.4087,161.8831,72.9105,85.8909,-0.0188,140.0],[0.6333,1.7298,-354.6794,1698.1782,161.8708,72.8034,85.8791,-0.0197,140.0],[0.6667,-0.8682,-360.6252,1672.1347,161.858,72.6913,85.8668,-0.0205,140.0],[0.7,-3.4606,-366.5155,1646.2463,161.8446,72.5742,85.8539,-0.0214,140.0],[0.7333,-6.0509,-372.3564,1620.4812,161.8307,72.4522,85.8404,-0.0223,140.0],[0.7667,-8.6423,-378.1537,1594.8086,161.8163,72.3253,85.8264,-0.0231,140.0],[0.8,-11.2382,-383.9128,1569.1993,161.8013,72.1937,85.8119,-0.0239,140.0],[0.8333,-13.8415,-389.6382,1543.6263,161.7858,72.0574,85.7969,-0.0248,140.0],[0.8667,-16.4552,-395.3339,1518.0657,161.7698,71.9165,85.7813,-0.0255,140.0],[0.9,-19.0818,-401.0026,1492.4967,161.7533,71.7711,85.7653,-0.0263,140.0],[0.9333,-21.7234,-406.6463,1466.9027,161.7363,71.6213,85.7487,-0.0271,140.0],[0.9667,-24.382,-412.2657,1441.2714,161.7188,71.4671,85.7316,-0.0278,140.0],[1.0,-27.0589,-417.8603,1415.5951,161.7009,71.3086,85.7141,-0.0286,140.0],[1.0333,-29.7549,-423.4284,1389.8709,161.6826,71.1459,85.6961,-0.0293,140.0],[1.0667,-32.4706,-428.9673,1364.1012,161.6637,70.9792,85.6776,-0.03,140.0],[1.1,-35.2059,-434.4727,1338.293,161.6445,70.8084,85.6586,-0.0306,140.0],[1.1333,-37.9602,-439.9395,1312.4584,161.6248,70.6336,85.6392,-0.0313,140.0],[1.1667,-40.7324,-445.3614,1286.6144,161.6048,70.455,85.6193,-0.032,140.0],[1.2,-43.521,-450.7311,1260.7821,161.5843,70.2725,85.599,-0.0326,140.0],[1.2333,-46.324,-456.0405,1234.9872,161.5634,70.0864,85.5782,-0.0332,140.0],[1.2667,-49.1389,-461.2807,1209.2586,161.5422,69.8966,85.5571,-0.0338,140.0],[1.3,-51.9629,-466.4425,1183.6285,161.5205,69.7033,85.5355,-0.0344,140.0],[1.3333,-54.7929,-471.5161,1158.1314,161.4986,69.5065,85.5135,-0.035,140.0],[1.3667,-57.6255,-476.4918,1132.8035,161.4762,69.3063,85.4911,-0.0355,140.0],[1.4,-60.4571,-481.3597,1107.6823,161.4536,69.1028,85.4683,-0.0361,140.0],[1.4333,-63.2839,-486.1103,1082.8051,161.4306,68.8959,85.4451,-0.0366,140.0],[1.4667,-66.1021,-490.7345,1058.2089,161.4072,68.6859,85.4216,-0.0372,140.0],[1.5,-68.908,-495.2237,1033.9296,161.3836,68.4727,85.3976,-0.0377,140.0],[1.5333,-71.6979,-499.5702,1010.0009,161.3597,68.2563,85.3733,-0.0383,140.0],[1.5667,-74.4684,-503.7672,986.4537,161.3355,68.0366,85.3487,-0.0389,140.0],[1.6,-77.2163,-507.8088,963.3158,161.311,67.8137,85.3237,-0.0395,140.0],[1.6333,-79.9387,-511.6902,940.6106,161.2862,67.5873,85.2983,-0.0402,140.0],[1.6667,-82.6333,-515.4078,918.3573,161.2612,67.3572,85.2727,-0.041,140.0],[1.7,-85.2982,-518.9593,896.5697,161.2359,67.1232,85.2467,-0.0418,140.0],[1.7333,-87.9321,-522.3433,875.2565,161.2104,66.8846,85.2203,-0.0428,140.0],[1.7667,-90.5344,-525.5599,854.4204,161.1846,66.641,85.1937,-0.0439,140.0],[1.8,-93.1054,-528.61,834.0578,161.1584,66.3916,85.1668,-0.0451,140.0],[1.8333,-95.6462,-531.4964,814.1582,161.132,66.1354,85.1395,-0.0465,140.0],[1.8667,-98.1595,-534.2235,794.7029,161.105,65.8715,85.1119,-0.0482,140.0],[1.9,-100.6499,-536.7986,775.6636,161.0774,65.5985,85.084,-0.05,140.0],[1.9333,-103.1243,-539.2328,757.0014,161.0489,65.3152,85.0556,-0.0521,140.0],[1.9667,-105.592,-541.5415,738.6677,161.0192,65.0201,85.0267,-0.0543,140.0],[2.0,-108.0639,-543.7441,720.6084,160.9881,64.7118,84.997,-0.0569,140.0],[2.0333,-110.5511,-545.8613,702.772,160.9551,64.3888,84.9663,-0.0596,140.0],[2.0667,-113.062,-547.9129,685.118,160.9199,64.0496,84.9344,-0.0625,140.0],[2.1,-115.6014,-549.9143,667.6238,160.8823,63.693,84.901,-0.0656,140.0],[2.1333,-118.1696,-551.8753,650.2857,160.842,63.3177,84.866,-0.0689,140.0],[2.1667,-120.7629,-553.8008,633.1154,160.7989,62.9228,84.8293,-0.0723,140.0],[2.2,-123.3751,-555.6918,616.1333,160.7529,62.5075,84.7907,-0.0757,140.0],[2.2333,-125.999,-557.5475,599.3619,160.7041,62.0712,84.7502,-0.0792,140.0],[2.2667,-128.6277,-559.3666,582.8212,160.6525,61.6137,84.7077,-0.0827,140.0],[2.3,-131.2548,-561.1479,566.5257,160.5982,61.1347,84.6631,-0.0862,140.0],[2.3333,-133.8755,-562.8909,550.4828,160.5413,60.6344,84.6165,-0.0896,140.0],[2.3667,-136.4859,-564.5959,534.6923,160.482,60.113,84.5677,-0.0929,140.0],[2.4,-139.0841,-566.2638,519.1471,160.4205,59.5709,84.5167,-0.0961,140.0],[2.4333,-141.6693,-567.8964,503.8328,160.3568,59.0086,84.4634,-0.0991,140.0],[2.4667,-144.2418,-569.4959,488.7291,160.2911,58.4269,84.4078,-0.102,140.0],[2.5,-146.8035,-571.0652,473.8108,160.2236,57.8263,84.3498,-0.1047,140.0],[2.5333,-149.3569,-572.6071,459.0484,160.1544,57.2076,84.2894,-0.1071,140.0],[2.5667,-151.9051,-574.1249,444.4103,160.0837,56.5716,84.2265,-0.1094,140.0],[2.6,-154.4516,-575.6219,429.8637,160.0115,55.9192,84.161,-0.1114,140.0],[2.6333,-157.0,-577.101,415.3766,159.9382,55.2513,84.093,-0.1132,140.0],[2.6667,-159.5534,-578.5649,400.9189,159.8638,54.5686,84.0222,-0.1148,140.0],[2.7,-162.1144,-580.0155,386.4647,159.7885,53.8721,83.9488,-0.1162,140.0],[2.7333,-164.6846,-581.4544,371.9929,159.7123,53.1626,83.8726,-0.1173,140.0],[2.7667,-167.264,-582.8821,357.4896,159.6356,52.4411,83.7936,-0.1182,140.0],[2.8,-169.8513,-584.2984,342.9483,159.5584,51.7084,83.7117,-0.1188,140.0],[2.8333,-172.4434,-585.7018,328.3714,159.4808,50.9653,83.6268,-0.1192,140.0],[2.8667,-175.035,-587.09,313.7709,159.4031,50.2129,83.539,-0.1194,140.0],[2.9,-177.6189,-588.4598,299.1681,159.3253,49.4519,83.4481,-0.1193,140.0],[2.9333,-180.1858,-589.8066,284.5942,159.2477,48.6832,83.3541,-0.119,140.0],[2.9667,-182.7246,-591.1254,270.0895,159.1703,47.9077,83.257,-0.1185,140.0],[3.0,-185.2223,-592.4102,255.7022,159.0934,47.1262,83.1566,-0.1178,140.0],[3.0333,-187.6644,-593.6544,241.488,159.017,46.3396,83.053,-0.1168,140.0],[3.0667,-190.0354,-594.8512,227.5077,158.9414,45.5486,82.946,-0.1156,140.0],[3.1,-192.3193,-595.9935,213.8258,158.8666,44.7539,82.8357,-0.1143,140.0],[3.1333,-194.4996,-597.0744,200.5084,158.7929,43.9563,82.7219,-0.1128,140.0],[3.1667,-196.5605,-598.0875,187.6208,158.7203,43.1562,82.6046,-0.1111,140.0],[3.2,-198.4871,-599.0267,175.2255,158.6491,42.3541,82.4838,-0.1092,140.0],[3.2333,-200.2658,-599.887,163.3798,158.5793,41.5502,82.3594,-0.1073,140.0],[3.2667,-201.885,-600.6641,152.1341,158.5111,40.7446,82.2313,-0.1053,140.0],[3.3,-203.3352,-601.3551,141.5298,158.4447,39.9373,82.0994,-0.1032,140.0],[3.3333,-204.6095,-601.9579,131.5978,158.3801,39.1277,81.9636,-0.1011,140.0],[3.3667,-205.7036,-602.4712,122.3573,158.3175,38.3155,81.8235,-0.099,140.0],[3.4,-206.6161,-602.8941,113.8133,158.2568,37.4996,81.6779,-0.097,140.0],[3.4333,-207.3489,-603.2251,105.9548,158.198,36.6792,81.5244,-0.095,140.0],[3.4667,-207.9079,-603.4606,98.7515,158.141,35.853,81.3585,-0.0931,140.0],[3.5,-208.3036,-603.5944,92.1529,158.0856,35.0197,81.1722,-0.0913,140.0],[3.5333,-208.5511,-603.6169,86.0897,158.0315,34.1782,80.9546,-0.0897,140.0],[3.5667,-208.6694,-603.517,80.4817,157.9784,33.3272,80.6925,-0.0882,140.0],[3.6,-208.6791,-603.2845,75.2477,157.926,32.4657,80.373,-0.0868,140.0],[3.6333,-208.6001,-602.9128,70.3173,157.874,31.5931,79.9859,-0.0857,140.0],[3.6667,-208.4493,-602.4011,65.6367,157.8222,30.709,79.5256,-0.0846,140.0],[3.7,-208.2398,-601.7537,61.1687,157.7704,29.8134,78.9915,-0.0837,140.0],[3.7333,-207.9807,-600.9785,56.8877,157.7187,28.9071,78.3876,-0.083,140.0],[3.7667,-207.6782,-600.0841,52.7733,157.6671,27.9908,77.7205,-0.0825,140.0],[3.8,-207.3358,-599.0779,48.8058,157.6158,27.0662,76.9985,-0.0821,140.0],[3.8333,-206.9553,-597.9646,44.9645,157.5649,26.135,76.2307,-0.0819,140.0],[3.8667,-206.5371,-596.7464,41.2284,157.5147,25.1995,75.4267,-0.0819,140.0],[3.9,-206.0809,-595.423,37.5782,157.4654,24.2624,74.5957,-0.0821,140.0],[3.9333,-205.5856,-593.9934,33.9984,157.4171,23.3262,73.7474,-0.0824,140.0],[3.9667,-205.0504,-592.4567,30.4801,157.3698,22.3942,72.8914,-0.0829,140.0],[4.0,-204.475,-590.8142,27.0219,157.3232,21.4694,72.0371,-0.0833,140.0],[4.0333,-203.8603,-589.0706,23.6308,157.2765,20.555,71.194,-0.0837,140.0],[4.0667,-203.2087,-587.2353,20.3217,157.2287,19.6546,70.3718,-0.0839,140.0],[4.1,-202.5242,-585.3225,17.1162,157.1784,18.7714,69.5799,-0.0837,140.1117],[4.1333,-201.8129,-583.3515,14.0404,157.1242,17.9088,68.8279,-0.0829,140.6575],[4.1667,-201.0821,-581.3456,11.1219,157.0654,17.0702,68.1253,-0.0813,141.4052],[4.2,-200.34,-579.3303,8.3868,157.0019,16.2588,67.4812,-0.0788,142.1188],[4.2333,-199.5949,-577.331,5.8569,156.9341,15.4775,66.9044,-0.075,142.6207],[4.2667,-198.854,-575.3701,3.5463,156.8637,14.7289,66.4025,-0.0698,142.791],[4.3,-198.1222,-573.4642,1.4591,156.7928,14.0149,65.9805,-0.0631,142.5622],[4.3333,-197.4007,-571.6212,-0.4122,156.7238,13.3372,65.6395,-0.0547,141.9101],[4.3667,-196.6868,-569.8393,-2.0868,156.6599,12.6965,65.3755,-0.0448,140.8433],[4.4,-195.9738,-568.1078,-3.5934,156.6042,12.093,65.1792,-0.0332,139.3935],[4.4333,-195.2531,-566.4101,-4.9654,156.56,11.526,65.0369,-0.0202,137.6107],[4.4667,-194.5154,-564.728,-6.2358,156.5301,10.9942,64.9336,-0.0058,135.5648],[4.5,-193.7535,-563.0455,-7.432,156.5167,10.4957,64.8558,0.0096,133.3517],[4.5333,-192.9626,-561.3515,-8.5737,156.5211,10.0281,64.7929,0.0257,131.1002],[4.5667,-192.1411,-559.6397,-9.6729,156.5432,9.5887,64.7382,0.0425,128.9706],[4.6,-191.2893,-557.9081,-10.736,156.5821,9.1745,64.6879,0.0594,126.9015],[4.6333,-190.4091,-556.1568,-11.7657,156.6359,8.7826,64.6404,0.0762,124.8127],[4.6667,-189.5031,-554.3875,-12.7632,156.7027,8.41,64.5949,0.0927,122.7063],[4.7,-188.574,-552.6022,-13.7286,156.7808,8.054,64.5512,0.1087,120.5848],[4.7333,-187.6246,-550.8028,-14.6624,156.8689,7.7122,64.5091,0.124,118.4506],[4.7667,-186.6576,-548.9912,-15.5648,156.966,7.3823,64.4688,0.1383,116.3061],[4.8,-185.6754,-547.1687,-16.4362,157.0713,7.0625,64.4302,0.1517,114.1533],[4.8333,-184.6804,-545.3364,-17.2773,157.1841,6.7512,64.3932,0.1639,111.9936],[4.8667,-183.6744,-543.495,-18.0889,157.304,6.4473,64.3579,0.175,109.8281],[4.9,-182.6593,-541.6447,-18.8716,157.4303,6.1497,64.3243,0.185,107.6574],[4.9333,-181.6369,-539.7857,-19.6265,157.5624,5.8576,64.2924,0.1938,105.482],[4.9667,-180.6086,-537.9179,-20.3541,157.6997,5.5704,64.2622,0.2014,103.302],[5.0,-179.576,-536.0413,-21.0554,157.8417,5.2878,64.2336,0.2079,101.1177],[5.0333,-178.5408,-534.1557,-21.7309,157.9876,5.0093,64.2068,0.2133,98.9295],[5.0667,-177.5048,-532.2616,-22.381,158.1366,4.735,64.1816,0.2176,96.7382],[5.1,-176.4701,-530.3597,-23.0061,158.2879,4.4645,64.1581,0.2208,94.545],[5.1333,-175.439,-528.4509,-23.6061,158.4405,4.198,64.1363,0.223,92.3514],[5.1667,-174.4142,-526.5371,-24.1811,158.5936,3.9354,64.1161,0.2243,90.16],[5.2,-173.3986,-524.6204,-24.7309,158.7459,3.6769,64.0977,0.2247,87.9734],[5.2333,-172.3956,-522.7035,-25.2551,158.8967,3.4225,64.0809,0.2243,85.7954],[5.2667,-171.4084,-520.7895,-25.7534,159.0451,3.1724,64.0658,0.2231,83.6296],[5.3,-170.4408,-518.8817,-26.2255,159.1907,2.9264,64.0524,0.2212,81.4803],[5.3333,-169.4962,-516.9836,-26.6712,159.3337,2.6848,64.0409,0.2187,79.3517],[5.3667,-168.5781,-515.0988,-27.0903,159.4742,2.4473,64.0317,0.2157,77.3118],[5.4,-167.6896,-513.2306,-27.483,159.6127,2.2137,64.0257,0.2122,75.7512],[5.4333,-166.8334,-511.3822,-27.8499,159.7492,1.9837,64.0255,0.2084,74.7445],[5.4667,-166.0117,-509.5571,-28.1923,159.8835,1.7568,64.0359,0.2041,74.2966],[5.5,-165.2257,-507.7586,-28.5122,160.0147,1.5326,64.0651,0.1996,74.4052],[5.5333,-164.4757,-505.9902,-28.8124,160.1422,1.3103,64.1246,0.1949,75.0614],[5.5667,-163.7609,-504.2549,-29.0965,160.2654,1.0893,64.2282,0.19,76.2489],[5.6,-163.0791,-502.5541,-29.3681,160.3838,0.8689,64.3897,0.185,77.9439],[5.6333,-162.4275,-500.8869,-29.6306,160.4975,0.6486,64.6201,0.1799,80.1148],[5.6667,-161.8024,-499.2496,-29.8863,160.6069,0.4278,64.9258,0.1747,82.7232],[5.7,-161.1997,-497.6364,-30.1368,160.7124,0.2061,65.3077,0.1695,85.725],[5.7333,-160.6155,-496.0402,-30.3827,160.8146,-0.0166,65.7624,0.1642,89.0721],[5.7667,-160.0461,-494.4538,-30.6237,160.9139,-0.2404,66.2837,0.1588,92.7138],[5.8,-159.4887,-492.8712,-30.859,161.0108,-0.4652,66.8634,0.1532,96.5975],[5.8333,-158.9407,-491.2882,-31.0871,161.1056,-0.6906,67.4927,0.1475,100.6687],[5.8667,-158.4005,-489.7026,-31.3066,161.1987,-0.9162,68.1624,0.1415,104.8707],[5.9,-157.8667,-488.1135,-31.5157,161.2901,-1.1416,68.8634,0.1352,109.1439],[5.9333,-157.3382,-486.5208,-31.7128,161.3796,-1.3661,69.5862,0.1285,113.4249],[5.9667,-156.8136,-484.9237,-31.8966,161.4671,-1.5892,70.3216,0.1214,117.6464],[6.0,-156.291,-483.3203,-32.0662,161.5517,-1.8102,71.0603,0.1139,121.7368],[6.0333,-155.7677,-481.7059,-32.221,161.6326,-2.0287,71.793,0.1059,125.6207],[6.0667,-155.2402,-480.073,-32.3608,161.7084,-2.2441,72.5104,0.0977,129.2188],[6.1,-154.704,-478.4109,-32.4859,161.7774,-2.456,73.2033,0.0891,132.4483],[6.1333,-154.1538,-476.7063,-32.5962,161.838,-2.6642,73.8624,0.0804,135.2229],[6.1667,-153.5836,-474.9437,-32.692,161.8886,-2.8682,74.4788,0.0717,137.4525],[6.2,-152.9874,-473.1072,-32.7732,161.9284,-3.068,75.0444,0.063,139.0417],[6.2333,-152.3592,-471.1802,-32.8393,161.9573,-3.2633,75.5523,0.0547,139.8888],[6.2667,-151.6935,-469.1466,-32.8899,161.9767,-3.4541,75.9984,0.0467,140.0],[6.3,-150.9849,-466.9897,-32.9242,161.9884,-3.6401,76.3823,0.0393,140.0],[6.3333,-150.2284,-464.6924,-32.9417,161.9948,-3.8212,76.7082,0.0326,140.0],[6.3667,-149.4197,-462.237,-32.9417,161.9979,-3.9972,76.9842,0.0265,140.0],[6.4,-148.5551,-459.6084,-32.9239,161.9993,-4.168,77.221,0.0213,140.0],[6.4333,-147.6332,-456.7974,-32.8882,161.9998,-4.3332,77.4294,0.0167,140.0],[6.4667,-146.6557,-453.8055,-32.8349,161.9999,-4.4925,77.6182,0.0129,140.0],[6.5,-145.6277,-450.6469,-32.7647,162.0,-4.6454,77.7932,0.0098,140.0],[6.5333,-144.5578,-447.3469,-32.6787,162.0,-4.7914,77.9573,0.0073,140.0],[6.5667,-143.4561,-443.937,-32.5786,162.0,-4.9302,78.1116,0.0053,140.0],[6.6,-142.3316,-440.4463,-32.4661,162.0,-5.061,78.2559,0.0038,140.0],[6.6333,-141.1901,-436.894,-32.3424,162.0,-5.1833,78.3891,0.0026,140.0],[6.6667,-140.0321,-433.2829,-32.2085,162.0,-5.2967,78.5097,0.0017,140.0],[6.7,-138.8523,-429.5977,-32.0639,162.0,-5.4008,78.6142,0.0011,140.0],[6.7333,-137.6401,-425.8057,-31.9063,162.0,-5.4952,78.6953,0.0006,140.0],[6.7667,-136.3799,-421.859,-31.7306,162.0,-5.5797,78.7363,0.0002,140.0],[6.8,-135.0528,-417.6971,-31.5263,162.0,-5.6544,78.7038,-0.0002,140.0],[6.8333,-133.6361,-413.2476,-31.276,162.0,-5.7193,78.5389,-0.0005,140.0],[6.8667,-132.1049,-408.4284,-30.9543,162.0,-5.7747,78.1543,-0.0009,140.0],[6.9,-130.4339,-403.1565,-30.5302,162.0,-5.8211,77.4419,-0.0013,140.0],[6.9333,-128.6036,-397.3654,-29.9724,162.0,-5.8588,76.2935,-0.0017,140.0],[6.9667,-126.6057,-391.0257,-29.2583,162.0,-5.8883,74.629,-0.0023,140.0],[7.0,-124.4477,-384.1601,-28.3794,161.9999,-5.9102,72.4209,-0.0029,140.0],[7.0333,-122.1529,-376.8428,-27.344,161.9997,-5.925,69.7041,-0.0035,140.0],[7.0667,-119.7552,-369.1837,-26.174,161.9993,-5.9329,66.5706,-0.0043,140.0],[7.1,-117.2929,-361.3085,-24.8993,161.9984,-5.9344,63.1539,-0.0051,141.2263],[7.1333,-114.8045,-353.3434,-23.5533,161.9968,-5.9296,59.6119,-0.0059,148.0155],[7.1667,-112.3279,-345.4135,-22.1706,161.9941,-5.9187,56.1121,-0.0068,159.3844],[7.2,-109.9019,-337.647,-20.7862,161.9901,-5.9019,52.8189,-0.0076,173.92],[7.2333,-107.567,-330.1769,-19.4355,161.9845,-5.8793,49.8808,-0.0084,190.3956],[7.2667,-105.3615,-323.1292,-18.1515,161.9773,-5.8511,47.4138,-0.0091,207.7819],[7.3,-103.3147,-316.6002,-16.9594,161.9685,-5.8176,45.4848,-0.0096,225.2348],[7.3333,-101.4393,-310.6333,-15.8724,161.9584,-5.7791,44.1003,-0.01,242.056],[7.3667,-99.7293,-305.2092,-14.8892,161.9476,-5.7361,43.2075,-0.0102,257.6382],[7.4,-98.1627,-300.2582,-13.9971,161.9365,-5.6892,42.7129,-0.0102,271.4179],[7.4333,-96.7109,-295.6873,-13.1775,161.9258,-5.639,42.5082,-0.01,282.8534],[7.4667,-95.3465,-291.4078,-12.4124,161.9159,-5.5861,42.4965,-0.0097,291.43],[7.5,-94.0488,-287.3525,-11.6877,161.9074,-5.5311,42.6062,-0.0092,296.6753],[7.5333,-92.805,-283.4782,-10.9947,161.9003,-5.4747,42.7929,-0.0085,298.1707],[7.5667,-91.6078,-279.7604,-10.3282,161.8947,-5.4172,43.0326,-0.0078,295.6429],[7.6,-90.453,-276.1845,-9.6854,161.8905,-5.3591,43.3138,-0.007,291.8419],[7.6333,-89.3375,-272.7396,-9.0645,161.8875,-5.3007,43.6313,-0.0062,288.1796],[7.6667,-88.2584,-269.4156,-8.4636,161.8853,-5.242,43.9823,-0.0053,284.6449],[7.7,-87.2126,-266.2012,-7.8809,161.8838,-5.1832,44.3647,-0.0045,281.2262],[7.7333,-86.1963,-263.0843,-7.3141,161.8828,-5.1241,44.7769,-0.0038,277.9106],[7.7667,-85.2056,-260.0517,-6.7611,161.8822,-5.0648,45.2173,-0.0031,274.6844],[7.8,-84.2365,-257.0902,-6.2194,161.8818,-5.0049,45.6842,-0.0025,271.5333],[7.8333,-83.2848,-254.1865,-5.6868,161.8818,-4.9444,46.176,-0.0021,268.4433],[7.8667,-82.3468,-251.3276,-5.1607,161.8819,-4.8831,46.691,-0.0017,265.401],[7.9,-81.4186,-248.5018,-4.6392,161.8821,-4.8207,47.2277,-0.0015,262.3936],[7.9333,-80.4971,-245.6984,-4.1203,161.8825,-4.7571,47.7843,-0.0014,259.41],[7.9667,-79.5796,-242.9083,-3.6022,161.8829,-4.6922,48.3593,-0.0015,256.4407],[8.0,-78.6641,-240.1242,-3.0837,161.8834,-4.6257,48.951,-0.0017,253.4779],[8.0333,-77.749,-237.3407,-2.5636,161.8837,-4.5576,49.5578,-0.002,250.5159],[8.0667,-76.8336,-234.5542,-2.0414,161.8839,-4.4879,50.1781,-0.0024,247.5513],[8.1,-75.9178,-231.7631,-1.5168,161.8839,-4.4163,50.8102,-0.003,244.5824],[8.1333,-75.0022,-228.9678,-0.9898,161.8836,-4.3429,51.4525,-0.0038,241.6096],[8.1667,-74.0878,-226.1699,-0.4607,161.8828,-4.2677,52.1033,-0.0047,238.6351],[8.2,-73.1761,-223.3726,0.0698,161.8815,-4.1906,52.7611,-0.0058,235.6623],[8.2333,-72.2692,-220.5801,0.6009,161.8795,-4.1117,53.4242,-0.007,232.6958],[8.2667,-71.3693,-217.7973,1.1315,161.8768,-4.031,54.0909,-0.0084,229.7413],[8.3,-70.4785,-215.0296,1.6606,161.873,-3.9484,54.7597,-0.0099,226.8045],[8.3333,-69.5993,-212.2824,2.187,161.8683,-3.8641,55.4288,-0.0116,223.8913],[8.3667,-68.7337,-209.5608,2.7096,161.8623,-3.7781,56.0968,-0.0134,221.0074],[8.4,-67.8838,-206.8692,3.2274,161.855,-3.6905,56.7618,-0.0152,218.1577],[8.4333,-67.051,-204.2114,3.7396,161.8463,-3.6012,57.4224,-0.0172,215.3462],[8.4667,-66.2365,-201.5899,4.2455,161.8359,-3.5104,58.0768,-0.0192,212.5757],[8.5,-65.441,-199.0059,4.7447,161.8239,-3.418,58.7235,-0.0213,209.8478],[8.5333,-64.6647,-196.4593,5.2371,161.8101,-3.3241,59.3608,-0.0233,207.1621],[8.5667,-63.9072,-193.9483,5.7229,161.7944,-3.2287,59.9871,-0.0253,204.5171],[8.6,-63.1675,-191.4699,6.2025,161.7768,-3.1318,60.6008,-0.0272,201.9095],[8.6333,-62.4444,-189.0198,6.6765,161.7573,-3.0333,61.2008,-0.029,199.3348],[8.6667,-61.7359,-186.5928,7.1458,161.7359,-2.9334,61.786,-0.0307,196.7874],[8.7,-61.0398,-184.1837,7.6111,161.7128,-2.8319,62.3566,-0.0321,194.2618],[8.7333,-60.3532,-181.7884,8.0728,161.6883,-2.7289,62.9139,-0.0334,191.753],[8.7667,-59.6731,-179.4047,8.531,161.6626,-2.6244,63.4611,-0.0345,189.2582],[8.8,-58.9966,-177.033,8.9848,161.6364,-2.5182,64.0032,-0.0354,186.7767],[8.8333,-58.3209,-174.6764,9.433,161.6099,-2.4104,64.5461,-0.0362,184.3107],[8.8667,-57.6443,-172.3398,9.8744,161.5838,-2.301,65.0955,-0.0368,181.8643],[8.9,-56.966,-170.0284,10.3076,161.5583,-2.1898,65.6561,-0.0374,179.4424],[8.9333,-56.2863,-167.7468,10.7316,161.5337,-2.0769,66.2305,-0.0379,177.0493],[8.9667,-55.6062,-165.4982,11.1461,161.5102,-1.9622,66.8196,-0.0386,174.6883],[9.0,-54.927,-163.284,11.5512,161.4877,-1.8455,67.4227,-0.0394,172.3611],[9.0333,-54.2501,-161.104,11.9475,161.4661,-1.7267,68.0381,-0.0405,170.0679],[9.0667,-53.5766,-158.9564,12.3356,161.4451,-1.6057,68.6639,-0.0419,167.8075],[9.1,-52.9073,-156.8385,12.7167,161.4244,-1.4824,69.2977,-0.0437,165.5773],[9.1333,-52.2428,-154.7465,13.0919,161.4035,-1.3564,69.9373,-0.0462,163.374],[9.1667,-51.5834,-152.6761,13.4625,161.382,-1.2277,70.5801,-0.0493,161.1935],[9.2,-50.9293,-150.6227,13.8299,161.3594,-1.0958,71.224,-0.0532,159.0315],[9.2333,-50.2808,-148.5814,14.1953,161.3352,-0.9607,71.8664,-0.0579,156.8836],[9.2667,-49.6381,-146.5479,14.5601,161.3087,-0.822,72.505,-0.0637,154.7455],[9.3,-49.0018,-144.518,14.9256,161.2794,-0.6793,73.1375,-0.0706,152.6137],[9.3333,-48.3729,-142.4887,15.2928,161.2465,-0.5325,73.7614,-0.0787,150.4855],[9.3667,-47.7526,-140.4576,15.6628,161.2092,-0.3812,74.3743,-0.0882,148.3592],[9.4,-47.1428,-138.4235,16.0364,161.1668,-0.2251,74.9739,-0.0993,146.2342],[9.4333,-46.5457,-136.3864,16.4142,161.1184,-0.064,75.5579,-0.1122,144.1114],[9.4667,-45.9639,-134.3475,16.7969,161.063,0.1025,76.1237,-0.127,141.9928],[9.5,-45.4006,-132.3088,17.1846,160.9996,0.2745,76.6691,-0.1441,139.8816],[9.5333,-44.8591,-130.2736,17.5774,160.9273,0.4524,77.1916,-0.1638,137.782],[9.5667,-44.343,-128.2456,17.9754,160.845,0.6363,77.689,-0.1864,135.6989],[9.6,-43.8558,-126.2294,18.3785,160.7515,0.8265,78.1587,-0.2125,133.6379],[9.6333,-43.4009,-124.2294,18.7863,160.6459,1.0232,78.5984,-0.2424,131.6046],[9.6667,-42.9815,-122.25,19.1986,160.5268,1.2267,79.0058,-0.2766,129.6044],[9.7,-42.6006,-120.2952,19.6152,160.3928,1.4372,79.3785,-0.3158,127.6424],[9.7333,-42.2608,-118.3683,20.036,160.2424,1.6549,79.714,-0.3603,125.7229],[9.7667,-41.9643,-116.4713,20.4609,160.0731,1.8801,80.0101,-0.4107,123.8488],[9.8,-41.7138,-114.6047,20.8901,159.8817,2.1131,80.2645,-0.4671,122.0222],[9.8333,-41.5127,-112.7669,21.3242,159.664,2.3542,80.4751,-0.5297,120.243],[9.8667,-41.3667,-110.9534,21.7638,159.4138,2.6035,80.6402,-0.5983,118.5097],[9.9,-41.2845,-109.1564,22.2102,159.1237,2.8613,80.7586,-0.6724,116.819],[9.9333,-41.2792,-107.3643,22.6646,158.7845,3.1278,80.8301,-0.7512,115.1658],[9.9667,-41.367,-105.5633,23.1286,158.3861,3.4029,80.8554,-0.8333,113.5448],[10.0,-41.5658,-103.7394,23.6036,157.9183,3.6867,80.8363,-0.9169,111.9518],[10.0333,-41.8918,-101.8811,24.0906,157.3718,3.9789,80.7754,-0.9998,110.3855],[10.0667,-42.3569,-99.9819,24.5899,156.7388,4.2793,80.6758,-1.0792,108.849],[10.1,-42.9669,-98.0419,25.1013,156.0142,4.5872,80.5409,-1.1522,107.3499],[10.1333,-43.7221,-96.067,25.6238,155.1774,4.902,80.3739,-1.2154,105.9002],[10.1667,-44.618,-94.0675,26.1555,154.2185,5.2228,80.1782,-1.2655,104.5145],[10.2,-45.6464,-92.0567,26.6946,153.1555,5.5485,79.9572,-1.2991,103.2086],[10.2333,-46.7973,-90.0489,27.2388,152.0122,5.878,79.7139,-1.3131,101.9982],[10.2667,-48.06,-88.058,27.786,150.8166,6.2099,79.4517,-1.3049,100.8975],[10.3,-49.4234,-86.0966,28.3345,149.5996,6.5427,79.1738,-1.2721,99.9188],[10.3333,-50.8776,-84.1754,28.8828,148.3932,6.8751,78.8834,-1.2135,99.0718],[10.3667,-52.4136,-82.3032,29.4301,147.2298,7.2054,78.5837,-1.1282,98.3642],[10.4,-54.0243,-80.4871,29.9761,146.1409,7.5323,78.2778,-1.0164,97.8017],[10.4333,-55.704,-78.7327,30.5208,145.1565,7.8545,77.9691,-0.879,97.3889],[10.4667,-57.4485,-77.045,31.0644,144.3047,8.1708,77.6607,-0.7176,97.1291],[10.5,-59.2546,-75.4286,31.6075,143.6106,8.4801,77.3558,-0.5345,97.0256],[10.5333,-61.1194,-73.8891,32.1505,143.0965,8.7816,77.0577,-0.3323,97.081],[10.5667,-63.0399,-72.4329,32.6936,142.7807,9.075,76.7695,-0.1142,97.3421],[10.6,-65.0122,-71.0678,33.2368,142.6769,9.3599,76.4945,0.1167,98.063],[10.6333,-67.0313,-69.8029,33.7795,142.7932,9.6365,76.2358,0.3577,99.2503],[10.6667,-69.0908,-68.6485,34.3211,143.1309,9.9053,75.9969,0.6059,100.8575],[10.7,-71.1832,-67.6157,34.8604,143.6833,10.1669,75.7811,0.8591,102.831],[10.7333,-73.3002,-66.7155,35.3964,144.4345,10.4225,75.5925,1.1156,105.1122],[10.7667,-75.4339,-65.9582,35.9287,145.3589,10.6731,75.436,1.3742,107.6391],[10.8,-77.5785,-65.3521,36.4576,146.4207,10.9204,75.3188,1.6343,110.3489],[10.8333,-79.7321,-64.9026,36.9855,147.5749,11.1658,75.2509,1.8956,113.1799],[10.8667,-81.8991,-64.6113,37.5171,148.7685,11.4108,75.2458,2.158,116.0742],[10.9,-84.0917,-64.4764,38.0593,150.0384,11.657,75.3194,2.4216,118.9789],[10.9333,-86.329,-64.4934,38.6197,151.5021,11.9057,75.4874,2.6866,121.8458],[10.9667,-88.6344,-64.6566,39.2047,153.1647,12.1581,75.7622,2.9527,124.6295],[11.0,-91.0303,-64.9602,39.8172,155.0293,12.4149,76.1494,3.2196,127.2858],[11.0333,-93.5326,-65.3978,40.4547,157.0972,12.6769,76.6474,3.4865,129.7703],[11.0667,-96.147,-65.9612,41.1089,159.3681,12.9442,77.2475,3.7521,132.0391],[11.1,-98.8676,-66.6391,41.7674,161.8403,13.2166,77.9358,4.015,134.0527],[11.1333,-101.6793,-67.4169,42.4154,164.5104,13.4939,78.6954,4.2734,135.7798],[11.1667,-104.5626,-68.2771,43.0382,167.3733,13.7753,79.5081,4.5253,137.202],[11.2,-107.5002,-69.2024,43.6237,170.4225,14.0597,80.3545,4.7686,138.3164],[11.2333,-110.4838,-70.178,44.1637,173.6497,14.3462,81.2156,5.001,139.1355],[11.2667,-113.5196,-71.1949,44.6539,177.0451,14.6334,82.0717,5.2204,139.6853],[11.3,-116.6319,-72.2515,45.0935,180.5977,14.9203,82.9037,5.4248,140.003],[11.3333,-119.8641,-73.3541,45.4828,184.2949,15.2056,83.6922,5.6123,140.1342],[11.3667,-123.2793,-74.5182,45.8208,188.1231,15.4884,84.4184,5.7812,140.1329],[11.4,-126.9646,-75.7706,46.1017,192.0672,15.7677,85.0645,5.93,140.0629],[11.4333,-131.0421,-77.1567,46.3092,196.1117,16.0427,85.6149,6.0575,140.0025],[11.4667,-135.6857,-78.7506,46.4114,200.2398,16.313,86.058,6.1626,140.0],[11.5,-141.1366,-80.6642,46.3569,204.4344,16.5777,86.3883,6.2446,140.0],[11.5333,-147.6958,-83.0453,46.0755,208.6778,16.8364,86.6074,6.303,140.0],[11.5667,-155.6802,-86.0572,45.4884,212.952,17.0881,86.7242,6.3375,140.0],[11.6,-165.3441,-89.8393,44.5253,217.2389,17.3318,86.7523,6.3481,140.0],[11.6333,-176.7961,-94.4646,43.1426,221.5206,17.5657,86.7071,6.3349,140.0],[11.6667,-189.954,-99.9148,41.3355,225.7794,17.7878,86.6021,6.2986,140.0],[11.7,-204.5605,-106.085,39.1367,229.998,17.9954,86.4478,6.2398,140.0],[11.7333,-220.253,-112.8145,36.6042,234.1597,18.185,86.2512,6.1593,140.0],[11.7667,-236.6468,-119.9268,33.8048,238.2489,18.3526,86.0166,6.0585,140.0],[11.8,-253.396,-127.2586,30.8008,242.2505,18.4937,85.7467,5.9385,140.0],[11.8333,-270.2095,-134.6699,27.6445,246.1509,18.6031,85.4429,5.8011,140.0],[11.8667,-286.8318,-142.0365,24.3798,249.9375,18.6758,85.105,5.6478,140.0],[11.9,-303.0137,-149.2379,21.0465,253.5991,18.7065,84.7299,5.4806,140.0],[11.9333,-318.5025,-156.1532,17.6817,257.126,18.6902,84.3084,5.3014,140.0],[11.9667,-333.0652,-162.6707,14.3164,260.5098,18.6227,83.8228,5.1123,140.0],[12.0,-346.5335,-168.7093,10.9682,263.744,18.5004,83.2443,4.9152,140.0],[12.0333,-358.8456,-174.2365,7.6376,266.8233,18.3208,82.5351,4.7121,139.8237],[12.0667,-370.0559,-179.2739,4.3105,269.7442,18.0828,81.6552,4.5048,138.6856],[12.1,-380.3069,-183.8842,0.9673,272.5048,17.7865,80.5724,4.295,135.9237],[12.1333,-389.7785,-188.1491,-2.4052,275.1047,17.4337,79.272,4.084,131.1461],[12.1667,-398.6356,-192.1453,-5.8041,277.5447,17.0276,77.762,3.873,124.1674],[12.2,-406.9892,-195.927,-9.2028,279.8274,16.573,76.0712,3.6629,114.9801],[12.2333,-414.8722,-199.5139,-12.5451,281.9564,16.076,74.244,3.4542,103.7599],[12.2667,-422.2344,-202.8887,-15.7441,283.9365,15.5441,72.3318,3.2474,90.8907],[12.3,-428.9613,-206.0044,-18.6916,285.8367,14.9855,70.3846,3.043,76.9767],[12.3333,-434.9179,-208.8026,-21.2801,287.7157,14.4093,68.4434,2.8414,62.8123],[12.3667,-440.0052,-211.2387,-23.433,289.5239,13.8248,66.534,2.6432,49.2946],[12.4,-444.2041,-213.3006,-25.1274,291.2216,13.2412,64.6654,2.4494,37.3076],[12.4333,-447.5871,-215.0149,-26.399,292.7792,12.667,62.8339,2.1622,27.6291],[12.4667,-450.2947,-216.4374,-27.3264,294.1746,12.1097,61.0322,1.7517,20.9019],[12.5,-452.4924,-217.635,-28.0037,295.3926,11.5753,59.2593,1.3035,17.5125],[12.5333,-454.3303,-218.6679,-28.5159,296.4251,11.0684,57.5286,0.8824,15.3324],[12.5667,-455.9178,-219.5786,-28.9249,297.2733,10.5918,55.8687,0.5331,13.445],[12.6,-457.317,-220.3871,-29.2675,297.9507,10.1468,54.319,0.2839,11.7806],[12.6333,-458.5487,-221.0942,-29.5605,298.484,9.7333,52.9221,0.1505,10.3177],[12.6667,-459.6081,-221.6891,-29.8088,298.9125,9.35,51.7137,0.1252,9.0646],[12.7,-460.4839,-222.1608,-30.0126,299.2838,8.9948,50.714,0.1172,8.0364],[12.7333,-461.174,-222.5077,-30.173,299.6463,8.6652,49.9223,0.111,7.2352],[12.7667,-461.6943,-222.7415,-30.2944,300.0411,8.3585,49.3169,0.1064,6.6413],[12.8,-462.0754,-222.8853,-30.3844,300.4951,8.072,48.8617,0.1034,6.2165],[12.8333,-462.3542,-222.9664,-30.4513,301.0185,7.8031,48.5158,0.1018,5.9147],[12.8667,-462.5646,-223.0091,-30.5029,301.6069,7.5497,48.2428,0.1012,5.6937],[12.9,-462.7318,-223.0312,-30.5449,302.2469,7.3097,48.0157,0.1016,5.5223],[12.9333,-462.8723,-223.0436,-30.5807,302.9228,7.0813,47.8176,0.1027,5.3803],[12.9667,-462.9957,-223.0518,-30.6127,303.6216,6.863,47.6395,0.1042,5.2562],[13.0,-463.1078,-223.0583,-30.6421,304.3289,6.6538,47.4767,0.106,5.1437],[13.0333,-463.2122,-223.0641,-30.6697,305.0332,6.4525,47.3269,0.108,5.039],[13.0667,-463.3115,-223.0695,-30.696,305.7371,6.2583,47.1887,0.11,4.9397],[13.1,-463.4075,-223.0746,-30.7216,306.445,6.0709,47.061,0.112,4.8441],[13.1333,-463.5013,-223.0796,-30.7466,307.1609,5.8898,46.9428,0.1139,4.7512],[13.1667,-463.5935,-223.0843,-30.7709,307.8878,5.715,46.8331,0.1157,4.6608],[13.2,-463.684,-223.0888,-30.7945,308.6271,5.5467,46.7311,0.1174,4.5728],[13.2333,-463.7724,-223.093,-30.8171,309.3786,5.385,46.6356,0.119,4.4877],[13.2667,-463.8582,-223.0968,-30.8384,310.1408,5.2303,46.5458,0.1205,4.406],[13.3,-463.9408,-223.1,-30.858,310.912,5.083,46.4606,0.122,4.3282],[13.3333,-464.0198,-223.1028,-30.8758,311.6902,4.9434,46.3792,0.1234,4.2546],[13.3667,-464.0951,-223.105,-30.8916,312.4744,4.8116,46.3006,0.1248,4.1852],[13.4,-464.1669,-223.1065,-30.9054,313.2642,4.6878,46.2239,0.1261,4.1199],[13.4333,-464.2356,-223.1074,-30.9176,314.0602,4.5716,46.1485,0.1274,4.0584],[13.4667,-464.3016,-223.1076,-30.9282,314.8634,4.463,46.0736,0.1286,4.0003],[13.5,-464.3655,-223.1069,-30.9377,315.675,4.3612,45.9991,0.1298,3.9455],[13.5333,-464.4272,-223.1052,-30.9463,316.496,4.2657,45.9246,0.131,3.8939],[13.5667,-464.487,-223.1024,-30.9542,317.3268,4.1756,45.8502,0.1322,3.8454],[13.6,-464.5447,-223.0984,-30.9617,318.1671,4.0903,45.7759,0.1333,3.8003],[13.6333,-464.6002,-223.0931,-30.9689,319.0161,4.0087,45.7019,0.1344,3.7585],[13.6667,-464.6535,-223.0866,-30.9758,319.8727,3.9301,45.6282,0.1355,3.7202],[13.7,-464.7046,-223.079,-30.9825,320.7356,3.8538,45.5552,0.1365,3.6851],[13.7333,-464.7537,-223.0703,-30.989,321.6038,3.779,45.4827,0.1375,3.6532],[13.7667,-464.8009,-223.0605,-30.9954,322.4767,3.7053,45.411,0.1385,3.6243],[13.8,-464.8465,-223.0498,-31.0015,323.3538,3.6322,45.3401,0.1394,3.5982],[13.8333,-464.8905,-223.0383,-31.0075,324.235,3.5593,45.27,0.1403,3.5748],[13.8667,-464.9332,-223.0258,-31.0133,325.1207,3.4866,45.201,0.1412,3.5537],[13.9,-464.9749,-223.0126,-31.019,326.0112,3.4138,45.133,0.1421,3.535],[13.9333,-465.0157,-222.9986,-31.0246,326.9069,3.341,45.0662,0.1429,3.5183],[13.9667,-465.0558,-222.9839,-31.0301,327.8083,3.2682,45.0006,0.1438,3.5037],[14.0,-465.0953,-222.9685,-31.0354,328.7156,3.1956,44.9364,0.1446,3.491],[14.0333,-465.1344,-222.9524,-31.0406,329.6292,3.1232,44.8736,0.1454,3.4801],[14.0667,-465.1732,-222.9357,-31.0457,330.5488,3.0513,44.8122,0.1461,3.4709],[14.1,-465.2118,-222.9186,-31.0507,331.4743,2.9801,44.7525,0.1469,3.4633],[14.1333,-465.2502,-222.9009,-31.0556,332.405,2.9099,44.6944,0.1476,3.4571],[14.1667,-465.2886,-222.883,-31.0603,333.3406,2.841,44.638,0.1483,3.4523],[14.2,-465.3269,-222.8648,-31.0649,334.281,2.7736,44.5836,0.149,3.4488],[14.2333,-465.3653,-222.8466,-31.0693,335.225,2.7081,44.531,0.1497,3.4463],[14.2667,-465.4037,-222.8283,-31.0734,336.1719,2.6447,44.4804,0.1504,3.4448],[14.3,-465.4421,-222.8103,-31.0774,337.1208,2.5838,44.432,0.151,3.4442],[14.3333,-465.4807,-222.7926,-31.0812,338.0715,2.5257,44.3857,0.1517,3.4442],[14.3667,-465.5195,-222.7754,-31.0847,339.024,2.4706,44.3417,0.1523,3.4447],[14.4,-465.5585,-222.7587,-31.088,339.979,2.419,44.3,0.1529,3.4455],[14.4333,-465.5977,-222.7427,-31.0911,340.9373,2.3712,44.2608,0.1535,3.4466],[14.4667,-465.6373,-222.7276,-31.0939,341.9001,2.3276,44.2241,0.154,3.4478],[14.5,-465.6773,-222.7133,-31.0965,342.8687,2.2887,44.19,0.1544,3.449],[14.5333,-465.7178,-222.7,-31.0988,343.8443,2.2552,44.1586,0.1547,3.45],[14.5667,-465.759,-222.6878,-31.1009,344.8279,2.2277,44.13,0.1548,3.4507],[14.6,-465.801,-222.6767,-31.1028,345.8198,2.2072,44.1043,0.1546,3.4511],[14.6333,-465.8439,-222.6667,-31.1044,346.8199,2.1948,44.0815,0.154,3.4511],[14.6667,-465.8878,-222.658,-31.1057,347.8272,2.1918,44.062,0.153,3.4506],[14.7,-465.933,-222.6506,-31.1069,348.8399,2.1996,44.0458,0.1514,3.4496],[14.7333,-465.9793,-222.6445,-31.1077,349.8556,2.2201,44.0338,0.1492,3.448],[14.7667,-466.0269,-222.6397,-31.1081,350.8709,2.2552,44.027,0.1461,3.446],[14.8,-466.0753,-222.6363,-31.108,351.8819,2.3069,44.0274,0.1419,3.4435],[14.8333,-466.1245,-222.6341,-31.107,352.8842,2.3776,44.0376,0.1366,3.4407],[14.8667,-466.174,-222.6331,-31.1049,353.8724,2.4695,44.0611,0.13,3.4378],[14.9,-466.2236,-222.6331,-31.1013,354.8404,2.585,44.1016,0.1218,3.435],[14.9333,-466.2732,-222.6341,-31.0956,355.7814,2.7266,44.1624,0.1119,3.4323],[14.9667,-466.323,-222.6359,-31.0876,356.6853,2.8967,44.2461,0.1001,3.4299],[15.0,-466.3731,-222.6385,-31.0771,357.5389,3.0978,44.3545,0.0862,3.4279],[15.0333,-466.4238,-222.6419,-31.0639,358.3264,3.3324,44.4886,0.0702,3.4262],[15.0667,-466.4752,-222.646,-31.0483,359.0295,3.603,44.6487,0.052,3.4251],[15.1,-466.5274,-222.6507,-31.0305,359.6275,3.9119,44.835,0.0315,3.4247],[15.1333,-466.5803,-222.6558,-31.011,360.0972,4.2611,45.0474,0.0088,3.4251],[15.1667,-466.6341,-222.6614,-30.9901,360.4139,4.6521,45.2859,-0.0161,3.4265],[15.2,-466.689,-222.6672,-30.9682,360.5515,5.0854,45.5503,-0.043,3.4291],[15.2333,-466.7458,-222.6734,-30.9452,360.4842,5.5601,45.8408,-0.0715,3.4329],[15.2667,-466.8058,-222.68,-30.921,360.187,6.0735,46.1577,-0.1014,3.4382],[15.3,-466.871,-222.6876,-30.8948,359.637,6.6208,46.5031,-0.1322,3.445],[15.3333,-466.9451,-222.6976,-30.8649,358.8156,7.1949,46.883,-0.1634,6.1399],[15.3667,-467.0347,-222.7131,-30.8276,357.7089,7.7867,47.3119,-0.1945,13.5763],[15.4,-467.1518,-222.7408,-30.7758,356.3098,8.3853,47.8206,-0.2249,24.8039],[15.4333,-467.3163,-222.793,-30.6971,354.6186,8.979,48.463,-0.3323,38.8742],[15.4667,-467.557,-222.888,-30.5733,352.6443,9.5561,49.3185,-0.6001,54.8432],[15.5,-467.9101,-223.0489,-30.3818,350.4043,10.1061,50.4831,-1.0178,71.7729],[15.5333,-468.4107,-223.2992,-30.1013,347.9249,10.6207,52.0474,-1.552,88.726],[15.5667,-469.0839,-223.6557,-29.7178,345.2407,11.0944,54.0685,-2.1487,104.7471],[15.6,-469.9368,-224.1239,-29.2302,342.3929,11.5254,56.5463,-2.7388,118.8499],[15.6333,-470.958,-224.697,-28.65,339.4282,11.9151,59.4144,-3.2444,130.0421],[15.6667,-472.1261,-225.3611,-27.9967,336.3972,12.2677,62.5488,-3.5863,137.3788],[15.7,-473.4234,-226.1033,-27.2896,333.3515,12.5897,65.7855,-3.6927,140.0],[15.7333,-474.8498,-226.9202,-26.5413,330.3423,12.8887,68.9448,-3.6369,140.0],[15.7667,-476.4331,-227.824,-25.7539,327.418,13.1726,71.8547,-3.5349,140.0],[15.8,-478.2349,-228.8459,-24.9193,324.6222,13.4486,74.3752,-3.3896,140.0],[15.8333,-480.3515,-230.0364,-24.0214,321.9928,13.7227,76.42,-3.2049,140.0],[15.8667,-482.908,-231.4617,-23.0385,319.5614,13.9994,77.9695,-2.9858,140.0],[15.9,-486.0399,-233.1939,-21.9481,317.3921,14.2817,79.0688,-2.7379,140.0],[15.9333,-489.8651,-235.2948,-20.7326,315.5262,14.5711,79.8077,-2.4672,140.0],[15.9667,-494.4519,-237.7992,-19.3856,313.9717,14.8685,80.2917,-2.18,140.0],[16.0,-499.7988,-240.7031,-17.9164,312.7219,15.1738,80.6154,-1.8823,140.0],[16.0333,-505.8336,-243.9636,-16.349,311.7593,15.487,80.8477,-1.5799,140.0],[16.0667,-512.433,-247.5101,-14.7178,311.0588,15.8081,81.0307,-1.2779,140.0],[16.1,-519.4524,-251.2602,-13.0607,310.5922,16.1375,81.1858,-0.9806,140.0],[16.1333,-526.7542,-255.1353,-11.4128,310.3304,16.476,81.3227,-0.6913,140.0],[16.1667,-534.2256,-259.0702,-9.8033,310.2466,16.8251,81.4448,-0.4126,140.0],[16.2,-541.7822,-263.0144,-8.2556,310.3176,17.1867,81.5533,-0.1459,140.0],[16.2333,-549.3594,-266.9276,-6.7897,310.5245,17.563,81.6488,0.1081,140.0],[16.2667,-556.8977,-270.7717,-5.4258,310.8535,17.9569,81.7312,0.3496,140.0],[16.3,-564.3293,-274.5037,-4.187,311.2948,18.3711,81.8007,0.5792,140.0],[16.3333,-571.5728,-278.0732,-3.0995,311.8417,18.8087,81.8569,0.7983,140.0],[16.3667,-578.54,-281.4268,-2.1901,312.4846,19.2723,81.8992,1.0083,140.0],[16.4,-585.1531,-284.5176,-1.4818,313.2248,19.7643,81.9262,1.211,140.0],[16.4333,-591.3641,-287.3167,-0.9882,314.0665,20.2863,81.936,1.4081,140.0],[16.4667,-597.1669,-289.8202,-0.7099,315.0144,20.8393,81.9257,1.6012,140.0],[16.5,-602.5949,-292.049,-0.6343,316.0725,21.4232,81.8925,1.7918,140.0],[16.5333,-607.706,-294.0413,-0.7383,317.2423,22.0368,81.8339,1.981,140.0],[16.5667,-612.5628,-295.8413,-0.9948,318.5218,22.6775,81.7485,2.1699,140.0],[16.6,-617.2196,-297.4908,-1.3768,319.9048,23.3417,81.6365,2.3589,140.0],[16.6333,-621.7191,-299.0253,-1.862,321.3817,24.0246,81.4993,2.5483,139.9969],[16.6667,-626.0948,-300.4745,-2.4335,322.9799,24.7204,81.3395,2.738,139.6144],[16.7,-630.3735,-301.8633,-3.0795,324.723,25.4228,81.1603,2.9276,138.5592],[16.7333,-634.574,-303.2129,-3.7905,326.61,26.1248,80.9652,3.1163,136.7971],[16.7667,-638.7017,-304.5401,-4.5576,328.6397,26.8196,80.7577,3.3032,134.3111],[16.8,-642.7427,-305.8561,-5.369,330.8099,27.5006,80.5416,3.487,131.1013],[16.8333,-646.6618,-307.166,-6.2087,333.1175,28.1618,80.3205,3.6664,127.1879],[16.8667,-650.4056,-308.4687,-7.0559,335.5585,28.798,80.0981,3.8399,122.6131],[16.9,-653.9122,-309.7594,-7.8871,338.1278,29.4052,79.8777,4.0061,117.4408],[16.9333,-657.1252,-311.0312,-8.6787,340.8192,29.9802,79.6622,4.1634,111.7528],[16.9667,-660.0077,-312.2776,-9.4114,343.6251,30.5209,79.4537,4.3103,105.6417],[17.0,-662.552,-313.4941,-10.0733,346.537,31.026,79.2534,4.4454,99.2028],[17.0333,-664.781,-314.6785,-10.6612,349.5454,31.4947,79.061,4.5677,92.5292],[17.0667,-666.7404,-315.8295,-11.1798,352.6393,31.9266,78.8753,4.6759,85.7108],[17.1,-668.4854,-316.9468,-11.6387,355.8074,32.3211,78.6944,4.7692,78.8359],[17.1333,-670.0676,-318.0299,-12.0494,359.0373,32.6777,78.5166,4.8469,71.9937],[17.1667,-671.5281,-319.0797,-12.4228,362.316,32.995,78.3404,4.9086,65.2751],[17.2,-672.8955,-320.0993,-12.7683,365.6302,33.2715,78.1649,4.954,58.7719],[17.2333,-674.1893,-321.0945,-13.094,368.9665,33.505,77.9899,4.9831,52.5745],[17.2667,-675.4232,-322.0738,-13.4071,372.3116,33.6928,77.8156,4.9962,46.772],[17.3,-676.6064,-323.0468,-13.7142,375.6522,33.8322,77.6424,4.9936,41.4514],[17.3333,-677.7437,-324.0223,-14.0215,378.9759,33.9203,77.4708,4.9761,36.6993],[17.3667,-678.8335,-325.0057,-14.334,382.2706,33.9544,77.3013,4.9444,32.6017],[17.4,-679.8674,-325.9981,-14.6557,385.5255,33.9322,77.1344,4.8997,29.2448],[17.4333,-680.8307,-326.995,-14.9889,388.7307,33.8518,76.9708,4.843,26.7135],[17.4667,-681.7042,-327.987,-15.3349,391.8774,33.7117,76.8109,4.7757,25.0909],[17.5,-682.4685,-328.9619,-15.6935,394.9585,33.511,76.6553,4.6993,24.4103],[17.5333,-683.1077,-329.907,-16.0642,397.9681,33.2488,76.5046,4.615,23.9798],[17.5667,-683.6138,-330.8118,-16.447,400.9017,32.9243,76.3594,4.5245,23.5378],[17.6,-683.9891,-331.6703,-16.8422,403.7563,32.537,76.2202,4.4292,23.0751],[17.6333,-684.2468,-332.4812,-17.2515,406.5303,32.086,76.0876,4.3306,22.5877],[17.6667,-684.4078,-333.2475,-17.6768,409.2236,31.5704,75.962,4.2301,22.0773],[17.7,-684.4969,-333.9743,-18.1197,411.8369,30.9891,75.8434,4.129,21.55],[17.7333,-684.5377,-334.6677,-18.5808,414.3722,30.3412,75.7317,4.0284,21.0149],[17.7667,-684.5488,-335.3325,-19.0595,416.8324,29.6261,75.6264,3.9296,20.481],[17.8,-684.5431,-335.973,-19.5537,419.221,28.8438,75.5267,3.8334,19.9557],[17.8333,-684.5282,-336.5928,-20.0612,421.5421,27.995,75.4316,3.7406,19.444],[17.8667,-684.5076,-337.195,-20.5796,423.8,27.0819,75.3401,3.6519,18.9492],[17.9,-684.4831,-337.783,-21.1068,425.9994,26.1075,75.2508,3.5676,18.4728],[17.9333,-684.4552,-338.3599,-21.6409,428.1447,25.0768,75.1625,3.4882,18.0163],[17.9667,-684.4242,-338.9284,-22.1794,430.2405,23.9959,75.0742,3.4138,17.581],[18.0,-684.3901,-339.4903,-22.7191,432.291,22.8723,74.9844,3.3443,17.169],[18.0333,-684.353,-340.0462,-23.2555,434.3001,21.7146,74.892,3.2795,16.7832],[18.0667,-684.313,-340.5955,-23.7828,436.2776,20.5323,74.7956,3.2192,16.4269],[18.1,-684.2705,-341.1363,-24.2937,438.2299,19.3353,74.694,3.163,16.1034],[18.1333,-684.2256,-341.6665,-24.7809,440.1598,18.1333,74.5855,3.1104,15.8152],[18.1667,-684.1788,-342.1834,-25.2374,442.0699,16.9358,74.4681,3.0609,15.5636],[18.2,-684.1299,-342.6854,-25.6583,443.962,15.7512,74.3389,3.0141,15.3477],[18.2333,-684.0788,-343.1717,-26.0413,445.8364,14.5871,74.1939,2.9693,15.1649],[18.2667,-684.0247,-343.6428,-26.3879,447.6917,13.4494,74.0282,2.9262,15.0112],[18.3,-683.9668,-344.0998,-26.7022,449.526,12.3428,73.836,2.8843,14.8817],[18.3333,-683.904,-344.5443,-26.9904,451.3363,11.2706,73.612,2.8433,14.7716],[18.3667,-683.8353,-344.9776,-27.2586,453.1201,10.2348,73.3524,2.803,14.6768],[18.4,-683.7601,-345.4003,-27.5121,454.8751,9.2364,73.0559,2.7632,14.5944],[18.4333,-683.6782,-345.8129,-27.7545,456.5999,8.2756,72.7238,2.7237,14.5223],[18.4667,-683.5896,-346.2158,-27.9877,458.2939,7.3523,72.3597,2.6845,14.4592],[18.5,-683.4942,-346.6097,-28.2129,459.9583,6.4661,71.9685,2.6455,14.4039],[18.5333,-683.3918,-346.9958,-28.431,461.5953,5.6169,71.5563,2.6066,14.3557],[18.5667,-683.2822,-347.3757,-28.6423,463.2085,4.8048,71.1293,2.5678,14.3138],[18.6,-683.1648,-347.7509,-28.8472,464.8016,4.0302,70.6942,2.5291,14.2776],[18.6333,-683.039,-348.1227,-29.0458,466.3779,3.2942,70.2575,2.4906,14.2462],[18.6667,-682.9043,-348.4915,-29.2374,467.9386,2.5981,69.8259,2.4524,14.2193],[18.7,-682.7606,-348.8567,-29.4208,469.4823,1.9438,69.4059,2.4145,14.1961],[18.7333,-682.6078,-349.2166,-29.5941,471.0044,1.3329,69.0042,2.3772,14.1758],[18.7667,-682.4467,-349.5684,-29.7549,472.5037,0.7673,68.6274,2.3409,14.1575],[18.8,-682.2784,-349.9085,-29.9006,473.9776,0.2485,68.2819,2.3059,14.14],[18.8333,-682.1043,-350.2334,-30.0287,475.4192,-0.2224,67.9741,2.2727,14.1217],[18.8667,-681.9257,-350.5395,-30.137,476.8234,-0.645,67.7097,2.242,14.1011],[18.9,-681.7437,-350.8249,-30.2244,478.1877,-1.0197,67.4934,2.2144,14.0765],[18.9333,-681.5587,-351.0888,-30.2912,479.5133,-1.3476,67.3284,2.1904,14.0463],[18.9667,-681.37,-351.3325,-30.3389,480.8053,-1.6306,67.2151,2.1706,14.0091],[19.0,-681.1759,-351.5589,-30.3703,482.072,-1.8715,67.1517,2.1554,13.9643],[19.0333,-680.9742,-351.7719,-30.389,483.324,-2.0735,67.1337,2.1451,13.9112],[19.0667,-680.7624,-351.9754,-30.3987,484.5727,-2.2404,67.1557,2.1398,13.8502],[19.1,-680.5388,-352.1726,-30.4026,485.8284,-2.3762,67.2116,2.1394,13.7815],[19.1333,-680.3024,-352.3655,-30.4031,487.0997,-2.4849,67.2962,2.1437,13.706],[19.1667,-680.0531,-352.5549,-30.4017,488.3925,-2.5706,67.4052,2.1522,13.6245],[19.2,-679.7917,-352.7408,-30.3992,489.7098,-2.6368,67.5352,2.1644,13.5381],[19.2333,-679.5193,-352.9224,-30.3959,491.0521,-2.6868,67.6835,2.1795,13.4478],[19.2667,-679.2375,-353.0988,-30.392,492.4184,-2.7232,67.8476,2.1969,13.3544],[19.3,-678.9477,-353.2693,-30.3875,493.8064,-2.7482,68.0253,2.2158,13.2587],[19.3333,-678.6513,-353.4329,-30.3825,495.2158,-2.7631,68.2144,2.2353,13.1614],[19.3667,-678.3494,-353.589,-30.377,496.6462,-2.7684,68.4127,2.2548,13.063],[19.4,-678.043,-353.7373,-30.371,498.0945,-2.764,68.618,2.2736,12.9637],[19.4333,-677.7324,-353.8773,-30.3644,499.5578,-2.7484,68.8281,2.2911,12.8638],[19.4667,-677.4182,-354.0087,-30.3572,501.0338,-2.7192,69.041,2.3066,12.7632],[19.5,-677.1006,-354.1313,-30.3495,502.5207,-2.6728,69.2543,2.3197,12.6618],[19.5333,-676.7797,-354.2447,-30.3412,504.0169,-2.6041,69.466,2.3299,12.5596],[19.5667,-676.4557,-354.3486,-30.3322,505.521,-2.5061,69.6738,2.3367,12.4562],[19.6,-676.1291,-354.4424,-30.3226,507.0314,-2.3705,69.8756,2.3395,12.3514],[19.6333,-675.8004,-354.5256,-30.312,508.5467,-2.1868,70.0692,2.3381,12.2449],[19.6667,-675.4701,-354.5976,-30.3,510.0654,-1.9432,70.2526,2.3318,12.1364],[19.7,-675.1392,-354.6576,-30.2854,511.5858,-1.626,70.4237,2.3202,12.0255],[19.7333,-674.8082,-354.7052,-30.2654,513.1058,-1.2208,70.5809,2.3027,11.9118],[19.7667,-674.4777,-354.74,-30.2353,514.6229,-0.7125,70.7229,2.279,11.7946],[19.8,-674.1475,-354.7618,-30.1877,516.1331,-0.0862,70.8492,2.2485,11.6733],[19.8333,-673.8171,-354.7709,-30.113,517.6315,0.6717,70.96,2.2107,11.5475],[19.8667,-673.4859,-354.7676,-30.0008,519.1112,1.5729,71.0566,2.1653,11.4172],[19.9,-673.1533,-354.7526,-29.8427,520.5641,2.626,71.1406,2.112,11.2839],[19.9333,-672.8193,-354.7267,-29.6338,521.9812,3.8356,71.2145,2.0505,11.1504],[19.9667,-672.4848,-354.691,-29.3749,523.3536,5.2018,71.2808,1.9807,11.7627],[20.0,-672.1509,-354.6466,-29.071,524.6744,6.7194,71.3422,1.9024,14.5154],[20.0333,-671.8182,-354.5947,-28.73,525.9404,8.3781,71.4014,1.8158,19.2007],[20.0667,-671.4854,-354.5359,-28.3596,527.154,10.1623,71.4612,1.7211,25.5589],[20.1,-671.149,-354.4704,-27.9654,528.3126,12.0521,71.5246,1.6186,33.3264],[20.1333,-670.8023,-354.3968,-27.5493,529.3991,14.0236,71.5955,1.5087,42.2364],[20.1667,-670.4358,-354.3114,-27.1086,530.4061,16.0503,71.6797,1.3921,52.0195],[20.2,-670.0367,-354.2063,-26.6362,531.3271,18.1043,71.7857,1.2695,62.4052],[20.2333,-669.5891,-354.0684,-26.12,532.156,20.1579,71.9266,1.1417,73.1221],[20.2667,-669.0745,-353.8779,-25.5434,532.888,22.1842,72.1199,1.0099,83.9001],[20.3,-668.4742,-353.6094,-24.8871,533.5191,24.1591,72.3859,0.8751,94.471],[20.3333,-667.7732,-353.2353,-24.1331,534.0465,26.0613,72.7441,0.7387,104.5673],[20.3667,-666.9653,-352.7308,-23.2705,534.4688,27.8729,73.209,0.6019,113.9195],[20.4,-666.0565,-352.079,-22.2996,534.7858,29.5797,73.7867,0.4661,122.2534],[20.4333,-665.066,-351.2739,-21.2338,534.9985,31.1705,74.4744,0.3328,129.2902],[20.4667,-664.0228,-350.3195,-20.0971,535.1094,32.6366,75.2611,0.2033,134.7552],[20.5,-662.9611,-349.2272,-18.919,535.122,33.9707,76.1305,0.0792,138.3884],[20.5333,-661.9137,-348.01,-17.7286,535.0413,35.1666,77.0631,-0.0383,139.9539],[20.5667,-660.9092,-346.6781,-16.5505,534.8729,36.2178,78.038,-0.1479,140.0],[20.6,-659.9698,-345.2337,-15.4027,534.6237,37.1178,79.0337,-0.2483,140.0],[20.6333,-659.1127,-343.6669,-14.2974,534.3015,37.8596,80.0289,-0.3386,140.0],[20.6667,-658.3518,-341.9488,-13.2428,533.9148,38.4363,81.0036,-0.4178,140.0],[20.7,-657.6988,-340.0203,-12.245,533.4727,38.8418,81.9398,-0.4852,140.0],[20.7333,-657.1623,-337.7752,-11.3083,532.9851,39.0719,82.8239,-0.5401,140.0],[20.7667,-656.7457,-335.0487,-10.4343,532.4622,39.1255,83.6485,-0.5821,140.0],[20.8,-656.444,-331.6217,-9.621,531.9146,39.0056,84.4136,-0.6112,140.0],[20.8333,-656.2428,-327.2588,-8.8628,531.3532,38.7203,85.1253,-0.6272,140.0],[20.8667,-656.1208,-321.7726,-8.1527,530.7889,38.2831,85.7932,-0.6303,140.0],[20.9,-656.0539,-315.0905,-7.4864,530.2327,37.7132,86.4256,-0.6211,140.0],[20.9333,-656.0201,-307.2891,-6.8644,529.695,37.0343,87.0258,-0.6002,140.0],[20.9667,-656.0005,-298.5761,-6.293,529.1861,36.2737,87.5901,-0.5683,140.0],[21.0,-655.9759,-289.2344,-5.7839,528.7152,35.4606,88.1072,-0.5266,140.0],[21.0333,-655.9172,-279.5602,-5.3554,528.291,34.6237,88.5572,-0.4761,140.0],[21.0667,-655.7705,-269.8202,-5.0363,527.9206,33.7891,88.9104,-0.4181,140.0],[21.1,-655.4417,-260.2324,-4.8709,527.6101,32.9783,89.1243,-0.3542,140.0],[21.1333,-654.7918,-250.9603,-4.9218,527.364,32.2065,89.1429,-0.2858,140.0],[21.1667,-653.6566,-242.1109,-5.2627,527.185,31.4813,88.903,-0.2143,140.0],[21.2,-651.8961,-233.7422,-5.9608,527.0742,30.8027,88.3475,-0.1414,140.0],[21.2333,-649.4602,-225.8831,-7.0524,527.0309,30.1632,87.4433,-0.0685,140.0],[21.2667,-646.4394,-218.5631,-8.5236,527.0528,29.5494,86.1957,0.003,140.0],[21.3,-643.0672,-211.8341,-10.3057,527.1358,28.9433,84.649,0.0716,140.0],[21.3333,-639.6651,-205.7698,-12.2907,527.2746,28.3249,82.8738,0.1361,140.0],[21.3667,-636.5497,-200.4405,-14.3589,527.4624,27.6741,80.9466,0.1953,138.8538],[21.4,-633.9439,-195.879,-16.4067,527.6916,26.9727,78.9356,0.248,134.2228],[21.4333,-631.9323,-192.0613,-18.3614,527.9541,26.2066,76.8976,0.292,126.2582],[21.4667,-630.4758,-188.916,-20.1776,528.2411,25.3664,74.8861,0.3149,115.4031],[21.5,-629.4652,-186.3534,-21.8231,528.5489,24.4481,72.9593,0.3129,102.2525],[21.5333,-628.7794,-184.2945,-23.2662,528.8883,23.4533,71.1789,0.2886,87.5047],[21.5667,-628.3204,-182.6799,-24.477,529.2632,22.3881,69.5984,0.2473,71.9324],[21.6,-628.0204,-181.4591,-25.4386,529.6674,21.2631,68.2476,0.196,56.3512],[21.6333,-627.8334,-180.5748,-26.1598,530.0852,20.0912,67.1241,0.1426,41.578],[21.6667,-627.7249,-179.9575,-26.6753,530.4948,18.8874,66.1978,0.0944,28.3942],[21.7,-627.6674,-179.5329,-27.0357,530.872,17.6672,65.425,0.0571,17.5348],[21.7333,-627.6398,-179.2341,-27.2921,531.1952,16.4458,64.7628,0.0341,9.7003],[21.7667,-627.6277,-179.0107,-27.4852,531.4491,15.2376,64.1795,0.0256,5.5795],[21.8,-627.6227,-178.8297,-27.6426,531.6265,14.0555,63.6558,0.0215,5.003],[21.8333,-627.6205,-178.6722,-27.78,531.7277,12.9108,63.1826,0.0173,4.8202],[21.8667,-627.6192,-178.5285,-27.9056,531.7592,11.8134,62.7571,0.0132,4.6554],[21.9,-627.6183,-178.3945,-28.0223,531.7311,10.7712,62.3791,0.0093,4.5037],[21.9333,-627.6174,-178.2696,-28.1301,531.6558,9.7907,62.0497,0.0058,4.3642],[21.9667,-627.6164,-178.1546,-28.2274,531.5464,8.8769,61.7701,0.0028,4.2376],[22.0,-627.6151,-178.0514,-28.3121,531.4167,8.0332,61.5412,0.0005,4.1256],[22.0333,-627.6136,-177.9611,-28.3828,531.2797,7.2615,61.3627,-0.0012,4.0289],[22.0667,-627.6117,-177.8838,-28.4393,531.1476,6.5624,61.2329,-0.0022,3.9473],[22.1,-627.6093,-177.8186,-28.4826,531.0306,5.9348,61.1486,-0.0025,3.8791],[22.1333,-627.6062,-177.7634,-28.5152,530.9367,5.3763,61.1045,-0.0023,3.8218],[22.1667,-627.6024,-177.7159,-28.5396,530.8711,4.8833,61.0947,-0.0014,3.7728],[22.2,-627.5977,-177.674,-28.5585,530.8339,4.4511,61.113,-0.0,3.7295],[22.2333,-627.592,-177.636,-28.574,530.8202,4.074,61.1541,0.0017,3.6902],[22.2667,-627.5854,-177.6008,-28.5873,530.8284,3.746,61.214,0.0038,3.6537],[22.3,-627.578,-177.5679,-28.5992,530.8572,3.4608,61.2897,0.0061,3.6194],[22.3333,-627.5697,-177.5368,-28.6102,530.9052,3.2121,61.3793,0.0086,3.5868],[22.3667,-627.5606,-177.5073,-28.6204,530.9712,2.9941,61.4813,0.0113,3.5559],[22.4,-627.5508,-177.4793,-28.63,531.0546,2.8014,61.5945,0.014,3.5263],[22.4333,-627.5404,-177.4526,-28.639,531.1549,2.6292,61.7177,0.0167,3.4979],[22.4667,-627.5292,-177.4271,-28.6476,531.2716,2.4734,61.85,0.0195,3.4707],[22.5,-627.5174,-177.4026,-28.6557,531.4049,2.3307,61.9903,0.0222,3.4443],[22.5333,-627.5049,-177.3789,-28.6635,531.555,2.1984,62.1375,0.0249,3.4187],[22.5667,-627.4915,-177.3558,-28.671,531.7221,2.0744,62.2906,0.0275,3.3937],[22.6,-627.4774,-177.3334,-28.6782,531.9068,1.957,62.4485,0.0301,3.3693],[22.6333,-627.4624,-177.3115,-28.6852,532.1094,1.8451,62.6102,0.0326,3.3453],[22.6667,-627.4465,-177.2902,-28.6919,532.3302,1.7378,62.7746,0.035,3.3218],[22.7,-627.4298,-177.2693,-28.6984,532.5693,1.6345,62.9407,0.0372,3.2987],[22.7333,-627.4122,-177.249,-28.7047,532.8262,1.5347,63.1074,0.0394,3.2761],[22.7667,-627.3938,-177.2293,-28.7108,533.1003,1.4383,63.2737,0.0413,3.2542],[22.8,-627.3747,-177.2103,-28.7167,533.3904,1.3449,63.4385,0.0431,3.2329],[22.8333,-627.355,-177.1921,-28.7223,533.6949,1.2546,63.6008,0.0448,3.2125],[22.8667,-627.3348,-177.1747,-28.7276,534.0117,1.1671,63.7595,0.0462,3.1929],[22.9,-627.3144,-177.1583,-28.7327,534.3385,1.0825,63.9136,0.0474,3.1745],[22.9333,-627.2939,-177.1429,-28.7375,534.6727,1.0007,64.062,0.0484,3.1571],[22.9667,-627.2734,-177.1286,-28.742,535.0116,0.9216,64.2037,0.0492,3.1408],[23.0,-627.2531,-177.1153,-28.7463,535.3525,0.8451,64.3376,0.0498,3.1258],[23.0333,-627.2331,-177.103,-28.7504,535.6929,0.7712,64.4627,0.0503,3.112],[23.0667,-627.2137,-177.0918,-28.7542,536.0309,0.6995,64.5782,0.0506,3.0994],[23.1,-627.1947,-177.0816,-28.7578,536.3648,0.6301,64.6831,0.0508,3.0879],[23.1333,-627.1764,-177.0722,-28.7613,536.6936,0.5628,64.777,0.0508,3.0774],[23.1667,-627.1586,-177.0637,-28.7647,537.0168,0.4972,64.8598,0.0508,3.0679],[23.2,-627.1414,-177.0558,-28.7679,537.3347,0.4334,64.9319,0.0508,3.0591],[23.2333,-627.1245,-177.0484,-28.7711,537.648,0.3711,64.9942,0.0507,3.051],[23.2667,-627.108,-177.0414,-28.7743,537.9575,0.3101,65.0481,0.0507,3.0433],[23.3,-627.0918,-177.0347,-28.7774,538.2646,0.2504,65.095,0.0506,3.0361],[23.3333,-627.0756,-177.0281,-28.7804,538.5706,0.1918,65.1363,0.0507,3.0291],[23.3667,-627.0595,-177.0218,-28.7835,538.8768,0.1343,65.1729,0.0507,3.0224],[23.4,-627.0434,-177.0155,-28.7865,539.1843,0.0778,65.2057,0.0508,3.0158],[23.4333,-627.0271,-177.0094,-28.7895,539.4943,0.0225,65.2353,0.051,3.0095],[23.4667,-627.0108,-177.0033,-28.7924,539.8073,-0.0318,65.2623,0.0513,3.0033],[23.5,-626.9942,-176.9974,-28.7954,540.1239,-0.0847,65.287,0.0516,2.9974],[23.5333,-626.9775,-176.9917,-28.7982,540.4444,-0.1364,65.3098,0.052,2.9918],[23.5667,-626.9606,-176.9861,-28.801,540.7687,-0.1864,65.3312,0.0525,2.9864],[23.6,-626.9435,-176.9807,-28.8037,541.0969,-0.2347,65.3514,0.0531,2.9813],[23.6333,-626.9263,-176.9756,-28.8063,541.4286,-0.2809,65.371,0.0537,2.9766],[23.6667,-626.909,-176.9707,-28.8087,541.7635,-0.3245,65.3903,0.0545,2.9722],[23.7,-626.8916,-176.9662,-28.8111,542.1016,-0.3649,65.4097,0.0554,2.9682],[23.7333,-626.8741,-176.9618,-28.8133,542.4426,-0.4013,65.4296,0.0564,2.9646],[23.7667,-626.8565,-176.9578,-28.8154,542.7867,-0.4324,65.4504,0.0576,2.9614],[23.8,-626.8388,-176.9541,-28.8173,543.1341,-0.4567,65.4724,0.0591,2.9586],[23.8333,-626.821,-176.9507,-28.8191,543.4856,-0.4717,65.496,0.0607,2.9563],[23.8667,-626.803,-176.9476,-28.8207,543.8421,-0.4743,65.5218,0.0627,2.9543],[23.9,-626.7847,-176.9447,-28.8222,544.2049,-0.4603,65.5499,0.065,2.9527],[23.9333,-626.7661,-176.9421,-28.8236,544.5757,-0.4243,65.5809,0.0677,2.9516],[23.9667,-626.7469,-176.9398,-28.8248,544.9567,-0.3595,65.6151,0.0708,2.9509],[24.0,-626.7272,-176.9377,-28.8258,545.3507,-0.2579,65.653,0.0744,2.9506],[24.0333,-626.7068,-176.936,-28.8267,545.7611,-0.1099,65.6955,0.0785,2.9508],[24.0667,-626.6855,-176.9346,-28.8272,546.1923,0.0952,65.7438,0.0831,2.9517],[24.1,-626.663,-176.9339,-28.8268,546.6497,0.3685,65.8006,0.0882,2.9535],[24.1333,-626.6388,-176.9343,-28.8249,547.1396,0.7216,65.8708,0.0938,2.9566],[24.1667,-626.6123,-176.9363,-28.82,547.6693,1.1652,65.9622,0.0999,2.962],[24.2,-626.5828,-176.941,-28.81,548.2459,1.7085,66.0861,0.1064,2.9705],[24.2333,-626.5496,-176.9491,-28.7927,548.8764,2.3579,66.2559,0.1133,2.9833],[24.2667,-626.5124,-176.9614,-28.7655,549.5661,3.1167,66.4848,0.123,3.0014],[24.3,-626.4719,-176.9777,-28.7266,550.3181,3.9836,66.783,0.2132,4.4732],[24.3333,-626.4299,-176.9968,-28.6749,551.1326,4.9531,67.1564,0.4073,12.6276],[24.3667,-626.3887,-177.0161,-28.6094,552.0081,6.0148,67.606,0.6794,26.4531],[24.4,-626.3523,-177.0305,-28.5276,552.9437,7.1543,68.1306,0.9943,44.249],[24.4333,-626.3258,-177.0306,-28.4229,553.9406,8.3536,68.7308,1.3071,64.3168],[24.4667,-626.3173,-176.9996,-28.2812,555.0018,9.5924,69.4136,1.5641,84.9623],[24.5,-626.3385,-176.9102,-28.0789,556.1286,10.8493,70.1956,1.7038,104.4991],[24.5333,-626.4052,-176.7254,-27.783,557.3177,12.1031,71.1027,1.7595,121.2478],[24.5667,-626.5355,-176.4022,-27.3571,558.5592,13.3339,72.1643,1.8076,133.5257],[24.6,-626.7454,-175.9026,-26.771,559.8395,14.5239,73.4025,1.8472,139.6296],[24.6333,-627.0448,-175.2036,-26.01,561.1458,15.658,74.8208,1.8772,140.0],[24.6667,-627.4353,-174.303,-25.08,562.4689,16.7241,76.3978,1.8968,140.0],[24.7,-627.9128,-173.2149,-24.0017,563.8034,17.713,78.0863,1.9054,140.0],[24.7333,-628.4751,-171.9548,-22.7987,565.144,18.6185,79.8194,1.9022,140.0],[24.7667,-629.1349,-170.5183,-21.4802,566.4836,19.4365,81.5192,1.8866,140.0],[24.8,-629.937,-168.8577,-20.0272,567.812,20.1657,83.107,1.8582,140.0],[24.8333,-630.9794,-166.8595,-18.3833,569.1178,20.8063,84.5141,1.8161,140.0],[24.8667,-632.4312,-164.3288,-16.452,570.3907,21.3608,85.6917,1.76,140.0],[24.9,-634.534,-160.9936,-14.1068,571.623,21.8333,86.6195,1.6891,140.0],[24.9333,-637.5731,-156.5428,-11.2167,572.8102,22.2297,87.3081,1.6027,140.0],[24.9667,-641.8127,-150.7013,-7.6885,573.9492,22.5576,87.7936,1.5001,140.0],[25.0,-647.4181,-143.3168,-3.5119,575.0371,22.8256,88.1254,1.3806,140.0],[25.0333,-654.4018,-134.4174,1.2159,576.0686,23.0438,88.3527,1.2437,140.0],[25.0667,-662.6233,-124.2057,6.2979,577.0348,23.2229,88.5145,1.0888,140.0],[25.1,-671.843,-112.9941,11.4755,577.9219,23.3735,88.6362,0.9158,140.0],[25.1333,-681.7986,-101.1177,16.4728,578.7115,23.506,88.7312,0.7249,140.0],[25.1667,-692.2682,-88.8666,21.0286,579.3817,23.6296,88.8044,0.5167,140.0],[25.2,-703.1011,-76.4585,24.9089,579.9078,23.7517,88.8552,0.2923,140.0],[25.2333,-714.2217,-64.0389,27.9124,580.2654,23.8773,88.8788,0.0534,140.0],[25.2667,-725.6169,-51.6923,29.8804,580.4315,24.0083,88.8667,-0.1976,140.0],[25.3,-737.3122,-39.4544,30.7149,580.387,24.1435,88.808,-0.4576,140.0],[25.3333,-749.3347,-27.3286,30.3961,580.1187,24.2783,88.6903,-0.7231,140.0],[25.3667,-761.6676,-15.3111,28.9863,579.6194,24.4046,88.5024,-0.9897,140.0],[25.4,-774.2087,-3.4219,26.6173,578.8877,24.5117,88.2351,-1.2528,140.0],[25.4333,-786.7491,8.2706,23.4683,577.9267,24.5868,87.8801,-1.5071,140.0],[25.4667,-798.979,19.6384,19.7427,576.7409,24.6159,87.4262,-1.7473,140.0],[25.5,-810.5245,30.5014,15.6493,575.3352,24.585,86.8515,-1.9677,140.0],[25.5333,-821.0129,40.6594,11.3835,573.7142,24.4811,86.1157,-2.1628,140.0],[25.5667,-830.1563,49.9404,7.1069,571.8859,24.2931,85.1575,-2.3273,140.0],[25.6,-837.8225,58.2478,2.9301,569.8667,24.0127,83.9049,-2.4567,140.0],[25.6333,-844.0574,65.5807,-1.0891,567.688,23.6346,82.2991,-2.5467,140.0],[25.6667,-849.0461,72.0145,-4.9277,565.3988,23.1568,80.3272,-2.5945,140.0],[25.7,-853.0294,77.6488,-8.5648,563.0618,22.5803,78.047,-2.5981,140.0],[25.7333,-856.2214,82.5549,-11.9511,560.7415,21.9089,75.5894,-2.5569,139.9484],[25.7667,-858.766,86.7503,-15.0005,558.4906,21.1484,73.1328,-2.4719,133.9885],[25.8,-860.7414,90.2141,-17.6109,556.3439,20.3064,70.858,-2.3454,119.2908],[25.8333,-862.1968,92.9316,-19.7041,554.3251,19.3918,68.9021,-2.0361,98.1712],[25.8667,-863.1905,94.9377,-21.2629,552.4643,18.4145,67.3295,-1.5224,73.576],[25.9,-863.8062,96.3318,-22.341,550.8135,17.3855,66.1304,-0.9704,48.7623],[25.9333,-864.1458,97.2574,-23.043,549.4436,16.3166,65.2427,-0.5084,27.0213],[25.9667,-864.3073,97.8649,-23.4881,548.4237,15.2204,64.5848,-0.2127,11.5473],[26.0,-864.3682,98.2792,-23.7781,547.7928,14.11,64.081,-0.1025,5.4423],[26.0333,-864.379,98.5866,-23.984,547.5423,12.9992,63.6744,-0.0781,5.0964],[26.0667,-864.3672,98.8379,-24.1471,547.6186,11.9017,63.327,-0.055,4.8195],[26.1,-864.346,99.059,-24.2871,547.9419,10.8307,63.0147,-0.0339,4.5801],[26.1333,-864.3211,99.2606,-24.4116,548.428,9.7986,62.7205,-0.0152,4.3652],[26.1667,-864.2955,99.4456,-24.5214,549.0034,8.8163,62.431,0.0007,4.1714],[26.2,-864.2711,99.6132,-24.615,549.6109,7.8927,62.1346,0.0137,3.9988],[26.2333,-864.2498,99.7618,-24.6905,550.2087,7.0345,61.8212,0.0237,3.8483],[26.2667,-864.2327,99.8908,-24.7474,550.7679,6.2457,61.4824,0.0309,3.7194],[26.3,-864.2204,100.0012,-24.787,551.2699,5.5279,61.1122,0.0354,3.6101],[26.3333,-864.213,100.0955,-24.8122,551.7053,4.8802,60.7076,0.0377,3.5171],[26.3667,-864.2096,100.1771,-24.8267,552.0721,4.2995,60.2681,0.038,3.4367],[26.4,-864.2093,100.249,-24.8343,552.3742,3.7808,59.7953,0.0367,3.3655],[26.4333,-864.2115,100.3138,-24.8378,552.6189,3.318,59.2924,0.0341,3.3011],[26.4667,-864.2152,100.3732,-24.8392,552.8146,2.9038,58.763,0.0306,3.2419],[26.5,-864.2202,100.4281,-24.8398,552.9696,2.531,58.2111,0.0265,3.1867],[26.5333,-864.226,100.4793,-24.8399,553.0904,2.1923,57.6404,0.0219,3.135],[26.5667,-864.2326,100.5275,-24.84,553.182,1.8809,57.0546,0.0172,3.0862],[26.6,-864.24,100.5732,-24.84,553.2473,1.5911,56.4574,0.0123,3.0396],[26.6333,-864.2482,100.6169,-24.84,553.2882,1.3179,55.8524,0.0075,2.9949],[26.6667,-864.2572,100.6591,-24.84,553.3051,1.0577,55.2431,0.0027,2.9514],[26.7,-864.2672,100.7004,-24.84,553.2976,0.8078,54.6333,-0.002,2.9088],[26.7333,-864.2782,100.7409,-24.84,553.2648,0.5667,54.0265,-0.0065,2.8667],[26.7667,-864.2904,100.7807,-24.84,553.2054,0.3336,53.4262,-0.011,2.8251],[26.8,-864.3037,100.8197,-24.84,553.1182,0.1085,52.8362,-0.0153,2.784],[26.8333,-864.3182,100.8575,-24.84,553.0021,-0.1078,52.2599,-0.0195,2.7439],[26.8667,-864.3337,100.8939,-24.84,552.8568,-0.3144,51.701,-0.0236,2.705],[26.9,-864.3502,100.9284,-24.84,552.6827,-0.51,51.1631,-0.0276,2.6679],[26.9333,-864.3673,100.9603,-24.84,552.4808,-0.6931,50.6497,-0.0315,2.6331],[26.9667,-864.3848,100.9894,-24.84,552.2532,-0.8625,50.1642,-0.0354,2.601],[27.0,-864.4025,101.0154,-24.84,552.0021,-1.0167,49.7097,-0.0391,2.5721],[27.0333,-864.4201,101.0382,-24.84,551.73,-1.155,49.2885,-0.0428,2.5463],[27.0667,-864.4376,101.0578,-24.84,551.439,-1.2765,48.9017,-0.0464,2.5238],[27.1,-864.4548,101.0745,-24.8399,551.1303,-1.3809,48.5486,-0.05,2.5041],[27.1333,-864.4719,101.0888,-24.8398,550.8044,-1.4681,48.2263,-0.0535,2.4869],[27.1667,-864.4891,101.1012,-24.8395,550.4607,-1.5387,47.9301,-0.057,2.4715],[27.2,-864.5065,101.1123,-24.8392,550.0975,-1.5931,47.654,-0.0605,2.4576],[27.2333,-864.5246,101.1224,-24.8387,549.7131,-1.6324,47.3925,-0.0639,2.4445],[27.2667,-864.5435,101.1319,-24.838,549.3056,-1.6575,47.1411,-0.0674,2.4319],[27.3,-864.5634,101.141,-24.837,548.8735,-1.6696,46.8971,-0.0709,2.4198],[27.3333,-864.5843,101.1497,-24.8359,548.4161,-1.67,46.659,-0.0744,2.4079],[27.3667,-864.6061,101.1582,-24.8344,547.9334,-1.6596,46.4266,-0.0779,2.3964],[27.4,-864.6288,101.1662,-24.8328,547.4267,-1.6396,46.2003,-0.0816,2.3853],[27.4333,-864.6523,101.1738,-24.8309,546.8977,-1.6106,45.9807,-0.0853,2.3747],[27.4667,-864.6764,101.1809,-24.8289,546.3486,-1.5734,45.7687,-0.0892,2.3648],[27.5,-864.7009,101.1875,-24.8266,545.7816,-1.5281,45.565,-0.0934,2.3556],[27.5333,-864.7257,101.1935,-24.8242,545.1985,-1.4748,45.3706,-0.0978,2.3472],[27.5667,-864.7508,101.199,-24.8216,544.6003,-1.413,45.1863,-0.1025,2.3395],[27.6,-864.7761,101.2039,-24.8189,543.9868,-1.342,45.0129,-0.1076,2.3327],[27.6333,-864.8017,101.2082,-24.8161,543.3568,-1.2603,44.8512,-0.1131,2.3265],[27.6667,-864.8277,101.2122,-24.8131,542.7072,-1.1659,44.7022,-0.1191,2.3212],[27.7,-864.8544,101.2156,-24.81,542.0334,-1.0562,44.5667,-0.1255,2.3165],[27.7333,-864.8819,101.2187,-24.8067,541.3288,-0.9277,44.4461,-0.1323,2.3125],[27.7667,-864.9107,101.2213,-24.8031,540.5846,-0.7758,44.3422,-0.1394,2.3093],[27.8,-864.941,101.2235,-24.7992,539.7894,-0.595,44.259,-0.1467,2.3068],[27.8333,-864.9734,101.2253,-24.795,538.9297,-0.3787,44.204,-0.1541,2.3053],[27.8667,-865.0086,101.2263,-24.79,537.9896,-0.1193,44.1916,-0.1614,2.3049],[27.9,-865.0477,101.2267,-24.7841,536.9537,0.1919,44.2447,-0.1684,2.306],[27.9333,-865.092,101.226,-24.7767,535.8091,0.5641,44.3947,-0.1749,2.3091],[27.9667,-865.1426,101.224,-24.7671,534.5492,1.0067,44.6781,-0.1809,2.3149],[28.0,-865.2005,101.2207,-24.7547,533.1779,1.5288,45.129,-0.1863,2.324],[28.0333,-865.2654,101.2159,-24.739,531.7127,2.1379,45.7709,-0.191,2.3369],[28.0667,-865.3363,101.2099,-24.7195,530.1866,2.8394,46.6117,-0.1952,2.3541],[28.1,-865.411,101.2028,-24.6958,528.648,3.635,47.6426,-0.199,2.3752],[28.1333,-865.487,101.1953,-24.6675,527.1556,4.5226,48.8411,-0.2025,2.3997],[28.1667,-865.5612,101.1883,-24.6335,525.7693,5.495,50.1765,-0.2061,2.426],[28.2,-865.6297,101.1838,-24.5917,524.5348,6.5402,51.6149,-0.2101,4.095],[28.2333,-865.6872,101.1859,-24.5368,523.4664,7.6415,53.1246,-0.2146,13.2819],[28.2667,-865.726,101.203,-24.4586,522.5334,8.7786,54.6816,-0.222,28.7112],[28.3,-865.7348,101.2496,-24.3389,521.6588,9.9292,56.2743,-0.3035,48.3271],[28.3333,-865.6983,101.3476,-24.1506,520.7326,11.0705,57.9061,-0.4827,70.085],[28.3667,-865.5987,101.5244,-23.8601,519.6412,12.1813,59.5927,-0.7444,91.9538],[28.4,-865.4189,101.808,-23.434,518.3,13.2434,61.3545,-1.0708,111.9049],[28.4333,-865.1466,102.22,-22.8485,516.6791,14.2429,63.2058,-1.4399,127.881],[28.4667,-864.7786,102.769,-22.0973,514.8081,15.1703,65.1455,-1.8247,137.7847],[28.5,-864.321,103.4491,-21.194,512.758,16.0208,67.1527,-2.1929,140.0],[28.5333,-863.7875,104.2423,-20.1669,510.6113,16.793,69.1886,-2.5084,140.0],[28.5667,-863.1942,105.1271,-19.049,508.4368,17.4886,71.2014,-2.733,140.0],[28.6,-862.5536,106.0862,-17.868,506.2795,18.1103,73.1317,-2.8288,140.0],[28.6333,-861.8707,107.1146,-16.6383,504.1643,18.6614,74.9181,-2.8397,140.0],[28.6667,-861.1401,108.2236,-15.3592,502.1056,19.1449,76.5009,-2.8335,140.0],[28.7,-860.3453,109.4438,-14.0151,500.1142,19.5627,77.8276,-2.811,140.0],[28.7333,-859.4578,110.8279,-12.5779,498.1987,19.9161,78.8584,-2.7737,140.0],[28.7667,-858.438,112.4496,-11.0093,496.3654,20.2055,79.5711,-2.7238,140.0],[28.8,-857.2386,114.3978,-9.2654,494.6165,20.431,79.9649,-2.6636,140.0],[28.8333,-855.813,116.7615,-7.3048,492.9502,20.5928,80.0589,-2.5956,140.0],[28.8667,-854.1264,119.6089,-5.0997,491.3608,20.6917,79.8859,-2.5224,140.0],[28.9,-852.1656,122.9679,-2.6459,489.8409,20.729,79.4855,-2.4461,140.0],[28.9333,-849.9438,126.819,0.0332,488.3822,20.7072,78.897,-2.3687,140.0],[28.9667,-847.4967,131.1004,2.8912,486.9772,20.63,78.1558,-2.2917,140.0],[29.0,-844.8731,135.7258,5.8688,485.6196,20.5022,77.2931,-2.2163,140.0],[29.0333,-842.1241,140.6035,8.9056,484.3052,20.3299,76.3367,-2.1433,140.0],[29.0667,-839.295,145.6524,11.9482,483.0311,20.1203,75.3127,-2.0731,140.0],[29.1,-836.4213,150.8082,14.9532,481.7955,19.8818,74.2459,-2.006,140.2003],[29.1333,-833.531,156.0209,17.8845,480.5967,19.6234,73.1613,-1.942,141.1928],[29.1667,-830.6486,161.2466,20.7078,479.4325,19.3547,72.0832,-1.8809,142.5913],[29.2,-827.8019,166.4364,23.3842,478.2995,19.0855,71.0362,-1.8225,144.0022],[29.2333,-825.0262,171.528,25.8667,477.1941,18.825,70.044,-1.7664,145.1344],[29.2667,-822.3645,176.444,28.1008,476.1129,18.5814,69.129,-1.7124,145.8019],[29.3,-819.8642,181.0986,30.0314,475.0548,18.3615,68.3109,-1.6604,145.9193],[29.3333,-817.5675,185.4123,31.6137,474.0211,18.1705,67.6038,-1.61,145.4878],[29.3667,-815.5023,189.3293,32.8253,473.0158,18.0113,67.0135,-1.5613,144.5704],[29.4,-813.6741,192.8306,33.6749,472.0439,17.8849,66.5361,-1.5143,143.2629],[29.4333,-812.0653,195.9369,34.2016,471.11,17.7903,66.1575,-1.4692,141.6701],[29.4667,-810.6416,198.6988,34.4661,470.2164,17.7249,65.8572,-1.4261,139.8941],[29.5,-809.3621,201.1803,34.5354,469.3625,17.6847,65.6129,-1.3855,138.0347],[29.5333,-808.19,203.4421,34.4695,468.545,17.665,65.4051,-1.3475,136.1981],[29.5667,-807.097,205.533,34.3134,467.7589,17.6608,65.2195,-1.3125,134.5009],[29.6,-806.0643,207.4878,34.0966,466.9988,17.6671,65.0475,-1.2809,132.9341],[29.6333,-805.08,209.3318,33.8361,466.26,17.6793,64.8846,-1.2529,131.4471],[29.6667,-804.1358,211.0844,33.5413,465.538,17.6933,64.7289,-1.2286,130.0273],[29.7,-803.2248,212.7629,33.2169,464.8289,17.7058,64.5795,-1.2082,128.6635],[29.7333,-802.3409,214.3832,32.8659,464.1292,17.7144,64.4365,-1.1918,127.3453],[29.7667,-801.4787,215.9604,32.4899,463.4354,17.7175,64.2998,-1.1791,126.0637],[29.8,-800.6335,217.508,32.0905,462.7442,17.7141,64.1696,-1.17,124.8111],[29.8333,-799.802,219.0373,31.6695,462.0526,17.7038,64.0458,-1.1643,123.5822],[29.8667,-798.9825,220.5575,31.2294,461.3579,17.687,63.9286,-1.1615,122.3744],[29.9,-798.1748,222.0753,30.7738,460.6581,17.6644,63.8181,-1.1613,121.1874],[29.9333,-797.38,223.5952,30.3073,459.9514,17.6368,63.7144,-1.1631,120.0236],[29.9667,-796.6007,225.1198,29.8358,459.2367,17.6057,63.6175,-1.1663,118.8871],[30.0,-795.84,226.6502,29.3662,458.5131,17.5725,63.5276,-1.1703,117.7837],[30.0333,-795.1014,228.1869,28.9058,457.7801,17.5388,63.4448,-1.1744,116.7194],[30.0667,-794.3881,229.7301,28.4622,457.0373,17.5063,63.3692,-1.1779,115.7003],[30.1,-793.7027,231.2807,28.0427,456.284,17.4765,63.3008,-1.1799,114.7318],[30.1333,-793.0469,232.8405,27.6542,455.5181,17.4512,63.2397,-1.1797,113.8183],[30.1667,-792.4216,234.4127,27.3023,454.74,17.432,63.1861,-1.1764,112.9625],[30.2,-791.8263,236.0016,26.992,453.9511,17.4202,63.1401,-1.1693,112.1664],[30.2333,-791.26,237.6128,26.7274,453.1541,17.4173,63.1018,-1.1575,111.4309],[30.2667,-790.7215,239.2513,26.5114,452.353,17.4244,63.0715,-1.1405,110.7568],[30.3,-790.2094,240.9201,26.3464,451.5531,17.4425,63.0496,-1.1177,110.1452],[30.3333,-789.7233,242.6186,26.2335,450.761,17.4723,63.0368,-1.0886,109.5976],[30.3667,-789.2631,244.342,26.173,449.9843,17.5146,63.0337,-1.0531,109.1162],[30.4,-788.8297,246.082,26.1642,449.2311,17.5696,63.0416,-1.011,108.7029],[30.4333,-788.4238,247.8297,26.2058,448.5095,17.6376,63.0612,-0.9625,108.3592],[30.4667,-788.0456,249.5781,26.2963,447.8271,17.7184,63.0935,-0.9078,108.0852],[30.5,-787.6944,251.3244,26.4347,447.1912,17.812,63.139,-0.8473,107.8803],[30.5333,-787.3686,253.0702,26.6202,446.6082,17.9177,63.198,-0.7815,107.743],[30.5667,-787.066,254.8196,26.8522,446.084,18.035,63.2705,-0.7111,107.6716],[30.6,-786.784,256.5774,27.13,445.6233,18.163,63.3564,-0.6365,107.6644],[30.6333,-786.5198,258.3475,27.4523,445.2297,18.3009,63.4554,-0.5585,107.7195],[30.6667,-786.2707,260.1314,27.8167,444.9046,18.4476,63.5673,-0.4773,107.8345],[30.7,-786.034,261.9283,28.2199,444.6462,18.602,63.6917,-0.3934,108.0272],[30.7333,-785.807,263.7357,28.6573,444.4489,18.7628,63.8285,-0.307,108.6028],[30.7667,-785.587,265.5499,29.1234,444.3034,18.9291,63.9772,-0.2181,109.6173],[30.8,-785.3712,267.3669,29.6126,444.1965,19.0998,64.1376,-0.1267,111.0085],[30.8333,-785.1569,269.1842,30.1193,444.1134,19.2741,64.3094,-0.0326,112.7132],[30.8667,-784.9415,271.0011,30.6387,444.0468,19.4512,64.4923,0.0643,114.6691],[30.9,-784.7222,272.8202,31.167,444.0402,19.6309,64.686,0.1643,116.8158],[30.9333,-784.496,274.6474,31.7022,444.1043,19.8131,64.8902,0.2674,119.0958],[30.9667,-784.2597,276.4931,32.2436,444.2424,19.998,65.1046,0.3737,121.4548],[31.0,-784.0098,278.371,32.7919,444.4569,20.1862,65.3289,0.4832,123.8412],[31.0333,-783.7421,280.2983,33.3494,444.7503,20.3788,65.5628,0.5956,126.2066],[31.0667,-783.4516,282.2949,33.9186,445.1247,20.577,65.8061,0.7106,128.5045],[31.1,-783.132,284.3816,34.5029,445.5818,20.7825,66.0586,0.8278,130.6906],[31.1333,-782.7725,286.5804,35.1055,446.1228,20.9973,66.3205,0.9465,132.722],[31.1667,-782.3526,288.914,35.7302,446.7486,21.2233,66.5929,1.066,134.5583],[31.2,-781.8288,291.409,36.3827,447.4595,21.4627,66.8788,1.1857,136.1622],[31.2333,-781.1158,294.1001,37.0728,448.2554,21.7177,67.185,1.3047,137.5032],[31.2667,-780.0646,297.0374,37.8174,449.1355,21.9902,67.5235,1.4222,138.5617],[31.3,-778.4515,300.2888,38.6419,450.0986,22.2819,67.9126,1.5374,139.3309],[31.3333,-775.9924,303.9367,39.5783,451.1429,22.594,68.3751,1.6496,139.8117],[31.3667,-772.3908,308.0623,40.659,452.266,22.927,68.9348,1.7578,139.9984],[31.4,-767.4069,312.7246,41.9072,453.465,23.2808,69.6106,1.8614,140.0],[31.4333,-760.9208,317.9395,43.3293,454.7363,23.6544,70.4123,1.9596,140.0],[31.4667,-752.9632,323.6725,44.9111,456.0759,24.0458,71.3385,2.0517,140.0],[31.5,-743.7017,329.8447,46.6206,457.4792,24.4522,72.378,2.1371,140.0],[31.5333,-733.3939,336.3531,48.4157,458.941,24.8696,73.5119,2.2151,140.0],[31.5667,-722.3283,343.0938,50.252,460.4559,25.2934,74.717,2.2854,140.0],[31.6,-710.7737,349.9813,52.0903,462.0179,25.7181,75.9679,2.3473,140.0],[31.6333,-698.9512,356.9588,53.899,463.6207,26.1375,77.2384,2.4005,140.0],[31.6667,-687.03,363.9978,55.6543,465.2577,26.545,78.5018,2.4449,140.0],[31.7,-675.1437,371.0884,57.3363,466.9222,26.9339,79.7313,2.48,140.0],[31.7333,-663.4168,378.2253,58.925,468.607,27.2973,80.9001,2.5059,140.0],[31.7667,-651.9895,385.3943,60.3955,470.3052,27.6284,81.9812,2.5226,140.0],[31.8,-641.0303,392.5642,61.7154,472.0097,27.9209,82.9471,2.5302,140.0],[31.8333,-630.7279,399.688,62.8431,473.7133,28.1692,83.7697,2.5289,140.0],[31.8667,-621.2632,406.7139,63.7273,475.4093,28.3684,84.4201,2.5192,140.0],[31.9,-612.7682,413.6002,64.3091,477.0908,28.5145,84.8686,2.5015,140.0],[31.9333,-605.2914,420.3296,64.5259,478.7515,28.6048,85.0868,2.4765,140.0],[31.9667,-598.7841,426.9125,64.32,480.3851,28.6379,85.0508,2.4448,140.0],[32.0,-593.1185,433.3785,63.6493,481.9859,28.6138,84.7458,2.4072,140.0],[32.0333,-588.1275,439.7612,62.4965,483.5486,28.534,84.1702,2.3643,140.0],[32.0667,-583.6472,446.0848,60.874,485.0682,28.4016,83.3377,2.3169,140.0],[32.1,-579.5448,452.36,58.8191,486.5404,28.221,82.2763,2.2655,140.347],[32.1333,-575.7247,458.5871,56.3856,487.9613,27.9981,81.0251,2.2106,142.0873],[32.1667,-572.1224,464.7611,53.6338,489.3277,27.74,79.6308,2.1524,144.5788],[32.2,-568.6949,470.8724,50.6267,490.6367,27.4548,78.1441,2.0909,147.1268],[32.2333,-565.4153,476.9012,47.4309,491.8862,27.1511,76.6174,2.0259,149.1694],[32.2667,-562.2709,482.8084,44.1227,493.0869,26.8378,75.1038,1.9571,150.2894],[32.3,-559.2638,488.5297,40.7929,494.3099,26.5237,73.6554,1.8841,150.2315],[32.3333,-556.4088,493.9778,37.546,495.5559,26.217,72.3221,1.8063,148.9163],[32.3667,-553.7277,499.0544,34.4916,496.804,25.9251,71.1483,1.7235,146.4389],[32.4,-551.2418,503.6714,31.7272,498.0269,25.6543,70.1676,1.6353,143.04],[32.4333,-548.9641,507.7728,29.3191,499.1955,25.4094,69.398,1.542,139.0515],[32.4667,-546.8942,511.3492,27.2887,500.2839,25.1936,68.8365,1.4438,134.8294],[32.5,-545.0188,514.4388,25.6109,501.2727,25.0089,68.4599,1.3416,130.7008],[32.5333,-543.3156,517.1135,24.2263,502.1503,24.8555,68.2303,1.2364,126.9421],[32.5667,-541.7598,519.4571,23.0616,502.9131,24.7326,68.104,1.1298,123.781],[32.6,-540.3286,521.5465,22.0491,503.5637,24.6383,68.0421,1.0231,121.0554],[32.6333,-539.0033,523.4417,21.1379,504.1094,24.5702,68.0151,0.9183,118.5721],[32.6667,-537.7686,525.185,20.2949,504.5595,24.5253,68.0048,0.8169,116.2779],[32.7,-536.6108,526.8069,19.5008,504.9249,24.5007,68.0013,0.7206,114.135],[32.7333,-535.5166,528.331,18.7439,505.2163,24.4935,68.0003,0.631,112.1138],[32.7667,-534.4723,529.7781,18.0161,505.4447,24.5016,68.0,0.549,110.1882],[32.8,-533.4642,531.1675,17.3107,505.6208,24.5232,68.0,0.4757,108.3341],[32.8333,-532.4797,532.5163,16.6227,505.7549,24.5573,68.0,0.4115,106.5298],[32.8667,-531.5079,533.8389,15.9485,505.857,24.6036,68.0,0.3568,104.7576],[32.9,-530.5405,535.1461,15.2871,505.9367,24.6626,68.0,0.3115,103.0045],[32.9333,-529.5719,536.4444,14.6399,506.0028,24.7356,68.0,0.2752,101.2635],[32.9667,-528.5996,537.7362,14.0111,506.0641,24.8245,68.0,0.2475,99.5332],[33.0,-527.6236,539.0208,13.4073,506.1257,24.932,68.0,0.2277,97.817],[33.0333,-526.646,540.2944,12.8363,506.1881,25.0614,68.0,0.2149,96.1221],[33.0667,-525.6704,541.5522,12.3069,506.2575,25.2166,68.0,0.2083,94.4579],[33.1,-524.7005,542.7889,11.8272,506.3381,25.402,68.0001,0.2069,92.8337],[33.1333,-523.7399,544.0003,11.4041,506.4323,25.6227,68.0003,0.2098,91.2578],[33.1667,-522.7907,545.1839,11.0436,506.5418,25.8839,68.0011,0.2161,89.736],[33.2,-521.854,546.3393,10.7506,506.6668,26.1912,68.0035,0.2248,88.2719],[33.2333,-520.9296,547.4678,10.5316,506.8073,26.5504,68.0096,0.2352,86.868],[33.2667,-520.0171,548.5708,10.3964,506.9625,26.9668,68.0237,0.2466,85.5281],[33.3,-519.1167,549.6488,10.3607,507.1316,27.4458,68.0523,0.2581,84.2602],[33.3333,-518.2305,550.7003,10.4473,507.3132,27.9918,68.1046,0.2693,83.0786],[33.3667,-517.362,551.7217,10.6842,507.5061,28.6083,68.1911,0.2796,82.003],[33.4,-516.5151,552.7081,11.1005,507.709,29.2977,68.3218,0.2886,81.0566],[33.4333,-515.6935,553.6554,11.7221,507.9203,30.061,68.5044,0.2958,80.2619],[33.4667,-514.8994,554.5609,12.5673,508.1384,30.8977,68.7435,0.3009,79.7178],[33.5,-514.1335,555.4238,13.6452,508.3616,31.8057,69.0398,0.3037,79.9001],[33.5333,-513.3955,556.2446,14.9546,508.5878,32.7814,69.3915,0.3039,80.8514],[33.5667,-512.6842,557.0251,16.4857,508.8146,33.8199,69.795,0.3013,82.5158],[33.6,-511.9979,557.7681,18.221,509.0393,34.9152,70.2458,0.2959,84.8217],[33.6333,-511.3343,558.477,20.1373,509.259,36.0605,70.7388,0.2873,87.6843],[33.6667,-510.6906,559.1561,22.2073,509.4711,37.2482,71.2689,0.2756,91.0089],[33.7,-510.0637,559.8101,24.4015,509.6735,38.4707,71.8308,0.2605,94.695],[33.7333,-509.45,560.4444,26.6903,509.865,39.72,72.4194,0.2419,98.6405],[33.7667,-508.8455,561.0647,29.0459,510.0462,40.9884,73.0293,0.2197,102.7456],[33.8,-508.246,561.6767,31.4438,510.2173,42.2681,73.6555,0.1936,106.9165],[33.8333,-507.6473,562.2864,33.8638,510.3755,43.5513,74.2927,0.1635,111.0672],[33.8667,-507.0447,562.8999,36.2908,510.5178,44.8304,74.9356,0.1292,115.1214],[33.9,-506.4332,563.5232,38.7144,510.6411,46.0973,75.579,0.0906,119.0122],[33.9333,-505.8075,564.163,41.1291,510.7418,47.3434,76.2177,0.0476,122.6823],[33.9667,-505.1616,564.8262,43.5331,510.8163,48.5596,76.8465,-0.0001,126.0829],[34.0,-504.4894,565.5201,45.9275,510.8609,49.7355,77.4602,-0.0525,129.1728],[34.0333,-503.7838,566.2527,48.3151,510.8717,50.8597,78.0535,-0.1096,131.9177],[34.0667,-503.0374,567.0326,50.6991,510.8446,51.9194,78.6211,-0.1713,134.2896],[34.1,-502.2425,567.8688,53.0818,510.776,52.9003,79.158,-0.2376,136.2667],[34.1333,-501.3908,568.7711,55.4642,510.6618,53.7868,79.6588,-0.3083,137.8328],[34.1667,-500.4734,569.7505,57.8446,510.4984,54.5619,80.1184,-0.3831,138.9778],[34.2,-499.4798,570.8218,60.219,510.2823,55.2078,80.5318,-0.4617,139.6971],[34.2333,-498.3947,572.0096,62.5818,510.0102,55.706,80.8941,-0.5438,139.9916],[34.2667,-497.1921,573.361,64.9282,509.6792,56.0383,81.2014,-0.6289,140.0],[34.3,-495.8246,574.9666,67.2579,509.2868,56.1873,81.4512,-0.7164,140.0],[34.3333,-494.2112,576.9845,69.58,508.8309,56.1375,81.6432,-0.8059,140.0],[34.3667,-492.2298,579.655,71.9159,508.31,55.8762,81.7805,-0.8966,140.0],[34.4,-489.723,583.2871,74.2979,507.7231,55.3946,81.8691,-0.988,140.0],[34.4333,-486.5219,588.2089,76.7606,507.0697,54.6886,81.9178,-1.0795,140.0],[34.4667,-482.4849,594.6908,79.3292,506.3499,53.7598,81.936,-1.1704,140.0],[34.5,-477.5348,602.8708,82.0073,505.5646,52.6157,81.9323,-1.26,140.0],[34.5333,-471.6794,612.7153,84.7731,504.715,51.2705,81.9134,-1.3477,140.0],[34.5667,-465.0066,624.0305,87.5826,503.8031,49.7446,81.8838,-1.4329,140.0],[34.6,-457.6582,636.5147,90.3806,502.8314,48.0644,81.846,-1.5151,140.0],[34.6333,-449.7938,649.829,93.1128,501.8027,46.2613,81.8013,-1.5937,140.0],[34.6667,-441.5577,663.6599,95.7342,500.7205,44.3706,81.7507,-1.6685,140.0],[34.7,-433.0579,677.7572,98.213,499.5884,42.4303,81.6944,-1.7389,140.0],[34.7333,-424.361,691.9422,100.5285,498.4105,40.4792,81.633,-1.8048,140.0],[34.7667,-415.5003,706.0902,102.6661,497.191,38.555,81.5666,-1.8658,140.0],[34.8,-406.4929,720.0998,104.6098,495.9341,36.6935,81.4955,-1.9219,140.0],[34.8333,-397.3557,733.863,106.3361,494.6442,34.9259,81.4199,-1.9729,140.0],[34.8667,-388.1146,747.2492,107.809,493.3254,33.2784,81.3394,-2.0189,140.0],[34.9,-378.8009,760.1124,108.977,491.9818,31.7708,81.253,-2.0599,140.0],[34.9333,-369.4362,772.3188,109.7729,490.6173,30.4161,81.1587,-2.0959,140.0],[34.9667,-360.0146,783.7825,110.1177,489.2352,29.2204,81.0532,-2.1269,140.0],[35.0,-350.4958,794.4904,109.9295,487.8388,28.1831,80.932,-2.1531,140.0],[35.0333,-340.8149,804.5011,109.1383,486.4307,27.2977,80.7902,-2.1747,140.0],[35.0667,-330.9084,813.9191,107.7008,485.0131,26.5529,80.6232,-2.1917,140.0],[35.1,-320.7398,822.8582,105.6103,483.5878,25.9335,80.4281,-2.2045,141.0997],[35.1333,-310.3133,831.4148,102.8978,482.156,25.4223,80.2038,-2.2134,146.9949],[35.1667,-299.6683,839.6584,99.6226,480.7145,25.0012,79.9507,-2.2188,156.3914],[35.2,-288.863,847.6379,95.8589,479.2591,24.6521,79.671,-2.2215,167.644],[35.2333,-277.9573,855.3934,91.6833,477.7978,24.3585,79.3675,-2.2221,179.3178],[35.2667,-267.004,862.9638,87.168,476.3403,24.1059,79.0435,-2.2218,190.2025],[35.3,-256.0506,870.3882,82.38,474.8975,23.8822,78.7024,-2.2216,199.3212],[35.3333,-245.1503,877.7011,77.3864,473.4806,23.6783,78.3477,-2.223,205.9419],[35.3667,-234.3759,884.9252,72.2617,472.0989,23.4874,77.983,-2.2273,209.5954],[35.4,-223.8309,892.0655,67.0952,470.7572,23.3052,77.6119,-2.2358,210.0968],[35.4333,-213.6533,899.1061,61.9941,469.454,23.1291,77.2377,-2.25,207.5578],[35.4667,-204.0078,906.0128,57.0804,468.1805,22.9579,76.8638,-2.2708,202.3748],[35.5,-195.0668,912.7404,52.4794,466.921,22.7911,76.4932,-2.299,195.1759],[35.5333,-186.9824,919.2434,48.3028,465.6548,22.6284,76.128,-2.3351,186.7269],[35.5667,-179.8555,925.4878,44.628,464.3587,22.4694,75.7691,-2.3791,177.831],[35.6,-173.7135,931.4591,41.482,463.0106,22.3132,75.4158,-2.4304,169.7563],[35.6333,-168.5035,937.1633,38.8365,461.5921,22.1584,75.0655,-2.4882,162.876],[35.6667,-164.108,942.6215,36.6177,460.0905,22.0029,74.7144,-2.5511,157.0621],[35.7,-160.3762,947.8612,34.7284,458.4999,21.8444,74.3582,-2.6178,152.1431],[35.7333,-157.1578,952.9073,33.0728,456.8203,21.68,73.9937,-2.6865,147.9458],[35.7667,-154.3276,957.7795,31.5741,455.057,21.5072,73.6189,-2.7554,144.3249],[35.8,-151.7926,962.4928,30.1804,453.2183,21.3233,73.2334,-2.8228,141.1726],[35.8333,-149.4885,967.0616,28.8611,451.3136,21.1265,72.8386,-2.8871,138.414],[35.8667,-147.3692,971.5033,27.599,449.3607,20.9153,72.4364,-2.9469,135.9958],[35.9,-145.3987,975.8391,26.3842,447.3817,20.6894,72.0293,-3.0012,133.8772],[35.9333,-143.5458,980.0936,25.2096,445.3798,20.4489,71.6203,-3.0491,132.0248],[35.9667,-141.7823,984.292,24.0696,443.3566,20.1955,71.212,-3.0901,130.4105],[36.0,-140.0823,988.4569,22.9606,441.3133,19.9313,70.8075,-3.1238,129.0114],[36.0333,-138.4223,992.6051,21.8809,439.2518,19.6597,70.4096,-3.1504,127.8086],[36.0667,-136.7814,996.7452,20.8317,437.1751,19.385,70.0212,-3.1701,126.7869],[36.1,-135.141,1000.8761,19.8172,435.0881,19.1125,69.6453,-3.1834,125.9323],[36.1333,-133.4847,1004.9869,18.8442,432.9969,18.8482,69.2847,-3.1909,125.2306],[36.1667,-131.7978,1009.0575,17.9219,430.9093,18.5992,68.9423,-3.1936,124.6653],[36.2,-130.0674,1013.0615,17.0607,428.8337,18.3732,68.621,-3.1925,124.2165],[36.2333,-128.2816,1016.9686,16.2713,426.7781,18.1788,68.3238,-3.1887,123.8608],[36.2667,-126.4298,1020.7483,15.5642,424.7494,18.0251,68.0535,-3.1833,123.5719],[36.3,-124.5018,1024.3741,14.9488,422.7521,17.9217,67.8134,-3.1776,123.3221],[36.3333,-122.487,1027.8263,14.4356,420.7874,17.8786,67.6066,-3.1728,123.0851],[36.3667,-120.3744,1031.0951,14.0386,418.8531,17.9056,67.4373,-3.1697,122.8391],[36.4,-118.1518,1034.1828,13.7804,416.9428,18.0124,67.3104,-3.1693,122.5711],[36.4333,-115.8066,1037.1041,13.698,415.0471,18.2078,67.2324,-3.1721,122.2809],[36.4667,-113.3269,1039.885,13.8453,413.154,18.4996,67.2112,-3.1783,121.984],[36.5,-110.7029,1042.5589,14.2898,411.2506,18.8938,67.2557,-3.188,121.7116],[36.5333,-107.9289,1045.1604,15.1019,409.3248,19.3946,67.3739,-3.2009,121.5074],[36.5667,-105.0036,1047.7195,16.3415,407.3664,20.0039,67.5718,-3.2163,121.4211],[36.6,-101.9314,1050.256,18.0455,405.369,20.7209,67.8521,-3.2334,121.5021],[36.6333,-98.7222,1052.7783,20.2219,403.3298,21.542,68.214,-3.2513,121.794],[36.6667,-95.3905,1055.2841,22.8514,401.2505,22.4613,68.6536,-3.2687,122.3312],[36.7,-91.9547,1057.7639,25.8937,399.136,23.4699,69.165,-3.2846,123.1371],[36.7333,-88.4351,1060.2046,29.2951,396.9937,24.557,69.7409,-3.2978,124.2242],[36.7667,-84.852,1062.5925,32.9955,394.8327,25.71,70.3738,-3.3074,125.594],[36.8,-81.2233,1064.9156,36.9348,392.6618,26.9147,71.0557,-3.3121,127.2386],[36.8333,-77.5633,1067.165,41.0563,390.4896,28.1563,71.7786,-3.3113,129.1425],[36.8667,-73.8809,1069.335,45.3104,388.3231,29.4196,72.5344,-3.304,131.2849],[36.9,-70.1799,1071.423,49.655,386.1677,30.6896,73.3151,-3.2895,133.6424],[36.9333,-66.4586,1073.429,54.0557,384.0273,31.9518,74.1127,-3.2668,136.1912],[36.9667,-62.7113,1075.3542,58.4843,381.9042,33.1923,74.9192,-3.2349,138.9074],[37.0,-58.9297,1077.2003,62.9162,379.8,34.3986,75.7264,-3.1929,141.7672],[37.0333,-55.1046,1078.9678,67.3272,377.716,35.5591,76.5265,-3.1393,144.7456],[37.0667,-51.2282,1080.6554,71.6902,375.6537,36.6635,77.3112,-3.0725,147.8148],[37.1,-47.2957,1082.2591,75.9724,373.6152,37.7028,78.0726,-2.9908,150.9416],[37.1333,-43.3071,1083.772,80.1335,371.6039,38.669,78.8027,-2.892,154.0862],[37.1667,-39.2678,1085.1843,84.1254,369.6246,39.5554,79.4935,-2.7741,157.201],[37.2,-35.1894,1086.4839,87.8922,367.6839,40.3562,80.1368,-2.6348,160.2308],[37.2333,-31.0882,1087.6567,91.3736,365.7904,41.0664,80.7248,-2.472,163.1148],[37.2667,-26.9843,1088.6872,94.5081,363.9566,41.6816,81.2497,-2.2841,165.7888],[37.3,-22.8981,1089.5572,97.239,362.1995,42.1983,81.7043,-2.0697,168.1886],[37.3333,-18.8469,1090.2431,99.5211,360.5428,42.613,82.0825,-1.8284,170.2543],[37.3667,-14.8403,1090.7115,101.3289,359.0169,42.9227,82.3802,-1.5608,171.8529],[37.4,-10.8766,1090.9142,102.6631,357.6586,43.1246,82.5963,-1.2686,172.4623],[37.4333,-6.9423,1090.7863,103.5533,356.5087,43.2161,82.7334,-0.9547,172.0102],[37.4667,-3.0136,1090.2515,104.0544,355.6098,43.1948,82.7977,-0.6235,170.576],[37.5,0.9367,1089.2326,104.2354,355.0032,43.0588,82.7977,-0.2807,168.3009],[37.5333,4.9319,1087.667,104.1662,354.7271,42.8071,82.7428,0.0672,165.3727],[37.5667,8.9848,1085.5184,103.906,354.8143,42.4396,82.6413,0.4123,162.008],[37.6,13.0947,1082.7824,103.4991,355.2886,41.9577,82.5002,0.7467,158.4321],[37.6333,17.2486,1079.4854,102.9755,356.161,41.3649,82.3244,1.0622,154.8603],[37.6667,21.4242,1075.6777,102.3556,357.4244,40.6666,82.1176,1.3513,151.4811],[37.7,25.5955,1071.4255,101.6548,359.0486,39.8704,81.8829,1.6073,148.4433],[37.7333,29.7369,1066.8025,100.8858,360.9758,38.9862,81.6226,1.8248,145.8487],[37.7667,33.8265,1061.8823,100.06,363.12,38.0259,81.3392,2.0004,143.7512],[37.8,37.8488,1056.7334,99.1876,365.3727,37.0028,81.035,2.1322,142.1604],[37.8333,41.7954,1051.4141,98.2771,367.6159,35.9313,80.7122,2.2205,141.0498],[37.8667,45.6649,1045.9715,97.335,369.7427,34.826,80.3733,2.2672,140.3677],[37.9,49.4619,1040.4408,96.3659,371.6773,33.7016,80.0205,2.2756,140.0476],[37.9333,53.1949,1034.8477,95.3727,373.3889,32.5717,79.6561,2.2503,140.0],[37.9667,56.8746,1029.2118,94.357,374.8896,31.4491,79.2824,2.1963,140.0],[38.0,60.5114,1023.5504,93.3199,376.2214,30.3452,78.9018,2.1189,140.0],[38.0333,64.1132,1017.8829,92.2627,377.4359,29.2702,78.5164,2.0231,140.0],[38.0667,67.6839,1012.2346,91.1875,378.5789,28.2329,78.1286,1.9136,140.0],[38.1,71.2224,1006.6391,90.0978,379.6807,27.2408,77.7407,1.7943,140.8046],[38.1333,74.7221,1001.1385,88.9983,380.7533,26.3005,77.3549,1.6682,145.2245],[38.1667,78.172,995.7828,87.8953,381.7927,25.4174,76.9735,1.5377,152.556],[38.2,81.5576,990.6256,86.7953,382.7828,24.5959,76.5982,1.4048,161.8366],[38.2333,84.8635,985.7178,85.704,383.7025,23.8395,76.2304,1.2707,172.2392],[38.2667,88.0753,981.1005,84.6242,384.5312,23.1501,75.8704,1.1365,183.0678],[38.3,91.1818,976.7964,83.5542,385.2536,22.5287,75.5173,1.0031,193.7448],[38.3333,94.1766,972.8061,82.4869,385.8613,21.9746,75.1684,0.8716,203.79],[38.3667,97.058,969.1082,81.4109,386.3523,21.4858,74.8197,0.7429,212.7974],[38.4,99.8286,965.6659,80.3129,386.7294,21.0591,74.4669,0.618,220.4173],[38.4333,102.4936,962.4366,79.1812,386.9979,20.69,74.1058,0.4981,226.3462],[38.4667,105.0603,959.3808,78.0076,387.1648,20.373,73.7336,0.3842,230.3262],[38.5,107.5366,956.466,76.7886,387.2394,20.102,73.3492,0.2774,232.1462],[38.5333,109.9313,953.6677,75.5244,387.2329,19.8706,72.9524,0.1785,231.6436],[38.5667,112.2539,950.967,74.2175,387.1593,19.6724,72.5443,0.088,228.7552],[38.6,114.5141,948.3485,72.8714,387.0336,19.5012,72.1264,0.0063,225.1285],[38.6333,116.7221,945.7981,71.4898,386.8705,19.3514,71.7006,-0.0667,221.5733],[38.6667,118.8876,943.3029,70.0766,386.6825,19.2181,71.2686,-0.131,218.0758],[38.7,121.02,940.8509,68.6358,386.478,19.0971,70.8325,-0.1874,214.6234],[38.7333,123.1278,938.4311,67.1722,386.2625,18.9854,70.3943,-0.2364,211.2049],[38.7667,125.2184,936.0338,65.6912,386.0384,18.8807,69.9557,-0.279,207.8109],[38.8,127.298,933.6503,64.1995,385.8067,18.7819,69.5189,-0.3161,204.434],[38.8333,129.3717,931.2738,62.7049,385.5676,18.6884,69.0857,-0.349,201.0685],[38.8667,131.4435,928.8981,61.2164,385.3209,18.6007,68.6581,-0.3787,197.7109],[38.9,133.5162,926.5185,59.7438,385.0664,18.52,68.238,-0.4064,194.3589],[38.9333,135.5924,924.1308,58.2976,384.8037,18.4481,67.8275,-0.4332,191.0112],[38.9667,137.6741,921.7313,56.8884,384.5325,18.3874,67.4283,-0.4602,187.6671],[39.0,139.7632,919.3164,55.5265,384.2522,18.341,67.0426,-0.4886,184.3258],[39.0333,141.8621,916.882,54.2217,383.9622,18.3124,66.6722,-0.5196,180.9857],[39.0667,143.9738,914.4233,52.9828,383.6617,18.306,66.319,-0.5544,177.644],[39.1,146.1025,911.9346,51.8174,383.3497,18.3264,65.9851,-0.5942,174.2964],[39.1333,148.2532,909.4087,50.7322,383.0248,18.3791,65.6724,-0.6403,170.9367],[39.1667,150.4325,906.837,49.7328,382.685,18.4705,65.3828,-0.694,167.5568],[39.2,152.6483,904.2094,48.8245,382.3279,18.6073,65.1183,-0.7566,164.1469],[39.2333,154.9096,901.5146,48.0122,381.9498,18.7973,64.881,-0.8294,160.6961],[39.2667,157.2269,898.7406,47.3018,381.546,19.0488,64.6731,-0.9135,157.1929],[39.3,159.6131,895.8754,46.7005,381.1096,19.3706,64.4977,-1.0097,153.6262],[39.3333,162.0847,892.9075,46.219,380.6318,19.7719,64.3587,-1.1186,149.986],[39.3667,164.6645,889.8266,45.8728,380.1005,20.2621,64.2624,-1.2402,146.2643],[39.4,167.3834,886.6244,45.6835,379.5011,20.8499,64.2176,-1.3739,142.4564],[39.4333,170.2802,883.295,45.6785,378.8159,21.5435,64.2357,-1.5181,138.5627],[39.4667,173.3961,879.8348,45.8872,378.0257,22.3495,64.3293,-1.6706,134.5908],[39.5,176.7662,876.2429,46.3353,377.1099,23.2727,64.5099,-1.828,130.5593],[39.5333,180.409,872.5217,47.0383,376.0491,24.3152,64.7851,-1.9856,126.4994],[39.5667,184.3198,868.6773,47.9972,374.8252,25.476,65.1572,-2.1378,122.4557],[39.6,188.4691,864.7188,49.1973,373.4234,26.7505,65.6226,-2.2778,118.4831],[39.6333,192.8084,860.6581,50.6113,371.8323,28.1298,66.1732,-2.3978,114.6414],[39.6667,197.2777,856.5068,52.2039,370.0443,29.6006,66.7976,-2.4893,110.9884],[39.7,201.8145,852.274,53.9359,368.0575,31.1451,67.4828,-2.5435,107.5735],[39.7333,206.3596,847.9642,55.7687,365.8775,32.7411,68.2149,-2.5514,104.4329],[39.7667,210.8604,843.5756,57.6662,363.5228,34.3623,68.9799,-2.5049,101.588],[39.8,215.2713,839.1002,59.5952,361.0305,35.9788,69.7635,-2.3966,99.0456],[39.8333,219.5512,834.5252,61.5254,358.4622,37.558,70.5513,-2.2211,96.7998],[39.8667,223.6607,829.8354,63.4275,355.9045,39.0657,71.3291,-1.9752,94.9469],[39.9,227.5583,825.0158,65.272,353.4653,40.4672,72.0827,-1.6584,94.1388],[39.9333,231.1985,820.0536,67.0277,351.2627,41.7288,72.7977,-1.2734,94.4235],[39.9667,234.5313,814.9396,68.6605,349.4132,42.8193,73.4601,-0.8261,95.6943],[40.0,237.5038,809.6662,70.134,348.0217,43.7112,74.0563,-0.326,97.8155],[40.0333,240.0655,804.2226,71.4097,347.1755,44.3826,74.5734,0.2146,100.6366],[40.0667,242.1753,798.5866,72.4475,346.9435,44.8178,75.0006,0.7806,104.0056],[40.1,243.8105,792.7151,73.2072,347.3796,45.0082,75.3303,1.3552,107.7832],[40.1333,244.9749,786.5396,73.6504,348.5264,44.9529,75.5598,1.9203,111.8509],[40.1667,245.7011,779.9706,73.7434,350.4151,44.6587,75.6912,2.4583,116.1119],[40.2,246.0462,772.9165,73.4627,353.0542,44.1391,75.7318,2.9524,120.4776],[40.2333,246.0812,765.31,72.7989,356.4078,43.4135,75.6919,3.3879,124.8426],[40.2667,245.8775,757.1312,71.76,360.3681,42.5063,75.5826,3.7535,129.0564],[40.3,245.4968,748.4173,70.3712,364.7418,41.4443,75.4143,4.0413,132.9091],[40.3333,244.9875,739.2531,68.6709,369.2668,40.2563,75.1954,4.2473,136.1448],[40.3667,244.3849,729.7495,66.7041,373.6656,38.9704,74.9327,4.3717,138.5051],[40.4,243.7145,720.0189,64.5164,377.7159,37.6134,74.6317,4.4182,139.789],[40.4333,242.9948,710.1563,62.1478,381.3044,36.2098,74.2972,4.3936,140.0],[40.4667,242.2395,700.2328,59.6312,384.4356,34.7811,73.9338,4.3069,140.0],[40.5,241.4599,690.3003,56.9921,387.1947,33.3455,73.5458,4.1684,140.0],[40.5333,240.6659,680.4057,54.2528,389.6913,31.9185,73.1376,3.9889,140.0],[40.5667,239.8685,670.6087,51.4373,392.0132,30.5125,72.7135,3.7792,140.0],[40.6,239.0812,660.9985,48.5767,394.2077,29.138,72.2778,3.549,139.9564],[40.6333,238.3209,651.703,45.7133,396.2851,27.8034,71.8348,3.3068,139.4328],[40.6667,237.6088,642.8865,42.9005,398.2334,26.5154,71.3884,3.0598,137.9492],[40.7,236.9691,634.733,40.1993,400.0316,25.2797,70.9424,2.8139,135.2557],[40.7333,236.4283,627.4181,37.67,401.6605,24.1004,70.4992,2.5734,131.3231],[40.7667,236.014,621.0726,35.3609,403.1075,22.9805,70.0597,2.3417,126.3035],[40.8,235.754,615.7507,33.2979,404.3697,21.9216,69.6224,2.1213,120.4631],[40.8333,235.6746,611.4144,31.4783,405.4544,20.9242,69.1831,1.914,114.1082],[40.8667,235.7992,607.9417,29.8734,406.3776,19.9876,68.7357,1.7207,107.5281],[40.9,236.1451,605.1597,28.4378,407.1617,19.1099,68.2734,1.5422,100.9733],[40.9333,236.7214,602.8863,27.1232,407.8317,18.2883,67.7909,1.3788,94.6666],[40.9667,237.527,600.9657,25.8893,408.4124,17.5192,67.2857,1.2304,88.8337],[41.0,238.5516,599.285,24.7097,408.9252,16.7986,66.7584,1.0965,83.734],[41.0333,239.7777,597.7728,23.5715,409.387,16.1224,66.2124,0.9765,79.6804],[41.0667,241.1829,596.3876,22.471,409.8098,15.4862,65.6528,0.8694,77.0079],[41.1,242.7433,595.1052,21.4099,410.2011,14.8859,65.0861,0.774,74.8217],[41.1333,244.4348,593.9089,20.392,410.5652,14.3179,64.5192,0.6891,72.5882],[41.1667,246.2344,592.7847,19.4214,410.9039,13.7786,63.959,0.6134,70.3185],[41.2,248.1207,591.7193,18.5023,411.2176,13.2651,63.4127,0.5455,68.0229],[41.2333,250.0727,590.6994,17.6388,411.5058,12.7748,62.8875,0.4843,65.712],[41.2667,252.0692,589.7124,16.8356,411.7677,12.3056,62.3906,0.4285,63.3969],[41.3,254.0877,588.7461,16.0982,412.0025,11.8555,61.9289,0.3774,61.0902],[41.3333,256.1032,587.7899,15.4327,412.2093,11.423,61.5094,0.33,58.8069],[41.3667,258.0893,586.8341,14.8456,412.3876,11.0064,61.1388,0.2859,56.5637],[41.4,260.0192,585.8714,14.3422,412.5372,10.6044,60.8224,0.2446,54.3778],[41.4333,261.8687,584.8966,13.9257,412.6584,10.2158,60.5642,0.2058,52.2654],[41.4667,263.6192,583.9081,13.5949,412.7523,9.8394,60.365,0.1693,50.2391],[41.5,265.2606,582.9086,13.3433,412.8204,9.474,60.222,0.1351,48.3069],[41.5333,266.7921,581.9048,13.1596,412.8649,9.1184,60.1283,0.1032,46.4711],[41.5667,268.2207,580.9062,13.0287,412.8883,8.7715,60.0747,0.0735,44.7291],[41.6,269.5588,579.9228,12.9351,412.8934,8.4325,60.0506,0.0461,43.0748],[41.6333,270.8205,578.9626,12.865,412.8827,8.1003,60.0467,0.0209,41.4996],[41.6667,272.0189,578.0303,12.8085,412.8587,7.7742,60.0561,-0.0021,39.9943],[41.7,273.1655,577.1268,12.7591,412.8235,7.4536,60.0742,-0.023,38.5493],[41.7333,274.27,576.2501,12.7133,412.7785,7.1377,60.0986,-0.0418,37.1552],[41.7667,275.3406,575.3962,12.6695,412.7252,6.8263,60.1282,-0.0587,35.8029],[41.8,276.385,574.5605,12.627,412.6645,6.5191,60.1626,-0.0737,34.4836],[41.8333,277.4097,573.7382,12.5855,412.5972,6.2159,60.2016,-0.087,33.1893],[41.8667,278.4208,572.9249,12.5448,412.5239,5.9167,60.2451,-0.0988,31.9129],[41.9,279.4233,572.117,12.5052,412.4452,5.6215,60.2933,-0.1091,30.6483],[41.9333,280.4212,571.3115,12.4665,412.3617,5.3304,60.346,-0.118,29.3911],[41.9667,281.4174,570.5065,12.429,412.2738,5.0438,60.4033,-0.1258,28.1381],[42.0,282.4138,569.7009,12.3928,412.182,4.7618,60.4652,-0.1324,26.8877],[42.0333,283.4112,568.8946,12.3581,412.0869,4.4847,60.5317,-0.138,25.6395],[42.0667,284.4099,568.0878,12.3252,411.989,4.213,60.6029,-0.1426,24.394],[42.1,285.4095,567.2813,12.2941,411.8887,3.9469,60.6786,-0.1462,23.1528],[42.1333,286.4094,566.476,12.2651,411.7865,3.6869,60.759,-0.149,21.9176],[42.1667,287.4089,565.6728,12.2382,411.683,3.4333,60.8439,-0.1508,20.6903],[42.2,288.4075,564.8723,12.2134,411.5786,3.1866,60.9336,-0.1518,19.4729],[42.2333,289.4053,564.0748,12.1907,411.4738,2.9471,61.0278,-0.1519,18.2669],[42.2667,290.4029,563.2799,12.17,411.3691,2.7154,61.1268,-0.151,17.0735],[42.3,291.4019,562.4864,12.1512,411.2651,2.4919,61.2304,-0.1493,15.8933],[42.3333,292.4047,561.6924,12.1341,411.1622,2.2772,61.3386,-0.1464,14.7264],[42.3667,293.415,560.895,12.1186,411.0609,2.0718,61.4515,-0.1425,13.5732],[42.4,294.4379,560.0904,12.1045,410.9617,1.8766,61.5691,-0.1374,12.4343],[42.4333,295.4794,559.2736,12.0917,410.8651,1.6925,61.6914,-0.1309,11.3126],[42.4667,296.547,558.4389,12.0801,410.7716,1.5207,61.8184,-0.1227,10.2148],[42.5,297.649,557.5798,12.0694,410.6818,1.3628,61.9501,-0.1128,9.1557],[42.5333,298.795,556.6891,12.0596,410.596,1.2207,62.0865,-0.1008,8.1648],[42.5667,299.9948,555.759,12.0506,410.5149,1.0972,62.2276,-0.0863,7.2957],[42.6,301.259,554.7818,12.0424,410.439,0.9955,62.3734,-0.0691,6.6387],[42.6333,302.5979,553.7494,12.035,410.3691,0.9198,62.524,-0.0489,6.3207],[42.6667,304.022,552.6541,12.0288,410.306,0.8752,62.6793,-0.0253,6.4691],[42.7,305.5419,551.4881,12.025,410.2511,0.8678,62.8398,0.002,7.1423],[42.7333,307.1695,550.2426,12.028,410.2064,0.9045,63.006,0.0332,8.3076],[42.7667,308.9213,548.906,12.0496,410.1748,0.9931,63.1802,0.0682,9.8972],[42.8,310.8256,547.4585,12.1171,410.1604,1.142,63.367,0.1071,11.8694],[42.8333,312.9319,545.8656,12.2859,410.1687,1.3596,63.5759,0.1495,14.2383],[42.8667,315.322,544.071,12.6504,410.2066,1.6543,63.8229,0.195,17.393],[42.9,318.1138,541.9941,13.3476,410.2816,2.0337,64.1309,0.2427,23.147],[42.9333,321.452,539.537,14.5437,410.4015,2.5039,64.5268,0.2918,31.4979],[42.9667,325.483,536.6024,16.4039,410.5732,3.0692,65.0374,0.3411,42.0604],[43.0,330.3215,533.1182,19.0525,410.8017,3.7313,65.6823,0.3892,54.3409],[43.0333,336.021,529.0567,22.5406,411.0892,4.4892,66.4705,0.4347,67.7131],[43.0667,342.5607,524.4438,26.8338,411.4349,5.3384,67.3989,0.4758,81.4452],[43.1,349.8533,519.3523,31.8217,411.8349,6.2713,68.4537,0.511,94.7756],[43.1333,357.7678,513.8849,37.3444,412.2824,7.2766,69.6144,0.5387,107.0089],[43.1667,366.1595,508.1527,43.2233,412.7684,8.3402,70.8563,0.5573,117.5978],[43.2,374.896,502.2572,49.2868,413.2823,9.4454,72.1529,0.5657,126.1911],[43.2333,383.8754,496.2784,55.3874,413.8124,10.5729,73.4768,0.5626,132.6458],[43.2667,393.0318,490.2715,61.4051,414.3466,11.7025,74.8005,0.5474,137.0127],[43.3,402.3306,484.2717,67.2421,414.872,12.813,76.0962,0.5195,139.5117],[43.3333,411.7549,478.3034,72.8114,415.3759,13.8835,77.3362,0.4789,140.5098],[43.3667,421.2911,472.3905,78.0238,415.8454,14.8939,78.4929,0.4256,140.5055],[43.4,430.9157,466.5647,82.7799,416.2675,15.8261,79.5386,0.3603,140.1179],[43.4333,440.5918,460.8663,86.9697,416.6297,16.6644,80.4455,0.2838,140.0],[43.4667,450.2754,455.3382,90.4823,416.9198,17.3961,81.1866,0.1971,140.0],[43.5,459.9315,450.0137,93.2231,417.1267,18.0125,81.7358,0.1017,140.0],[43.5333,469.5499,444.9039,95.1334,417.241,18.5084,82.07,-0.0012,140.0],[43.5667,479.1527,439.9916,96.2048,417.2558,18.8829,82.1714,-0.11,140.0],[43.6,488.7861,435.2369,96.4808,417.1679,19.1394,82.0302,-0.2233,140.8882],[43.6333,498.5001,430.5929,96.0459,416.9781,19.2845,81.647,-0.3397,145.6568],[43.6667,508.3263,426.0221,95.0062,416.6915,19.3287,81.0334,-0.4581,153.275],[43.7,518.2682,421.507,93.4707,416.3168,19.2847,80.2111,-0.5773,162.4203],[43.7333,528.3047,417.05,91.5386,415.865,19.1673,79.2096,-0.6964,171.9327],[43.7667,538.4041,412.6666,89.2934,415.3465,18.9924,78.0635,-0.8148,180.8332],[43.8,548.5358,408.3786,86.8045,414.7693,18.776,76.8103,-0.9316,188.3344],[43.8333,558.6735,404.2102,84.1308,414.1365,18.5337,75.4886,-1.0465,193.8457],[43.8667,568.7875,400.1909,81.3274,413.4462,18.2796,74.1379,-1.1588,196.9805],[43.9,578.8317,396.359,78.4524,412.6912,18.0262,72.7976,-1.2681,197.5673],[43.9333,588.7313,392.7654,75.5716,411.8619,17.7836,71.5066,-1.3738,195.6627],[43.9667,598.379,389.4726,72.7605,410.9488,17.5597,70.3028,-1.4753,191.5506],[44.0,607.6445,386.5472,70.0997,409.9463,17.3598,69.2209,-1.572,185.7118],[44.0333,616.3957,384.0471,67.6644,408.8542,17.1872,68.2899,-1.6632,178.7563],[44.0667,624.5273,382.0068,65.5115,407.6791,17.0427,67.5282,-1.7484,171.3429],[44.1,631.9846,380.4245,63.667,406.4327,16.9257,66.9399,-1.827,164.5293],[44.1333,638.7752,379.2591,62.1209,405.1294,16.8341,66.5127,-1.8988,158.6309],[44.1667,644.9598,378.4376,60.8322,403.7837,16.7648,66.2207,-1.9634,153.544],[44.2,650.63,377.8725,59.7422,402.4085,16.7142,66.0298,-2.0209,149.1261],[44.2333,655.8811,377.4803,58.7914,401.0137,16.6782,65.9062,-2.0716,145.2332],[44.2667,660.7933,377.1949,57.9311,399.6067,16.6529,65.8226,-2.1159,141.7465],[44.3,665.4246,376.9722,57.1283,398.1924,16.6346,65.7601,-2.1544,138.5811],[44.3333,669.8143,376.7863,56.3642,396.7743,16.6197,65.708,-2.188,135.682],[44.3667,673.9902,376.6243,55.629,395.3541,16.6053,65.6609,-2.2173,133.0135],[44.4,677.9752,376.4797,54.9181,393.9327,16.589,65.6167,-2.2434,130.5503],[44.4333,681.7912,376.3494,54.2287,392.5097,16.5687,65.5746,-2.267,128.2712],[44.4667,685.4604,376.2313,53.5583,391.0842,16.543,65.5342,-2.2891,126.1573],[44.5,689.0059,376.1238,52.9048,389.654,16.5107,65.4955,-2.3102,124.1911],[44.5333,692.4503,376.0256,52.2657,388.2168,16.4713,65.4585,-2.3311,122.3566],[44.5667,695.8156,375.9354,51.639,386.7695,16.4242,65.4231,-2.3521,120.6399],[44.6,699.1218,375.852,51.0228,385.3091,16.3695,65.3893,-2.3734,119.0297],[44.6333,702.3869,375.7744,50.416,383.8326,16.3071,65.3571,-2.3952,117.517],[44.6667,705.6261,375.7016,49.8179,382.3375,16.2374,65.3265,-2.4175,116.0956],[44.7,708.8515,375.6326,49.2287,380.8217,16.1607,65.2974,-2.44,114.7617],[44.7333,712.0723,375.5664,48.6493,379.2842,16.0776,65.2699,-2.4625,113.5136],[44.7667,715.2944,375.5022,48.0816,377.7245,15.9887,65.2438,-2.4844,112.3514],[44.8,718.5214,375.4389,47.5277,376.1431,15.8947,65.2193,-2.5052,111.2767],[44.8333,721.7546,375.3754,46.9905,374.5414,15.7963,65.1962,-2.5241,110.2917],[44.8667,724.9937,375.3108,46.473,372.9211,15.6943,65.1745,-2.5401,109.3988],[44.9,728.2376,375.2439,45.9782,371.2847,15.5897,65.1542,-2.552,108.6007],[44.9333,731.4851,375.1736,45.509,369.6346,15.4835,65.1353,-2.5583,107.8993],[44.9667,734.7356,375.0989,45.0677,367.9732,15.3769,65.1178,-2.5571,107.2961],[45.0,737.9898,375.0186,44.6563,366.3025,15.2712,65.1017,-2.5459,106.7922],[45.0333,741.2503,374.9318,44.2758,364.6239,15.1681,65.0868,-2.5221,106.3881],[45.0667,744.5221,374.8374,43.9271,362.9383,15.0694,65.0732,-2.4821,106.0844],[45.1,747.8126,374.7345,43.61,361.2457,14.9776,65.061,-2.4223,105.8816],[45.1333,751.1318,374.622,43.3245,359.5455,14.8953,65.0499,-2.3384,105.7812],[45.1667,754.4921,374.4987,43.07,357.8375,14.8258,65.0401,-2.2261,105.7857],[45.2,757.9077,374.3632,42.8457,356.123,14.7728,65.0316,-2.0807,105.8986],[45.2333,761.3944,374.2132,42.6511,354.4084,14.7402,65.0243,-1.8983,106.1246],[45.2667,764.9689,374.0441,42.4858,352.709,14.7321,65.0184,-1.6754,106.468],[45.3,768.6488,373.8456,42.3494,351.0543,14.7526,65.0144,-1.4097,106.9303],[45.3333,772.4529,373.5971,42.2419,349.4913,14.8056,65.0133,-1.1003,107.5057],[45.3667,776.4017,373.2604,42.1634,348.0843,14.8939,65.0171,-0.7484,108.2558],[45.4,780.5178,372.775,42.1142,346.9101,15.0197,65.0289,-0.357,109.5819],[45.4333,784.8254,372.0586,42.0942,346.0498,15.1838,65.0529,0.0681,111.406],[45.4667,789.3467,371.0163,42.1035,345.5819,15.3852,65.0939,0.5189,113.5732],[45.5,794.0978,369.557,42.1415,345.5767,15.6217,65.1566,0.9852,115.9582],[45.5333,799.0833,367.612,42.2072,346.0935,15.889,65.2443,1.4549,118.4758],[45.5667,804.293,365.1459,42.299,347.1773,16.1816,65.3587,1.9144,121.0768],[45.6,809.7016,362.1601,42.4147,348.8547,16.4925,65.4998,2.3498,123.7303],[45.6333,815.2713,358.6866,42.5516,351.1268,16.8138,65.6661,2.7472,126.4024],[45.6667,820.9574,354.7781,42.7067,353.9614,17.1372,65.8554,3.0935,129.0411],[45.7,826.7136,350.4982,42.8767,357.2864,17.4541,66.065,3.3777,131.5722],[45.7333,832.4971,345.9128,43.0586,360.9856,17.7565,66.2919,3.5911,133.9042],[45.7667,838.2731,341.0834,43.2495,364.9027,18.0369,66.5332,3.7279,135.9418],[45.8,844.016,336.0633,43.4467,368.8538,18.289,66.7857,3.7854,137.601],[45.8333,849.7105,330.8956,43.6481,372.6523,18.5078,67.0465,3.7642,138.8248],[45.8667,855.3497,325.6137,43.852,376.1405,18.6898,67.3124,3.6677,139.5967],[45.9,860.9325,320.2433,44.0569,379.2195,18.8331,67.5805,3.5018,139.9511],[45.9333,866.4599,314.8056,44.2615,381.8625,18.9371,67.8476,3.2744,140.0],[45.9667,871.931,309.3225,44.4644,384.1045,19.0029,68.1108,2.9947,140.0],[46.0,877.3394,303.8202,44.664,386.012,19.0326,68.367,2.673,140.0],[46.0333,882.6702,298.3331,44.8583,387.6483,19.0298,68.6131,2.3195,140.0],[46.0667,887.8988,292.9063,45.0449,389.0481,18.9986,68.8461,1.9445,140.0],[46.1,892.991,287.5952,45.2209,390.2102,18.944,69.063,1.5578,140.1296],[46.1333,897.905,282.464,45.3831,391.1058,18.8716,69.2606,1.1687,140.6509],[46.1667,902.5953,277.5809,45.5277,391.6933,18.7869,69.4358,0.7856,141.0938],[46.2,907.0184,273.0109,45.6502,391.9356,18.6953,69.5854,0.4162,141.0739],[46.2333,911.14,268.8064,45.7449,391.8125,18.6018,69.7058,0.0672,140.3646],[46.2667,914.9416,264.9978,45.804,391.3276,18.5108,69.7933,-0.2557,138.8779],[46.3,918.4255,261.5857,45.8174,390.5106,18.4253,69.8437,-0.5481,136.6338],[46.3333,921.6157,258.5398,45.7727,389.4144,18.3473,69.8527,-0.8067,133.7219],[46.3667,924.5521,255.8054,45.6568,388.1095,18.2775,69.8164,-1.0295,130.2684],[46.4,927.2813,253.3169,45.4583,386.6762,18.2151,69.7319,-1.2164,126.418],[46.4333,929.8467,251.0119,45.1697,385.196,18.158,69.5976,-1.3681,122.3323],[46.4667,932.2817,248.8418,44.7887,383.7414,18.1031,69.4136,-1.487,118.199],[46.5,934.6088,246.7742,44.318,382.3669,18.0462,69.1812,-1.5765,114.2411],[46.5333,936.8412,244.7906,43.7635,381.1018,17.9829,68.9031,-1.6408,110.7209],[46.5667,938.9873,242.8804,43.133,379.9491,17.9082,68.5824,-1.6847,107.9185],[46.6,941.0538,241.0371,42.4346,378.8904,17.8174,68.2225,-1.7131,105.4609],[46.6333,943.0472,239.2549,41.6755,377.8953,17.706,67.8272,-1.7307,103.0787],[46.6667,944.975,237.5276,40.8616,376.9321,17.57,67.4,-1.7418,100.7656],[46.7,946.8454,235.8483,39.9974,375.9751,17.4062,66.9446,-1.7501,98.5143],[46.7333,948.6673,234.2097,39.0862,375.0066,17.2118,66.4649,-1.7586,96.317],[46.7667,950.4495,232.6043,38.1298,374.0161,16.9851,65.9644,-1.7692,94.1657],[46.8,952.2004,231.0251,37.1298,372.9977,16.7251,65.4468,-1.7833,92.0534],[46.8333,953.9277,229.4655,36.0869,371.948,16.4314,64.916,-1.8013,89.9739],[46.8667,955.6379,227.9203,35.0025,370.8648,16.1045,64.3755,-1.8232,87.923],[46.9,957.3362,226.3853,33.8784,369.7466,15.7456,63.8291,-1.8484,85.8985],[46.9333,959.0259,224.8582,32.7177,368.5924,15.3567,63.2805,-1.8759,83.9007],[46.9667,960.7086,223.338,31.525,367.4018,14.9405,62.7334,-1.9046,81.9327],[47.0,962.3842,221.8256,30.3071,366.1755,14.5003,62.1914,-1.9334,79.9996],[47.0333,964.0508,220.3236,29.0727,364.9147,14.0402,61.6584,-1.9608,78.1092],[47.0667,965.705,218.8358,27.8326,363.622,13.5649,61.1379,-1.9857,76.2709],[47.1,967.3423,217.3673,26.5997,362.301,13.0797,60.6337,-2.0071,74.4951],[47.1333,968.957,215.9241,25.3884,360.9561,12.5904,60.1495,-2.0241,72.7929],[47.1667,970.5431,214.5127,24.2141,359.593,12.103,59.689,-2.0358,71.1749],[47.2,972.0943,213.1395,23.0927,358.2178,11.6236,59.2559,-2.0418,69.6503],[47.2333,973.6046,211.8106,22.0398,356.8375,11.1582,58.8538,-2.0418,68.2268],[47.2667,975.0689,210.5316,21.0697,355.4591,10.7125,58.4865,-2.0356,66.9097],[47.3,976.4828,209.3067,20.195,354.0898,10.2915,58.1577,-2.0233,65.7014],[47.3333,977.8434,208.1387,19.4257,352.7364,9.8997,57.8706,-2.0051,64.6019],[47.3667,979.1489,207.0293,18.7681,351.4052,9.5402,57.6284,-1.9817,63.6085],[47.4,980.398,205.9785,18.2243,350.1019,9.2155,57.4334,-1.9535,62.7166],[47.4333,981.5897,204.9855,17.7905,348.8314,8.9268,57.2867,-1.9212,61.9196],[47.4667,982.7222,204.0493,17.4572,347.5976,8.674,57.1874,-1.8856,61.2098],[47.5,983.7928,203.1682,17.209,346.4034,8.4565,57.1331,-1.8474,60.5785],[47.5333,984.7989,202.3406,17.0272,345.2502,8.2725,57.1197,-1.8074,60.0165],[47.5667,985.7395,201.5637,16.8925,344.1379,8.1198,57.1424,-1.7661,59.5143],[47.6,986.6168,200.8336,16.7881,343.0648,7.9958,57.1964,-1.7239,59.0627],[47.6333,987.4369,200.1446,16.7017,342.0275,7.8977,57.2776,-1.6809,58.6529],[47.6667,988.209,199.4896,16.6253,341.0215,7.8229,57.383,-1.6368,58.2773],[47.7,988.9445,198.8612,16.5545,340.041,7.7692,57.5103,-1.5911,57.93],[47.7333,989.6549,198.2525,16.4874,339.0805,7.7349,57.6577,-1.543,57.6066],[47.7667,990.3505,197.6582,16.4236,338.1342,7.7188,57.8237,-1.491,57.3048],[47.8,991.0397,197.0748,16.3631,337.1972,7.7204,58.007,-1.4335,57.0241],[47.8333,991.7292,196.5001,16.3066,336.2656,7.7401,58.2063,-1.3687,56.7649],[47.8667,992.4245,195.9328,16.2546,335.337,7.7788,58.4203,-1.2946,56.7385],[47.9,993.1315,195.3711,16.2076,334.4111,7.838,58.6478,-1.2091,58.1351],[47.9333,993.8572,194.812,16.166,333.4914,7.9199,58.8876,-1.1105,60.9829],[47.9667,994.6115,194.2505,16.1303,332.5856,8.027,59.1383,-0.9975,65.0879],[48.0,995.4073,193.6793,16.1017,331.7081,8.1618,59.3992,-0.8691,70.2525],[48.0333,996.2623,193.0902,16.0839,330.8802,8.3273,59.6699,-0.7253,76.2771],[48.0667,997.1997,192.474,16.0854,330.1311,8.5261,59.9513,-0.5669,82.9613],[48.1,998.2513,191.8224,16.1244,329.4966,8.7606,60.2466,-0.3956,90.1046],[48.1333,999.4596,191.1286,16.2319,329.0174,9.0328,60.5623,-0.214,97.5049],[48.1667,1000.8776,190.3879,16.4538,328.734,9.3441,60.9081,-0.0258,104.9556],[48.2,1002.5646,189.5983,16.8463,328.6817,9.6949,61.2965,0.1649,112.2409],[48.2333,1004.5753,188.76,17.4657,328.8825,10.085,61.7396,0.3533,119.1329],[48.2667,1006.9472,187.8754,18.3553,329.3389,10.5128,62.2469,0.5341,125.3937],[48.3,1009.6897,186.9489,19.5337,330.0303,10.9758,62.8223,0.7023,130.7853],[48.3333,1012.7802,185.9867,20.9912,330.9143,11.47,63.4639,0.8528,135.0863],[48.3667,1016.1697,184.996,22.6929,331.9363,11.9903,64.1645,0.981,138.1122],[48.4,1019.7937,183.9833,24.5877,333.0412,12.5306,64.913,1.0828,139.7327],[48.4333,1023.585,182.9536,26.6189,334.1856,13.0835,65.6963,1.1548,140.0],[48.4667,1027.4841,181.9088,28.7323,335.3437,13.6408,66.5004,1.1946,140.0],[48.5,1031.4449,180.8473,30.8809,336.5058,14.1936,67.3106,1.2004,140.0],[48.5333,1035.4344,179.764,33.0251,337.6707,14.733,68.1123,1.1716,140.0],[48.5667,1039.4283,178.6519,35.1303,338.8351,15.2501,68.8907,1.1084,140.0],[48.6,1043.404,177.5032,37.1626,339.9844,15.7365,69.6312,1.0121,139.9979],[48.6333,1047.334,176.3113,39.085,341.0862,16.1847,70.3192,0.885,139.9729],[48.6667,1051.1818,175.0719,40.8557,342.0901,16.5885,70.9407,0.7303,139.9041],[48.7,1054.9031,173.784,42.4302,342.935,16.9434,71.4827,0.552,139.7784],[48.7333,1058.4515,172.4492,43.7659,343.5607,17.2463,71.9347,0.3549,139.5824],[48.7667,1061.7886,171.0714,44.8312,343.9207,17.4959,72.29,0.1442,139.2964],[48.8,1064.8945,169.6549,45.6124,343.9905,17.6927,72.5476,-0.0743,138.8953],[48.8333,1067.773,168.2032,46.118,343.7706,17.8386,72.7129,-0.2953,138.3545],[48.8667,1070.4509,166.7182,46.3767,343.2833,17.9366,72.7968,-0.5133,137.6589],[48.9,1072.9686,165.1997,46.4293,342.567,17.9908,72.8133,-0.7237,136.811],[48.9333,1075.3696,163.6455,46.3185,341.669,18.0056,72.7769,-0.9224,135.8341],[48.9667,1077.69,162.052,46.081,340.6382,17.9859,72.6998,-1.1064,134.7702],[49.0,1079.955,160.4148,45.7437,339.5189,17.9365,72.5911,-1.2738,133.6779],[49.0333,1082.1789,158.7293,45.3248,338.3462,17.8618,72.4568,-1.4235,132.6296],[49.0667,1084.3678,156.9912,44.8364,337.1435,17.7661,72.3011,-1.5555,131.7073],[49.1,1086.5223,155.1972,44.2876,335.9229,17.6532,72.127,-1.6706,130.827],[49.1333,1088.6404,153.3451,43.6865,334.6884,17.5262,71.937,-1.7703,129.9228],[49.1667,1090.7181,151.4339,43.0412,333.4393,17.3881,71.7332,-1.8566,128.9955],[49.2,1092.751,149.4637,42.3602,332.1736,17.2415,71.5178,-1.9318,128.0465],[49.2333,1094.7341,147.4357,41.6524,330.8897,17.0889,71.2931,-1.9982,127.0776],[49.2667,1096.6627,145.3518,40.9267,329.5872,16.9325,71.0612,-2.0584,126.091],[49.3,1098.5331,143.2142,40.1922,328.2663,16.7749,70.8242,-2.1148,125.0892],[49.3333,1100.3423,141.0248,39.4573,326.9273,16.6185,70.5843,-2.1698,124.0747],[49.3667,1102.0888,138.7851,38.7299,325.5704,16.4662,70.3436,-2.2255,123.0494],[49.4,1103.7725,136.4952,38.017,324.1951,16.3212,70.1043,-2.284,122.015],[49.4333,1105.3946,134.1537,37.3246,322.8001,16.1873,69.8686,-2.347,120.9726],[49.4667,1106.9579,131.7573,36.6581,321.3834,16.0687,69.6386,-2.4161,119.9227],[49.5,1108.4659,129.3005,36.0218,319.942,15.9704,69.4165,-2.4927,118.8651],[49.5333,1109.9231,126.776,35.4198,318.4717,15.8979,69.2044,-2.5776,117.7992],[49.5667,1111.3341,124.1744,34.856,316.9672,15.8574,69.0045,-2.6712,116.7243],[49.6,1112.7033,121.4848,34.3345,315.4214,15.8559,68.8191,-2.7734,115.6398],[49.6333,1114.0351,118.6949,33.8606,313.825,15.9003,68.6506,-2.8831,114.5454],[49.6667,1115.3328,115.7896,33.4422,312.1653,15.9979,68.5025,-2.9986,113.4411],[49.7,1116.5993,112.7481,33.0932,310.425,16.1552,68.3797,-3.1174,112.3261],[49.7333,1117.8375,109.5373,32.8382,308.582,16.378,68.2913,-3.2358,111.1979],[49.7667,1119.0512,106.1032,32.7196,306.6095,16.6701,68.2525,-3.3496,110.0514],[49.8,1120.2454,102.3645,32.8024,304.4788,17.0336,68.2867,-3.4539,108.8812],[49.8333,1121.4265,98.2153,33.1728,302.1644,17.4673,68.4249,-3.5433,107.6905],[49.8667,1122.5999,93.544,33.9245,299.6507,17.9673,68.7013,-3.6127,106.5895],[49.9,1123.7683,88.264,35.1369,296.9396,18.5265,69.1454,-3.6572,106.1417],[49.9333,1124.9281,82.3453,36.8512,294.0567,19.1349,69.7738,-3.6725,106.509],[49.9667,1126.0696,75.8291,39.0573,291.0527,19.78,70.5847,-3.6558,107.7575],[50.0,1127.1787,68.8183,41.6963,288.0008,20.4477,71.5575,-3.6055,109.8962],[50.0333,1128.2396,61.4506,44.6764,284.989,21.1231,72.6565,-3.5215,112.8411],[50.0667,1129.2378,53.8688,47.8922,282.1092,21.7918,73.8356,-3.4057,116.41],[50.1,1130.1605,46.2041,51.2379,279.4452,22.4405,75.0436,-3.2609,120.347],[50.1333,1130.9942,38.5761,54.612,277.0626,23.0581,76.2271,-3.0914,124.3639],[50.1667,1131.722,31.1023,57.9157,275.0006,23.6361,77.3332,-2.9022,128.1828],[50.2,1132.3178,23.9045,61.0531,273.2679,24.1689,78.3123,-2.6985,131.5732],[50.2333,1132.7429,17.1007,63.9385,271.8426,24.6539,79.121,-2.4852,134.3816],[50.2667,1132.9426,10.7854,66.5097,270.6756,25.0909,79.7265,-2.2666,136.546],[50.3,1132.8476,5.005,68.7425,269.6993,25.4819,80.1103,-2.0461,138.091],[50.3333,1132.3814,-0.2532,70.6549,268.8388,25.8303,80.2696,-1.8259,139.1024],[50.3667,1131.4719,-5.0522,72.2991,268.0265,26.1403,80.2157,-1.6071,139.691],[50.4,1130.0665,-9.4801,73.7419,267.2145,26.4167,79.9702,-1.3901,139.9598],[50.4333,1128.1425,-13.6215,75.0449,266.3831,26.664,79.5596,-1.1743,140.0],[50.4667,1125.7099,-17.5393,76.2523,265.5419,26.8865,79.0108,-0.9594,140.0],[50.5,1122.807,-21.2701,77.3884,264.7264,27.0885,78.3498,-0.745,140.0],[50.5333,1119.4914,-24.8311,78.4622,263.9906,27.2735,77.6003,-0.5316,140.0],[50.5667,1115.8291,-28.2302,79.4742,263.3991,27.4453,76.7851,-0.3206,140.0],[50.6,1111.8862,-31.4735,80.4216,263.0173,27.6078,75.9259,-0.1143,140.5015],[50.6333,1107.7234,-34.5703,81.3014,262.9004,27.7647,75.0443,0.0839,143.2522],[50.6667,1103.3941,-37.5332,82.111,263.0819,27.9204,74.1615,0.2696,147.7884],[50.7,1098.9463,-40.3766,82.8483,263.5675,28.0794,73.299,0.4383,153.4643],[50.7333,1094.4262,-43.114,83.5105,264.3337,28.2461,72.4778,0.5852,159.705],[50.7667,1089.8814,-45.7558,84.0935,265.3329,28.4251,71.7185,0.7062,166.0145],[50.8,1085.3623,-48.3082,84.5924,266.5004,28.6206,71.0406,0.7982,171.9817],[50.8333,1080.9191,-50.773,85.0005,267.7615,28.8362,70.461,0.8593,177.2816],[50.8667,1076.5951,-53.1482,85.311,269.0379,29.0745,69.9918,0.8894,181.6702],[50.9,1072.4173,-55.4302,85.5167,270.253,29.3375,69.6383,0.89,184.9718],[50.9333,1068.3904,-57.6145,85.6113,271.3378,29.626,69.3972,0.8645,187.0617],[50.9667,1064.4963,-59.6976,85.5902,272.2361,29.9396,69.2572,0.8174,187.8522],[51.0,1060.7014,-61.6781,85.451,272.8954,30.2774,69.2014,0.7545,187.2898],[51.0333,1056.9684,-63.5566,85.1946,273.3022,30.6373,69.2114,0.6821,185.3623],[51.0667,1053.2661,-65.3369,84.8249,273.4853,31.0171,69.2712,0.6068,182.1369],[51.1,1049.5751,-67.0254,84.3483,273.5011,31.4139,69.3683,0.5349,178.4946],[51.1333,1045.8866,-68.6305,83.7724,273.4147,31.8246,69.4949,0.472,174.836],[51.1667,1042.1992,-70.1626,83.1059,273.2841,32.2464,69.6459,0.4229,171.1602],[51.2,1038.5146,-71.6331,82.357,273.1519,32.6762,69.8183,0.3912,167.4691],[51.2333,1034.8352,-73.0546,81.5336,273.0447,33.111,70.01,0.3793,163.7653],[51.2667,1031.1632,-74.4397,80.6427,272.9781,33.5481,70.2193,0.3887,160.0512],[51.3,1027.5005,-75.8012,79.691,272.9613,33.9845,70.4444,0.4197,156.3294],[51.3333,1023.8503,-77.1519,78.6853,273.0018,34.4171,70.6839,0.4719,152.6037],[51.3667,1020.218,-78.5038,77.6324,273.1067,34.8427,70.9361,0.5443,148.8804],[51.4,1016.6119,-79.8685,76.5403,273.2844,35.2574,71.1994,0.6355,145.1694],[51.4333,1013.0442,-81.2562,75.4183,273.5448,35.6569,71.4723,0.7437,141.4848],[51.4667,1009.5308,-82.6764,74.2766,273.8985,36.0363,71.7531,0.8673,137.845],[51.5,1006.0901,-84.1373,73.1271,274.3573,36.3899,72.0405,1.0045,134.2717],[51.5333,1002.7416,-85.6464,71.9821,274.9328,36.7114,72.3331,1.154,130.7883],[51.5667,999.5034,-87.2108,70.8536,275.6345,36.9938,72.6301,1.3143,127.4654],[51.6,996.3888,-88.8379,69.7524,276.4678,37.2295,72.9316,1.4844,124.4732],[51.6333,993.4027,-90.5356,68.6861,277.4297,37.411,73.2395,1.6635,121.9077],[51.6667,990.5396,-92.3122,67.6583,278.5062,37.5307,73.5581,1.851,119.83],[51.7,987.7835,-94.1759,66.6678,279.6702,37.5815,73.8936,2.0464,118.2715],[51.7333,985.1117,-96.1323,65.7098,280.8913,37.5571,74.254,2.2492,117.2404],[51.7667,982.5022,-98.1828,64.7767,282.2309,37.4529,74.6461,2.4589,116.7307],[51.8,979.9399,-100.3244,63.8612,283.7164,37.2657,75.0738,2.6751,116.7287],[51.8333,977.4209,-102.55,62.9565,285.3558,36.995,75.5363,2.897,117.2149],[51.8667,974.9526,-104.8512,62.0575,287.1562,36.6423,76.0277,3.1236,118.1618],[51.9,972.5505,-107.2209,61.16,289.1234,36.2122,76.538,3.3538,119.5309],[51.9333,970.236,-109.6538,60.2604,291.262,35.7116,77.0544,3.5861,121.2702],[51.9667,968.036,-112.1444,59.3556,293.5751,35.15,77.5625,3.8189,123.3144],[52.0,965.9839,-114.684,58.4448,296.0641,34.5389,78.047,4.05,125.5849],[52.0333,964.119,-117.2572,57.5296,298.7287,33.891,78.4926,4.2775,127.9915],[52.0667,962.4833,-119.8422,56.6148,301.5666,33.2202,78.8841,4.4991,130.4331],[52.1,961.1138,-122.4142,55.7078,304.5738,32.5402,79.207,4.7122,132.8013],[52.1333,960.0318,-124.9521,54.8168,307.744,31.8637,79.448,4.9146,134.9858],[52.1667,959.2353,-127.4446,53.9496,311.0691,31.2025,79.5961,5.1038,136.8806],[52.2,958.6959,-129.8927,53.1118,314.5388,30.5661,79.6436,5.2775,138.3907],[52.2333,958.3649,-132.3073,52.3066,318.1409,29.9617,79.5871,5.4334,139.4362],[52.2667,958.1849,-134.7021,51.5351,321.8615,29.3941,79.4274,5.5694,139.9528],[52.3,958.1024,-137.0873,50.7963,325.6848,28.8656,79.1698,5.6838,140.0],[52.3333,958.0764,-139.4659,50.0881,329.5934,28.3763,78.8227,5.7747,140.0],[52.3667,958.08,-141.8351,49.4068,333.5687,27.9243,78.397,5.8408,140.0],[52.4,958.0988,-144.1901,48.747,337.5908,27.5065,77.9048,5.881,140.0],[52.4333,958.126,-146.5268,48.1021,341.6389,27.1187,77.359,5.8944,140.0],[52.4667,958.1589,-148.8438,47.4639,345.6918,26.756,76.7726,5.8805,140.0],[52.5,958.1971,-151.141,46.8236,349.7278,26.4135,76.1591,5.8391,140.0],[52.5333,958.2406,-153.4165,46.1718,353.7251,26.0864,75.5315,5.7703,139.9341],[52.5667,958.2899,-155.6634,45.5001,357.6623,25.77,74.9033,5.6746,139.1775],[52.6,958.3455,-157.8667,44.8009,361.5185,25.4601,74.2877,5.5526,137.5625],[52.6333,958.4079,-160.0018,44.0689,365.2738,25.1528,73.6979,5.4055,135.1189],[52.6667,958.4777,-162.0357,43.3011,368.9092,24.8448,73.1471,5.2345,131.9306],[52.7,958.5566,-163.9308,42.4962,372.4071,24.5329,72.6477,5.0412,128.1369],[52.7333,958.649,-165.6505,41.6543,375.7515,24.2143,72.2111,4.8274,123.9273],[52.7667,958.7651,-167.1662,40.7745,378.9281,23.8867,71.8464,4.595,119.5313],[52.8,958.9239,-168.4643,39.8529,381.9244,23.548,71.5586,4.3463,115.2011],[52.8333,959.1564,-169.5496,38.8815,384.73,23.1964,71.3475,4.0835,111.194],[52.8667,959.5038,-170.4453,37.8483,387.3363,22.8307,71.2068,3.8089,107.7643],[52.9,960.0124,-171.187,36.7402,389.7369,22.4499,71.1254,3.5251,105.1732],[52.9333,960.7228,-171.8141,35.5477,391.9273,22.0538,71.0898,3.2344,103.5945],[52.9667,961.6603,-172.361,34.2694,393.9049,21.6422,71.0869,2.9392,102.1074],[53.0,962.829,-172.8517,32.9142,395.6689,21.2159,71.1061,2.6418,100.4465],[53.0333,964.2115,-173.2999,31.4999,397.2203,20.7757,71.1402,2.3444,98.6266],[53.0667,965.7756,-173.711,30.0497,398.5518,20.3228,71.185,2.0489,96.6803],[53.1,967.4825,-174.0862,28.5867,399.6134,19.8586,71.2379,1.757,94.6472],[53.1333,969.2947,-174.4256,27.1303,400.4296,19.3849,71.2978,1.4704,92.5655],[53.1667,971.1807,-174.7291,25.6943,401.1328,18.9031,71.3638,1.1902,90.4661],[53.2,973.1159,-174.9974,24.2877,401.7135,18.415,71.4354,0.9176,88.3725],[53.2333,975.0806,-175.2305,22.9169,402.1403,17.9218,71.5121,0.6534,86.3038],[53.2667,977.0573,-175.4274,21.588,402.3965,17.4249,71.5938,0.3985,84.2776],[53.3,979.0283,-175.585,20.3084,402.4774,16.9252,71.6811,0.1533,82.3128],[53.3333,980.9769,-175.6973,19.086,402.3871,16.4236,71.7754,-0.0817,80.4293],[53.3667,982.8906,-175.7549,17.9272,402.1343,15.9205,71.8798,-0.3061,78.6454],[53.4,984.7642,-175.7454,16.8348,401.7303,15.4162,71.9987,-0.5197,76.9745],[53.4333,986.6014,-175.655,15.8058,401.1868,14.9109,72.1377,-0.7225,75.4236],[53.4667,988.4132,-175.4715,14.8332,400.5152,14.4047,72.3021,-0.9146,73.9938],[53.5,990.2126,-175.1867,13.9079,399.7264,13.8975,72.4961,-1.0963,72.6828],[53.5333,992.0102,-174.7987,13.0214,398.8319,13.3895,72.7213,-1.2681,71.4877],[53.5667,993.8114,-174.3117,12.1674,397.8431,12.8811,72.9767,-1.4306,70.4065],[53.6,995.617,-173.735,11.3423,396.7717,12.3728,73.2591,-1.5848,69.4376],[53.6333,997.4245,-173.0802,10.5438,395.6284,11.8657,73.5639,-1.7317,68.5797],[53.6667,999.2313,-172.3601,9.7704,394.422,11.3614,73.8854,-1.8725,67.8301],[53.7,1001.0351,-171.5872,9.0203,393.1586,10.8622,74.2176,-2.0083,67.185],[53.7333,1002.8345,-170.7733,8.2919,391.8412,10.3713,74.5543,-2.1404,66.6391],[53.7667,1004.6281,-169.9302,7.5836,390.4698,9.8927,74.8893,-2.2697,66.1864],[53.8,1006.4128,-169.0704,6.8946,389.0422,9.4317,75.2163,-2.3972,65.8197],[53.8333,1008.1831,-168.2076,6.225,387.5525,8.9946,75.5291,-2.5235,65.5309],[53.8667,1009.93,-167.3576,5.5764,385.9716,8.5889,75.8214,-2.6491,65.3102],[53.9,1011.6417,-166.5374,4.9514,384.2944,8.2236,76.0872,-2.7742,65.1459],[53.9333,1013.3053,-165.7643,4.3532,382.5225,7.9083,76.3204,-2.8987,65.0243],[53.9667,1014.9088,-165.0538,3.7849,380.6578,7.6537,76.5157,-3.0223,64.9308],[54.0,1016.4446,-164.4171,3.2493,378.7021,7.4708,76.6686,-3.1444,65.3459],[54.0333,1017.9111,-163.8585,2.7476,376.6574,7.3703,76.7758,-3.2644,68.1047],[54.0667,1019.3133,-163.3752,2.2801,374.5259,7.362,76.8361,-3.3815,72.9889],[54.1,1020.6609,-162.9576,1.8458,372.3104,7.4542,76.85,-3.4949,79.5535],[54.1333,1021.9646,-162.5927,1.4432,370.0141,7.6524,76.82,-3.6036,87.355],[54.1667,1023.2333,-162.267,1.07,367.6407,7.9593,76.7496,-3.7069,95.9484],[54.2,1024.4722,-161.9691,0.7238,365.1944,8.3735,76.6428,-3.8039,104.8834],[54.2333,1025.684,-161.6912,0.4014,362.6803,8.89,76.5037,-3.8939,113.7042],[54.2667,1026.8705,-161.4282,0.099,360.1038,9.4992,76.3365,-3.9763,121.9513],[54.3,1028.0345,-161.1766,-0.188,357.4712,10.188,76.1448,-4.0504,129.1637],[54.3333,1029.1798,-160.9342,-0.4645,354.7891,10.9396,75.9323,-4.1158,134.881],[54.3667,1030.3097,-160.6992,-0.7355,352.0646,11.7345,75.7027,-4.1722,138.6449],[54.4,1031.4251,-160.471,-1.0058,349.3052,12.5513,75.4595,-4.2193,140.0],[54.4333,1032.5218,-160.2498,-1.2794,346.5185,13.3675,75.2063,-4.2571,140.0],[54.4667,1033.5886,-160.0376,-1.5593,343.7123,14.1606,74.9465,-4.2854,140.0],[54.5,1034.6072,-159.8375,-1.8472,340.8941,14.9085,74.6838,-4.3046,140.0],[54.5333,1035.5536,-159.6545,-2.1438,338.0713,15.5907,74.4217,-4.3147,140.0],[54.5667,1036.4004,-159.495,-2.4489,335.2509,16.1887,74.1636,-4.316,140.0],[54.6,1037.1196,-159.3678,-2.7621,332.4394,16.6866,73.9126,-4.309,139.5034],[54.6333,1037.6843,-159.2862,-3.0839,329.6427,17.0714,73.6716,-4.2941,136.6513],[54.6667,1038.0692,-159.2705,-3.4165,326.8662,17.3337,73.4428,-4.2717,131.6201],[54.7,1038.2496,-159.3494,-3.7641,324.1143,17.4675,73.2274,-4.2424,124.7836],[54.7333,1038.2015,-159.5587,-4.1324,321.3911,17.4707,73.0254,-4.2067,116.4801],[54.7667,1037.9029,-159.9363,-4.527,318.6997,17.3454,72.8359,-4.1652,107.0149],[54.8,1037.3384,-160.5132,-4.9507,316.0428,17.0971,72.6574,-4.1184,96.6717],[54.8333,1036.5043,-161.3047,-5.4018,313.4226,16.7355,72.4877,-4.067,85.7316],[54.8667,1035.4131,-162.3055,-5.8734,310.8409,16.2733,72.3248,-4.0113,74.4993],[54.9,1034.0928,-163.4899,-6.3546,308.2991,15.7264,72.1668,-3.9521,63.3289],[54.9333,1032.5832,-164.8185,-6.8326,305.7989,15.1128,72.012,-3.8898,52.6403],[54.9667,1030.9284,-166.2464,-7.2953,303.3418,14.4522,71.8588,-3.8251,42.923],[55.0,1029.1682,-167.7322,-7.7332,300.9296,13.7646,71.7056,-3.7582,34.7279],[55.0333,1027.3323,-169.2438,-8.1399,298.5645,13.07,71.5511,-3.6897,28.6533],[55.0667,1025.4368,-170.7609,-8.5122,296.2491,12.3867,71.3937,-3.6196,25.2659],[55.1,1023.4849,-172.2736,-8.8486,293.9869,11.731,71.2318,-3.5479,22.8543],[55.1333,1021.4705,-173.7787,-9.1476,291.7818,11.1157,71.064,-3.474,20.4169],[55.1667,1019.3825,-175.2759,-9.4056,289.6383,10.5501,70.8881,-3.3972,17.9516],[55.2,1017.2082,-176.7651,-9.6147,287.5616,10.0397,70.7017,-3.3161,15.4609],[55.2333,1014.9332,-178.2469,-9.7608,285.5562,9.586,70.5011,-3.2288,12.9596],[55.2667,1012.5387,-179.7253,-9.8226,283.6096,9.1874,70.2814,-3.1334,10.4911],[55.3,1009.9992,-181.2098,-9.772,281.6904,8.8396,70.037,-3.0274,8.1798],[55.3333,1007.2828,-182.7136,-9.5782,279.7518,8.5369,69.7622,-2.9084,6.3899],[55.3667,1004.358,-184.2483,-9.2138,277.7511,8.2734,69.4534,-2.7745,6.2788],[55.4,1001.204,-185.8148,-8.6621,275.6797,8.0436,69.1107,-2.6239,10.2913],[55.4333,997.8183,-187.3974,-7.9217,273.5799,7.8434,68.739,-2.4562,17.7433],[55.4667,994.2177,-188.9638,-7.0068,271.5363,7.6706,68.3479,-2.2717,27.4647],[55.5,990.4295,-190.4708,-5.9426,269.6473,7.525,67.9508,-2.0721,38.6356],[55.5333,986.4777,-191.8729,-4.7574,267.9956,7.4082,67.5636,-1.8604,50.6418],[55.5667,982.3711,-193.1294,-3.4755,266.6349,7.3231,67.2041,-1.6407,62.9894],[55.6,978.096,-194.2085,-2.1108,265.591,7.2736,66.8909,-1.4179,75.2711],[55.6333,973.617,-195.0895,-0.6626,264.8679,7.2638,66.6437,-1.1976,87.1455],[55.6667,968.8805,-195.7645,0.8857,264.4528,7.2974,66.4827,-0.9856,98.3184],[55.7,963.8223,-196.24,2.566,264.3165,7.3775,66.4275,-0.7873,108.5293],[55.7333,958.377,-196.5366,4.4199,264.4123,7.5062,66.4952,-0.6072,117.5448],[55.7667,952.4906,-196.6854,6.4887,264.6778,7.6841,66.6981,-0.4491,125.1626],[55.8,946.1339,-196.7212,8.8008,265.0399,7.9108,67.0417,-0.3151,131.2275],[55.8333,939.3118,-196.6757,11.3623,265.4247,8.1842,67.5236,-0.2063,135.6573],[55.8667,932.0649,-196.5735,14.1543,265.7686,8.5011,68.1343,-0.1222,138.4705],[55.9,924.4609,-196.4305,17.1367,266.0297,8.8572,68.8589,-0.061,139.8048],[55.9333,916.5809,-196.2566,20.2575,266.1925,9.2471,69.6788,-0.0202,140.0],[55.9667,908.5047,-196.0569,23.4614,266.2693,9.6648,70.5737,0.0035,140.0],[56.0,900.2994,-195.8346,26.6962,266.2848,10.1039,71.5226,0.0139,140.0],[56.0333,892.016,-195.5911,29.9159,266.2615,10.5577,72.5039,0.0147,140.0],[56.0667,883.6917,-195.3271,33.0792,266.2155,11.0198,73.4961,0.0097,140.0],[56.1,875.3577,-195.0429,36.1467,266.1556,11.4843,74.4774,0.0021,140.5432],[56.1333,867.0493,-194.7386,39.0764,266.085,11.946,75.4262,-0.0051,143.4107],[56.1667,858.8133,-194.4144,41.8212,266.0046,12.4003,76.3211,-0.0094,147.8928],[56.2,850.712,-194.0706,44.3282,265.9149,12.8438,77.1407,-0.009,153.1555],[56.2333,842.8193,-193.7074,46.5421,265.8177,13.2737,77.8642,-0.0023,158.518],[56.2667,835.2102,-193.3234,48.4112,265.7167,13.688,78.4723,0.0117,163.4532],[56.3,827.9457,-192.9144,49.8959,265.6176,14.0856,78.9477,0.0339,167.578],[56.3333,821.0581,-192.4721,50.9776,265.5277,14.4655,79.2775,0.0645,170.632],[56.3667,814.5435,-191.9833,51.6626,265.456,14.8273,79.4539,0.1039,172.451],[56.4,808.3655,-191.4324,51.9819,265.4121,15.1705,79.4751,0.152,172.944],[56.4333,802.4685,-190.804,51.983,265.4062,15.4949,79.3452,0.2085,172.0835],[56.4667,796.7954,-190.0863,51.7203,265.4482,15.8002,79.073,0.2732,169.9086],[56.5,791.3006,-189.2738,51.2445,265.5469,16.0862,78.67,0.3456,166.5348],[56.5333,785.9539,-188.367,50.5979,265.7087,16.3526,78.1493,0.425,162.1605],[56.5667,780.7377,-187.3703,49.8126,265.9378,16.5992,77.5243,0.5108,157.0771],[56.6,775.6406,-186.29,48.9123,266.2355,16.826,76.8086,0.6023,151.8732],[56.6333,770.6512,-185.1318,47.9141,266.6018,17.0331,76.0155,0.6986,146.7432],[56.6667,765.7563,-183.8999,46.8308,267.0364,17.221,75.1582,0.7989,141.679],[56.7,760.9402,-182.5964,45.6722,267.5395,17.3904,74.2501,0.9024,136.6701],[56.7333,756.1872,-181.2221,44.4461,268.113,17.5421,73.3043,1.0081,131.7058],[56.7667,751.4843,-179.7771,43.1602,268.7596,17.6776,72.3341,1.115,126.7786],[56.8,746.8244,-178.2624,41.8233,269.4828,17.7985,71.3526,1.2223,121.8874],[56.8333,742.2083,-176.6806,40.4462,270.2861,17.9065,70.3731,1.3288,117.0403],[56.8667,737.6467,-175.0377,39.0437,271.1719,18.0038,69.4088,1.4337,112.2568],[56.9,733.1603,-173.3434,37.6343,272.1416,18.0926,68.4729,1.5359,107.5674],[56.9333,728.7786,-171.6117,36.2406,273.1941,18.175,67.5786,1.6345,103.0126],[56.9667,724.5377,-169.8603,34.8881,274.3258,18.2533,66.7391,1.7286,98.6397],[57.0,720.4766,-168.1093,33.6043,275.5305,18.3294,65.9673,1.8173,94.4985],[57.0333,716.6332,-166.3799,32.4157,276.7997,18.4051,65.2757,1.8999,90.6355],[57.0667,713.0392,-164.6916,31.3456,278.1232,18.4815,64.6756,1.9756,87.0888],[57.1,709.7165,-163.0601,30.411,279.4905,18.5596,64.1755,2.0439,83.8832],[57.1333,706.6742,-161.4941,29.6199,280.8919,18.6396,63.7798,2.104,81.027],[57.1667,703.9073,-159.9948,28.9691,282.3192,18.721,63.4866,2.1555,78.5116],[57.2,701.3981,-158.5555,28.4445,283.7722,18.8031,63.2869,2.198,76.3141],[57.2333,699.1207,-157.164,28.0236,285.2643,18.8845,63.1657,2.2308,74.4022],[57.2667,697.0456,-155.8061,27.6802,286.7869,18.9635,63.1048,2.2536,72.7405],[57.3,695.1448,-154.4686,27.3896,288.331,19.0381,63.0866,2.266,71.2963],[57.3333,693.3942,-153.1419,27.1323,289.8886,19.1062,63.0968,2.2676,70.0422],[57.3667,691.7744,-151.8198,26.8951,291.4516,19.1661,63.1257,2.2579,68.9568],[57.4,690.2698,-150.4989,26.6705,293.0113,19.216,63.1675,2.2368,68.0233],[57.4333,688.8669,-149.1772,26.4547,294.5585,19.2547,63.2193,2.2041,67.228],[57.4667,687.5535,-147.853,26.2456,296.0838,19.2815,63.2799,2.1596,66.5592],[57.5,686.3181,-146.5247,26.0425,297.5774,19.2964,63.3488,2.1034,66.0061],[57.5333,685.1495,-145.1903,25.8447,299.0297,19.3001,63.4258,2.0357,65.559],[57.5667,684.0373,-143.8479,25.6518,300.4311,19.294,63.5107,1.9568,65.209],[57.6,682.9715,-142.4963,25.4636,301.7723,19.28,63.6034,1.867,64.9478],[57.6333,681.9429,-141.1346,25.2799,303.0439,19.2609,63.7039,1.7668,64.7679],[57.6667,680.9428,-139.7633,25.1009,304.2373,19.2398,63.8121,1.6568,64.6619],[57.7,679.9631,-138.3837,24.9267,305.3439,19.2204,63.9278,1.5375,64.6225],[57.7333,678.996,-136.9986,24.7576,306.3561,19.2063,64.0509,1.4093,64.7231],[57.7667,678.0342,-135.6119,24.5943,307.2676,19.2014,64.1815,1.2726,65.6722],[57.8,677.0706,-134.2285,24.4373,308.074,19.2092,64.3193,1.1277,67.5478],[57.8333,676.0983,-132.8541,24.2872,308.7747,19.2329,64.4643,0.9748,70.2378],[57.8667,675.1108,-131.4947,24.1446,309.3743,19.2751,64.6164,0.8139,73.6291],[57.9,674.1016,-130.1564,24.01,309.8839,19.3375,64.7755,0.6449,77.6098],[57.9333,673.0644,-128.845,23.8839,310.3233,19.4211,64.9415,0.4679,82.0696],[57.9667,671.9932,-127.5654,23.7666,310.7085,19.5257,65.1144,0.2827,86.9015],[58.0,670.8816,-126.3215,23.6583,310.9792,19.6501,65.294,0.0893,92.0018],[58.0333,669.7229,-125.1159,23.5591,311.1157,19.7922,65.4802,-0.1122,97.2702],[58.0667,668.5096,-123.95,23.4688,311.1102,19.9487,65.6729,-0.3215,102.6099],[58.1,667.2336,-122.8241,23.3873,310.9553,20.1156,65.8721,-0.5381,107.9268],[58.1333,665.8856,-121.7374,23.3144,310.6446,20.2883,66.0777,-0.7611,113.1291],[58.1667,664.455,-120.6887,23.2503,310.1724,20.4615,66.2897,-0.9897,118.1266],[58.2,662.9294,-119.6766,23.1957,309.534,20.6298,66.5082,-1.2225,122.8298],[58.2333,661.2935,-118.7003,23.1535,308.726,20.7879,66.734,-1.4582,127.1496],[58.2667,659.5254,-117.7593,23.1315,307.746,20.9304,66.9692,-1.695,130.9963],[58.3,657.5912,-116.8541,23.147,306.5931,21.0527,67.2185,-1.9313,134.2796],[58.3333,655.4369,-115.9857,23.2333,305.2678,21.1505,67.491,-2.1652,136.9077],[58.3667,652.9825,-115.1556,23.4443,303.772,21.2204,67.8011,-2.3949,138.7875],[58.4,650.1236,-114.3654,23.8533,302.1091,21.26,68.1685,-2.6184,139.8237],[58.4333,646.7449,-113.616,24.5436,300.2842,21.2673,68.6151,-2.8338,140.0],[58.4667,642.7458,-112.9079,25.5903,298.3037,21.2414,69.1606,-3.0393,140.0],[58.5,638.0674,-112.2407,27.0411,296.1757,21.1823,69.8178,-3.2333,140.0],[58.5333,632.7106,-111.6134,28.9036,293.9094,21.0902,70.5897,-3.414,140.0],[58.5667,626.7366,-111.0243,31.1441,291.5158,20.9661,71.4696,-3.5801,140.0],[58.6,620.2515,-110.4702,33.6967,289.0065,20.8113,72.443,-3.7302,140.0],[58.6333,613.3813,-109.9468,36.4788,286.3946,20.6272,73.4904,-3.8632,140.0],[58.6667,606.2476,-109.4478,39.4056,283.6939,20.4156,74.5895,-3.9781,140.0],[58.7,598.9507,-108.9653,42.4004,280.9189,20.178,75.7169,-4.0744,140.0],[58.7333,591.5637,-108.49,45.398,278.0847,19.9159,76.8486,-4.1515,140.0],[58.7667,584.1365,-108.0117,48.3434,275.2065,19.6305,77.9607,-4.2091,140.0],[58.8,576.708,-107.5197,51.1861,272.2998,19.3232,79.029,-4.2474,140.0],[58.8333,569.3188,-107.0036,53.8738,269.3798,18.9947,80.0295,-4.2664,140.0],[58.8667,562.0218,-106.4533,56.3481,266.4616,18.6459,80.9384,-4.2668,140.0],[58.9,554.8842,-105.8597,58.5444,263.5596,18.2776,81.7321,-4.2492,140.0],[58.9333,547.9798,-105.2134,60.3958,260.6876,17.8903,82.3883,-4.2147,140.0],[58.9667,541.3735,-104.5047,61.842,257.8584,17.4848,82.8865,-4.1643,140.0],[59.0,535.1042,-103.723,62.8385,255.0839,17.062,83.2101,-4.0995,140.0],[59.0333,529.1738,-102.857,63.3646,252.375,16.6229,83.3474,-4.0218,140.0],[59.0667,523.5498,-101.8964,63.4257,249.7412,16.1689,83.2937,-3.9327,140.0],[59.1,518.179,-100.8342,63.0505,247.1907,15.7015,83.0517,-3.8341,140.1804],[59.1333,513.0062,-99.6681,62.2833,244.7304,15.2223,82.6309,-3.7274,141.0607],[59.1667,507.9881,-98.401,61.1753,242.366,14.7332,82.0465,-3.6145,142.2572],[59.2,503.0969,-97.0397,59.7779,240.1016,14.236,81.3176,-3.4968,143.365],[59.2333,498.3176,-95.5923,58.1379,237.9402,13.7325,80.4656,-3.3756,144.0547],[59.2667,493.6409,-94.0666,56.2965,235.8833,13.2242,79.5131,-3.252,144.0747],[59.3,489.0592,-92.4682,54.2887,233.9314,12.7125,78.4834,-3.1268,143.2517],[59.3333,484.5658,-90.8017,52.1462,232.0836,12.1987,77.3996,-3.0004,141.4914],[59.3667,480.1579,-89.0711,49.9002,230.3229,11.684,76.2853,-2.8732,138.7795],[59.4,475.8399,-87.2827,47.5847,228.5726,11.1697,75.1637,-2.745,135.1855],[59.4333,471.627,-85.4465,45.24,226.8543,10.657,74.0583,-2.6157,130.8668],[59.4667,467.546,-83.5777,42.9133,225.1937,10.1476,72.9922,-2.4851,126.0698],[59.5,463.633,-81.6959,40.6584,223.6062,9.6434,71.9879,-2.3529,121.1234],[59.5333,459.9286,-79.8234,38.5306,222.1002,9.1466,71.0663,-2.2189,116.4226],[59.5667,456.4702,-77.9809,36.5798,220.6804,8.6593,70.2452,-2.0833,112.3879],[59.6,453.2853,-76.1831,34.8421,219.3507,8.184,69.5364,-1.9464,108.8319],[59.6333,450.3854,-74.4348,33.3328,218.1154,7.7227,68.9435,-1.809,105.5444],[59.6667,447.7647,-72.7299,32.0436,216.9798,7.2771,68.46,-1.6722,102.5052],[59.7,445.403,-71.0542,30.9454,215.9499,6.8486,68.0707,-1.5374,99.6779],[59.7333,443.2711,-69.3902,29.9976,215.0313,6.4377,67.7546,-1.4065,97.0191],[59.7667,441.3374,-67.7234,29.1585,214.2285,6.0446,67.4903,-1.2819,94.4888],[59.8,439.5724,-66.0453,28.3935,213.5437,5.6686,67.2597,-1.1659,92.0558],[59.8333,437.95,-64.3534,27.6785,212.9761,5.3088,67.0504,-1.0613,89.6988],[59.8667,436.4476,-62.6498,26.9991,212.5209,4.964,66.8549,-0.9709,87.4038],[59.9,435.0442,-60.9376,26.3474,212.1687,4.6328,66.6698,-0.8973,85.1603],[59.9333,433.7199,-59.2198,25.7188,211.9048,4.3141,66.4936,-0.8433,82.9588],[59.9667,432.4552,-57.4982,25.1105,211.7087,4.0072,66.3262,-0.8111,80.7902],[60.0,431.2314,-55.7752,24.5208,211.5534,3.7121,66.1675,-0.8028,78.6459],[60.0333,430.0307,-54.0544,23.9488,211.4051,3.4293,66.018,-0.8198,76.5194],[60.0667,428.8368,-52.3428,23.3951,211.229,3.1607,65.8778,-0.8631,74.4081],[60.1,427.6351,-50.6522,22.8617,211.025,2.909,65.7474,-0.9329,72.3144],[60.1333,426.4126,-48.9994,22.3524,210.7817,2.6781,65.6269,-1.0285,70.2462],[60.1667,425.1587,-47.4064,21.872,210.4817,2.4731,65.5168,-1.1485,68.217],[60.2,423.8644,-45.899,21.4265,210.1063,2.3004,65.4173,-1.2905,66.245],[60.2333,422.5226,-44.5049,21.0223,209.6072,2.1673,65.3288,-1.4515,64.3518],[60.2667,421.1274,-43.2516,20.6659,208.9263,2.082,65.2517,-1.6275,62.56],[60.3,419.6731,-42.165,20.3642,208.0348,2.0533,65.1866,-1.814,60.8929],[60.3333,418.1532,-41.2691,20.1256,206.9126,2.0904,65.1343,-2.0061,59.3732],[60.3667,416.559,-40.587,19.963,205.5498,2.2019,65.0963,-2.1987,58.0251],[60.4,414.8797,-40.1434,19.8957,203.9484,2.3961,65.0749,-2.3867,56.8761],[60.4333,413.1025,-39.9657,19.9523,202.1232,2.6796,65.0737,-2.5654,55.96],[60.4667,411.2147,-40.0818,20.1681,200.1018,3.0576,65.0966,-2.7308,55.3173],[60.5,409.2067,-40.5153,20.5806,197.9234,3.5329,65.1481,-2.8794,54.992],[60.5333,407.0754,-41.2773,21.2204,195.6345,4.1059,65.2316,-3.0088,55.0254],[60.5667,404.8264,-42.3595,22.1039,193.284,4.7746,65.3496,-3.1177,55.447],[60.6,402.4749,-43.7316,23.2293,190.9166,5.5344,65.5026,-3.2054,56.2658],[60.6333,400.0427,-45.3444,24.5773,188.5675,6.3786,65.6899,-3.2722,57.4661],[60.6667,397.5545,-47.1362,26.1169,186.2592,7.2987,65.9096,-3.3192,59.0086],[60.7,395.032,-49.0421,27.8118,184.0007,8.2854,66.1593,-3.3478,60.8369],[60.7333,392.4901,-51.0006,29.6276,181.7897,9.3286,66.4363,-3.3597,62.8879],[60.7667,389.9347,-52.9584,31.5357,179.6169,10.4187,66.7377,-3.3566,65.0996],[60.8,387.3628,-54.8703,33.5148,177.4705,11.5466,67.0606,-3.34,67.4172],[60.8333,384.7653,-56.697,35.5499,175.3401,12.7045,67.4022,-3.3113,69.7933],[60.8667,382.13,-58.4009,37.6301,173.2196,13.8859,67.7598,-3.2713,72.1856],[60.9,379.4443,-59.9421,39.746,171.1089,15.0856,68.1316,-3.2204,74.5531],[60.9333,376.696,-61.2762,41.8902,169.0128,16.2998,68.5171,-3.1585,76.8548],[60.9667,373.8702,-62.3548,44.0597,166.9402,17.5256,68.9182,-3.0851,79.0518],[61.0,370.9464,-63.1278,46.2609,164.8944,18.7604,69.3406,-2.9995,81.1139],[61.0333,367.896,-63.5487,48.5128,162.8776,20.0015,69.794,-2.9007,83.028],[61.0667,364.6847,-63.58,50.8455,160.902,21.2458,70.2913,-2.7874,84.8049],[61.1,361.2822,-63.1991,53.2914,158.9809,22.489,70.8454,-2.6586,86.4803],[61.1333,357.6735,-62.401,55.8741,157.1285,23.7255,71.4662,-2.5131,88.1083],[61.1667,353.8677,-61.199,58.5982,155.3593,24.9481,72.1571,-2.3499,89.7481],[61.2,349.8989,-59.6213,61.4461,153.6889,26.1482,72.9146,-2.1682,91.4513],[61.2333,345.8192,-57.7053,64.3834,152.133,27.3154,73.7288,-1.9676,93.2516],[61.2667,341.6875,-55.4899,67.3669,150.7079,28.4387,74.5849,-1.7477,95.1621],[61.3,337.5608,-53.0106,70.3531,149.4298,29.5061,75.4657,-1.5088,97.1774],[61.3333,333.4899,-50.296,73.3015,148.3149,30.5054,76.3525,-1.2512,99.2772],[61.3667,329.5223,-47.3689,76.1739,147.379,31.4249,77.2262,-0.9759,101.5256],[61.4,325.7076,-44.2498,78.93,146.6375,32.2533,78.0673,-0.6838,104.3766],[61.4333,322.1038,-40.9628,81.5231,146.1046,32.9809,78.8567,-0.3765,107.6709],[61.4667,318.779,-37.5383,83.8989,145.7936,33.5991,79.5753,-0.0557,111.1609],[61.5,315.8062,-34.0125,85.9979,145.7163,34.1014,80.2051,0.2764,114.6336],[61.5333,313.2518,-30.4209,87.7635,145.8827,34.4829,80.7298,0.6174,117.929],[61.5667,311.1596,-26.7864,89.1517,146.3009,34.7408,81.1363,0.9648,120.9554],[61.6,309.5365,-23.1092,90.1409,146.9768,34.8744,81.4163,1.3157,123.6926],[61.6333,308.347,-19.3616,90.7361,147.9139,34.8849,81.5673,1.6672,126.1779],[61.6667,307.5198,-15.4947,90.9667,149.1131,34.775,81.5926,2.0162,128.4775],[61.7,306.9654,-11.4543,90.8779,150.5725,34.5495,81.5,2.3595,130.6531],[61.7333,306.5962,-7.199,90.52,152.2877,34.2144,81.3,2.694,132.7343],[61.7667,306.3416,-2.7122,89.9401,154.2512,33.7768,81.0036,3.0166,134.7059],[61.8,306.1539,1.9946,89.1781,156.453,33.2447,80.6211,3.3244,136.5086],[61.8333,306.0049,6.8889,88.2662,158.8804,32.6268,80.1619,3.6145,138.0489],[61.8667,305.8799,11.9271,87.2309,161.5181,31.9318,79.6344,3.8845,139.2136],[61.9,305.7716,17.0645,86.0942,164.3485,31.1686,79.0466,4.1322,139.8832],[61.9333,305.6759,22.2629,84.8743,167.3523,30.3462,78.4062,4.3558,140.0],[61.9667,305.5899,27.4933,83.586,170.5079,29.4733,77.7207,4.5537,140.0],[62.0,305.5111,32.7368,82.2405,173.7929,28.5584,76.9976,4.7252,140.0],[62.0333,305.437,37.9812,80.8467,177.1833,27.6104,76.2445,4.8696,140.0],[62.0667,305.3653,43.217,79.412,180.6548,26.638,75.4689,4.9869,140.0],[62.1,305.2936,48.4317,77.9439,184.1827,25.6506,74.6783,5.0775,139.95],[62.1333,305.2196,53.6049,76.452,187.7423,24.6575,73.8803,5.142,139.5229],[62.1667,305.141,58.7041,74.9488,191.3095,23.6688,73.0824,5.1814,138.4683],[62.2,305.0553,63.683,73.4513,194.8611,22.6943,72.292,5.1965,136.6388],[62.2333,304.9604,68.4827,71.9803,198.3748,21.7442,71.5166,5.1885,133.9781],[62.2667,304.854,73.036,70.5597,201.83,20.8279,70.7636,5.1581,130.5202],[62.3,304.7337,77.2738,69.2143,205.2077,19.9544,70.0399,5.1061,126.3811],[62.3333,304.5967,81.1353,67.9666,208.4908,19.1311,69.3518,5.0327,121.7437],[62.3667,304.439,84.5783,66.8335,211.6645,18.3642,68.7038,4.9383,116.8362],[62.4,304.2547,87.5884,65.8228,214.8187,17.6581,68.0983,4.8228,111.907],[62.4333,304.0358,90.1843,64.9316,218.0683,17.0152,67.5344,4.6863,107.2028],[62.4667,303.7726,92.4141,64.1466,221.3486,16.4362,67.0083,4.5289,102.9558],[62.5,303.4545,94.3457,63.4478,224.5832,15.9198,66.5136,4.351,99.3833],[62.5333,303.0724,96.0513,62.8134,227.6995,15.4632,66.0432,4.1538,96.6976],[62.5667,302.6192,97.5943,62.2237,230.6371,15.0626,65.5905,3.9388,95.0957],[62.6,302.0914,99.0221,61.6644,233.3527,14.713,65.1507,3.7083,93.8897],[62.6333,301.4878,100.3652,61.126,235.8203,14.4089,64.7204,3.4652,92.6699],[62.6667,300.8094,101.6416,60.6036,238.0291,14.1449,64.2979,3.213,91.4254],[62.7,300.0584,102.861,60.0945,239.9799,13.9155,63.8822,2.9558,90.1512],[62.7333,299.2376,104.029,59.5977,241.682,13.7156,63.473,2.6977,88.8455],[62.7667,298.3504,105.1495,59.1125,243.1499,13.5406,63.0699,2.4431,87.5078],[62.8,297.4003,106.2251,58.6389,244.4019,13.3866,62.6728,2.1959,86.1388],[62.8333,296.3913,107.2582,58.1769,245.4581,13.2503,62.2815,1.9599,84.7401],[62.8667,295.3279,108.251,57.7264,246.34,13.1292,61.8959,1.7384,83.3135],[62.9,294.2146,109.2058,57.2878,247.0691,13.0213,61.5158,1.5339,81.8616],[62.9333,293.0561,110.1247,56.861,247.6669,12.9249,61.1411,1.3483,80.3869],[62.9667,291.8572,111.0101,56.4461,248.1542,12.8389,60.7716,1.183,78.8922],[63.0,290.6225,111.8645,56.0431,248.5512,12.7627,60.4072,1.0385,77.3803],[63.0333,289.3565,112.6909,55.6518,248.8773,12.6956,60.0476,0.9149,75.8536],[63.0667,288.0633,113.4922,55.2721,249.1517,12.6374,59.6929,0.8117,74.3145],[63.1,286.7466,114.2714,54.9034,249.3994,12.5877,59.3427,0.7282,72.7649],[63.1333,285.4099,115.032,54.5455,249.6384,12.5464,58.997,0.6633,71.2064],[63.1667,284.0563,115.7772,54.1979,249.872,12.5135,58.6556,0.6158,69.6406],[63.2,282.6888,116.5104,53.8601,250.1035,12.4889,58.3183,0.5845,68.0687],[63.2333,281.3101,117.2351,53.5317,250.3366,12.4726,57.9851,0.5681,66.4921],[63.2667,279.9232,117.9546,53.2121,250.5748,12.4647,57.6556,0.5655,64.9121],[63.3,278.5308,118.6722,52.901,250.8224,12.4652,57.3299,0.5757,63.3302],[63.3333,277.1361,119.3909,52.5981,251.0837,12.4742,57.0077,0.5979,61.7482],[63.3667,275.7425,120.1139,52.303,251.3633,12.4919,56.6889,0.6313,60.1684],[63.4,274.3534,120.8441,52.0156,251.6665,12.5185,56.3733,0.6755,58.5931],[63.4333,272.9727,121.5844,51.7357,251.9987,12.5544,56.0608,0.7301,57.0251],[63.4667,271.6039,122.3377,51.4631,252.3659,12.5999,55.7512,0.7948,55.4673],[63.5,270.2504,123.1068,51.1976,252.7746,12.6555,55.4442,0.8694,53.9222],[63.5333,268.9143,123.8946,50.9388,253.2317,12.7219,55.1394,0.9537,52.3913],[63.5667,267.5956,124.7047,50.6865,253.7445,12.7997,54.8362,1.0475,50.8744],[63.6,266.291,125.5405,50.4398,254.3204,12.8897,54.5335,1.1507,49.3683],[63.6333,264.9938,126.4055,50.1979,254.967,12.993,54.23,1.263,47.8663],[63.6667,263.6943,127.3026,49.9599,255.6915,13.1104,53.9239,1.384,46.3599],[63.7,262.3821,128.2331,49.7247,256.5004,13.2431,53.6137,1.5133,44.8404],[63.7333,261.049,129.1956,49.492,257.3998,13.3921,53.2982,1.6503,43.3022],[63.7667,259.6912,130.186,49.2616,258.3945,13.5585,52.977,1.7941,41.7445],[63.8,258.3099,131.198,49.0341,259.4889,13.7435,52.6507,1.9436,40.172],[63.8333,256.9098,132.2238,48.8102,260.6869,13.9482,52.3203,2.0976,38.5931],[63.8667,255.497,133.2559,48.5908,261.9924,14.1734,51.9876,2.2543,37.0177],[63.9,254.0775,134.2879,48.3765,263.41,14.4201,51.6547,2.4117,35.4547],[63.9333,252.6548,135.3153,48.1675,264.945,14.6889,51.3236,2.5672,33.9106],[63.9667,251.2304,136.3352,47.964,266.6038,14.9805,50.9967,2.7181,32.3896],[64.0,249.8035,137.3462,47.7656,268.3937,15.2953,50.6762,2.8612,30.8939],[64.0333,248.3727,138.3472,47.5723,270.3213,15.6333,50.3644,2.9932,29.4253],[64.0667,246.9374,139.3362,47.384,272.3917,15.9947,50.0635,3.1107,27.9867],[64.1,245.4992,140.309,47.2012,274.6055,16.3793,49.7759,3.2101,26.5838],[64.1333,244.0631,141.2589,47.0249,276.957,16.7868,49.5037,3.2885,25.2257],[64.1667,242.6388,142.1757,46.8566,279.4306,17.2169,49.2492,3.3433,23.9248],[64.2,241.2403,143.0459,46.6985,282.0,17.6692,49.0147,3.3725,22.6961],[64.2333,239.8857,143.854,46.5531,284.627,18.1436,48.8024,3.3752,21.5547],[64.2667,238.5948,144.5835,46.423,287.2633,18.6397,48.6145,3.3515,20.5136],[64.3,237.3873,145.2193,46.3105,289.8548,19.1578,48.4527,3.3023,19.5803],[64.3333,236.2797,145.75,46.2176,292.3471,19.6979,48.3184,3.2298,18.7557],[64.3667,235.2823,146.1698,46.145,294.6928,20.2606,48.212,3.1373,18.0337],[64.4,234.3971,146.4807,46.0927,296.857,20.8466,48.1324,3.0285,17.4022],[64.4333,233.6178,146.6927,46.0593,298.8222,21.4566,48.0767,2.9079,16.8464],[64.4667,232.9309,146.8218,46.0425,300.5883,22.0915,48.0409,2.7802,16.3511],[64.5,232.3195,146.8874,46.0396,302.1707,22.7521,48.0198,2.65,15.9032],[64.5333,231.7666,146.9086,46.0476,303.5955,23.439,48.0087,2.5218,15.4929],[64.5667,231.2586,146.9008,46.064,304.8935,24.1527,48.0034,2.3994,15.1135],[64.6,230.7855,146.8753,46.0869,306.0958,24.893,48.0012,2.2859,14.7605],[64.6333,230.3401,146.8389,46.1148,307.2301,25.6594,48.0004,2.1836,14.4306],[64.6667,229.9174,146.7954,46.1468,308.3197,26.4505,48.0001,2.0939,14.121],[64.7,229.5128,146.7465,46.1822,309.3828,27.2642,48.0,2.0175,13.8288],[64.7333,229.1223,146.6932,46.2209,310.4339,28.0973,48.0,1.9542,13.551],[64.7667,228.7416,146.6358,46.2628,311.4843,28.9454,48.0,1.903,13.2849],[64.8,228.3677,146.5744,46.3077,312.5428,29.8029,48.0,1.8625,13.0284],[64.8333,227.998,146.5091,46.3557,313.6157,30.6624,48.0,1.8308,12.7801],[64.8667,227.6318,146.4404,46.4065,314.7058,31.5151,48.0,1.8056,12.5399],[64.9,227.2697,146.3691,46.4596,315.8103,32.3504,48.0,1.7845,12.3086],[64.9333,226.9139,146.2962,46.5144,316.9324,33.1561,48.0,1.7648,12.088],[64.9667,226.568,146.2235,46.5697,318.0715,33.9183,48.0,1.7439,11.8805],[65.0,226.2363,146.1527,46.6242,319.2229,34.6217,48.0001,1.7192,11.6885],[65.0333,225.9233,146.0864,46.6765,320.3805,35.2499,48.0003,1.6879,11.5147],[65.0667,225.6332,146.0272,46.7251,321.5388,35.7863,48.0011,1.6476,11.361],[65.1,225.3694,145.979,46.7687,322.6945,36.2141,48.0033,1.5959,11.2294],[65.1333,225.1336,145.9475,46.8065,323.8464,36.5177,48.0092,1.5307,11.1226],[65.1667,224.9261,145.9419,46.8379,324.9932,36.683,48.0227,1.4501,11.0448],[65.2,224.7453,145.9764,46.863,326.1297,36.699,48.0501,1.3529,11.0034],[65.2333,224.5884,146.0702,46.8825,327.2427,36.5579,48.1001,1.2379,11.0092],[65.2667,224.452,146.2461,46.8973,328.3087,36.2561,48.1828,1.1049,11.0769],[65.3,224.3326,146.5263,46.9085,329.2936,35.7949,48.3077,0.9538,11.2226],[65.3333,224.2269,146.9281,46.9172,330.1574,35.1804,48.4822,0.7851,11.4619],[65.3667,224.1328,147.4595,46.9241,330.8604,34.4235,48.7105,0.5999,11.8066],[65.4,224.0486,148.1175,46.9298,331.371,33.5397,48.9932,0.3994,12.2619],[65.4333,223.973,148.8888,46.9346,331.6706,32.548,49.3286,0.1851,12.8248],[65.4667,223.9049,149.7527,46.9388,331.7564,31.4705,49.7131,-0.0415,13.4844],[65.5,223.8428,150.6856,46.9425,331.6404,30.3313,50.1422,-0.2788,14.2245],[65.5333,223.7855,151.665,46.9459,331.3471,29.1552,50.6109,-0.5253,15.0265],[65.5667,223.7313,152.6733,46.9492,330.9113,27.9675,51.1144,-0.7798,15.8743],[65.6,223.6784,153.6996,46.9524,330.3768,26.7928,51.6474,-1.0411,16.7561],[65.6333,223.625,154.7403,46.9558,329.7813,25.6546,52.2049,-1.3079,17.6665],[65.6667,223.5693,155.798,46.9595,329.0228,24.5755,52.7819,-1.5793,18.6056],[65.7,223.5091,156.879,46.9639,328.0638,23.5765,53.3735,-1.854,19.5779],[65.7333,223.4421,157.9917,46.97,326.8983,22.6777,53.9755,-2.1307,20.5898],[65.7667,223.3655,159.1449,46.9796,325.522,21.8978,54.5848,-2.4077,21.6493],[65.8,223.2758,160.3483,46.9968,323.9325,21.2546,55.2007,-2.683,22.7657],[65.8333,223.1685,161.6142,47.0286,322.1294,20.7647,55.826,-2.9546,23.9519],[65.8667,223.0376,162.9598,47.0858,320.115,20.4433,56.4681,-3.2199,25.5153],[65.9,222.8762,164.4072,47.1821,317.8935,20.3035,57.1377,-3.4763,29.0781],[65.9333,222.6775,165.9799,47.332,315.4721,20.3557,57.8477,-3.7209,34.6129],[65.9667,222.4358,167.6968,47.5477,312.8601,20.607,58.609,-3.9507,41.7814],[66.0,222.1483,169.5657,47.8356,310.0697,21.0601,59.4276,-4.1631,50.2338],[66.0333,221.8153,171.5799,48.1954,307.1154,21.7123,60.3035,-4.3551,59.6112],[66.0667,221.4401,173.7198,48.6199,304.0141,22.5554,61.2303,-4.5241,69.5562],[66.1,221.0279,175.9576,49.098,300.7848,23.5747,62.1973,-4.6679,79.7254],[66.1333,220.5844,178.2639,49.616,297.4485,24.7495,63.1908,-4.7844,89.8018],[66.1667,220.1149,180.6123,50.1608,294.0279,26.0531,64.1956,-4.872,99.5012],[66.2,219.6236,182.982,50.72,290.5469,27.4542,65.1961,-4.9293,108.5741],[66.2333,219.1133,185.3577,51.2829,287.0306,28.9175,66.1761,-4.9554,116.8037],[66.2667,218.5861,187.7267,51.8394,283.5046,30.4059,67.1199,-4.95,124.0034],[66.3,218.044,190.0762,52.3791,279.9947,31.882,68.0112,-4.913,130.0144],[66.3333,217.4896,192.3898,52.8904,276.5267,33.31,68.8343,-4.8448,134.7042],[66.3667,216.9262,194.6462,53.3596,273.1255,34.6573,69.574,-4.7462,137.9648],[66.4,216.3582,196.8212,53.7702,269.8154,35.8959,70.2162,-4.6185,139.71],[66.4333,215.7898,198.8904,54.1016,266.6191,37.0037,70.7495,-4.4633,140.0],[66.4667,215.2242,200.8362,54.3289,263.5578,37.9646,71.167,-4.2826,140.0],[66.5,214.6623,202.6518,54.4226,260.6505,38.769,71.4682,-4.0786,140.0],[66.5333,214.102,204.3442,54.3509,257.9144,39.4128,71.6598,-3.8539,140.0],[66.5667,213.5396,205.9314,54.084,255.3638,39.8971,71.7551,-3.6111,140.0],[66.6,212.9711,207.4357,53.6003,253.0109,40.227,71.7715,-3.3532,139.5043],[66.6333,212.3939,208.8765,52.8922,250.865,40.4103,71.727,-3.0832,136.594],[66.6667,211.8081,210.2652,51.968,248.9328,40.4566,71.6376,-2.804,131.3231],[66.7,211.2161,211.6046,50.8495,247.2183,40.3759,71.5164,-2.5187,123.9821],[66.7333,210.6215,212.892,49.5673,245.7231,40.1775,71.3731,-2.2302,114.8808],[66.7667,210.0281,214.1221,48.1547,244.4461,39.8698,71.2156,-1.9411,104.3571],[66.8,209.4389,215.2895,46.6443,243.3841,39.4593,71.0502,-1.654,92.7836],[66.8333,208.8561,216.3893,45.0669,242.5317,38.9505,70.883,-1.3713,80.571],[66.8667,208.2822,217.4155,43.4531,241.8817,38.3455,70.7196,-1.0949,68.0673],[66.9,207.7205,218.3603,41.8351,241.4253,37.6449,70.5656,-0.8265,55.3547],[66.9333,207.1759,219.2137,40.2479,241.1522,36.8473,70.4259,-0.5677,43.3246],[66.9667,206.6541,219.9655,38.7268,241.0509,35.9504,70.305,-0.3195,32.8691],[67.0,206.1611,220.608,37.3027,241.1093,34.9518,70.206,-0.0828,24.6909],[67.0333,205.7017,221.1394,35.996,241.3077,33.8495,70.1299,0.1415,19.2504],[67.0667,205.2784,221.5656,34.8126,241.5907,32.6428,70.0758,0.3531,16.6806],[67.1,204.8909,221.9001,33.7439,241.9783,31.3335,70.0406,0.5512,15.1608],[67.1333,204.5369,222.1609,32.7716,242.4913,29.9261,70.0197,0.7357,13.7989],[67.1667,204.2121,222.367,31.8737,243.1358,28.4289,70.0086,0.906,12.5824],[67.2,203.9114,222.5347,31.0302,243.9083,26.8538,70.0034,1.0618,11.5004],[67.2333,203.6287,222.6768,30.2258,244.7989,25.2164,70.0012,1.2027,10.5446],[67.2667,203.3581,222.8022,29.4504,245.7938,23.5356,70.0003,1.3284,9.7092],[67.3,203.0938,222.917,28.6995,246.877,21.8327,70.0001,1.4387,8.9895],[67.3333,202.8311,223.025,27.9746,248.0314,20.1307,69.9999,1.5334,8.3816],[67.3667,202.5668,223.1289,27.2836,249.2395,18.4531,69.9993,1.6125,7.8809],[67.4,202.2996,223.2302,26.6399,250.4843,16.8223,69.9977,1.6761,7.4819],[67.4333,202.03,223.3299,26.0601,251.7505,15.2589,69.9932,1.7246,7.1778],[67.4667,201.7594,223.4282,25.5591,253.0249,13.7803,69.9823,1.7583,6.9609],[67.5,201.4896,223.5252,25.1459,254.2971,12.4003,69.9585,1.7779,6.8233],[67.5333,201.2222,223.6211,24.8207,255.5599,11.1286,69.9125,1.7839,6.7579],[67.5667,200.9582,223.7155,24.5744,256.8083,9.9702,69.8329,1.777,6.75],[67.6,200.6977,223.8084,24.3915,258.0387,8.9264,69.7081,1.7577,6.75],[67.6333,200.4407,223.8994,24.2547,259.2468,7.9948,69.5286,1.7265,6.75],[67.6667,200.1869,223.9885,24.1483,260.4253,7.1701,69.29,1.684,6.75],[67.7,199.9359,224.0756,24.0608,261.5625,6.4449,68.9927,1.6302,6.75],[67.7333,199.6869,224.1607,23.985,262.6452,5.8106,68.6423,1.5655,6.75],[67.7667,199.4392,224.2442,23.9169,263.6979,5.258,68.2473,1.4896,6.75],[67.8,199.1923,224.3263,23.8548,264.7214,4.7783,67.8187,1.4026,6.75],[67.8333,198.9455,224.4073,23.7977,265.7062,4.363,67.3681,1.3042,6.75],[67.8667,198.6984,224.4875,23.7453,266.6419,4.0048,66.9077,1.1942,6.75],[67.9,198.4509,224.567,23.6976,267.5171,3.6975,66.4498,1.0727,6.75],[67.9333,198.2031,224.6459,23.6545,268.3199,3.4362,66.0067,0.9397,6.75],[67.9667,197.9553,224.7242,23.6161,269.0382,3.2169,65.5905,0.7956,6.75],[68.0,197.708,224.802,23.5822,269.6594,3.0368,65.2132,0.641,6.75],[68.0333,197.4614,224.8793,23.5529,270.1707,2.8937,64.8863,0.4769,6.75],[68.0667,197.2158,224.956,23.5278,270.5591,2.786,64.6197,0.3048,6.75],[68.1,196.9715,225.0321,23.5068,270.8122,2.7125,64.4216,0.1265,6.75],[68.1333,196.7286,225.1076,23.4891,270.9189,2.6721,64.297,-0.0557,6.75],[68.1667,196.4874,225.1824,23.4744,270.8698,2.6638,64.2474,-0.2392,6.75],[68.2,196.2478,225.2564,23.4619,270.6589,2.6863,64.2706,-0.421,6.75],[68.2333,196.0099,225.3295,23.4509,270.2842,2.7382,64.3615,-0.598,6.75],[68.2667,195.7737,225.4016,23.4412,269.7479,2.8178,64.5133,-0.7668,6.75],[68.3,195.5388,225.4729,23.4322,269.0573,2.9231,64.7179,-0.9242,6.75],[68.3333,195.3048,225.5434,23.4238,268.2236,3.0517,64.9672,-1.067,6.75],[68.3667,195.0716,225.6133,23.4159,267.2617,3.2008,65.2531,-1.1923,6.75],[68.4,194.8387,225.6827,23.4086,266.1677,3.3675,65.5678,-1.298,6.75],[68.4333,194.6059,225.7517,23.4017,264.946,3.5485,65.9034,-1.3822,6.75],[68.4667,194.3731,225.8206,23.3953,263.6438,3.7405,66.2522,-1.4438,6.75],[68.5,194.1401,225.8893,23.3894,262.3072,3.9401,66.6064,-1.4827,6.75],[68.5333,193.9067,225.9581,23.3841,260.9782,4.1438,66.9582,-1.4993,6.75],[68.5667,193.6727,226.0271,23.3793,259.6931,4.3484,67.3,-1.4949,6.75],[68.6,193.4375,226.0966,23.3751,258.4809,4.5508,67.6242,-1.4715,6.75],[68.6333,193.2005,226.1668,23.3715,257.3624,4.7481,67.923,-1.4315,6.75],[68.6667,192.9608,226.238,23.3684,256.3497,4.938,68.1893,-1.3779,6.75],[68.7,192.7176,226.3105,23.366,255.4466,5.1184,68.4166,-1.3136,6.75],[68.7333,192.4702,226.3847,23.3643,254.6489,5.2879,68.5996,-1.2418,6.75],[68.7667,192.2182,226.4607,23.3634,253.9465,5.4452,68.7351,-1.1653,6.75],[68.8,191.9611,226.5388,23.3634,253.3257,5.5899,68.8225,-1.0865,6.75],[68.8333,191.699,226.6189,23.3645,252.7714,5.7219,68.8642,-1.0078,6.75],[68.8667,191.4317,226.7011,23.367,252.2694,5.8413,68.8645,-0.9305,6.75],[68.9,191.1594,226.7855,23.371,251.8084,5.949,68.8294,-0.8559,6.75],[68.9333,190.8822,226.8718,23.3766,251.3797,6.0457,68.765,-0.7843,6.75],[68.9667,190.6004,226.96,23.3839,250.9778,6.1328,68.6767,-0.716,6.75],[69.0,190.3144,227.0499,23.393,250.5992,6.2117,68.5695,-0.6506,6.75],[69.0333,190.025,227.1412,23.4036,250.241,6.2836,68.4475,-0.5875,6.75],[69.0667,189.7328,227.2335,23.4159,249.9002,6.3504,68.3144,-0.5259,6.75],[69.1,189.4387,227.3265,23.4296,249.573,6.4134,68.1738,-0.4651,6.75],[69.1333,189.1434,227.42,23.4447,249.2537,6.4743,68.0291,-0.4041,6.75],[69.1667,188.8469,227.5138,23.461,248.9509,6.5347,67.8838,-0.3422,6.75],[69.2,188.549,227.6078,23.4784,248.6936,6.5961,67.7411,-0.2787,6.75],[69.2333,188.2492,227.7023,23.4971,248.4846,6.6601,67.6045,-0.2134,6.75],[69.2667,187.9464,227.7974,23.5168,248.3255,6.7283,67.4773,-0.1458,6.75],[69.3,187.6395,227.8936,23.5377,248.2178,6.8021,67.3628,-0.0759,6.75],[69.3333,187.3275,227.991,23.56,248.1626,6.8832,67.2637,-0.0037,6.75],[69.3667,187.0098,228.0902,23.5839,248.1608,6.9731,67.1826,0.0704,6.75],[69.4,186.6862,228.1914,23.6099,248.2132,7.0735,67.1209,0.1462,6.75],[69.4333,186.357,228.2952,23.6389,248.3202,7.1862,67.079,0.2232,6.75],[69.4667,186.0225,228.402,23.6719,248.4819,7.3129,67.0562,0.301,6.75],[69.5,185.6829,228.5123,23.7102,248.6983,7.4556,67.0506,0.3791,6.75],[69.5333,185.338,228.6265,23.7554,248.9692,7.6164,67.0601,0.4571,6.75],[69.5667,184.9875,228.7443,23.8084,249.2939,7.7979,67.0825,0.5344,6.75],[69.6,184.631,228.8652,23.8701,249.6717,8.0028,67.1159,0.6106,6.75],[69.6333,184.2686,228.9881,23.9405,250.1014,8.2343,67.1591,0.6853,6.75],[69.6667,183.9006,229.1115,24.0196,250.5819,8.4965,67.2112,0.7581,6.75],[69.7,183.527,229.2339,24.1067,251.1114,8.7936,67.2716,0.8285,6.75],[69.7333,183.147,229.3541,24.2018,251.6884,9.131,67.3399,0.8963,6.75],[69.7667,182.7579,229.4718,24.3055,252.3106,9.5142,67.416,0.961,6.75],[69.8,182.3547,229.5871,24.421,252.9759,9.9497,67.5004,1.0225,6.75],[69.8333,181.9306,229.7008,24.5554,253.682,10.444,67.595,1.0805,6.75],[69.8667,181.4769,229.8142,24.7237,254.426,11.0035,67.7042,1.1346,6.75],[69.9,180.9839,229.9287,24.9526,255.2054,11.6344,67.8361,1.1847,6.75],[69.9333,180.4414,230.0459,25.2824,256.0171,12.3414,68.0038,1.2306,6.75],[69.9667,179.8389,230.1673,25.7657,256.858,13.128,68.224,1.2722,6.7569],[70.0,179.1673,230.2943,26.4583,257.725,13.9955,68.5146,1.3094,6.8201],[70.0333,178.4199,230.4272,27.4061,258.6149,14.9421,68.8905,1.342,6.9709],[70.0667,177.5946,230.5657,28.6322,259.5242,15.9633,69.3597,1.37,7.2433],[70.1,176.6941,230.7083,30.1296,260.4498,17.0509,69.9212,1.3936,7.6801],[70.1333,175.7253,230.8523,31.8633,261.388,18.1933,70.5659,1.4127,8.3299],[70.1667,174.6974,230.995,33.7793,262.3358,19.3757,71.2782,1.4275,9.2403],[70.2,173.6182,231.1335,35.817,263.2896,20.5802,72.0388,1.4381,10.4509],[70.2333,172.4925,231.2656,37.9196,264.2464,21.7866,72.826,1.4448,11.9891],[70.2667,171.3197,231.3896,40.0394,265.2029,22.9731,73.6176,1.4479,13.8686],[70.3,170.0949,231.5042,42.1372,266.1561,24.1172,74.3908,1.4476,16.0892],[70.3333,168.8101,231.6078,44.179,267.103,25.1966,75.1228,1.4444,18.637],[70.3667,167.4558,231.6977,46.1316,268.041,26.1902,75.7912,1.4384,21.6347],[70.4,166.0214,231.7686,47.9607,268.9673,27.0787,76.3734,1.4301,26.0093],[70.4333,164.4938,231.8111,49.6344,269.8796,27.8457,76.848,1.4197,31.9657],[70.4667,162.8537,231.8096,51.129,270.7755,28.4779,77.1952,1.4075,39.4599],[70.5,161.0725,231.7409,52.4367,271.653,28.9656,77.3977,1.3935,48.3508],[70.5333,159.1122,231.5756,53.5695,272.5102,29.3026,77.4426,1.3779,58.4087],[70.5667,156.9302,231.2815,54.5561,273.3583,29.4866,77.3223,1.3606,69.3171],[70.6,154.4869,230.8291,55.4336,274.2191,29.5182,77.0348,1.3416,80.6698],[70.6333,151.7553,230.1969,56.2375,275.085,29.4013,76.5835,1.3208,91.972],[70.6667,148.726,229.3742,56.9949,275.9476,29.1418,75.9762,1.2979,102.6563],[70.7,145.4086,228.362,57.7216,276.7995,28.7476,75.2238,1.2729,112.1135],[70.7333,141.8288,227.1709,58.4244,277.6349,28.2277,74.3388,1.2454,119.8384],[70.7667,138.0232,225.8182,59.1041,278.4498,27.5921,73.3348,1.2154,126.3336],[70.8,134.0345,224.3253,59.7588,279.2412,26.8508,72.2257,1.1826,131.6515],[70.8333,129.906,222.7153,60.386,280.0073,26.0139,71.0256,1.1468,135.6878],[70.8667,125.6785,221.0106,60.9838,280.7468,25.0913,69.7484,1.1079,138.3945],[70.9,121.3871,219.2318,61.551,281.4588,24.0925,68.4084,1.0657,139.7797],[70.9333,117.0598,217.3963,62.0872,282.1428,23.027,67.0197,1.0201,140.0],[70.9667,112.7166,215.5181,62.5932,282.7984,21.9044,65.5964,0.971,140.0],[71.0,108.3705,213.6074,63.07,283.4262,20.7346,64.1526,0.9183,140.0],[71.0333,104.0284,211.6713,63.519,284.0273,19.5281,62.7025,0.8619,140.0],[71.0667,99.6934,209.7151,63.9417,284.6029,18.2966,61.2601,0.802,140.0],[71.1,95.3676,207.7427,64.3391,285.1523,17.0526,59.8396,0.7387,140.3662],[71.1333,91.0541,205.7586,64.7119,285.671,15.8098,58.4552,0.6723,142.3188],[71.1667,86.7599,203.7686,65.0602,286.1488,14.5829,57.1208,0.6034,145.4135],[71.2,82.497,201.7808,65.3832,286.5703,13.3868,55.8507,0.5325,149.1048],[71.2333,78.2839,199.8063,65.6798,286.9171,12.2365,54.659,0.4605,152.9304],[71.2667,74.1451,197.8591,65.9482,287.1844,11.1461,53.5596,0.388,156.5158],[71.3,70.1099,195.9557,66.1864,287.3878,10.1278,52.5663,0.3162,159.577],[71.3333,66.2106,194.1134,66.392,287.5249,9.1918,51.6919,0.246,161.92],[71.3667,62.4779,192.349,66.5629,287.5972,8.3452,50.9476,0.1782,163.4365],[71.4,58.9368,190.6758,66.6968,287.6107,7.5919,50.3407,0.1136,164.0917],[71.4333,55.6013,189.1006,66.7915,287.5741,6.9324,49.8728,0.0529,163.9082],[71.4667,52.471,187.6219,66.8449,287.4974,6.3641,49.5375,-0.0033,162.9466],[71.5,49.5302,186.2297,66.8551,287.3906,5.8813,49.3203,-0.0549,161.2894],[71.5333,46.7528,184.9078,66.8205,287.2622,5.4762,49.2005,-0.1017,159.0341],[71.5667,44.1079,183.6379,66.7406,287.1182,5.1395,49.1551,-0.1438,156.3053],[71.6,41.5677,182.4037,66.6159,286.9623,4.8607,49.163,-0.1814,153.5138],[71.6333,39.1115,181.1938,66.4479,286.7961,4.6292,49.2079,-0.2148,150.8078],[71.6667,36.7261,180.0019,66.2394,286.6201,4.4348,49.2788,-0.2445,148.1732],[71.7,34.4044,178.8253,65.9936,286.434,4.2679,49.3695,-0.2709,145.6028],[71.7333,32.1425,177.6636,65.7138,286.238,4.12,49.4767,-0.2944,143.0931],[71.7667,29.9372,176.5171,65.4032,286.0319,3.9838,49.5984,-0.3156,140.6415],[71.8,27.7849,175.3858,65.065,285.8161,3.8533,49.7337,-0.3348,138.2451],[71.8333,25.6814,174.2691,64.7016,285.5908,3.7239,49.8815,-0.3522,135.9],[71.8667,23.6213,173.1659,64.315,285.3563,3.5918,50.0413,-0.3682,133.6009],[71.9,21.5983,172.0746,63.9067,285.1129,3.4542,50.2121,-0.383,131.342],[71.9333,19.6061,170.993,63.4778,284.8609,3.3093,50.3932,-0.3966,129.1167],[71.9667,17.6377,169.9189,63.0292,284.6002,3.1557,50.584,-0.4091,126.9183],[72.0,15.6869,168.8503,62.5612,284.3312,2.9926,50.7835,-0.4204,124.7402],[72.0333,13.7475,167.7854,62.0744,284.0538,2.8196,50.9912,-0.4306,122.5766],[72.0667,11.8144,166.7227,61.5692,283.7684,2.6366,51.2061,-0.4394,120.4227],[72.1,9.8838,165.6617,61.0463,283.4753,2.4436,51.4276,-0.4468,118.2747],[72.1333,7.9528,164.6027,60.5069,283.175,2.2411,51.6548,-0.4526,116.1307],[72.1667,6.0203,163.5469,59.9526,282.8681,2.0297,51.8871,-0.4565,113.9902],[72.2,4.0866,162.4966,59.3857,282.5558,1.81,52.1237,-0.4585,111.8545],[72.2333,2.1537,161.4551,58.8091,282.2393,1.5831,52.3638,-0.4582,109.7267],[72.2667,0.225,160.4265,58.2264,281.9202,1.35,52.6067,-0.4556,107.6114],[72.3,-1.6949,159.4162,57.6422,281.6004,1.1122,52.8516,-0.4505,105.5145],[72.3333,-3.6001,158.4296,57.0613,281.2823,0.8711,53.0978,-0.4429,103.4429],[72.3667,-5.4842,157.4731,56.4891,280.9684,0.6284,53.3444,-0.4327,101.4043],[72.4,-7.3402,156.5529,55.9315,280.6614,0.3857,53.5908,-0.4201,99.4065],[72.4333,-9.1609,155.6751,55.3942,280.3643,0.1448,53.8362,-0.405,97.4572],[72.4667,-10.9396,154.8454,54.8829,280.0801,-0.0926,54.0798,-0.3878,95.5634],[72.5,-12.6703,154.0687,54.4029,279.8116,-0.3248,54.3209,-0.3687,93.7312],[72.5333,-14.3479,153.3492,53.9587,279.5616,-0.5502,54.5587,-0.348,91.965],[72.5667,-15.9689,152.6897,53.5543,279.3322,-0.7675,54.7925,-0.326,90.268],[72.6,-17.5314,152.0917,53.1926,279.1253,-0.9757,55.0217,-0.3033,88.641],[72.6333,-19.0353,151.5551,52.8749,278.9417,-1.1738,55.2457,-0.2803,87.0829],[72.6667,-20.4825,151.0778,52.6011,278.7815,-1.3614,55.4642,-0.2573,85.5908],[72.7,-21.8765,150.6553,52.369,278.6437,-1.5383,55.6773,-0.2348,84.1597],[72.7333,-23.2216,150.2811,52.1744,278.5264,-1.7045,55.8855,-0.2132,82.7839],[72.7667,-24.5225,149.9469,52.0114,278.4272,-1.8603,56.0896,-0.1928,81.4572],[72.8,-25.7834,149.6442,51.8733,278.343,-2.0064,56.2906,-0.1738,80.1741],[72.8333,-27.0075,149.365,51.754,278.2707,-2.1434,56.4897,-0.1564,78.9305],[72.8667,-28.197,149.1032,51.6483,278.2074,-2.2722,56.6878,-0.1408,77.7233],[72.9,-29.3534,148.8546,51.5525,278.1506,-2.3939,56.8854,-0.1269,76.5507],[72.9333,-30.4775,148.6168,51.4645,278.0986,-2.5092,57.0831,-0.1148,75.4114],[72.9667,-31.5705,148.3883,51.3828,278.0498,-2.6192,57.281,-0.1043,74.3043],[73.0,-32.6336,148.1684,51.3066,278.0034,-2.7247,57.4791,-0.0953,73.2279],[73.0333,-33.6685,147.9564,51.2354,277.9588,-2.8266,57.6777,-0.0877,72.1805],[73.0667,-34.6774,147.7518,51.1687,277.9156,-2.9258,57.8766,-0.0813,71.1598],[73.1,-35.6628,147.5541,51.106,277.8738,-3.0227,58.0759,-0.0759,70.1633],[73.1333,-36.6275,147.3626,51.0468,277.8332,-3.1182,58.2757,-0.0713,69.1881],[73.1667,-37.5744,147.1768,50.9908,277.7937,-3.2128,58.4759,-0.0675,68.2314],[73.2,-38.5066,146.996,50.9375,277.7552,-3.3069,58.6766,-0.0641,67.2899],[73.2333,-39.427,146.8197,50.8865,277.7178,-3.4012,58.8777,-0.0612,66.3608],[73.2667,-40.3385,146.6474,50.8375,277.6813,-3.4959,59.0793,-0.0587,65.4411],[73.3,-41.2437,146.4785,50.7901,277.6458,-3.5916,59.2815,-0.0563,64.5282],[73.3333,-42.1449,146.3127,50.7439,277.6113,-3.6887,59.4842,-0.054,63.6199],[73.3667,-43.044,146.1497,50.6986,277.5777,-3.7876,59.6875,-0.0519,62.7142],[73.4,-43.9426,145.9892,50.6539,277.5451,-3.8887,59.8913,-0.0497,61.8095],[73.4333,-44.8418,145.8312,50.6095,277.5136,-3.9925,60.0957,-0.0476,60.9048],[73.4667,-45.7423,145.6756,50.5651,277.4833,-4.0993,60.3008,-0.0453,59.9994],[73.5,-46.6443,145.5224,50.5204,277.4541,-4.2095,60.5064,-0.0431,59.0932],[73.5333,-47.5478,145.3717,50.475,277.4263,-4.3236,60.7128,-0.0407,58.1861],[73.5667,-48.4523,145.2237,50.4287,277.3998,-4.442,60.9197,-0.0382,57.2789],[73.6,-49.3571,145.0784,50.3811,277.375,-4.5651,61.1274,-0.0356,56.3721],[73.6333,-50.2613,144.9361,50.3319,277.3517,-4.6933,61.3358,-0.0328,55.4668],[73.6667,-51.1639,144.797,50.2809,277.3303,-4.8269,61.5449,-0.0299,54.5641],[73.7,-52.0637,144.6611,50.2276,277.3107,-4.9661,61.7547,-0.0269,53.6651],[73.7333,-52.9598,144.5288,50.1719,277.2931,-5.1114,61.9653,-0.0236,52.771],[73.7667,-53.8511,144.3999,50.1134,277.2775,-5.2626,62.1766,-0.0201,51.8828],[73.8,-54.7369,144.2746,50.0518,277.264,-5.4199,62.3888,-0.0164,51.0013],[73.8333,-55.6166,144.1529,49.987,277.2527,-5.5829,62.6017,-0.0124,50.1272],[73.8667,-56.4899,144.0347,49.9185,277.2436,-5.7511,62.8155,-0.008,49.2608],[73.9,-57.3569,143.9199,49.8463,277.2368,-5.9236,63.0302,-0.0033,48.4022],[73.9333,-58.2179,143.8083,49.77,277.2323,-6.0994,63.2457,0.0019,47.5512],[73.9667,-59.0735,143.6998,49.6894,277.2301,-6.2767,63.4621,0.0076,46.7071],[74.0,-59.9248,143.5941,49.6041,277.2305,-6.4536,63.6794,0.0139,45.8692],[74.0333,-60.7727,143.4908,49.5136,277.2337,-6.6275,63.8975,0.021,45.0364],[74.0667,-61.6186,143.3898,49.4174,277.2401,-6.7956,64.1165,0.0289,44.2077],[74.1,-62.4637,143.2906,49.3142,277.2503,-6.9544,64.3361,0.0378,43.4058],[74.1333,-63.3086,143.1929,49.2022,277.2648,-7.1002,64.5561,0.0479,42.9938],[74.1667,-64.1539,143.0963,49.0788,277.2843,-7.2289,64.776,0.0592,43.0822],[74.2,-64.999,143.0002,48.9408,277.3095,-7.3362,64.9953,0.0719,43.6518],[74.2333,-65.8433,142.9045,48.7844,277.341,-7.4173,65.2132,0.0862,44.6832],[74.2667,-66.6857,142.8088,48.6065,277.3796,-7.4674,65.4293,0.1022,46.1559],[74.3,-67.5251,142.713,48.4046,277.4263,-7.4817,65.6432,0.1201,48.048],[74.3333,-68.3607,142.6171,48.1773,277.4825,-7.4552,65.855,0.14,50.3358],[74.3667,-69.1919,142.5213,47.9246,277.5497,-7.3829,66.0647,0.162,52.994],[74.4,-70.0184,142.4257,47.6471,277.6295,-7.2602,66.2728,0.1863,55.9955],[74.4333,-70.84,142.3308,47.3462,277.7241,-7.0825,66.4799,0.2129,59.3117],[74.4667,-71.6564,142.2368,47.0234,277.8355,-6.8457,66.6864,0.2419,62.9127],[74.5,-72.4676,142.1441,46.6804,277.9659,-6.5466,66.8931,0.2736,66.7671],[74.5333,-73.2734,142.0529,46.319,278.1174,-6.1825,67.1005,0.3079,70.8423],[74.5667,-74.0738,141.9638,45.941,278.2921,-5.7517,67.3092,0.3451,75.1044],[74.6,-74.8689,141.8768,45.5482,278.492,-5.2539,67.52,0.3853,79.5181],[74.6333,-75.659,141.7924,45.142,278.7186,-4.6902,67.7333,0.4291,84.0472],[74.6667,-76.4443,141.7109,44.7242,278.9736,-4.063,67.9498,0.4769,88.6544],[74.7,-77.2253,141.6324,44.2963,279.2582,-3.377,68.1702,0.5294,93.3014],[74.7333,-78.0025,141.5574,43.8597,279.5731,-2.6384,68.3951,0.5875,97.949],[74.7667,-78.7765,141.486,43.4158,279.9188,-1.8554,68.625,0.6526,102.5574],[74.8,-79.5477,141.4185,42.966,280.2955,-1.0385,68.8606,0.726,107.0861],[74.8333,-80.3168,141.3552,42.5119,280.7031,-0.1997,69.1026,0.8095,111.494],[74.8667,-81.0839,141.2965,42.0548,281.1414,0.647,69.3515,0.9051,115.7397],[74.9,-81.8494,141.2426,41.5964,281.6109,1.4862,69.608,1.0148,119.7814],[74.9333,-82.6135,141.1939,41.1381,282.113,2.3016,69.8727,1.1404,123.5768],[74.9667,-83.3761,141.1507,40.6817,282.6517,3.0761,70.1463,1.2838,127.0837],[75.0,-84.1373,141.1138,40.2286,283.2351,3.7931,70.4298,1.4462,130.2597],[75.0333,-84.8969,141.0839,39.7797,283.8755,4.4479,70.7242,1.6279,133.0623],[75.0667,-85.6548,141.0623,39.3349,284.5907,5.0441,71.0312,1.8286,135.4492],[75.1,-86.4108,141.0513,38.8936,285.4068,5.5746,71.3535,2.0467,137.3783],[75.1333,-87.1644,141.0536,38.4548,286.3568,6.028,71.6943,2.2791,138.8075],[75.1667,-87.9153,141.0726,38.0165,287.4807,6.3872,72.0571,2.5218,139.6951],[75.2,-88.6628,141.1143,37.5737,288.8286,6.6288,72.4489,2.7692,140.0],[75.2333,-89.4062,141.1875,37.1186,290.4654,6.7305,72.8786,3.0152,140.0],[75.2667,-90.1438,141.2965,36.6484,292.4549,6.68,73.3501,3.253,140.0],[75.3,-90.8743,141.4405,36.1669,294.8315,6.4746,73.8604,3.4758,140.0],[75.3333,-91.5977,141.6153,35.6809,297.5871,6.1192,74.4019,3.6772,140.0],[75.3667,-92.3173,141.8153,35.1978,300.6726,5.6288,74.9643,3.8521,140.0],[75.4,-93.0379,142.0349,34.7253,304.006,5.0291,75.5356,3.9969,140.0],[75.4333,-93.7632,142.2673,34.2735,307.4821,4.3575,76.103,4.1098,140.0],[75.4667,-94.4916,142.5035,33.8571,310.979,3.6627,76.6532,4.1912,140.0],[75.5,-95.2165,142.7321,33.4943,314.3636,3.004,77.1719,4.2431,140.0],[75.5333,-95.9316,142.9422,33.2008,317.5101,2.4412,77.6464,4.2697,140.0],[75.5667,-96.6326,143.128,32.9788,320.3535,2.0091,78.0788,4.2762,140.0],[75.6,-97.314,143.2936,32.8076,322.9334,1.6944,78.4992,4.2686,140.0],[75.6333,-97.9779,143.4481,32.6637,325.3478,1.45,78.9279,4.253,140.0],[75.6667,-98.6353,143.5984,32.5366,327.6715,1.2406,79.3566,4.2353,140.0],[75.7,-99.2934,143.7489,32.4222,329.9476,1.0511,79.7685,4.2201,140.0],[75.7333,-99.9526,143.9024,32.3175,332.2115,0.8698,80.1461,4.2111,140.0],[75.7667,-100.615,144.0618,32.2191,334.4977,0.6852,80.4719,4.2102,140.0],[75.8,-101.2931,144.2323,32.1219,336.8407,0.4862,80.7282,4.2181,140.0],[75.8333,-102.0084,144.4217,32.0199,339.2759,0.2621,80.8956,4.2341,140.0],[75.8667,-102.7779,144.6396,31.9089,341.8388,0.0052,80.9347,4.2565,140.0],[75.9,-103.6098,144.8999,31.7889,344.5554,-0.2872,80.7622,4.2829,140.0],[75.9333,-104.5085,145.2125,31.6627,347.4223,-0.6134,80.3323,4.3105,140.0],[75.9667,-105.4614,145.5693,31.5342,350.4014,-0.9717,79.7025,4.3368,140.0],[76.0,-106.4382,145.9492,31.4087,353.436,-1.3613,78.9721,4.3592,140.0],[76.0333,-107.4225,146.3361,31.2892,356.4647,-1.7819,78.2448,4.3759,140.0],[76.0667,-108.4264,146.7255,31.1749,359.4287,-2.2345,77.6238,4.3855,140.0],[76.1,-109.4678,147.117,31.0649,362.2881,-2.726,77.1998,4.3871,140.0],[76.1333,-110.5536,147.5147,30.9577,365.0508,-3.2767,76.9862,4.3805,140.0],[76.1667,-111.6907,147.9352,30.8498,367.7707,-3.9151,76.882,4.3655,140.0],[76.2,-112.8838,148.389,30.7389,370.4961,-4.6571,76.8046,4.3422,140.0],[76.2333,-114.1292,148.8743,30.6249,373.2408,-5.5015,76.7365,4.3108,140.0],[76.2667,-115.4196,149.3857,30.509,375.9993,-6.4443,76.6763,4.2714,140.0],[76.3,-116.743,149.9152,30.3926,378.7595,-7.4718,76.623,4.2242,140.0],[76.3333,-118.0871,150.4544,30.277,381.5084,-8.559,76.5756,4.1688,140.0],[76.3667,-119.4423,150.9964,30.1632,384.2335,-9.6815,76.5335,4.1053,140.0],[76.4,-120.8029,151.5359,30.0519,386.9235,-10.8175,76.4958,4.0334,140.0],[76.4333,-122.1664,152.0693,29.9437,389.568,-11.9476,76.4617,3.9528,140.0],[76.4667,-123.533,152.594,29.8386,392.1575,-13.0549,76.4304,3.8636,140.0],[76.5,-124.9036,153.1077,29.7371,394.6832,-14.1253,76.4012,3.7659,140.0],[76.5333,-126.2784,153.6074,29.6394,397.1373,-15.1465,76.3732,3.6598,140.0],[76.5667,-127.6557,154.0896,29.5461,399.5124,-16.1089,76.3457,3.546,140.0],[76.6,-129.0315,154.5496,29.4578,401.802,-17.0044,76.3183,3.4253,140.0],[76.6333,-130.3996,154.9822,29.3755,404.0001,-17.827,76.29,3.2985,140.0],[76.6667,-131.7523,155.3818,29.3001,406.1014,-18.5728,76.2605,3.1669,140.0],[76.7,-133.0819,155.7433,29.2323,408.1016,-19.2394,76.229,3.0317,140.0],[76.7333,-134.381,156.0618,29.1731,409.9966,-19.8267,76.195,2.8946,140.0],[76.7667,-135.6406,156.3302,29.1241,411.7776,-20.335,76.1577,2.7569,140.0],[76.8,-136.8544,156.5439,29.0865,413.4417,-20.7683,76.1165,2.6202,140.0],[76.8333,-138.021,156.7012,29.0617,414.991,-21.1323,76.0706,2.4859,140.0],[76.8667,-139.1438,156.803,29.0509,416.4306,-21.4332,76.0194,2.3555,140.0],[76.9,-140.2306,156.8527,29.0556,417.7689,-21.6768,75.9625,2.23,140.0],[76.9333,-141.2918,156.8555,29.0772,419.0165,-21.868,75.8997,2.1105,140.0],[76.9667,-142.3382,156.8168,29.1167,420.1847,-22.0107,75.8306,1.9978,140.0],[77.0,-143.3783,156.7419,29.1747,421.2849,-22.1078,75.7555,1.8923,140.0],[77.0333,-144.4175,156.6346,29.2517,422.3271,-22.1593,75.6744,1.7944,140.0],[77.0667,-145.4582,156.4979,29.3475,423.32,-22.1663,75.5876,1.7041,140.0],[77.1,-146.5007,156.3335,29.4618,424.27,-22.134,75.4956,1.6213,140.0],[77.1333,-147.5437,156.1429,29.5941,425.1823,-22.0669,75.3987,1.5457,140.0],[77.1667,-148.5856,155.9272,29.7438,426.0605,-21.9693,75.2972,1.477,140.0],[77.2,-149.6244,155.6873,29.9103,426.9074,-21.8447,75.1917,1.4146,140.0],[77.2333,-150.6583,155.4243,30.0929,427.7252,-21.6962,75.0824,1.3581,140.0],[77.2667,-151.6855,155.139,30.291,428.5158,-21.5264,74.9698,1.3069,140.0],[77.3,-152.7044,154.8324,30.504,429.2809,-21.3373,74.8543,1.2605,140.0],[77.3333,-153.7139,154.5051,30.7314,430.0222,-21.1307,74.7363,1.2184,140.0],[77.3667,-154.7128,154.158,30.9727,430.7413,-20.9079,74.6162,1.1804,140.0],[77.4,-155.7003,153.7915,31.2276,431.4397,-20.67,74.4944,1.1459,140.0],[77.4333,-156.6757,153.4062,31.4957,432.119,-20.4178,74.3713,1.1148,140.0],[77.4667,-157.6385,153.0022,31.7768,432.7808,-20.1522,74.2474,1.0869,140.0],[77.5,-158.5881,152.5798,32.0709,433.4266,-19.8736,74.1229,1.0619,140.0],[77.5333,-159.5243,152.1392,32.3778,434.0581,-19.5828,73.9983,1.0397,140.0],[77.5667,-160.4463,151.6802,32.6976,434.6768,-19.2801,73.8741,1.0202,140.0],[77.6,-161.3537,151.2029,33.0303,435.2844,-18.9661,73.7506,1.0034,140.0],[77.6333,-162.2457,150.7071,33.3761,435.8822,-18.6412,73.6282,0.9892,140.0],[77.6667,-163.1211,150.1929,33.7348,436.4721,-18.3058,73.5073,0.9776,140.0],[77.7,-163.9787,149.6602,34.1067,437.0554,-17.9604,73.3884,0.9686,140.0],[77.7333,-164.8168,149.1093,34.4914,437.6339,-17.6053,73.2718,0.9621,140.0],[77.7667,-165.6336,148.5403,34.889,438.209,-17.2409,73.1579,0.9582,140.0],[77.8,-166.4267,147.9538,35.299,438.7823,-16.8676,73.0472,0.9568,140.0],[77.8333,-167.1938,147.3504,35.7211,439.3555,-16.4856,72.94,0.958,140.0],[77.8667,-167.932,146.731,36.1546,439.9301,-16.0952,72.8367,0.9619,140.0],[77.9,-168.6385,146.0967,36.5988,440.5077,-15.6964,72.7379,0.9683,140.0],[77.9333,-169.3104,145.4487,37.0529,441.0898,-15.2891,72.6437,0.9774,140.0],[77.9667,-169.9448,144.7886,37.5157,441.678,-14.8733,72.5547,0.9892,140.0],[78.0,-170.5388,144.1178,37.9863,442.274,-14.4483,72.4713,1.0037,140.0],[78.0333,-171.0899,143.4381,38.4635,442.8793,-14.0135,72.3938,1.0208,140.0],[78.0667,-171.5956,142.7511,38.9462,443.4955,-13.5676,72.3227,1.0407,140.0],[78.1,-172.0538,142.0583,39.4333,444.1244,-13.1093,72.2584,1.0632,140.0],[78.1333,-172.4629,141.3611,39.924,444.7677,-12.6365,72.2012,1.0883,140.0],[78.1667,-172.8216,140.6604,40.4178,445.4273,-12.1468,72.1516,1.1159,140.0],[78.2,-173.1295,139.9562,40.9151,446.1053,-11.6375,72.11,1.1457,140.0],[78.2333,-173.387,139.2475,41.4177,446.8042,-11.1053,72.0766,1.1777,140.0],[78.2667,-173.5965,138.531,41.9297,447.5262,-10.5469,72.0518,1.2115,140.0],[78.3,-173.7621,137.801,42.4582,448.274,-9.9587,72.0357,1.2467,140.0],[78.3333,-173.8902,137.0491,43.0132,449.0501,-9.3369,72.0285,1.283,140.0],[78.3667,-173.9888,136.2647,43.607,449.8565,-8.6782,72.0299,1.3199,140.0],[78.4,-174.0663,135.4369,44.2519,450.6949,-7.9795,72.0399,1.3568,140.0],[78.4333,-174.13,134.5557,44.9585,451.566,-7.2381,72.0579,1.3932,140.0],[78.4667,-174.1856,133.6137,45.7342,452.4697,-6.4521,72.0837,1.4285,140.0],[78.5,-174.2368,132.6068,46.582,453.4049,-5.6203,72.1166,1.4621,140.0],[78.5333,-174.2856,131.5338,47.5016,454.3695,-4.7423,72.1562,1.4933,140.0],[78.5667,-174.3327,130.3963,48.4894,455.3611,-3.8186,72.202,1.5217,140.0],[78.6,-174.3785,129.1981,49.5394,456.3763,-2.8507,72.2536,1.5467,140.0],[78.6333,-174.4229,127.9442,50.6443,457.4117,-1.8408,72.3103,1.5678,140.0],[78.6667,-174.4657,126.6409,51.7953,458.4635,-0.7919,72.3717,1.5844,140.0],[78.7,-174.5069,125.2951,52.9835,459.5277,0.2923,72.4373,1.5963,140.0],[78.7333,-174.5462,123.9137,54.1997,460.6003,1.4076,72.5066,1.603,140.0],[78.7667,-174.5837,122.5036,55.4348,461.6775,2.5492,72.579,1.6043,140.0],[78.8,-174.6193,121.0711,56.6808,462.7551,3.712,72.6542,1.6,140.0],[78.8333,-174.6528,119.6215,57.9305,463.8291,4.8907,72.7315,1.5899,140.0],[78.8667,-174.6845,118.1592,59.1777,464.8955,6.0795,72.8106,1.5737,140.0],[78.9,-174.7142,116.6874,60.4177,465.9502,7.2728,72.8908,1.5515,140.0],[78.9333,-174.7422,115.2077,61.6471,466.9893,8.4646,72.9716,1.5233,140.0],[78.9667,-174.7683,113.7209,62.8635,468.0086,9.6491,73.0527,1.4888,140.0],[79.0,-174.7929,112.2263,64.0654,469.0042,10.8203,73.1334,1.4483,140.0],[79.0333,-174.8158,110.7225,65.2523,469.972,11.9723,73.2133,1.4018,140.0],[79.0667,-174.8373,109.2073,66.4241,470.908,13.0994,73.2919,1.3493,140.0],[79.1,-174.8574,107.678,67.5807,471.8081,14.1958,73.3686,1.291,140.0],[79.1333,-174.8761,106.1317,68.7221,472.6683,15.2561,73.443,1.2272,140.0],[79.1667,-174.8936,104.5658,69.848,473.4846,16.2751,73.5146,1.1581,140.0],[79.2,-174.9097,102.9779,70.9574,474.253,17.2479,73.5828,1.084,140.0],[79.2333,-174.9245,101.3661,72.0488,474.9695,18.1703,73.6472,1.0053,140.0],[79.2667,-174.938,99.7295,73.1198,475.6301,19.0383,73.7073,0.9226,140.0],[79.3,-174.9502,98.0678,74.1671,476.2311,19.849,73.7625,0.8364,140.0],[79.3333,-174.9609,96.3817,75.187,476.7687,20.6001,73.8123,0.7473,140.0],[79.3667,-174.9699,94.6724,76.1751,477.2398,21.2903,73.8564,0.6558,140.0],[79.4,-174.9766,92.942,77.1271,477.6417,21.919,73.8942,0.5628,140.0],[79.4333,-174.9795,91.1919,78.0394,477.9724,22.4871,73.9255,0.4687,140.0],[79.4667,-174.976,89.4228,78.9106,478.2311,22.996,73.95,0.3743,140.0],[79.5,-174.9615,87.6337,79.7419,478.4181,23.4483,73.9678,0.2799,140.0],[79.5333,-174.9293,85.8207,80.5382,478.5351,23.8474,73.9792,0.1859,140.0],[79.5667,-174.8712,83.9775,81.3078,478.5849,24.1974,73.985,0.0923,140.0],[79.6,-174.7784,82.0964,82.0603,478.5714,24.5026,73.9858,-0.0011,140.0],[79.6333,-174.6429,80.1692,82.8053,478.4992,24.7679,73.9825,-0.0948,140.0],[79.6667,-174.4587,78.1896,83.5498,478.3734,24.9981,73.9758,-0.1897,140.0],[79.7,-174.2226,76.1536,84.2976,478.1989,25.1978,73.966,-0.287,140.0],[79.7333,-173.9335,74.0606,85.0496,477.9809,25.3713,73.9536,-0.3883,140.0],[79.7667,-173.5923,71.9126,85.8039,477.7239,25.5225,73.9388,-0.4953,140.0],[79.8,-173.2013,69.7144,86.5572,477.4325,25.6547,73.9215,-0.6097,140.0],[79.8333,-172.7637,67.4722,87.3052,477.1105,25.7705,73.9019,-0.7329,140.0],[79.8667,-172.2835,65.1937,88.0432,476.7611,25.8721,73.8801,-0.8662,140.0],[79.9,-171.765,62.8866,88.7667,476.3849,25.9609,73.8561,-1.0098,140.0],[79.9333,-171.2129,60.5585,89.4714,475.9773,26.0381,73.8299,-1.1631,140.0],[79.9667,-170.6316,58.2162,90.1538,475.5234,26.1045,73.8016,-1.3242,140.0],[80.0,-170.0255,55.8652,90.8107,474.9917,26.1606,73.7712,-1.4897,140.0],[80.0333,-169.3984,53.509,91.4398,474.3304,26.207,73.7388,-1.6549,140.0],[80.0667,-168.7534,51.1496,92.0395,473.4707,26.2445,73.7044,-1.8138,140.0],[80.1,-168.0933,48.7868,92.6085,472.3406,26.274,73.6682,-1.9592,140.2565],[80.1333,-167.4198,46.4187,93.1464,470.8858,26.2965,73.63,-2.0832,141.7041],[80.1667,-166.7343,44.0419,93.6525,469.0898,26.3136,73.59,-2.178,144.1914],[80.2,-166.0377,41.6518,94.1264,466.9837,26.3267,73.5482,-2.2362,147.4617],[80.2333,-165.3304,39.2431,94.5678,464.6424,26.3376,73.5047,-2.2516,151.2738],[80.2667,-164.6128,36.8103,94.9756,462.1708,26.3478,73.4595,-2.2194,155.4022],[80.3,-163.8853,34.3484,95.3488,459.687,26.3585,73.4127,-2.1374,159.6369],[80.3333,-163.1485,31.853,95.6856,457.309,26.3705,73.3642,-2.0056,163.7836],[80.3667,-162.4035,29.3204,95.9836,455.1454,26.3838,73.314,-1.8264,167.6636],[80.4,-161.6513,26.7479,96.2391,453.2897,26.3979,73.2618,-1.6047,171.114],[80.4333,-160.8932,24.1325,96.4469,451.8155,26.4112,73.2071,-1.3474,173.9868],[80.4667,-160.1299,21.4691,96.5989,450.7707,26.4216,73.1484,-1.063,176.1474],[80.5,-159.3608,18.7489,96.683,450.1722,26.4261,73.0832,-0.7607,177.4733],[80.5333,-158.5838,15.9582,96.6827,450.0023,26.4213,73.0078,-0.45,177.8527],[80.5667,-157.7949,13.0786,96.5785,450.2117,26.4034,72.9173,-0.1403,177.209],[80.6,-156.9889,10.0912,96.3502,450.7302,26.3687,72.8069,0.1603,176.1925],[80.6333,-156.1607,6.9808,95.9812,451.4815,26.3133,72.6723,0.4448,175.1369],[80.6667,-155.3065,3.7408,95.4613,452.398,26.2338,72.5107,0.7076,174.041],[80.7,-154.4242,0.3753,94.7886,453.4282,26.1272,72.3214,0.9451,172.9105],[80.7333,-153.5143,-3.1014,93.9686,454.5378,25.9914,72.1054,1.1549,171.7568],[80.7667,-152.5783,-6.6681,93.0123,455.7055,25.8246,71.8648,1.3364,170.5945],[80.8,-151.6189,-10.3004,91.934,456.918,25.626,71.6026,1.4898,169.4388],[80.8333,-150.6384,-13.9742,90.7493,458.1658,25.3954,71.3221,1.6166,168.3038],[80.8667,-149.6387,-17.6683,89.4732,459.4414,25.1334,71.0268,1.7187,167.2013],[80.9,-148.6204,-21.366,88.1192,460.7382,24.8412,70.7201,1.7983,166.1399],[80.9333,-147.583,-25.055,86.6988,462.0506,24.5204,70.4056,1.8579,165.1255],[80.9667,-146.5246,-28.7274,85.2216,463.3732,24.1733,70.0868,1.8999,164.1612],[81.0,-145.4425,-32.3776,83.6953,464.7016,23.8027,69.7673,1.9264,163.2486],[81.0333,-144.3336,-36.0005,82.1271,466.0311,23.4114,69.4506,1.9396,162.3877],[81.0667,-143.1947,-39.5895,80.5243,467.357,23.0027,69.1402,1.9412,161.5778],[81.1,-142.0234,-43.1347,78.8951,468.6741,22.58,68.8396,1.933,160.8174],[81.1333,-140.8182,-46.6214,77.2501,469.9766,22.1466,68.5524,1.9163,160.1043],[81.1667,-139.5793,-50.0297,75.602,471.2582,21.706,68.2821,1.8927,159.4351],[81.2,-138.3083,-53.3353,73.966,472.5119,21.2614,68.0322,1.8633,158.8048],[81.2333,-137.0085,-56.5106,72.3589,473.7313,20.8158,67.8061,1.8295,158.2068],[81.2667,-135.6839,-59.5284,70.7981,474.9104,20.3719,67.607,1.7925,157.6324],[81.3,-134.3386,-62.3646,69.2991,476.0448,19.9318,67.4376,1.7534,157.0713],[81.3333,-132.9761,-65.0034,67.8737,477.1322,19.4973,67.2996,1.7134,156.5127],[81.3667,-131.5985,-67.4415,66.5268,478.173,19.0696,67.1932,1.6736,155.9468],[81.4,-130.2056,-69.6901,65.2555,479.1701,18.6493,67.1166,1.635,155.3667],[81.4333,-128.7957,-71.7747,64.0491,480.1287,18.2368,67.0659,1.5984,154.7694],[81.4667,-127.3658,-73.7295,62.8918,481.0556,17.8317,67.0358,1.5646,154.1562],[81.5,-125.9127,-75.5907,61.7659,481.9583,17.4335,67.0205,1.534,153.5316],[81.5333,-124.4338,-77.3898,60.6562,482.844,17.0412,67.015,1.507,152.9013],[81.5667,-122.9273,-79.149,59.5521,483.7192,16.6541,67.0153,1.4838,152.2707],[81.6,-121.3923,-80.8817,58.4473,484.5888,16.2709,67.0191,1.4645,151.6437],[81.6333,-119.8287,-82.5937,57.3396,485.4564,15.8906,67.025,1.4489,151.0229],[81.6667,-118.2367,-84.2865,56.229,486.3244,15.5124,67.0324,1.4368,150.4096],[81.7,-116.6166,-85.9596,55.1167,487.1941,15.1356,67.0412,1.4279,149.8044],[81.7333,-114.9689,-87.6112,54.0043,488.0663,14.7594,67.0511,1.4218,149.2075],[81.7667,-113.2938,-89.2395,52.8936,488.9412,14.3836,67.0622,1.4182,148.6187],[81.8,-111.5917,-90.8427,51.7864,489.8189,14.008,67.0744,1.4168,148.0378],[81.8333,-109.8625,-92.4191,50.6841,490.6995,13.6326,67.0879,1.4171,147.4642],[81.8667,-108.1063,-93.9671,49.5885,491.583,13.2575,67.1026,1.4189,146.8973],[81.9,-106.3226,-95.4854,48.5009,492.4695,12.8831,67.1184,1.4219,146.3361],[81.9333,-104.5112,-96.9724,47.4227,493.3592,12.5097,67.1355,1.4259,145.7799],[81.9667,-102.6714,-98.4269,46.3552,494.2522,12.1378,67.1538,1.4308,145.2274],[82.0,-100.8026,-99.8476,45.2998,495.1488,11.768,67.1732,1.4363,144.6775],[82.0333,-98.9042,-101.233,44.2577,496.0494,11.4009,67.194,1.4423,144.1289],[82.0667,-96.9754,-102.5818,43.2303,496.954,11.0372,67.2159,1.449,143.5802],[82.1,-95.0157,-103.8922,42.2191,497.8632,10.6774,67.2391,1.4561,143.03],[82.1333,-93.0246,-105.1625,41.2257,498.777,10.3225,67.2635,1.4637,142.4767],[82.1667,-91.0016,-106.3909,40.2518,499.6958,9.973,67.2891,1.4718,141.9188],[82.2,-88.9467,-107.5751,39.2991,500.6198,9.6297,67.316,1.4805,141.3548],[82.2333,-86.86,-108.713,38.3696,501.5492,9.2934,67.3441,1.4899,140.783],[82.2667,-84.7417,-109.8023,37.4654,502.4841,8.965,67.3735,1.5,140.2017],[82.3,-82.5924,-110.8403,36.5886,503.4246,8.6451,67.4042,1.5112,139.6095],[82.3333,-80.4129,-111.8248,35.7414,504.3708,8.3346,67.4361,1.5236,139.0045],[82.3667,-78.204,-112.7531,34.9259,505.3229,8.0343,67.4693,1.5377,138.3852],[82.4,-75.9667,-113.6228,34.1444,506.281,7.7448,67.5038,1.5537,137.7498],[82.4333,-73.7021,-114.4316,33.399,507.2453,7.467,67.5396,1.5722,137.0967],[82.4667,-71.4112,-115.1772,32.6917,508.2162,7.2014,67.5767,1.5938,136.4242],[82.5,-69.0948,-115.8575,32.0246,509.1939,6.9487,67.615,1.619,135.7305],[82.5333,-66.7536,-116.4703,31.3995,510.1792,6.7094,67.6547,1.6486,135.0138],[82.5667,-64.3881,-117.0138,30.8182,511.173,6.4838,67.6958,1.6834,134.2721],[82.6,-61.9979,-117.4854,30.2821,512.1765,6.2723,67.7384,1.7238,133.5027],[82.6333,-59.5816,-117.8819,29.7924,513.1919,6.0749,67.7831,1.7706,132.7018],[82.6667,-57.1354,-118.1978,29.3497,514.222,5.8916,67.831,1.8243,131.8624],[82.7,-54.6517,-118.4236,28.9532,515.2706,5.7224,67.8845,1.8853,130.9727],[82.7333,-52.117,-118.5444,28.6006,516.3429,5.5668,67.9479,1.9537,130.0136],[82.7667,-49.5121,-118.5393,28.2873,517.4584,5.4245,68.027,2.0294,128.959],[82.8,-46.8134,-118.383,28.0069,518.636,5.2948,68.1295,2.1123,127.7779],[82.8333,-43.9977,-118.0508,27.7523,519.8857,5.1772,68.2633,2.2018,126.4413],[82.8667,-41.048,-117.5239,27.5164,521.2158,5.0708,68.4347,2.2973,124.9296],[82.9,-37.9589,-116.794,27.294,522.632,4.9749,68.6479,2.398,123.2384],[82.9333,-34.7382,-115.8654,27.0816,524.1372,4.8887,68.904,2.5029,121.3803],[82.9667,-31.4049,-114.7535,26.8778,525.7315,4.8112,69.2016,2.6112,119.3826],[83.0,-27.9852,-113.4812,26.6826,527.4127,4.7418,69.5374,2.7217,117.2813],[83.0333,-24.5068,-112.0754,26.4963,529.1772,4.6796,69.907,2.8337,115.1159],[83.0667,-20.9947,-110.563,26.3197,531.021,4.6239,70.3055,2.9462,112.924],[83.1,-17.4682,-108.9689,26.1531,532.9399,4.5742,70.728,3.0588,110.7391],[83.1333,-13.9403,-107.3148,25.9967,534.9301,4.5301,71.1692,3.1709,108.5898],[83.1667,-10.4192,-105.6195,25.8506,536.9885,4.4916,71.6239,3.2822,106.5006],[83.2,-6.9106,-103.9003,25.7149,539.1126,4.459,72.087,3.3926,104.4939],[83.2333,-3.4211,-102.1745,25.5897,541.301,4.4331,72.5533,3.5022,102.592],[83.2667,0.0391,-100.461,25.4757,543.5528,4.4156,73.0176,3.611,100.8179],[83.3,3.4545,-98.7814,25.3741,545.8685,4.4088,73.4748,3.7195,99.1959],[83.3333,6.8043,-97.1597,25.2871,548.2484,4.4161,73.9201,3.828,97.7496],[83.3667,10.0656,-95.6206,25.2197,550.6927,4.4417,74.3489,3.937,96.609],[83.4,13.2174,-94.1862,25.1814,553.1997,4.4909,74.7576,4.0469,96.4283],[83.4333,16.247,-92.8717,25.1895,555.765,4.5698,75.1443,4.1582,97.2624],[83.4667,19.1545,-91.6818,25.2713,558.3808,4.6853,75.509,4.2711,99.0155],[83.5,21.9551,-90.6088,25.4635,561.036,4.8444,75.8541,4.3859,101.5604],[83.5333,24.6745,-89.6346,25.808,563.7515,5.0542,76.1841,4.5026,104.75],[83.5667,27.3416,-88.7357,26.344,566.5578,5.3211,76.5042,4.6209,108.4277],[83.6,29.9797,-87.8899,27.0995,569.4564,5.6503,76.819,4.7405,112.4353],[83.6333,32.6005,-87.0801,28.0865,572.4482,6.0456,77.1319,4.8607,116.6172],[83.6667,35.2035,-86.2969,29.3006,575.5337,6.5085,77.4441,4.9808,120.8214],[83.7,37.7792,-85.5367,30.7249,578.7129,7.0383,77.7554,5.0996,124.9013],[83.7333,40.3143,-84.7994,32.3366,581.9847,7.6312,78.0646,5.2161,128.7176],[83.7667,42.7958,-84.0866,34.1113,585.3477,8.2811,78.3695,5.3287,132.1413],[83.8,45.2131,-83.3997,36.0274,588.7992,8.9786,78.668,5.4362,135.0571],[83.8333,47.5581,-82.7397,38.0666,592.3358,9.7123,78.9577,5.5369,137.3656],[83.8667,49.8232,-82.1079,40.2134,595.9527,10.4684,79.2362,5.6294,138.9856],[83.9,51.9992,-81.5058,42.4532,599.6443,11.2315,79.5011,5.7121,139.8556],[83.9333,54.0727,-80.9364,44.7691,603.4036,11.9857,79.75,5.7836,140.0],[83.9667,56.0246,-80.4039,47.1395,607.2223,12.7147,79.9804,5.8423,140.0],[84.0,57.8296,-79.9146,49.5366,611.0911,13.4033,80.1898,5.887,140.0],[84.0333,59.4571,-79.4759,51.9262,614.9993,14.038,80.3755,5.9165,140.0],[84.0667,60.8727,-79.0966,54.2711,618.9351,14.6079,80.534,5.9297,140.0],[84.1,62.0386,-78.7867,56.5361,622.8859,15.1051,80.6606,5.9258,141.363],[84.1333,62.9138,-78.5576,58.695,626.8379,15.5256,80.7482,5.904,149.2679],[84.1667,63.4524,-78.4233,60.7374,630.7768,15.8692,80.7869,5.8639,163.3196],[84.2,63.6036,-78.4004,62.6721,634.6876,16.1394,80.7633,5.8052,182.4349],[84.2333,63.3141,-78.5079,64.5256,638.5551,16.3432,80.6621,5.728,205.4783],[84.2667,62.5353,-78.7644,66.3335,642.364,16.4905,80.4686,5.6324,231.2702],[84.3,61.2334,-79.1854,68.1302,646.0995,16.5929,80.1714,5.5191,258.6023],[84.3333,59.3981,-79.7795,69.9388,649.7468,16.6632,79.7651,5.3887,286.2589],[84.3667,57.0475,-80.547,71.7666,653.2922,16.7143,79.25,5.2422,313.0417],[84.4,54.2266,-81.4795,73.6062,656.7228,16.7583,78.6319,5.081,337.7939],[84.4333,51.0011,-82.5617,75.4403,660.027,16.8058,77.9198,4.9063,359.418],[84.4667,47.4487,-83.774,77.2475,663.1945,16.865,77.1249,4.7199,376.8865],[84.5,43.6491,-85.0956,79.0075,666.2166,16.9423,76.2595,4.5235,389.2421],[84.5333,39.6755,-86.5073,80.7038,669.0864,17.0412,75.336,4.319,395.5935],[84.5667,35.5892,-87.9933,82.3254,671.7984,17.1631,74.3671,4.1084,395.2552],[84.6,31.4366,-89.543,83.8667,674.3491,17.3076,73.3655,3.8937,392.5484],[84.6333,27.2505,-91.1507,85.3253,676.7369,17.4723,72.3438,3.6768,389.7912],[84.6667,23.0538,-92.8148,86.7008,678.9614,17.6541,71.3147,3.4598,386.9945],[84.7,18.8651,-94.5362,87.9925,681.0242,17.8489,70.291,3.2444,384.164],[84.7333,14.7043,-96.316,89.1974,682.9281,18.0525,69.2853,3.0323,381.3049],[84.7667,10.5985,-98.1537,90.309,684.6775,18.2607,68.3103,2.8248,378.4247],[84.8,6.5838,-100.0464,91.3174,686.2776,18.4696,67.3783,2.6232,375.5344],[84.8333,2.7057,-101.9883,92.209,687.7347,18.6756,66.5012,2.4283,372.649],[84.8667,-0.9854,-103.9734,92.9688,689.0558,18.8759,65.6894,2.2409,369.7831],[84.9,-4.4417,-105.9996,93.5814,690.2486,19.0681,64.951,2.0612,366.9458],[84.9333,-7.6275,-108.0742,94.033,691.3568,19.2506,64.2896,1.8895,364.1329],[84.9667,-10.5271,-110.218,94.3133,692.4067,19.4221,63.7034,1.7258,361.3219],[85.0,-13.1489,-112.4656,94.4165,693.3837,19.582,63.1845,1.5698,358.4718],[85.0333,-15.5217,-114.8599,94.3415,694.2779,19.7299,62.7205,1.4214,355.5295],[85.0667,-17.6854,-117.442,94.0917,695.0833,19.8659,62.2971,1.2804,352.4422],[85.1,-19.6811,-120.242,93.6744,695.7973,19.9903,61.901,1.1467,349.1691],[85.1333,-21.5425,-123.2722,93.0996,696.4203,20.1036,61.5223,1.0202,345.6892],[85.1667,-23.2932,-126.527,92.3798,696.955,20.2065,61.1546,0.9009,342.0022],[85.2,-24.9482,-129.9862,91.529,697.4061,20.2998,60.7945,0.7889,338.1244],[85.2333,-26.5171,-133.6209,90.5623,697.7795,20.3842,60.441,0.6844,334.0826],[85.2667,-28.0068,-137.3981,89.4951,698.0815,20.4605,60.0939,0.5878,329.9082],[85.3,-29.4238,-141.285,88.3427,698.319,20.5295,59.7535,0.4991,325.6328],[85.3333,-30.7752,-145.2514,87.1194,698.499,20.5919,59.4202,0.4188,321.2855],[85.3667,-32.0687,-149.2713,85.8379,698.6285,20.6486,59.0947,0.3471,316.8906],[85.4,-33.3135,-153.3243,84.5092,698.7143,20.7,58.7775,0.2841,312.467],[85.4333,-34.5192,-157.395,83.1422,698.7634,20.7468,58.4693,0.2298,308.028],[85.4667,-35.6961,-161.473,81.7438,698.7827,20.7897,58.1705,0.1843,303.5817],[85.5,-36.8553,-165.5513,80.3193,698.779,20.8291,57.8818,0.1473,299.1325],[85.5333,-38.0079,-169.6249,78.8731,698.7584,20.8656,57.6038,0.1184,294.6823],[85.5667,-39.1652,-173.689,77.409,698.727,20.8997,57.3369,0.097,290.2332],[85.6,-40.3386,-177.7364,75.9316,698.6891,20.9318,57.0819,0.0822,285.7886],[85.6333,-41.5392,-181.7566,74.4467,698.6519,20.9625,56.8392,0.0729,281.3562],[85.6667,-42.7777,-185.733,72.9618,698.622,20.9921,56.6095,0.0674,276.9489],[85.7,-44.064,-189.6429,71.4872,698.6035,21.0211,56.3934,0.0637,272.5867],[85.7333,-45.4075,-193.4563,70.0359,698.6004,21.0501,56.1913,0.0591,268.2966],[85.7667,-46.8163,-197.1367,68.6234,698.6174,21.0795,56.004,0.0505,264.1128],[85.8,-48.2971,-200.6423,67.2676,698.6593,21.1101,55.8319,0.034,260.0755],[85.8333,-49.855,-203.9277,65.988,698.731,21.1427,55.6757,0.0052,256.2295],[85.8667,-51.4936,-206.9462,64.8048,698.8375,21.1783,55.5362,-0.0407,252.6214],[85.9,-53.2151,-209.6526,63.7384,698.9828,21.2186,55.4144,-0.1093,249.298],[85.9333,-55.0215,-212.0044,62.8087,699.1693,21.2654,55.3127,-0.2058,246.3042],[85.9667,-56.9159,-213.9629,62.0364,699.3949,21.3212,55.2357,-0.3357,243.6822],[86.0,-58.9057,-215.491,61.4448,699.6505,21.3891,55.1926,-0.5037,241.1535],[86.0333,-61.0055,-216.5503,61.0633,699.9149,21.473,55.1999,-0.7136,237.5685],[86.0667,-63.2389,-217.0971,60.9294,700.1518,21.577,55.2822,-0.9679,233.0794],[86.1,-65.6381,-217.0814,61.0883,700.3064,21.706,55.4715,-1.2671,227.9348],[86.1333,-68.2388,-216.4502,61.5875,700.306,21.8652,55.8022,-1.6097,222.3279],[86.1667,-71.0725,-215.1559,62.4665,700.0633,22.0595,56.3044,-1.9918,216.3934],[86.2,-74.1577,-213.167,63.7472,699.4821,22.2937,56.9976,-2.4071,210.207],[86.2333,-77.494,-210.4784,65.4258,698.4671,22.572,57.8881,-2.847,203.7922],[86.2667,-81.0606,-207.1163,67.4713,696.9334,22.8973,58.969,-3.301,197.1389],[86.3,-84.8193,-203.1379,69.8286,694.8181,23.2712,60.224,-3.7574,190.2293],[86.3333,-88.7208,-198.6249,72.4265,692.0895,23.6937,61.6311,-4.2035,183.0689],[86.3667,-92.7126,-193.6734,75.1868,688.7547,24.1627,63.1648,-4.6268,175.7151],[86.4,-96.7459,-188.3818,78.033,684.8634,24.6742,64.7989,-5.0159,168.2986],[86.4333,-100.7821,-182.8393,80.8975,680.5072,25.2222,66.5062,-5.3604,161.0344],[86.4667,-104.796,-177.1168,83.7261,675.8117,25.7988,68.2596,-5.6525,154.2227],[86.5,-108.7774,-171.2615,86.4792,670.9215,26.3945,70.0321,-5.8869,148.2436],[86.5333,-112.7303,-165.2961,89.1304,665.9794,26.9986,71.7965,-6.0609,143.5483],[86.5667,-116.6699,-159.2218,91.6622,661.1037,27.5996,73.5255,-6.1749,140.6516],[86.6,-120.6183,-153.0243,94.0619,656.3743,28.1855,75.1921,-6.2316,140.0],[86.6333,-124.5999,-146.6818,96.316,651.8306,28.7445,76.7691,-6.236,140.0],[86.6667,-128.6363,-140.1726,98.406,647.4821,29.2649,78.2298,-6.1949,140.0],[86.7,-132.7437,-133.4797,100.3059,643.3245,29.7361,79.5479,-6.1161,140.0],[86.7333,-136.9309,-126.591,101.9823,639.3519,30.1481,80.699,-6.008,140.0],[86.7667,-141.2011,-119.4911,103.3965,635.5618,30.4924,81.6621,-5.8789,140.0],[86.8,-145.5556,-112.1474,104.5094,631.953,30.7616,82.4227,-5.7369,140.0],[86.8333,-149.9996,-104.4947,105.2878,628.5213,30.95,82.9757,-5.5888,140.0],[86.8667,-154.5448,-96.4286,105.7098,625.2563,31.053,83.3274,-5.4406,140.0],[86.9,-159.209,-87.8181,105.7686,622.1401,31.0675,83.4947,-5.2965,140.0],[86.9333,-164.0101,-78.5357,105.4722,619.1481,30.9921,83.502,-5.1595,140.0],[86.9667,-168.9574,-68.4951,104.841,616.2507,30.8267,83.3761,-5.0309,140.0],[87.0,-174.0454,-57.6778,103.904,613.4145,30.5728,83.1414,-4.9107,140.0],[87.0333,-179.2527,-46.1386,102.6948,610.6041,30.2336,82.8177,-4.7974,140.0],[87.0667,-184.5464,-33.9885,101.2493,607.7846,29.8137,82.42,-4.6886,140.0],[87.1,-189.8904,-21.3668,99.6024,604.9274,29.3196,81.9599,-4.5812,140.4702],[87.1333,-195.2523,-8.413,97.7869,602.0168,28.7596,81.4465,-4.4716,143.0702],[87.1667,-200.6094,4.7522,95.8307,599.0554,28.1434,80.8883,-4.3562,147.4063],[87.2,-205.9494,18.0352,93.7568,596.0656,27.4819,80.293,-4.2317,152.9017],[87.2333,-211.269,31.365,91.5833,593.0857,26.7875,79.6684,-4.0952,159.0298],[87.2667,-216.5689,44.6827,89.3253,590.1628,26.0729,79.0223,-3.945,165.3187],[87.3,-221.8483,57.9248,86.9975,587.3451,25.3512,78.3622,-3.7801,171.3559],[87.3333,-227.0992,71.0091,84.6168,584.6763,24.6352,77.6959,-3.6007,176.7961],[87.3667,-232.3026,83.8247,82.2049,582.1915,23.9369,77.031,-3.4081,181.3721],[87.4,-237.428,96.2309,79.7887,579.9157,23.2671,76.3749,-3.2045,184.9058],[87.4333,-242.4357,108.0677,77.3993,577.8631,22.6348,75.7347,-2.9931,187.3145],[87.4667,-247.2841,119.1773,75.0679,576.0375,22.0474,75.1166,-2.7773,188.6058],[87.5,-251.9374,129.4328,72.8208,574.4337,21.5099,74.5251,-2.5613,188.8589],[87.5333,-256.3747,138.7666,70.6736,573.0386,21.0254,73.9623,-2.349,188.1914],[87.5667,-260.5947,147.1882,68.6281,571.8336,20.595,73.4271,-2.1443,186.7219],[87.6,-264.6147,154.7812,66.6724,570.797,20.218,72.9152,-1.9509,184.5404],[87.6333,-268.4632,161.6786,64.7861,569.9054,19.8922,72.4204,-1.7717,181.7003],[87.6667,-272.1708,168.027,62.947,569.1357,19.6139,71.9361,-1.6093,178.2319],[87.7,-275.7619,173.9543,61.1377,568.4661,19.3788,71.4564,-1.4657,174.1666],[87.7333,-279.2517,179.5532,59.348,567.8763,19.1817,70.9776,-1.3419,169.558],[87.7667,-282.6477,184.8826,57.5741,567.3478,19.0171,70.4978,-1.2388,164.4897],[87.8,-285.9541,189.978,55.8161,566.8639,18.8794,70.0165,-1.1565,159.0714],[87.8333,-289.1751,194.8641,54.0746,566.4088,18.7632,69.5344,-1.0946,153.4293],[87.8667,-292.318,199.5637,52.349,565.9683,18.663,69.0525,-1.0525,147.6984],[87.9,-295.3935,204.1013,50.6363,565.5292,18.574,68.5719,-1.0291,142.0218],[87.9333,-298.4156,208.5043,48.9317,565.08,18.4917,68.094,-1.0234,136.4838],[87.9667,-301.4,212.8011,47.2287,564.6102,18.412,67.62,-1.0338,131.0586],[88.0,-304.3624,217.0191,45.5204,564.111,18.3317,67.1512,-1.059,125.7152],[88.0333,-307.3172,221.183,43.8004,563.5743,18.2479,66.689,-1.0972,120.4259],[88.0667,-310.2756,225.312,42.0641,562.9928,18.1583,66.2347,-1.1469,115.1698],[88.1,-313.2439,229.4187,40.3096,562.3592,18.0614,65.7894,-1.2064,109.9347],[88.1333,-316.2228,233.5081,38.5385,561.667,17.9561,65.3547,-1.274,104.719],[88.1667,-319.2066,237.5764,36.7562,560.91,17.8419,64.9316,-1.3481,99.5323],[88.2,-322.1833,241.6121,34.9727,560.0829,17.7189,64.5217,-1.4272,94.3949],[88.2333,-325.1348,245.5967,33.2017,559.1818,17.5878,64.126,-1.5098,89.337],[88.2667,-328.0381,249.5059,31.4603,558.2048,17.4495,63.7461,-1.5945,84.3959],[88.3,-330.8673,253.312,29.7677,557.152,17.3054,63.383,-1.6802,79.6135],[88.3333,-333.5949,256.9864,28.1442,556.0264,17.1571,63.0383,-1.766,75.032],[88.3667,-336.1943,260.5016,26.6097,554.8332,17.0064,62.713,-1.8511,70.6911],[88.4,-338.642,263.834,25.1818,553.5798,16.8551,62.4086,-1.9351,66.6236],[88.4333,-340.9194,266.9659,23.8746,552.275,16.7046,62.126,-2.0177,62.8528],[88.4667,-343.0149,269.887,22.6974,550.9277,16.5562,61.8662,-2.0991,59.39],[88.5,-344.9254,272.5958,21.653,549.5455,16.4106,61.6295,-2.1795,56.2337],[88.5333,-346.6569,275.0992,20.737,548.1334,16.2683,61.4153,-2.2593,53.3696],[88.5667,-348.2244,277.4115,19.938,546.6934,16.1287,61.2221,-2.3391,50.7731],[88.6,-349.6496,279.5523,19.2383,545.2237,15.991,61.047,-2.4197,48.4135],[88.6333,-350.9577,281.5423,18.6174,543.7195,15.8537,60.8866,-2.5017,46.2586],[88.6667,-352.1727,283.4012,18.0548,542.1743,15.7147,60.7371,-2.5857,44.2793],[88.7,-353.3144,285.1451,17.5335,540.5808,15.5717,60.5952,-2.6725,42.4529],[88.7333,-354.3971,286.7863,17.0415,538.9327,15.422,60.4586,-2.7624,40.7626],[88.7667,-355.43,288.3343,16.5714,537.2248,15.263,60.3258,-2.8559,39.1965],[88.8,-356.4189,289.7972,16.1189,535.4535,15.0919,60.1959,-2.9532,37.7455],[88.8333,-357.368,291.183,15.6819,533.6166,14.9063,60.0687,-3.0543,36.4011],[88.8667,-358.2813,292.4999,15.2588,531.7125,14.7037,59.9442,-3.1593,35.155],[88.9,-359.1629,293.7567,14.8482,529.7394,14.4824,59.8224,-3.2679,33.9985],[88.9333,-360.0174,294.963,14.4485,527.6953,14.2408,59.7035,-3.3798,32.9229],[88.9667,-360.8495,296.1279,14.058,525.5771,13.9779,59.5875,-3.4944,31.92],[89.0,-361.6639,297.2608,13.6751,523.3814,13.6931,59.4745,-3.6112,30.9824],[89.0333,-362.4647,298.3703,13.2983,521.104,13.3863,59.3648,-3.7294,30.1039],[89.0667,-363.2557,299.4642,12.9266,518.7409,13.0582,59.2585,-3.8482,29.2798],[89.1,-364.0396,300.5492,12.5592,516.2887,12.7096,59.1556,-3.9668,28.5068],[89.1333,-364.818,301.6311,12.1961,513.745,12.3422,59.0563,-4.084,27.7831],[89.1667,-365.5917,302.7142,11.8377,511.109,11.958,58.9607,-4.1991,27.1082],[89.2,-366.3602,303.802,11.4851,508.3817,11.5598,58.869,-4.311,26.4826],[89.2333,-367.1219,304.8968,11.1399,505.5666,11.1506,58.7812,-4.4189,25.9074],[89.2667,-367.8745,305.9998,10.8042,502.669,10.7343,58.6975,-4.5221,25.3838],[89.3,-368.6151,307.1118,10.4804,499.6961,10.3149,58.6181,-4.62,24.9132],[89.3333,-369.3404,308.233,10.1708,496.6565,9.8972,58.543,-4.7121,24.4964],[89.3667,-370.0472,309.3631,9.878,493.56,9.4861,58.4724,-4.7981,24.1336],[89.4,-370.7325,310.5022,9.604,490.416,9.0872,58.4064,-4.878,23.8247],[89.4333,-371.3938,311.6502,9.3507,487.2338,8.7061,58.3451,-4.9517,23.5686],[89.4667,-372.0294,312.8077,9.1195,484.0213,8.3491,58.2887,-5.0193,23.3642],[89.5,-372.6383,313.9761,8.9113,480.7846,8.0226,58.2373,-5.0807,23.2101],[89.5333,-373.2205,315.1577,8.7264,477.5276,7.7331,58.191,-5.136,23.1054],[89.5667,-373.7768,316.3556,8.5652,474.2518,7.4873,58.1502,-5.1848,23.0493],[89.6,-374.3085,317.5745,8.4277,470.9559,7.2921,58.1153,-5.2268,23.042],[89.6333,-374.8175,318.82,8.3148,467.6361,7.1539,58.0876,-5.2611,23.0849],[89.6667,-375.3061,320.0997,8.2287,464.2869,7.0789,58.0699,-5.2867,23.1807],[89.7,-375.7769,321.4228,8.1742,460.9015,7.0725,58.0678,-5.3023,23.3338],[89.7333,-376.2328,322.8007,8.1599,457.4739,7.1391,58.0909,-5.3063,23.5513],[89.7667,-376.6767,324.2464,8.1988,454.0006,7.2818,58.1533,-5.297,23.8432],[89.8,-377.1116,325.7728,8.3067,450.4837,7.502,58.2724,-5.2727,24.2228],[89.8333,-377.5399,327.3901,8.4995,446.9321,7.7992,58.4662,-5.2318,24.706],[89.8667,-377.9633,329.1029,8.7899,443.3636,8.171,58.7499,-5.1729,25.3096],[89.9,-378.3821,330.9085,9.1841,439.8037,8.6128,59.1331,-5.095,26.0477],[89.9333,-378.7957,332.7968,9.6813,436.2839,9.1183,59.6187,-4.9977,26.9289],[89.9667,-379.2027,334.752,10.2742,432.8384,9.6793,60.2036,-4.881,27.9544],[90.0,-379.6013,336.7558,10.9518,429.5001,10.286,60.8805,-4.7456,29.1176],[90.0333,-379.99,338.7901,11.7011,426.2969,10.9278,61.6398,-4.5926,30.4064],[90.0667,-380.3677,340.8394,12.5097,423.2499,11.5933,62.4706,-4.4237,31.8052],[90.1,-380.7339,342.8923,13.3667,420.3722,12.2709,63.3616,-4.241,33.2984],[90.1333,-381.0888,344.9419,14.2636,417.6693,12.9492,64.3012,-4.0467,34.8722],[90.1667,-381.4333,346.9854,15.1944,415.1409,13.6169,65.2779,-3.8434,36.5154],[90.2,-381.7682,349.0222,16.1548,412.7826,14.2635,66.2801,-3.6332,38.2198],[90.2333,-382.0946,351.0528,17.1416,410.5881,14.8793,67.2961,-3.4185,39.9784],[90.2667,-382.413,353.076,18.1511,408.5508,15.4555,68.3145,-3.2012,41.7837],[90.3,-382.7233,355.0871,19.1784,406.6645,15.9842,69.3236,-2.9828,43.6257],[90.3333,-383.0246,357.0758,20.2159,404.9233,16.4586,70.3119,-2.7644,45.4892],[90.3667,-383.315,359.0253,21.2523,403.3212,16.873,71.2677,-2.5468,47.5859],[90.4,-383.5916,360.9123,22.2725,401.8509,17.223,72.1795,-2.3304,51.1622],[90.4333,-383.8508,362.7074,23.258,400.5046,17.5051,73.0357,-2.1151,56.1141],[90.4667,-384.0884,364.3776,24.1875,399.2741,17.7172,73.8248,-1.9009,62.114],[90.5,-384.2996,365.8891,25.0388,398.1533,17.8584,74.5352,-1.6872,68.8649],[90.5333,-384.4789,367.2113,25.7907,397.1391,17.9289,75.1557,-1.4738,76.1064],[90.5667,-384.6185,368.3213,26.4255,396.2332,17.9301,75.6753,-1.2603,83.6166],[90.6,-384.707,369.2078,26.9305,395.442,17.8641,76.0841,-1.0465,91.2105],[90.6333,-384.7266,369.8752,27.3003,394.7759,17.7339,76.3738,-0.8324,98.7329],[90.6667,-384.652,370.3438,27.5365,394.2482,17.5433,76.5385,-0.6186,106.0486],[90.7,-384.4513,370.6475,27.6469,393.8732,17.2961,76.5756,-0.4057,113.0309],[90.7333,-384.0903,370.8272,27.6434,393.6636,16.9965,76.486,-0.1947,119.5508],[90.7667,-383.5393,370.9234,27.5391,393.6277,16.6487,76.2743,0.013,125.4685],[90.8,-382.7788,370.9695,27.3465,393.7668,16.2565,75.9475,0.2157,130.6279],[90.8333,-381.8037,370.9892,27.0768,394.0739,15.8237,75.5148,0.4116,134.8537],[90.8667,-380.6233,370.9967,26.7403,394.5339,15.3535,74.9865,0.5984,137.9493],[90.9,-379.2593,370.9991,26.3469,395.1273,14.8489,74.3734,0.7738,139.6968],[90.9333,-377.7414,370.9998,25.9065,395.8342,14.3128,73.6866,0.9354,140.0],[90.9667,-376.1031,371.0,25.429,396.6399,13.7478,72.9371,1.0809,140.0],[91.0,-374.3776,371.0,24.9241,397.5383,13.157,72.1362,1.2075,140.0],[91.0333,-372.5948,371.0,24.4,398.5326,12.5436,71.2951,1.3132,140.0],[91.0667,-370.7786,371.0,23.8635,399.631,11.9116,70.4249,1.3957,140.0],[91.1,-368.9465,371.0,23.3194,400.8395,11.2657,69.5368,1.4534,140.1265],[91.1333,-367.1095,371.0,22.7705,402.1522,10.6114,68.642,1.4851,140.802],[91.1667,-365.2732,371.0,22.2183,403.5447,9.9548,67.7517,1.4903,141.8761],[91.2,-363.4405,371.0,21.663,404.9731,9.3027,66.877,1.4694,143.1623],[91.2333,-361.6128,371.0,21.1046,406.3809,8.6621,66.0291,1.4237,144.501],[91.2667,-359.7932,371.0,20.5434,407.7077,8.0399,65.2193,1.3552,145.7594],[91.3,-357.9879,370.9999,19.9806,408.8998,7.4423,64.4586,1.2671,146.833],[91.3333,-356.2072,370.9997,19.4185,409.9173,6.8749,63.7581,1.1631,147.6461],[91.3667,-354.4656,370.9989,18.8608,410.7373,6.342,63.1283,1.0476,148.1533],[91.4,-352.7803,370.9965,18.3118,411.3549,5.8462,62.5792,0.9251,148.3387],[91.4333,-351.1685,370.9899,17.7762,411.7812,5.3891,62.1184,0.8003,148.2116],[91.4667,-349.6438,370.9742,17.2574,412.04,4.9703,61.7504,0.6776,147.7995],[91.5,-348.2119,370.9409,16.7568,412.1634,4.5884,61.4744,0.561,147.139],[91.5333,-346.8685,370.8776,16.2729,412.1872,4.2407,61.2836,0.4537,146.2676],[91.5667,-345.5994,370.7691,15.8013,412.1454,3.9237,61.1658,0.3582,145.2254],[91.6,-344.3842,370.5991,15.336,412.0676,3.6332,61.1053,0.2762,144.1363],[91.6333,-343.2016,370.3535,14.871,411.976,3.3652,61.0863,0.2085,143.0297],[91.6667,-342.0338,370.0218,14.4012,411.8858,3.1153,61.0954,0.1551,141.8842],[91.7,-340.8692,369.5985,13.9237,411.8062,2.8797,61.1233,0.1155,140.6864],[91.7333,-339.7023,369.0822,13.4376,411.742,2.6546,61.1639,0.0888,139.4308],[91.7667,-338.5323,368.4749,12.9432,411.6957,2.4372,61.2142,0.0734,138.1175],[91.8,-337.3613,367.7808,12.4422,411.6683,2.2248,61.2727,0.068,136.7504],[91.8333,-336.1928,367.0052,11.9365,411.6602,2.0156,61.3384,0.071,135.3358],[91.8667,-335.0309,366.1545,11.4282,411.6714,1.8081,61.411,0.0807,133.8806],[91.9,-333.8798,365.2353,10.9196,411.702,1.6011,61.49,0.096,132.3923],[91.9333,-332.7432,364.2544,10.4128,411.7518,1.3941,61.5751,0.1154,130.8782],[91.9667,-331.6245,363.2185,9.9096,411.8206,1.1866,61.6659,0.1381,129.3452],[92.0,-330.5263,362.1339,9.4116,411.9083,0.9784,61.762,0.1632,127.7996],[92.0333,-329.4509,361.0062,8.9203,412.0147,0.7696,61.8631,0.19,126.2468],[92.0667,-328.3998,359.8406,8.4366,412.1396,0.5603,61.9689,0.2181,124.6914],[92.1,-327.3737,358.6412,7.9612,412.283,0.3506,62.079,0.247,123.1369],[92.1333,-326.3733,357.4113,7.4949,412.4448,0.1408,62.1929,0.2766,121.5861],[92.1667,-325.3987,356.1536,7.0378,412.6253,-0.0687,62.3105,0.3067,120.0411],[92.2,-324.4497,354.8701,6.5902,412.8245,-0.2775,62.4313,0.337,118.5035],[92.2333,-323.5265,353.5623,6.1524,413.0429,-0.4853,62.5549,0.3675,116.9744],[92.2667,-322.6289,352.2313,5.7246,413.2807,-0.6915,62.681,0.398,115.4553],[92.3,-321.7574,350.8785,5.3072,413.5385,-0.8956,62.8093,0.4286,113.9475],[92.3333,-320.9128,349.5052,4.9008,413.8166,-1.0969,62.9394,0.459,112.453],[92.3667,-320.0963,348.1134,4.5062,414.1155,-1.2948,63.071,0.4891,110.9746],[92.4,-319.3098,346.7054,4.1244,414.4354,-1.4885,63.2036,0.519,109.5156],[92.4333,-318.5555,345.2846,3.7568,414.7764,-1.677,63.337,0.5483,108.0807],[92.4667,-317.8365,343.855,3.405,415.1384,-1.8596,63.4707,0.5771,106.675],[92.5,-317.1561,342.4218,3.0709,415.5211,-2.0353,63.6045,0.6052,105.3049],[92.5333,-316.518,340.9908,2.7564,415.9236,-2.203,63.7379,0.6326,103.9772],[92.5667,-315.9261,339.5686,2.4636,416.3449,-2.3617,63.8706,0.6591,102.6993],[92.6,-315.3841,338.1623,2.1947,416.7838,-2.5104,64.0023,0.6848,101.4789],[92.6333,-314.8959,336.7792,1.9517,417.2387,-2.6482,64.1327,0.7096,100.3233],[92.6667,-314.4647,335.4266,1.7366,417.7079,-2.7743,64.2612,0.7336,99.2395],[92.7,-314.0932,334.111,1.5509,418.1898,-2.8877,64.3878,0.7568,98.2331],[92.7333,-313.783,332.8373,1.3959,418.6829,-2.9879,64.5121,0.7793,97.3081],[92.7667,-313.5341,331.6081,1.2726,419.1864,-3.0744,64.634,0.8012,96.4658],[92.8,-313.3441,330.4221,1.1809,419.6997,-3.1468,64.7537,0.8225,95.7032],[92.8333,-313.2078,329.2738,1.1205,420.2231,-3.205,64.8718,0.8433,95.0132],[92.8667,-313.1174,328.1535,1.0899,420.7573,-3.2489,64.9889,0.8638,94.384],[92.9,-313.0629,327.049,1.0872,421.3034,-3.2787,65.1062,0.8839,93.8014],[92.9333,-313.0343,325.948,1.1101,421.8626,-3.2947,65.2246,0.9036,93.251],[92.9667,-313.0225,324.8405,1.1561,422.436,-3.2973,65.345,0.923,92.7208],[93.0,-313.0207,323.7208,1.2232,423.0243,-3.287,65.4681,0.942,92.203],[93.0333,-313.0245,322.5869,1.3092,423.6275,-3.2642,65.5941,0.9605,91.6935],[93.0667,-313.0315,321.4402,1.4126,424.2451,-3.2296,65.723,0.9785,91.1917],[93.1,-313.0404,320.2841,1.5317,424.8763,-3.1839,65.8546,0.9958,90.6984],[93.1333,-313.0507,319.1224,1.6651,425.5197,-3.1275,65.9888,1.0123,90.2156],[93.1667,-313.0622,317.9594,1.8114,426.1739,-3.061,66.1253,1.0279,89.7452],[93.2,-313.0747,316.7984,1.9693,426.8374,-2.9851,66.2637,1.0425,89.2888],[93.2333,-313.0883,315.6423,2.1375,427.5112,-2.9001,66.4038,1.056,88.8478],[93.2667,-313.1027,314.4934,2.3152,428.1954,-2.8066,66.5453,1.0683,88.4229],[93.3,-313.118,313.3526,2.5013,428.888,-2.7049,66.6878,1.0794,88.0147],[93.3333,-313.1341,312.2204,2.6954,429.5876,-2.5954,66.8312,1.0893,87.6231],[93.3667,-313.151,311.0963,2.897,430.2928,-2.4783,66.975,1.098,87.248],[93.4,-313.1688,309.9793,3.106,431.0029,-2.354,67.1191,1.1056,86.8891],[93.4333,-313.1875,308.8678,3.3222,431.717,-2.2227,67.2631,1.1122,86.5459],[93.4667,-313.2071,307.7601,3.5459,432.4341,-2.0845,67.4066,1.118,86.2179],[93.5,-313.2276,306.6544,3.7774,433.1531,-1.9398,67.5495,1.1234,85.9046],[93.5333,-313.2492,305.549,4.0169,433.8729,-1.7886,67.6915,1.1286,85.606],[93.5667,-313.272,304.4427,4.2648,434.5917,-1.6313,67.8321,1.1342,85.322],[93.6,-313.2959,303.3353,4.5215,435.3081,-1.4681,67.9712,1.1407,85.0527],[93.6333,-313.3211,302.227,4.787,436.0204,-1.2994,68.1085,1.1488,84.7986],[93.6667,-313.3477,301.1196,5.0613,436.7277,-1.1256,68.2435,1.1592,84.5604],[93.7,-313.3757,300.0158,5.3441,437.4295,-0.947,68.3762,1.1728,84.339],[93.7333,-313.4051,298.9199,5.6348,438.1266,-0.7643,68.5061,1.1904,84.1353],[93.7667,-313.436,297.8371,5.9326,438.8209,-0.5782,68.633,1.2131,83.9503],[93.8,-313.4683,296.7742,6.2362,439.516,-0.3892,68.7565,1.2417,83.7848],[93.8333,-313.502,295.7388,6.5439,440.217,-0.198,68.8764,1.2773,83.6394],[93.8667,-313.537,294.7395,6.8539,440.9305,-0.0055,68.9924,1.321,83.5145],[93.9,-313.5731,293.7853,7.1639,441.6639,0.1876,69.1042,1.3736,83.4101],[93.9333,-313.6103,292.8853,7.4715,442.4247,0.3808,69.2115,1.4361,83.3257],[93.9667,-313.6483,292.0483,7.7742,443.2192,0.5735,69.3139,1.5093,83.2604],[94.0,-313.6869,291.2825,8.0694,444.0521,0.7654,69.4113,1.5941,83.2131],[94.0333,-313.7259,290.5952,8.3547,444.9304,0.9565,69.5033,1.691,83.1822],[94.0667,-313.7651,289.9925,8.6279,445.8637,1.1471,69.5896,1.8006,83.166],[94.1,-313.8043,289.4796,8.8871,446.8624,1.3381,69.67,1.9231,83.1628],[94.1333,-313.8433,289.0619,9.131,447.9375,1.5307,69.7443,2.0587,83.171],[94.1667,-313.8821,288.746,9.3592,449.1007,1.7269,69.8125,2.2072,83.1896],[94.2,-313.9206,288.5428,9.5723,450.3641,1.9292,69.8746,2.3683,83.2181],[94.2333,-313.959,288.4681,9.7721,451.7397,2.1407,69.9312,2.5412,83.2569],[94.2667,-313.9975,288.5441,9.9613,453.2393,2.3653,69.9829,2.7251,83.3077],[94.3,-314.0365,288.7961,10.1436,454.8741,2.6074,70.0307,2.9186,83.3734],[94.3333,-314.0763,289.249,10.3225,456.6545,2.8716,70.0757,3.1203,83.4581],[94.3667,-314.1173,289.9225,10.5008,458.5896,3.1629,70.1186,3.3281,83.7093],[94.4,-314.1597,290.8271,10.6805,460.6868,3.4861,70.1601,3.54,84.9313],[94.4333,-314.2037,291.9637,10.8624,462.9515,3.846,70.2007,3.7537,87.1345],[94.4667,-314.2494,293.3236,11.0464,465.3871,4.2466,70.2406,3.9665,90.1788],[94.5,-314.2967,294.891,11.2316,467.9942,4.6909,70.2799,4.1758,93.9201],[94.5333,-314.3455,296.6447,11.417,470.7712,5.1809,70.3185,4.3788,98.2108],[94.5667,-314.3959,298.56,11.6014,473.7132,5.7172,70.3564,4.5726,102.8996],[94.6,-314.4475,300.6106,11.7838,476.813,6.2987,70.3937,4.7544,107.8332],[94.6333,-314.5004,302.7703,11.9631,480.0603,6.9229,70.4302,4.9215,112.8579],[94.6667,-314.5544,305.0137,12.1384,483.4424,7.5854,70.4659,5.0714,117.8226],[94.7,-314.6095,307.3184,12.3092,486.9441,8.2808,70.5009,5.2017,122.5812],[94.7333,-314.6657,309.6648,12.4751,490.5482,9.0022,70.535,5.3103,126.9953],[94.7667,-314.7229,312.0373,12.6358,494.2353,9.7419,70.5681,5.3954,130.9364],[94.8,-314.7812,314.4244,12.7914,497.985,10.492,70.6004,5.4557,134.2875],[94.8333,-314.8409,316.818,12.9422,501.7755,11.2443,70.6317,5.4901,136.9447],[94.8667,-314.9022,319.2138,13.0882,505.5844,11.991,70.662,5.498,138.8176],[94.9,-314.9652,321.6096,13.2301,509.3891,12.725,70.6912,5.4792,139.8306],[94.9333,-315.0305,324.0053,13.3681,513.1673,13.4399,70.7193,5.434,140.0],[94.9667,-315.0984,326.401,13.5026,516.8969,14.1306,70.7463,5.3632,140.0],[95.0,-315.1693,328.7967,13.6338,520.5569,14.793,70.7722,5.2676,140.0],[95.0333,-315.2437,331.1906,13.762,524.1273,15.424,70.7968,5.149,140.0],[95.0667,-315.322,333.5786,13.887,527.5896,16.0215,70.8202,5.009,140.0],[95.1,-315.4048,335.9535,14.0087,530.9269,16.5844,70.8422,4.8497,139.6765],[95.1333,-315.4923,338.3041,14.1267,534.1241,17.1121,70.863,4.6733,137.737],[95.1667,-315.5849,340.6156,14.2404,537.1678,17.6048,70.8824,4.4822,134.147],[95.2,-315.6829,342.8692,14.349,540.0468,18.0629,70.9004,4.2786,129.0595],[95.2333,-315.7864,345.0429,14.4517,542.7516,18.4868,70.9169,4.0648,122.6715],[95.2667,-315.8954,347.1122,14.5474,545.2748,18.8773,70.9319,3.8426,115.2245],[95.3,-316.0098,349.0511,14.6351,547.6109,19.2348,70.9454,3.6138,107.0033],[95.3333,-316.1296,350.8338,14.7139,549.7561,19.5597,70.9573,3.3796,98.3325],[95.3667,-316.2548,352.4363,14.7826,551.7085,19.8518,70.9675,3.141,89.5707],[95.4,-316.3856,353.8387,14.8401,553.5303,20.1109,70.9755,2.8988,81.1021],[95.4333,-316.5239,355.0277,14.8845,555.2957,20.3364,70.9807,2.6533,73.3253],[95.4667,-316.673,355.9999,14.9132,556.9733,20.5275,70.9818,2.4048,66.64],[95.5,-316.8395,356.7642,14.9222,558.5297,20.6832,70.9764,2.1537,61.4354],[95.5333,-317.0333,357.3425,14.9055,559.9345,20.8026,70.9613,1.9003,58.0801],[95.5667,-317.2668,357.7675,14.8561,561.1633,20.8848,70.9326,1.6452,56.8737],[95.6,-317.5537,358.0768,14.7666,562.1994,20.9293,70.8862,1.3894,56.4598],[95.6333,-317.9062,358.3063,14.6306,563.0336,20.9358,70.8191,1.134,56.0645],[95.6667,-318.3334,358.4852,14.4438,563.6632,20.9044,70.729,0.8804,55.6596],[95.7,-318.8397,358.6333,14.2049,564.0905,20.8359,70.6153,0.6303,55.2277],[95.7333,-319.4252,358.7622,13.9151,564.3214,20.7312,70.4784,0.3857,54.7616],[95.7667,-320.0861,358.8781,13.5781,564.364,20.5921,70.3198,0.1485,54.2617],[95.8,-320.8158,358.9835,13.1995,564.2289,20.4204,70.141,-0.0793,53.7331],[95.8333,-321.6055,359.0798,12.7859,563.9279,20.2184,69.9441,-0.2961,53.1832],[95.8667,-322.4456,359.1679,12.3446,563.4744,19.9887,69.731,-0.5002,52.6206],[95.9,-323.3259,359.2485,11.8831,562.883,19.7342,69.5038,-0.6903,52.0535],[95.9333,-324.2368,359.3226,11.4083,562.1689,19.4577,69.2645,-0.8655,51.4896],[95.9667,-325.1696,359.391,10.9267,561.3477,19.1623,69.0153,-1.0253,50.9352],[96.0,-326.117,359.4548,10.4436,560.4345,18.8511,68.7581,-1.1696,50.3955],[96.0333,-327.0735,359.5148,9.9633,559.4434,18.5272,68.4951,-1.2984,49.874],[96.0667,-328.0351,359.5722,9.4892,558.3869,18.1936,68.2283,-1.4122,49.373],[96.1,-328.9998,359.6278,9.0236,557.286,17.8534,67.9597,-1.5118,48.8938],[96.1333,-329.9669,359.6826,8.568,556.1603,17.5097,67.6914,-1.5981,48.4368],[96.1667,-330.937,359.7374,8.1234,555.0119,17.1655,67.4255,-1.6722,48.0017],[96.2,-331.9113,359.7933,7.6907,553.842,16.8239,67.164,-1.7351,47.5881],[96.2333,-332.8913,359.8511,7.2708,552.6515,16.4878,66.909,-1.7881,47.1956],[96.2667,-333.8782,359.9116,6.8647,551.4416,16.1602,66.6626,-1.8322,46.8241],[96.3,-334.8728,359.9759,6.4743,550.2136,15.8442,66.4267,-1.8686,46.4735],[96.3333,-335.875,360.0447,6.1017,548.9694,15.5425,66.2035,-1.8982,46.1442],[96.3667,-336.8835,360.119,5.7499,547.7118,15.258,65.9951,-1.922,45.8368],[96.4,-337.896,360.1997,5.4224,546.4443,14.9931,65.8034,-1.9409,45.552],[96.4333,-338.9088,360.2876,5.1233,545.1709,14.7502,65.6304,-1.9557,45.2906],[96.4667,-339.9178,360.3835,4.8569,543.8959,14.5312,65.4782,-1.9672,45.053],[96.5,-340.9182,360.4883,4.6272,542.6236,14.3377,65.3483,-1.976,44.839],[96.5333,-341.9057,360.6032,4.4374,541.3573,14.1706,65.2419,-1.9829,44.6478],[96.5667,-342.8771,360.7291,4.289,540.0994,14.0305,65.1593,-1.9886,44.4775],[96.6,-343.8312,360.8678,4.1814,538.8506,13.9175,65.0997,-1.9936,44.3254],[96.6333,-344.7694,361.021,4.1113,537.61,13.8311,65.0609,-1.9985,44.1878],[96.6667,-345.6952,361.1908,4.0732,536.3751,13.7702,65.0398,-2.0038,44.0609],[96.7,-346.6133,361.3793,4.061,535.1424,13.7337,65.0328,-2.0099,43.9409],[96.7333,-347.5288,361.5881,4.0684,533.9078,13.7197,65.0364,-2.0172,43.8253],[96.7667,-348.4458,361.8184,4.0907,532.6675,13.7265,65.0478,-2.0261,43.7124],[96.8,-349.3668,362.0708,4.1246,531.4182,13.752,65.0651,-2.0368,43.6017],[96.8333,-350.2925,362.3452,4.168,530.1577,13.7942,65.0873,-2.0494,43.4936],[96.8667,-351.2224,362.641,4.2199,528.8847,13.8512,65.1136,-2.0643,43.3892],[96.9,-352.1551,362.9572,4.2796,527.5991,13.9212,65.1438,-2.0817,43.2897],[96.9333,-353.0884,363.2924,4.3466,526.3011,14.0025,65.1775,-2.1017,43.1965],[96.9667,-354.0204,363.6452,4.4204,524.9916,14.0936,65.2147,-2.1247,43.1108],[97.0,-354.9493,364.0141,4.5005,523.6712,14.1935,65.2552,-2.151,43.034],[97.0333,-355.874,364.3976,4.5866,522.3403,14.3012,65.2988,-2.1807,42.967],[97.0667,-356.7943,364.7949,4.6781,520.9989,14.4161,65.3454,-2.2142,42.9109],[97.1,-357.7109,365.2053,4.775,519.6462,14.5381,65.3947,-2.2517,42.8665],[97.1333,-358.6253,365.6288,4.8769,518.2805,14.6671,65.4468,-2.2933,42.8347],[97.1667,-359.5399,366.0655,4.984,516.8997,14.8037,65.5014,-2.339,42.8164],[97.2,-360.4574,366.5161,5.0962,515.5007,14.9486,65.5584,-2.3884,42.8127],[97.2333,-361.3808,366.9814,5.2139,514.0707,15.103,65.6176,-2.4413,42.825],[97.2667,-362.3133,367.4625,5.3376,512.5945,15.2684,65.6791,-2.4969,42.8548],[97.3,-363.2586,367.9604,5.4684,511.0651,15.4465,65.7431,-2.5543,42.9044],[97.3333,-364.2213,368.4769,5.6086,509.4755,15.6394,65.81,-2.6125,42.9766],[97.3667,-365.2082,369.0147,5.7623,507.8202,15.8492,65.8809,-2.67,43.0759],[97.4,-366.2286,369.5775,5.9359,506.0956,16.0783,65.9576,-2.7257,43.2081],[97.4333,-367.2935,370.1708,6.1375,504.3015,16.3287,66.0422,-2.7781,43.3809],[97.4667,-368.4136,370.8006,6.3764,502.4424,16.6028,66.1373,-2.826,43.6031],[97.5,-369.5964,371.4726,6.661,500.5272,16.9023,66.2451,-2.8681,43.8829],[97.5333,-370.8432,372.191,6.9973,498.5691,17.2289,66.3672,-2.9036,44.2265],[97.5667,-372.1477,372.9579,7.3879,496.584,17.5839,66.5042,-2.9318,44.6367],[97.6,-373.4973,373.7729,7.8321,494.5882,17.9685,66.6559,-2.9522,45.112],[97.6333,-374.8747,374.6338,8.3267,492.5963,18.3833,66.8217,-2.9646,45.6467],[97.6667,-376.2609,375.538,8.867,490.6198,18.829,67.0003,-2.9693,46.232],[97.7,-377.6373,376.4827,9.448,488.666,19.3058,67.1905,-2.9664,46.857],[97.7333,-378.9872,377.4664,10.0651,486.7381,19.8142,67.3908,-2.9563,47.51],[97.7667,-380.2963,378.4888,10.7145,484.8364,20.3542,67.5998,-2.9396,48.1789],[97.8,-381.552,379.551,11.3935,482.9591,20.9261,67.816,-2.9166,48.8522],[97.8333,-382.7428,380.6552,12.1001,481.1035,21.5296,68.038,-2.8878,49.5185],[97.8667,-383.8572,381.804,12.8326,479.2673,22.1644,68.2644,-2.8536,50.1661],[97.9,-384.8831,383.0004,13.5897,477.4491,22.8295,68.4937,-2.8142,50.7832],[97.9333,-385.8077,384.2472,14.3704,475.6487,23.5228,68.7246,-2.7698,51.3578],[97.9667,-386.6178,385.5481,15.1745,473.8667,24.2415,68.9561,-2.7203,51.8782],[98.0,-387.302,386.9091,16.0047,472.1072,24.9807,69.1877,-2.6659,52.3352],[98.0333,-387.8527,388.3409,16.8686,470.3788,25.734,69.4195,-2.6065,52.7251],[98.0667,-388.2695,389.8613,17.7806,468.6867,26.4931,69.6532,-2.5421,53.0542],[98.1,-388.5607,391.4945,18.7618,467.0362,27.2474,69.8912,-2.4727,53.3415],[98.1333,-388.7432,393.2683,19.8356,465.4326,27.9846,70.1367,-2.3985,53.6198],[98.1667,-388.8393,395.2062,21.02,463.8807,28.6909,70.3925,-2.3196,54.2971],[98.2,-388.8724,397.3197,22.3198,462.3854,29.3516,70.6597,-2.2365,56.1028],[98.2333,-388.8626,399.6039,23.7213,460.9511,29.9518,70.9368,-2.1495,58.9663],[98.2667,-388.8247,402.0386,25.1937,459.5815,30.4773,71.2199,-2.0592,62.7708],[98.3,-388.7676,404.5944,26.6939,458.2799,30.9154,71.5028,-1.9663,67.3752],[98.3333,-388.6956,407.2396,28.1733,457.049,31.2558,71.7779,-1.8717,72.6207],[98.3667,-388.6093,409.9448,29.5826,455.8907,31.491,72.0368,-1.7761,78.3402],[98.4,-388.5049,412.6838,30.8745,454.8058,31.6171,72.2711,-1.6805,84.3675],[98.4333,-388.3718,415.4334,32.0059,453.7945,31.6336,72.4726,-1.5858,90.5448],[98.4667,-388.1889,418.1735,32.9418,452.8561,31.5439,72.6342,-1.4931,96.7285],[98.5,-387.9207,420.8904,33.6604,451.9886,31.3541,72.7506,-1.4033,102.7946],[98.5333,-387.5169,423.5796,34.1583,451.1896,31.0735,72.8183,-1.3174,108.6419],[98.5667,-386.9181,426.2468,34.4512,450.4553,30.7133,72.8368,-1.2362,114.1907],[98.6,-386.0673,428.9036,34.5698,449.7813,30.2862,72.8075,-1.1606,119.3773],[98.6333,-384.9232,431.5601,34.5506,449.1626,29.8054,72.7336,-1.0914,124.1449],[98.6667,-383.4701,434.219,34.4286,448.5933,29.2845,72.6192,-1.0291,128.4347],[98.7,-381.7197,436.8732,34.2313,448.067,28.7364,72.4686,-0.9742,132.1787],[98.7333,-379.7051,439.508,33.9783,447.5769,28.1733,72.2862,-0.9273,135.2973],[98.7667,-377.4714,442.1071,33.6823,447.1162,27.6061,72.076,-0.8884,137.7007],[98.8,-375.0662,444.6563,33.3516,446.6774,27.0445,71.8419,-0.8578,139.2936],[98.8333,-372.5342,447.1467,32.9915,446.2536,26.497,71.5879,-0.8354,139.9798],[98.8667,-369.9148,449.5732,32.6054,445.8377,25.9705,71.3176,-0.821,140.0],[98.9,-367.2449,451.9321,32.1963,445.423,25.4712,71.035,-0.8144,140.0],[98.9333,-364.5618,454.2182,31.7664,445.0031,25.0036,70.7437,-0.8151,140.0],[98.9667,-361.9052,456.4224,31.3187,444.5722,24.5717,70.4473,-0.8226,140.0],[99.0,-359.3174,458.5325,30.8556,444.1251,24.1782,70.149,-0.8363,140.0],[99.0333,-356.8383,460.5363,30.3793,443.6571,23.825,69.8514,-0.8557,140.0],[99.0667,-354.4991,462.4258,29.8901,443.1643,23.5128,69.5561,-0.8799,140.0],[99.1,-352.3152,464.2012,29.3855,442.6438,23.2414,69.2633,-0.9084,139.7561],[99.1333,-350.2844,465.8722,28.8605,442.093,23.0092,68.9718,-0.9404,138.2777],[99.1667,-348.3889,467.4551,28.309,441.5105,22.8135,68.6794,-0.9753,135.5153],[99.2,-346.6032,468.9684,27.7251,440.8955,22.6501,68.3836,-1.0125,131.5743],[99.2333,-344.9021,470.4281,27.1055,440.2479,22.5137,68.082,-1.0514,126.5968],[99.2667,-343.2656,471.8445,26.4498,439.5683,22.3982,67.7734,-1.0917,120.7551],[99.3,-341.6805,473.2234,25.7601,438.8582,22.2964,67.4571,-1.1328,114.2494],[99.3333,-340.1381,474.5671,25.0395,438.1193,22.201,67.1334,-1.1743,107.3061],[99.3667,-338.632,475.877,24.2911,437.3543,22.1043,66.8027,-1.2158,100.1757],[99.4,-337.1557,477.155,23.5168,436.5759,21.9994,66.4661,-1.2568,93.1302],[99.4333,-335.7022,478.4035,22.7176,435.7922,21.8801,66.1245,-1.2966,86.4612],[99.4667,-334.2643,479.6247,21.8931,434.9918,21.741,65.7789,-1.3343,80.4786],[99.5,-332.8354,480.8204,21.0432,434.1635,21.5786,65.4303,-1.3692,75.5107],[99.5333,-331.4102,481.9899,20.1681,433.2974,21.3905,65.0798,-1.3999,71.905],[99.5667,-329.9866,483.1299,19.2696,432.385,21.1761,64.7283,-1.4252,69.9884],[99.6,-328.5654,484.2338,18.3515,431.4208,20.9363,64.3769,-1.4438,68.7042],[99.6333,-327.1513,485.2914,17.4207,430.4037,20.673,64.0266,-1.4542,67.4431],[99.6667,-325.7524,486.2898,16.4864,429.3385,20.3895,63.6785,-1.4553,66.2102],[99.7,-324.3794,487.2144,15.5604,428.2359,20.0895,63.3335,-1.4459,65.0117],[99.7333,-323.0448,488.05,14.6559,427.1129,19.7775,62.9927,-1.4253,63.8538],[99.7667,-321.7608,488.7829,13.7863,425.9909,19.4579,62.6568,-1.3932,62.7414],[99.8,-320.5378,489.4026,12.9636,424.8945,19.1348,62.3266,-1.3498,61.6771],[99.8333,-319.3832,489.9028,12.1973,423.8488,18.8122,62.0022,-1.2957,60.6607],[99.8667,-318.2991,490.2831,11.4923,422.8765,18.4934,61.6831,-1.232,59.6889],[99.9,-317.283,490.5493,10.8493,421.9957,18.1809,61.3677,-1.1601,58.7561],[99.9333,-316.3281,490.7128,10.2643,421.2178,17.8767,61.0537,-1.0819,57.8553],[99.9667,-315.4254,490.7892,9.7302,420.5472,17.5819,60.7383,-0.9993,56.98],[100.0,-314.5657,490.7954,9.2386,419.9817,17.2968,60.419,-0.9143,56.1253],[100.0333,-313.7418,490.7474,8.7817,419.5144,17.0215,60.0941,-0.8288,55.2883],[100.0667,-312.9485,490.6579,8.3526,419.1354,16.7551,59.7635,-0.7445,54.4676],[100.1,-312.182,490.5364,7.946,418.8202,16.4967,59.4286,-0.6627,53.662],[100.1333,-311.4393,490.3886,7.5572,418.5398,16.2449,59.0917,-0.5845,52.8701],[100.1667,-310.7172,490.2181,7.182,418.2889,15.9983,58.7559,-0.5106,52.0891],[100.2,-310.0125,490.0263,6.8163,418.0642,15.7555,58.4248,-0.4413,51.3158],[100.2333,-309.3231,489.8142,6.4567,417.864,15.5149,58.102,-0.3768,50.5475],[100.2667,-308.6486,489.5824,6.1004,417.6875,15.2752,57.7913,-0.3168,49.7834],[100.3,-307.9914,489.3323,5.746,417.5353,15.0353,57.4965,-0.261,49.0255],[100.3333,-307.3571,489.0662,5.3934,417.4083,14.7939,57.2212,-0.2092,48.2793],[100.3667,-306.7539,488.7879,5.044,417.3077,14.5503,56.9692,-0.1607,47.5537],[100.4,-306.1916,488.502,4.7001,417.2349,14.3038,56.7442,-0.1154,46.8597],[100.4333,-305.6798,488.2141,4.3643,417.1906,14.0538,56.5496,-0.0727,46.2086],[100.4667,-305.226,487.9297,4.039,417.175,13.7998,56.3884,-0.0326,45.61],[100.5,-304.8343,487.653,3.7255,417.1876,13.5417,56.2629,0.0053,45.0696],[100.5333,-304.5036,487.3869,3.4235,417.2269,13.2792,56.1742,0.0411,44.5883],[100.5667,-304.2286,487.1323,3.1315,417.291,13.0122,56.1218,0.0749,44.1617],[100.6,-304.0,486.8882,2.8471,417.3772,12.7408,56.1041,0.1066,43.7817],[100.6333,-303.8075,486.6529,2.5676,417.4829,12.465,56.1182,0.1365,43.4382],[100.6667,-303.6412,486.4243,2.2908,417.6053,12.185,56.161,0.1646,43.1215],[100.7,-303.4932,486.2004,2.0152,417.7422,11.9011,56.2294,0.1909,42.824],[100.7333,-303.358,485.9798,1.7401,417.8917,11.6134,56.3206,0.2157,42.5405],[100.7667,-303.2325,485.7614,1.4654,418.0524,11.3225,56.4325,0.2389,42.2676],[100.8,-303.1148,485.5445,1.1914,418.2234,11.0287,56.5632,0.2609,42.0038],[100.8333,-303.0039,485.3285,0.9186,418.4042,10.7325,56.711,0.2818,41.7478],[100.8667,-302.899,485.1127,0.6472,418.5945,10.4346,56.8746,0.3017,41.499],[100.9,-302.7997,484.8966,0.3778,418.7944,10.1357,57.0524,0.3209,41.2567],[100.9333,-302.7054,484.6794,0.1106,419.0039,9.8363,57.243,0.3396,41.0203],[100.9667,-302.6157,484.4607,-0.154,419.2232,9.5375,57.4449,0.3579,40.7891],[101.0,-302.5301,484.2396,-0.4157,419.4526,9.2399,57.6569,0.376,40.5626],[101.0333,-302.4483,484.0155,-0.674,419.6924,8.9446,57.8773,0.394,40.3401],[101.0667,-302.3697,483.7877,-0.9285,419.9429,8.6526,58.1048,0.4121,40.121],[101.1,-302.2941,483.5556,-1.1787,420.2044,8.3648,58.3379,0.4304,39.9049],[101.1333,-302.2211,483.3188,-1.4238,420.4771,8.0825,58.5753,0.4491,39.6912],[101.1667,-302.1502,483.0766,-1.6631,420.7613,7.8067,58.8154,0.4683,39.4796],[101.2,-302.0813,482.8288,-1.8956,421.0572,7.5388,59.0568,0.4881,39.2698],[101.2333,-302.014,482.5749,-2.1205,421.3649,7.2799,59.2982,0.5088,39.0614],[101.2667,-301.948,482.3149,-2.3365,421.6844,7.0315,59.5381,0.5307,38.8543],[101.3,-301.8831,482.0486,-2.5427,422.0158,6.7947,59.775,0.554,38.6482],[101.3333,-301.8188,481.7758,-2.7379,422.3592,6.5711,60.0075,0.5791,38.4429],[101.3667,-301.755,481.4966,-2.9213,422.7146,6.362,60.2342,0.6064,38.2382],[101.4,-301.6912,481.2108,-3.0917,423.082,6.1688,60.4537,0.6364,38.034],[101.4333,-301.6272,480.9184,-3.2484,423.4618,5.9929,60.6644,0.6695,37.8299],[101.4667,-301.5627,480.6191,-3.3907,423.8545,5.8357,60.8651,0.7063,37.6255],[101.5,-301.4972,480.3127,-3.5178,424.2611,5.6986,61.0542,0.7471,37.4205],[101.5333,-301.4305,479.9985,-3.6293,424.6835,5.5831,61.2305,0.7923,37.2144],[101.5667,-301.362,479.6756,-3.7246,425.1244,5.4903,61.3924,0.8422,37.0065],[101.6,-301.2917,479.3421,-3.8031,425.5884,5.4217,61.5391,0.897,36.7959],[101.6333,-301.2195,478.9951,-3.8644,426.0814,5.3783,61.6696,0.9564,36.5817],[101.6667,-301.1455,478.6294,-3.908,426.6115,5.3613,61.7837,1.0203,36.3621],[101.7,-301.0702,478.2379,-3.9333,427.1877,5.3717,61.8821,1.0879,36.1354],[101.7333,-300.9947,477.8118,-3.9401,427.82,5.4102,61.9661,1.1585,35.8996],[101.7667,-300.9199,477.3421,-3.928,428.5176,5.4774,62.0377,1.2309,35.6535],[101.8,-300.847,476.8221,-3.8971,429.288,5.5739,62.099,1.3037,35.3971],[101.8333,-300.7766,476.2487,-3.8475,430.1357,5.6999,62.1523,1.3756,35.1323],[101.8667,-300.7093,475.6238,-3.7798,431.0613,5.8554,62.1993,1.4446,34.8623],[101.9,-300.6451,474.9532,-3.6946,432.062,6.0406,62.2414,1.5091,34.5919],[101.9333,-300.5838,474.2458,-3.5929,433.1313,6.2551,62.2795,1.5673,34.3262],[101.9667,-300.5249,473.5111,-3.4757,434.2604,6.4988,62.3145,1.6172,34.0698],[102.0,-300.4678,472.7586,-3.344,435.4387,6.7714,62.347,1.6573,33.8266],[102.0333,-300.4118,471.9962,-3.1985,436.6554,7.0727,62.3775,1.6858,33.5994],[102.0667,-300.356,471.23,-3.0393,437.8994,7.4027,62.4066,1.7016,33.3897],[102.1,-300.2995,470.4645,-2.8665,439.16,7.7611,62.4349,1.7034,33.1984],[102.1333,-300.2412,469.7031,-2.6793,440.4268,8.1484,62.463,1.6904,33.0255],[102.1667,-300.18,468.9489,-2.4768,441.6889,8.5645,62.4914,1.6623,32.871],[102.2,-300.1147,468.2058,-2.2578,442.9348,9.0098,62.5207,1.6188,32.7343],[102.2333,-300.0443,467.4792,-2.0214,444.1518,9.4842,62.5514,1.5606,32.6148],[102.2667,-299.9675,466.7765,-1.7667,445.3263,9.9876,62.5842,1.4883,32.5119],[102.3,-299.8834,466.1074,-1.4932,446.4433,10.519,62.6195,1.4035,32.424],[102.3333,-299.7904,465.4838,-1.2008,447.4871,11.0762,62.6581,1.3081,32.349],[102.3667,-299.6864,464.9192,-0.8892,448.4409,11.6559,62.7008,1.2042,32.5543],[102.4,-299.5667,464.4283,-0.5554,449.2875,12.2528,62.749,1.0947,34.5632],[102.4333,-299.4209,464.0273,-0.1912,450.0104,12.8597,62.8049,0.9825,38.3917],[102.4667,-299.2287,463.7342,0.2222,450.5947,13.4672,62.8727,0.8705,43.7695],[102.5,-298.9558,463.5707,0.7183,451.031,14.0642,62.9588,0.7616,50.4237],[102.5333,-298.5526,463.5617,1.3466,451.3178,14.6379,63.0718,0.6585,58.0853],[102.5667,-297.9582,463.7344,2.1675,451.4651,15.1748,63.2221,0.5632,66.4983],[102.6,-297.1111,464.114,3.2421,451.4958,15.6618,63.4197,0.477,75.4285],[102.6333,-295.9618,464.7194,4.6175,451.4461,16.0872,63.6723,0.4007,84.6627],[102.6667,-294.4834,465.5581,6.3161,451.3621,16.4419,63.9839,0.3342,93.997],[102.7,-292.6763,466.6246,8.3317,451.2944,16.7203,64.3546,0.2766,103.214],[102.7333,-290.5658,467.9011,10.6316,451.2886,16.921,64.7809,0.2264,112.0591],[102.7667,-288.1949,469.361,13.1651,451.3739,17.0469,65.2572,0.1817,120.231],[102.8,-285.6161,470.9726,15.8729,451.5532,17.1052,65.7766,0.1404,127.3925],[102.8333,-282.8824,472.7039,18.6961,451.7997,17.1059,66.3317,0.1003,133.2031],[102.8667,-280.0418,474.5261,21.5817,452.0639,17.0615,66.9147,0.0595,137.3589],[102.9,-277.1327,476.4162,24.4874,452.2903,16.9852,67.5178,0.0163,139.6215],[102.9333,-274.1828,478.3581,27.3816,452.4366,16.8898,68.1332,-0.0305,140.0],[102.9667,-271.2096,480.3424,30.2427,452.4853,16.7865,68.753,-0.0817,140.0],[103.0,-268.2234,482.3648,33.0553,452.444,16.6843,69.3695,-0.1375,140.0],[103.0333,-265.2312,484.424,35.8064,452.3344,16.5899,69.9747,-0.1978,140.0],[103.0667,-262.2404,486.5187,38.4807,452.1796,16.5072,70.5609,-0.2621,140.0],[103.1,-259.2633,488.6453,41.0575,451.9952,16.438,71.1203,-0.3298,140.0899],[103.1333,-256.3193,490.7955,43.5081,451.7858,16.3824,71.645,-0.4,140.5185],[103.1667,-253.4361,492.9558,45.796,451.5464,16.3392,72.1272,-0.4716,141.0831],[103.2,-250.6482,495.1073,47.8787,451.2653,16.3065,72.5594,-0.5438,141.592],[103.2333,-247.994,497.2281,49.712,450.929,16.282,72.9343,-0.6153,141.912],[103.2667,-245.5096,499.2954,51.2569,450.5254,16.263,73.2456,-0.6853,141.9645],[103.3,-243.2226,501.2903,52.4864,450.0473,16.247,73.4884,-0.7527,141.7176],[103.3333,-241.1461,503.2003,53.3929,449.4937,16.2311,73.6601,-0.8167,141.175],[103.3667,-239.2753,505.0219,53.9909,448.8702,16.2125,73.761,-0.8764,140.3647],[103.4,-237.5892,506.7601,54.3145,448.1882,16.1881,73.7939,-0.9315,139.3292],[103.4333,-236.0566,508.4257,54.4101,447.4633,16.1551,73.7641,-0.9813,138.1204],[103.4667,-234.6441,510.0322,54.3257,446.712,16.1104,73.6776,-1.0258,136.7996],[103.5,-233.3225,511.5924,54.1024,445.9498,16.0513,73.5405,-1.065,135.439],[103.5333,-232.0699,513.1166,53.7709,445.1877,15.9751,73.3582,-1.0991,134.1251],[103.5667,-230.872,514.613,53.3512,444.4315,15.8796,73.1351,-1.1285,132.9546],[103.6,-229.7196,516.0877,52.8561,443.6818,15.7633,72.875,-1.1539,131.8765],[103.6333,-228.6068,517.5454,52.2939,442.9355,15.6249,72.5813,-1.1759,130.8352],[103.6667,-227.5294,518.9904,51.671,442.1883,15.4639,72.2572,-1.1951,129.829],[103.7,-226.484,520.4261,50.9931,441.4362,15.2804,71.9058,-1.2122,128.8574],[103.7333,-225.4678,521.8557,50.2657,440.6764,15.075,71.5301,-1.2278,127.92],[103.7667,-224.4781,523.2818,49.4948,439.9073,14.8487,71.1331,-1.2425,127.0172],[103.8,-223.5128,524.7069,48.6866,439.1282,14.6031,70.718,-1.2567,126.1496],[103.8333,-222.5695,526.1328,47.8474,438.3391,14.34,70.2878,-1.2707,125.3181],[103.8667,-221.6462,527.5613,46.9842,437.5399,14.0617,69.8456,-1.2848,124.5237],[103.9,-220.7409,528.9941,46.1038,436.731,13.7705,69.3943,-1.2993,123.7673],[103.9333,-219.8515,530.4325,45.2134,435.9127,13.469,68.9371,-1.3142,123.0498],[103.9667,-218.9759,531.8781,44.32,435.085,13.16,68.477,-1.3297,122.3721],[104.0,-218.1118,533.3324,43.4306,434.2482,12.8462,68.017,-1.346,121.7347],[104.0333,-217.2569,534.7973,42.5517,433.4024,12.5303,67.5602,-1.363,121.1378],[104.0667,-216.4087,536.2745,41.6897,432.5473,12.2153,67.1097,-1.3809,120.5818],[104.1,-215.5645,537.7665,40.8506,431.683,11.9038,66.6686,-1.3999,120.0665],[104.1333,-214.7214,539.2757,40.0399,430.8088,11.5985,66.2397,-1.42,119.5917],[104.1667,-213.8764,540.8053,39.2628,429.9242,11.3021,65.8263,-1.4414,119.1572],[104.2,-213.0262,542.3587,38.5241,429.0285,11.0168,65.4314,-1.4642,118.7628],[104.2333,-212.1673,543.9398,37.8286,428.1207,10.745,65.0579,-1.4886,118.4082],[104.2667,-211.2961,545.553,37.1808,427.1995,10.4885,64.7091,-1.5146,118.0934],[104.3,-210.4088,547.2031,36.5853,426.2635,10.249,64.3879,-1.5422,117.819],[104.3333,-209.5015,548.895,36.0467,425.3113,10.028,64.0973,-1.5715,117.5856],[104.3667,-208.5704,550.6341,35.5698,424.3411,9.8263,63.8406,-1.6023,117.3946],[104.4,-207.6121,552.426,35.1592,423.3507,9.6444,63.6209,-1.6344,117.2484],[104.4333,-206.624,554.2775,34.8187,422.338,9.4827,63.4416,-1.6676,117.1508],[104.4667,-205.6045,556.1968,34.5506,421.3003,9.3407,63.3063,-1.7014,117.108],[104.5,-204.5534,558.195,34.3544,420.2349,9.2179,63.2189,-1.7353,117.1288],[104.5333,-203.4725,560.2862,34.2264,419.1394,9.1132,63.1833,-1.7688,117.2256],[104.5667,-202.3648,562.4862,34.1594,418.0114,9.0252,63.2032,-1.8012,117.4135],[104.6,-201.2337,564.8107,34.1445,416.8499,8.9523,63.2813,-1.8317,117.7091],[104.6333,-200.0831,567.2723,34.1723,415.6547,8.8929,63.4189,-1.8596,118.1279],[104.6667,-198.9159,569.8777,34.2344,414.4276,8.8449,63.6156,-1.8841,118.683],[104.7,-197.7347,572.6269,34.3245,413.1719,8.8066,63.8696,-1.9045,119.3834],[104.7333,-196.5415,575.5134,34.4379,411.8924,8.7761,64.1777,-1.9201,120.2336],[104.7667,-195.3382,578.5253,34.5714,410.5957,8.7517,64.5361,-1.9301,121.2343],[104.8,-194.1271,581.6474,34.7224,409.2887,8.7319,64.9406,-1.9341,122.3823],[104.8333,-192.91,584.8623,34.8883,407.979,8.7152,65.3866,-1.9313,123.6715],[104.8667,-191.689,588.152,35.0671,406.6741,8.7006,65.8697,-1.9214,125.0935],[104.9,-190.4656,591.4991,35.2564,405.3805,8.6872,66.3854,-1.9036,126.638],[104.9333,-189.2408,594.8877,35.4542,404.1043,8.6741,66.929,-1.8775,128.294],[104.9667,-188.015,598.3038,35.6584,402.85,8.6609,67.496,-1.8423,130.05],[105.0,-186.7877,601.7363,35.8672,401.6213,8.6473,68.082,-1.7972,131.8951],[105.0333,-185.5578,605.1764,36.0791,400.4205,8.6331,68.6822,-1.7413,133.8192],[105.0667,-184.3233,608.618,36.2926,399.2489,8.6186,69.2923,-1.6737,135.8133],[105.1,-183.0816,612.0569,36.5065,398.1069,8.6039,69.9075,-1.5934,137.8697],[105.1333,-181.8297,615.4906,36.7196,396.9949,8.5896,70.5235,-1.4994,139.9817],[105.1667,-180.5642,618.9172,36.9308,395.9131,8.5764,71.1356,-1.391,142.143],[105.2,-179.2816,622.3348,37.1392,394.8643,8.5653,71.7393,-1.2679,144.3479],[105.2333,-177.9787,625.7411,37.3435,393.8551,8.5573,72.33,-1.1303,146.5903],[105.2667,-176.6523,629.132,37.5425,392.9005,8.5535,72.9031,-0.9792,148.8632],[105.3,-175.3001,632.5019,37.7349,392.0259,8.5554,73.4543,-0.8164,151.1584],[105.3333,-173.9201,635.8431,37.9191,391.2681,8.5642,73.9788,-0.6446,153.4664],[105.3667,-172.5113,639.1456,38.0935,390.6716,8.5811,74.4721,-0.4673,155.7362],[105.4,-171.0732,642.3975,38.2562,390.2797,8.6072,74.9297,-0.2892,157.6812],[105.4333,-169.6059,645.5859,38.4052,390.1258,8.6432,75.3471,-0.1155,159.1696],[105.4667,-168.11,648.6971,38.5385,390.225,8.6896,75.7197,0.0483,160.1301],[105.5,-166.5857,651.7185,38.6535,390.5719,8.7464,76.0431,0.1964,160.5193],[105.5333,-165.0324,654.6403,38.7473,391.1424,8.8132,76.3128,0.3233,160.3238],[105.5667,-163.4477,657.4583,38.8153,391.8983,8.889,76.525,0.4241,159.5605],[105.6,-161.8266,660.1762,38.8513,392.7915,8.9724,76.6762,0.4951,158.2754],[105.6333,-160.1612,662.8068,38.8468,393.7682,9.0618,76.7638,0.5335,156.5404],[105.6667,-158.4417,665.3708,38.7918,394.771,9.1551,76.7866,0.5384,154.4476],[105.7,-156.6586,667.8923,38.6765,395.7416,9.25,76.7448,0.5102,152.1035],[105.7333,-154.8053,670.3934,38.4925,396.6217,9.3444,76.6399,0.4509,149.6255],[105.7667,-152.8799,672.8885,38.2353,397.3563,9.436,76.4751,0.364,147.1409],[105.8,-150.8856,675.383,37.9044,397.8973,9.5228,76.2543,0.2541,144.7892],[105.8333,-148.83,677.874,37.5026,398.2092,9.6031,75.9818,0.1266,142.7254],[105.8667,-146.7227,680.3535,37.0352,398.2753,9.6755,75.6626,-0.0125,141.1222],[105.9,-144.5734,682.812,36.5084,398.1016,9.7391,75.3016,-0.1573,140.171],[105.9333,-142.3901,685.2408,35.9286,397.717,9.7931,74.904,-0.3021,140.0],[105.9667,-140.1784,687.6334,35.3012,397.166,9.8375,74.4747,-0.442,140.0],[106.0,-137.9408,689.9858,34.6306,396.4983,9.872,74.019,-0.5727,140.0],[106.0333,-135.6777,692.2958,33.92,395.7592,9.8969,73.5417,-0.691,140.0],[106.0667,-133.3875,694.5617,33.1718,394.9831,9.9125,73.0482,-0.795,140.0],[106.1,-131.0684,696.7814,32.388,394.1927,9.9189,72.5433,-0.8834,140.0261],[106.1333,-128.7196,698.9505,31.5705,393.4008,9.9165,72.0323,-0.956,140.1797],[106.1667,-126.3426,701.0612,30.7221,392.6135,9.9052,71.5201,-1.0134,140.4587],[106.2,-123.9426,703.1016,29.8467,391.8326,9.8851,71.0119,-1.0567,140.8475],[106.2333,-121.529,705.0553,28.95,391.0581,9.8563,70.5128,-1.0874,141.327],[106.2667,-119.116,706.9021,28.0395,390.2897,9.8184,70.0278,-1.107,141.8726],[106.3,-116.7219,708.6186,27.1246,389.5277,9.7715,69.562,-1.1174,142.4528],[106.3333,-114.368,710.1808,26.2161,388.7734,9.7152,69.1204,-1.1202,143.0287],[106.3667,-112.0765,711.5654,25.3253,388.0292,9.6494,68.7079,-1.1171,143.5543],[106.4,-109.8686,712.7532,24.4631,387.298,9.5739,68.329,-1.1094,143.9797],[106.4333,-107.761,713.7314,23.6383,386.5828,9.4882,67.987,-1.0984,144.2555],[106.4667,-105.7633,714.4964,22.8562,385.8857,9.3922,67.6842,-1.0851,144.3396],[106.5,-103.8759,715.0565,22.1174,385.2078,9.2853,67.4203,-1.0704,144.2053],[106.5333,-102.0893,715.4312,21.4175,384.5487,9.167,67.1921,-1.0549,143.8485],[106.5667,-100.3873,715.6495,20.7481,383.9067,9.0367,66.9944,-1.0392,143.2936],[106.6,-98.7503,715.7448,20.0992,383.2791,8.8937,66.8203,-1.0237,142.6418],[106.6333,-97.1602,715.7491,19.4614,382.6627,8.7374,66.6627,-1.0086,141.9452],[106.6667,-95.6039,715.6886,18.8279,382.0544,8.5671,66.5159,-0.9942,141.2198],[106.7,-94.0741,715.5819,18.1952,381.4519,8.3822,66.376,-0.9805,140.478],[106.7333,-92.5681,715.4409,17.5621,380.8532,8.1822,66.2405,-0.9673,139.7288],[106.7667,-91.0861,715.2724,16.9296,380.2574,7.967,66.1083,-0.9547,138.9778],[106.8,-89.6292,715.0803,16.299,379.6644,7.7366,65.979,-0.9425,138.2285],[106.8333,-88.198,714.867,15.6716,379.0743,7.4913,65.8527,-0.9304,137.4828],[106.8667,-86.7924,714.634,15.0482,378.4879,7.2315,65.7292,-0.9181,136.7415],[106.9,-85.4111,714.3824,14.4291,377.9058,6.9581,65.6089,-0.9056,136.0043],[106.9333,-84.0516,714.1125,13.8141,377.329,6.6721,65.4917,-0.8925,135.2704],[106.9667,-82.7108,713.8243,13.2026,376.7583,6.3746,65.3779,-0.8785,134.5381],[107.0,-81.3852,713.5174,12.5936,376.1946,6.0671,65.2677,-0.8634,133.8056],[107.0333,-80.0714,713.1912,11.9861,375.6389,5.7511,65.161,-0.847,133.0706],[107.0667,-78.7662,712.8445,11.3793,375.0922,5.4282,65.0582,-0.8291,132.331],[107.1,-77.4674,712.4763,10.7728,374.5553,5.1002,64.9594,-0.8096,131.585],[107.1333,-76.1739,712.0855,10.1668,374.0296,4.7689,64.8646,-0.7883,130.831],[107.1667,-74.8862,711.671,9.562,373.5162,4.4362,64.7741,-0.7651,130.0683],[107.2,-73.6066,711.2323,8.9605,373.0167,4.104,64.6879,-0.7399,129.2967],[107.2333,-72.3392,710.7693,8.3648,372.5324,3.7744,64.6063,-0.7128,128.5171],[107.2667,-71.0899,710.2825,7.7787,372.0653,3.4491,64.5293,-0.6837,127.731],[107.3,-69.8664,709.773,7.2068,371.6171,3.1302,64.4572,-0.6527,126.9409],[107.3333,-68.6774,709.2428,6.6543,371.1898,2.8194,64.3901,-0.62,126.15],[107.3667,-67.5328,708.6945,6.1271,370.7856,2.5187,64.328,-0.5859,125.3621],[107.4,-66.4428,708.1316,5.631,370.4063,2.2295,64.2712,-0.5504,124.5813],[107.4333,-65.4171,707.5579,5.1717,370.0541,1.9534,64.2199,-0.514,123.812],[107.4667,-64.4649,706.9776,4.7544,369.7308,1.6915,64.174,-0.4771,123.0582],[107.5,-63.5936,706.3949,4.3836,369.4378,1.4449,64.1339,-0.44,122.3239],[107.5333,-62.8087,705.8135,4.0624,369.1761,1.2142,64.0996,-0.4032,121.6117],[107.5667,-62.1129,705.2361,3.7925,368.9461,0.9997,64.0712,-0.3671,120.9232],[107.6,-61.5056,704.6636,3.5737,368.7471,0.8015,64.0487,-0.3321,120.2574],[107.6333,-60.982,704.0942,3.4033,368.5777,0.6194,64.032,-0.2986,119.6107],[107.6667,-60.5333,703.5235,3.2763,368.4355,0.4527,64.021,-0.2671,118.9762],[107.7,-60.1472,702.9441,3.1855,368.3172,0.3007,64.0153,-0.2377,118.3439],[107.7333,-59.8092,702.3472,3.1223,368.2191,0.1622,64.0144,-0.2107,117.7024],[107.7667,-59.5052,701.724,3.0783,368.1372,0.0361,64.0178,-0.1863,117.0405],[107.8,-59.2233,701.0669,3.0463,368.0679,-0.0788,64.0251,-0.1644,116.3488],[107.8333,-58.9549,700.371,3.0211,368.0078,-0.1839,64.036,-0.145,115.6209],[107.8667,-58.6947,699.6338,2.9993,367.9544,-0.2805,64.0502,-0.1281,114.8537],[107.9,-58.4402,698.855,2.9792,367.9057,-0.3698,64.0676,-0.1135,114.0462],[107.9333,-58.1904,698.0357,2.96,367.8605,-0.4529,64.088,-0.101,113.1995],[107.9667,-57.945,697.1782,2.9415,367.8179,-0.5307,64.1115,-0.0903,112.3158],[108.0,-57.7045,696.2852,2.9234,367.7774,-0.6041,64.1379,-0.0813,111.3977],[108.0333,-57.4691,695.3599,2.9059,367.7388,-0.6739,64.1673,-0.0737,110.4486],[108.0667,-57.2394,694.406,2.8889,367.702,-0.7405,64.1995,-0.0673,109.472],[108.1,-57.0157,693.427,2.8724,367.6669,-0.8044,64.2345,-0.0618,108.4714],[108.1333,-56.7983,692.4266,2.8566,367.6335,-0.8661,64.2723,-0.057,107.4506],[108.1667,-56.5876,691.4084,2.8413,367.6018,-0.9257,64.3129,-0.0529,106.4131],[108.2,-56.3836,690.3756,2.8266,367.5717,-0.9835,64.3562,-0.0492,105.3622],[108.2333,-56.1866,689.3314,2.8125,367.5432,-1.0396,64.4021,-0.0458,104.3009],[108.2667,-55.9965,688.2786,2.799,367.5164,-1.0942,64.4506,-0.0427,103.2321],[108.3,-55.8133,687.2195,2.786,367.4912,-1.1473,64.5016,-0.0398,102.1579],[108.3333,-55.6369,686.156,2.7736,367.4675,-1.1991,64.5552,-0.0371,101.0804],[108.3667,-55.4672,685.0897,2.7618,367.4455,-1.2496,64.6112,-0.0344,100.0009],[108.4,-55.304,684.0216,2.7505,367.4249,-1.2988,64.6697,-0.0318,98.9207],[108.4333,-55.1469,682.9526,2.7397,367.406,-1.3469,64.7306,-0.0292,97.8403],[108.4667,-54.9959,681.883,2.7293,367.3885,-1.3938,64.7938,-0.0267,96.7601],[108.5,-54.8507,680.813,2.7194,367.3726,-1.4397,64.8593,-0.0242,95.6803],[108.5333,-54.7111,679.7426,2.71,367.3581,-1.4844,64.927,-0.0217,94.6009],[108.5667,-54.5768,678.6716,2.701,367.3452,-1.5283,64.9969,-0.0192,93.5216],[108.6,-54.4477,677.6,2.6923,367.3338,-1.5711,65.0691,-0.0167,92.4424],[108.6333,-54.3237,676.5276,2.6841,367.324,-1.6131,65.1433,-0.0142,91.3632],[108.6667,-54.2046,675.4547,2.6762,367.3156,-1.6541,65.2196,-0.0117,90.284],[108.7,-54.0905,674.3815,2.6687,367.3089,-1.6944,65.2979,-0.0092,89.2052],[108.7333,-53.9813,673.3086,2.6616,367.3037,-1.7339,65.3782,-0.0066,88.1275],[108.7667,-53.8772,672.2369,2.6549,367.3,-1.7727,65.4604,-0.0041,87.0517],[108.8,-53.7781,671.1679,2.6485,367.298,-1.8108,65.5446,-0.0015,85.9792],[108.8333,-53.6843,670.1032,2.6425,367.2976,-1.8482,65.6305,0.0011,84.9117],[108.8667,-53.596,669.0448,2.6369,367.2989,-1.885,65.7183,0.0037,83.8513],[108.9,-53.5133,667.9951,2.6316,367.3018,-1.9213,65.8079,0.0064,82.8003],[108.9333,-53.4364,666.9569,2.6268,367.3063,-1.957,65.8992,0.009,81.7616],[108.9667,-53.3655,665.9331,2.6224,367.3125,-1.9922,65.9921,0.0117,80.7379],[109.0,-53.301,664.9267,2.6183,367.3203,-2.027,66.0867,0.0143,79.7325],[109.0333,-53.2428,663.9409,2.6147,367.3297,-2.0615,66.1828,0.0169,78.7485],[109.0667,-53.1912,662.9787,2.6116,367.3409,-2.0958,66.2805,0.0194,77.7889],[109.1,-53.1464,662.0431,2.609,367.3538,-2.1301,66.3799,0.0217,76.8567],[109.1333,-53.1086,661.1364,2.607,367.3685,-2.1645,66.481,0.0238,75.9541],[109.1667,-53.078,660.2602,2.6062,367.3853,-2.1993,66.5845,0.0257,75.083],[109.2,-53.0553,659.4148,2.6075,367.4045,-2.235,66.6915,0.0273,74.2435],[109.2333,-53.0414,658.5985,2.6127,367.4262,-2.2718,66.8043,0.0285,73.4344],[109.2667,-53.0377,657.8077,2.6243,367.4507,-2.3103,66.9263,0.0292,72.652],[109.3,-53.0462,657.0364,2.6461,367.4777,-2.3511,67.0622,0.0294,71.891],[109.3333,-53.0688,656.2782,2.6818,367.5066,-2.3947,67.2171,0.0292,71.1453],[109.3667,-53.1071,655.527,2.7352,367.5365,-2.4416,67.3954,0.0285,70.5841],[109.4,-53.1621,654.7784,2.8087,367.5659,-2.4925,67.6005,0.0273,71.2069],[109.4333,-53.2337,654.0306,2.9035,367.5935,-2.5476,67.834,0.0257,73.0637],[109.4667,-53.3212,653.284,3.0194,367.6177,-2.6073,68.0956,0.0239,76.019],[109.5,-53.4231,652.5403,3.1554,367.6376,-2.6718,68.3837,0.022,79.9313],[109.5333,-53.5379,651.8018,3.3099,367.6522,-2.7409,68.6962,0.0201,84.6513],[109.5667,-53.6639,651.0705,3.4811,367.6614,-2.8144,69.0302,0.0185,90.022],[109.6,-53.7995,650.348,3.6675,367.665,-2.8916,69.383,0.0173,95.8779],[109.6333,-53.9436,649.6348,3.868,367.6635,-2.9719,69.7514,0.0166,102.0459],[109.6667,-54.0951,648.9308,4.0816,367.6579,-3.0541,70.1327,0.0168,108.3455],[109.7,-54.2533,648.2353,4.308,367.6496,-3.1372,70.5237,0.0179,114.5899],[109.7333,-54.4177,647.5473,4.5471,367.6404,-3.22,70.9215,0.02,120.5861],[109.7667,-54.5879,646.8658,4.799,367.6325,-3.3012,71.3231,0.0231,126.1356],[109.8,-54.7634,646.1902,5.064,367.6286,-3.3797,71.7255,0.0273,131.0345],[109.8333,-54.9437,645.5209,5.3422,367.6307,-3.4542,72.1258,0.0326,135.0737],[109.8667,-55.128,644.8589,5.6337,367.6405,-3.524,72.521,0.0388,138.0388],[109.9,-55.3151,644.2069,5.938,367.6587,-3.5881,72.908,0.0459,139.7107],[109.9333,-55.5033,643.5689,6.2542,367.6847,-3.6461,73.2839,0.0536,140.0],[109.9667,-55.6908,642.95,6.5805,367.7175,-3.6975,73.6458,0.0618,140.0],[110.0,-55.8748,642.3566,6.9148,367.7558,-3.7421,73.9906,0.0702,140.0],[110.0333,-56.0526,641.7959,7.2542,367.7995,-3.7796,74.3153,0.0786,140.0],[110.0667,-56.221,641.2753,7.595,367.8494,-3.8099,74.6171,0.0867,140.0],[110.1,-56.377,640.8022,7.9336,367.9073,-3.833,74.8928,0.0942,139.9861],[110.1333,-56.5177,640.3829,8.266,367.9753,-3.8487,75.1396,0.1007,139.8919],[110.1667,-56.6405,640.0229,8.5887,368.0546,-3.857,75.3546,0.1061,139.698],[110.2,-56.7438,639.7259,8.8989,368.1452,-3.8576,75.5351,0.11,139.4051],[110.2333,-56.8268,639.494,9.1945,368.2455,-3.8505,75.6788,0.1122,139.0261],[110.2667,-56.8898,639.3277,9.4751,368.3527,-3.8356,75.7839,0.1126,138.5836],[110.3,-56.9347,639.226,9.7418,368.4632,-3.813,75.8497,0.111,138.1072],[110.3333,-56.9642,639.1867,9.9966,368.5727,-3.7826,75.8763,0.1075,137.6302],[110.3667,-56.9821,639.2073,10.2427,368.677,-3.7447,75.8648,0.1022,137.187],[110.4,-56.9919,639.2846,10.4833,368.7721,-3.6996,75.8171,0.0952,136.8106],[110.4333,-56.9967,639.4159,10.7208,368.8545,-3.6478,75.7353,0.0868,136.5308],[110.4667,-56.9988,639.5981,10.957,368.9213,-3.5897,75.6218,0.0773,136.372],[110.5,-56.9996,639.8284,11.1929,368.9711,-3.526,75.4786,0.067,136.3511],[110.5333,-56.9999,640.1036,11.4285,369.004,-3.4571,75.3079,0.0564,136.4762],[110.5667,-57.0,640.4201,11.6635,369.0216,-3.3838,75.1116,0.0457,136.7428],[110.6,-57.0,640.774,11.8973,369.0269,-3.3066,74.8915,0.0353,137.0783],[110.6333,-57.0,641.1607,12.1294,369.0232,-3.226,74.6494,0.0254,137.4468],[110.6667,-57.0,641.5758,12.359,369.0135,-3.1424,74.3872,0.0164,137.8438],[110.7,-57.0,642.0146,12.5856,369.0003,-3.0562,74.1066,0.0082,138.2646],[110.7333,-57.0,642.4725,12.8089,368.9852,-2.9677,73.8096,0.0011,138.705],[110.7667,-57.0,642.9454,13.0286,368.969,-2.8773,73.4978,-0.005,139.1607],[110.8,-57.0,643.4295,13.2446,368.9523,-2.785,73.1731,-0.01,139.628],[110.8333,-57.0,643.9217,13.457,368.9353,-2.691,72.8372,-0.0141,140.1039],[110.8667,-57.0,644.4194,13.6661,368.9182,-2.5955,72.4921,-0.0173,140.5858],[110.9,-57.0,644.9207,13.8724,368.9009,-2.4986,72.1395,-0.0198,141.0718],[110.9333,-57.0,645.4241,14.0764,368.8837,-2.4003,71.7812,-0.0216,141.5603],[110.9667,-57.0,645.9287,14.2788,368.8665,-2.3006,71.419,-0.0229,142.0504],[111.0,-57.0,646.4338,14.4802,368.8494,-2.1998,71.0547,-0.0237,142.5415],[111.0333,-57.0,646.9391,14.6816,368.8324,-2.0978,70.6902,-0.0241,143.0331],[111.0667,-57.0,647.4439,14.8836,368.8156,-1.9946,70.3272,-0.0243,143.5247],[111.1,-57.0,647.9478,15.087,368.7989,-1.8904,69.9675,-0.0242,144.0156],[111.1333,-57.0,648.4499,15.2925,368.7824,-1.7853,69.613,-0.0239,144.5051],[111.1667,-57.0,648.9488,15.5006,368.7662,-1.6792,69.2654,-0.0234,144.9917],[111.2,-57.0,649.4426,15.7118,368.7504,-1.5723,68.9266,-0.0228,145.4737],[111.2333,-57.0,649.929,15.9264,368.7349,-1.4648,68.5984,-0.022,145.9487],[111.2667,-57.0,650.4049,16.1445,368.7199,-1.3566,68.2825,-0.0211,146.4136],[111.3,-57.0,650.8668,16.3661,368.7055,-1.248,67.9808,-0.0202,146.865],[111.3333,-57.0,651.3105,16.5909,368.6917,-1.1391,67.6951,-0.0191,147.2988],[111.3667,-57.0,651.7316,16.8186,368.6788,-1.0299,67.4272,-0.0179,147.7108],[111.4,-57.0,652.1256,17.0488,368.6668,-0.9207,67.1789,-0.0167,148.0963],[111.4333,-57.0,652.4879,17.2806,368.6558,-0.8116,66.952,-0.0154,148.4509],[111.4667,-57.0,652.8142,17.5136,368.6459,-0.7026,66.7484,-0.0141,148.7703],[111.5,-56.9999,653.1005,17.7471,368.6372,-0.5939,66.5697,-0.0128,149.0508],[111.5333,-56.9997,653.3437,17.9804,368.6297,-0.4856,66.418,-0.0115,149.289],[111.5667,-56.999,653.5415,18.213,368.6234,-0.3778,66.2949,-0.0102,149.4826],[111.6,-56.9976,653.6924,18.4445,368.6183,-0.2705,66.2025,-0.0089,149.6304],[111.6333,-56.9945,653.7966,18.6748,368.6143,-0.1637,66.1425,-0.0076,149.732],[111.6667,-56.9886,653.8549,18.9037,368.6113,-0.0576,66.1167,-0.0064,149.7883],[111.7,-56.9785,653.8694,19.1312,368.609,0.048,66.1264,-0.0053,149.801],[111.7333,-56.9626,653.8418,19.3574,368.6075,0.1531,66.1727,-0.0042,149.7717],[111.7667,-56.9395,653.7741,19.5826,368.6064,0.2578,66.2558,-0.0032,149.7018],[111.8,-56.908,653.6669,19.807,368.6057,0.362,66.3754,-0.0023,149.592],[111.8333,-56.8672,653.5204,20.031,368.6053,0.4659,66.5307,-0.0013,149.4422],[111.8667,-56.8168,653.3339,20.2546,368.605,0.5696,66.7205,-0.0004,149.2518],[111.9,-56.7564,653.1066,20.478,368.605,0.6731,66.9432,0.0005,149.0198],[111.9333,-56.6862,652.8376,20.701,368.6052,0.7766,67.1972,0.0014,148.7455],[111.9667,-56.6065,652.5267,20.9236,368.6057,0.8802,67.4809,0.0023,148.4286],[112.0,-56.5178,652.1741,21.1454,368.6065,0.9839,67.7926,0.0033,148.0694],[112.0333,-56.4208,651.7804,21.3662,368.6077,1.0878,68.1306,0.0043,147.6688],[112.0667,-56.3161,651.3473,21.5859,368.6094,1.1921,68.4933,0.0054,147.2283],[112.1,-56.2049,650.8766,21.8041,368.6117,1.2968,68.8789,0.0067,146.75],[112.1333,-56.0882,650.3712,22.0207,368.6147,1.402,69.2858,0.008,146.2369],[112.1667,-55.9671,649.8339,22.2356,368.6186,1.5078,69.7122,0.0094,145.692],[112.2,-55.8426,649.2684,22.4486,368.6235,1.6143,70.1565,0.0109,145.1189],[112.2333,-55.7161,648.6783,22.6595,368.6294,1.7215,70.617,0.0125,144.5216],[112.2667,-55.5885,648.0675,22.8683,368.6364,1.8296,71.0921,0.0143,143.904],[112.3,-55.461,647.4398,23.075,368.6447,1.9386,71.5799,0.0161,143.27],[112.3333,-55.3344,646.7989,23.2795,368.6543,2.0486,72.0789,0.018,142.6235],[112.3667,-55.2095,646.1483,23.4817,368.6652,2.1597,72.5873,0.0201,141.9679],[112.4,-55.087,645.491,23.6818,368.6776,2.2721,73.1035,0.0222,141.3064],[112.4333,-54.9675,644.8298,23.8798,368.6914,2.3859,73.6258,0.0244,140.6417],[112.4667,-54.8513,644.1667,24.0759,368.7068,2.5012,74.1524,0.0267,139.976],[112.5,-54.7387,643.5034,24.2702,368.7237,2.6182,74.6818,0.0291,139.3109],[112.5333,-54.6299,642.8407,24.4632,368.7421,2.737,75.2122,0.0316,138.6473],[112.5667,-54.5249,642.1793,24.6552,368.7621,2.8578,75.7419,0.0342,137.9858],[112.6,-54.4236,641.5187,24.8467,368.7836,2.9808,76.2692,0.0369,137.3262],[112.6333,-54.3259,640.8585,25.0382,368.8068,3.1063,76.7925,0.0398,136.6677],[112.6667,-54.2316,640.1972,25.2306,368.8316,3.2345,77.31,0.0428,136.0092],[112.7,-54.1406,639.5333,25.4246,368.8581,3.3657,77.8201,0.046,135.349],[112.7333,-54.0525,638.8648,25.6211,368.8863,3.5002,78.3211,0.0496,134.6852],[112.7667,-53.9673,638.1894,25.821,368.9163,3.6382,78.8113,0.0535,134.0157],[112.8,-53.8846,637.5046,26.0254,368.9481,3.7802,79.2891,0.058,133.3379],[112.8333,-53.8044,636.8079,26.2353,368.9818,3.9265,79.7526,0.0632,132.6494],[112.8667,-53.7266,636.0965,26.4519,369.0175,4.0776,80.2003,0.0694,131.9478],[112.9,-53.6512,635.3681,26.6763,369.0554,4.2339,80.6305,0.0768,131.2307],[112.9333,-53.5783,634.6203,26.9097,369.0955,4.396,81.0414,0.086,130.496],[112.9667,-53.5079,633.851,27.153,369.138,4.5646,81.4314,0.0973,129.7417],[113.0,-53.4405,633.0584,27.4074,369.1831,4.7405,81.7988,0.1113,128.9664],[113.0333,-53.3763,632.2411,27.6739,369.231,4.9245,82.1419,0.1287,128.1689],[113.0667,-53.3157,631.3983,27.9533,369.2821,5.1179,82.459,0.1502,127.3485],[113.1,-53.2593,630.5295,28.2464,369.3369,5.3218,82.7484,0.1767,126.5051],[113.1333,-53.2077,629.6345,28.554,369.3966,5.5379,83.0084,0.209,125.6389],[113.1667,-53.162,628.7136,28.8766,369.4627,5.7679,83.2373,0.2479,124.7504],[113.2,-53.1239,627.7661,29.2151,369.5383,6.0138,83.4332,0.2942,123.8398],[113.2333,-53.0965,626.7899,29.5709,369.6276,6.2776,83.5939,0.3487,122.9057],[113.2667,-53.0859,625.7786,29.9466,369.7371,6.5617,83.7169,0.4119,121.9433],[113.3,-53.1022,624.7196,30.3468,369.8756,6.8682,83.7988,0.4842,120.9429],[113.3333,-53.1608,623.5921,30.7787,370.0539,7.1991,83.836,0.5657,119.8879],[113.3667,-53.2813,622.368,31.2518,370.2847,7.5564,83.8243,0.6563,118.8093],[113.4,-53.485,621.0154,31.7771,370.5817,7.9415,83.7601,0.7556,118.0106],[113.4333,-53.7917,619.5043,32.3648,370.9582,8.3554,83.6408,0.8626,117.5437],[113.4667,-54.2156,617.8124,33.0232,371.4263,8.7984,83.4659,0.9765,117.4173],[113.5,-54.7639,615.9291,33.7564,371.9954,9.2704,83.2364,1.0959,117.6503],[113.5333,-55.4356,613.8562,34.5648,372.6723,9.7706,82.9552,1.2193,118.2663],[113.5667,-56.2237,611.6063,35.445,373.4604,10.2975,82.6261,1.345,119.2846],[113.6,-57.1159,609.1998,36.3908,374.36,10.8494,82.2537,1.4712,120.711],[113.6333,-58.0972,606.6623,37.3942,375.3688,11.4241,81.8429,1.5961,122.529],[113.6667,-59.1506,604.0212,38.4462,376.482,12.0192,81.3985,1.7181,124.6943],[113.7,-60.2592,601.3038,39.5379,377.6932,12.6326,80.9257,1.8354,127.132],[113.7333,-61.4071,598.5347,40.661,378.9944,13.2619,80.4295,1.9467,129.7367],[113.7667,-62.5798,595.735,41.8086,380.3763,13.9054,79.9149,2.0508,132.3745],[113.8,-63.7655,592.9208,42.9757,381.8293,14.5616,79.3869,2.1467,134.8874],[113.8333,-64.9548,590.1031,44.1589,383.3436,15.2298,78.8507,2.2336,137.097],[113.8667,-66.1405,587.2884,45.3572,384.9097,15.9099,78.3111,2.3114,138.8095],[113.9,-67.3174,584.479,46.5708,386.5193,16.6026,77.7733,2.3799,139.8196],[113.9333,-68.4817,581.6746,47.8015,388.165,17.3094,77.2423,2.4394,140.0],[113.9667,-69.6302,578.8735,49.0519,389.8397,18.033,76.7232,2.4906,140.0],[114.0,-70.7594,576.0742,50.3245,391.5359,18.7768,76.2209,2.5342,140.0],[114.0333,-71.8652,573.2766,51.6219,393.2445,19.5453,75.7405,2.5714,140.0],[114.0667,-72.9419,570.4829,52.9454,394.9551,20.3438,75.2872,2.6036,140.0],[114.1,-73.9825,567.6989,54.2956,396.6573,21.1781,74.8658,2.6321,139.6858],[114.1333,-74.9786,564.9332,55.6714,398.3428,22.0544,74.4814,2.6585,137.8318],[114.1667,-75.9204,562.1977,57.0706,400.0076,22.9785,74.1392,2.6845,134.4699],[114.2,-76.7981,559.5055,58.4905,401.6531,23.9559,73.8441,2.7112,129.8102],[114.2333,-77.6031,556.8698,59.9285,403.2858,24.9906,73.6013,2.7402,124.093],[114.2667,-78.3297,554.3007,61.3838,404.9159,26.085,73.4159,2.7722,117.5832],[114.3,-78.9773,551.8028,62.8584,406.5556,27.2395,73.2928,2.808,110.5652],[114.3333,-79.5512,549.3737,64.3579,408.2178,28.4518,73.2361,2.8479,103.3376],[114.3667,-80.0623,547.0045,65.8905,409.9153,29.7174,73.2493,2.8917,96.2099],[114.4,-80.5246,544.6822,67.466,411.6596,31.0292,73.3338,2.9391,89.4988],[114.4333,-80.9522,542.3933,69.0923,413.4605,32.3783,73.4894,2.9892,83.5231],[114.4667,-81.3567,540.1272,70.7745,415.325,33.754,73.7136,3.0409,78.5979],[114.5,-81.7459,537.8779,72.5137,417.2565,35.1448,74.0025,3.0929,75.0267],[114.5333,-82.124,535.6429,74.3076,419.2541,36.5389,74.3507,3.1439,73.0936],[114.5667,-82.4925,533.4231,76.1517,421.3126,37.9245,74.7521,3.1924,73.0172],[114.6,-82.8515,531.2202,78.0405,423.424,39.2911,75.2004,3.237,73.6826],[114.6333,-83.2006,529.0362,79.9686,425.5781,40.629,75.6889,3.2763,74.4824],[114.6667,-83.539,526.8726,81.9312,427.7647,41.9302,76.2109,3.3093,75.4102],[114.7,-83.8661,524.7298,83.9243,429.9744,43.1883,76.7597,3.3351,76.4591],[114.7333,-84.1813,522.6079,85.9448,432.1989,44.3983,77.3286,3.3531,77.622],[114.7667,-84.4842,520.5061,87.9902,434.4309,45.5569,77.9109,3.3629,78.8918],[114.8,-84.7742,518.4235,90.0586,436.6638,46.6618,78.5,3.3645,80.2617],[114.8333,-85.0506,516.3597,92.1476,438.8911,47.7121,79.0891,3.3583,81.7246],[114.8667,-85.3127,514.3146,94.2547,441.1064,48.708,79.6714,3.3446,83.2732],[114.9,-85.5595,512.2892,96.3764,443.3028,49.6504,80.2403,3.3246,84.8993],[114.9333,-85.79,510.2856,98.5079,445.4732,50.5411,80.7891,3.2994,86.5938],[114.9667,-86.0027,508.3071,100.6432,447.6104,51.3826,81.3111,3.2705,88.3463],[115.0,-86.1964,506.3581,102.7748,449.7074,52.1784,81.7996,3.2397,90.1452],[115.0333,-86.3692,504.4438,104.8946,451.7576,52.9322,82.248,3.2089,91.9776],[115.0667,-86.519,502.5696,106.9935,453.7561,53.6488,82.6499,3.1805,93.83],[115.1,-86.6424,500.7406,109.0631,455.6997,54.3333,82.9996,3.1567,95.6877],[115.1333,-86.7331,498.9608,111.0955,457.5884,54.9912,83.2924,3.14,97.536],[115.1667,-86.78,497.2324,113.0846,459.4256,55.6285,83.526,3.1326,99.359],[115.2,-86.765,495.5549,115.0269,461.2191,56.251,83.7012,3.1369,101.1403],[115.2333,-86.6622,493.925,116.9218,462.9811,56.8647,83.8228,3.1549,102.8632],[115.2667,-86.4396,492.337,118.7715,464.7277,57.4749,83.8988,3.1881,104.5124],[115.3,-86.0631,490.7837,120.5805,466.4783,58.0864,83.9395,3.2378,106.0757],[115.3333,-85.5021,489.2576,122.3546,468.2541,58.7031,83.9552,3.3048,107.5461],[115.3667,-84.7338,487.7525,124.0997,470.0775,59.3277,83.9546,3.3893,108.9225],[115.4,-83.7447,486.2641,125.8206,471.9702,59.9619,83.9437,3.4907,110.2094],[115.4333,-82.5309,484.7907,127.521,473.9527,60.6057,83.9263,3.6079,111.4158],[115.4667,-81.0961,483.3323,129.2024,476.0435,61.2579,83.9045,3.7394,112.553],[115.5,-79.4498,481.8908,130.8654,478.2587,61.9159,83.8794,3.8828,113.6339],[115.5333,-77.6059,480.4692,132.5094,480.6118,62.5759,83.8514,4.0354,114.6721],[115.5667,-75.5819,479.0706,134.1333,483.1131,63.2329,83.821,4.1937,115.6812],[115.6,-73.3977,477.6985,135.7359,485.7701,63.8813,83.7884,4.3542,116.6749],[115.6333,-71.0748,476.3558,137.3167,488.5864,64.5146,83.7538,4.5129,117.6663],[115.6667,-68.6351,475.0445,138.8755,491.562,65.1263,83.7176,4.6657,118.6675],[115.7,-66.0999,473.7661,140.4129,494.6924,65.7096,83.68,4.8083,119.6898],[115.7333,-63.4893,472.521,141.9305,497.9689,66.2581,83.6412,4.9366,120.743],[115.7667,-60.8213,471.3086,143.4305,501.3782,66.7659,83.6015,5.0464,121.836],[115.8,-58.1109,470.1275,144.9164,504.9025,67.2275,83.5612,5.1339,122.9763],[115.8333,-55.3709,468.9754,146.3922,508.5202,67.6385,83.5204,5.1954,124.1709],[115.8667,-52.6107,467.8494,147.8628,512.206,67.9953,83.4796,5.2275,125.4261],[115.9,-49.8375,466.7461,149.334,515.9323,68.2955,83.4388,5.2272,126.7477],[115.9333,-47.0562,465.6617,150.812,519.6695,68.5374,83.3985,5.1917,128.1417],[115.9667,-44.2701,464.5921,152.3033,523.3871,68.7206,83.3588,5.1188,129.6137],[116.0,-41.4817,463.5335,153.8149,527.0552,68.8456,83.32,5.0064,131.1697],[116.0333,-38.6932,462.4819,155.354,530.6446,68.9137,83.2824,4.853,132.8151],[116.0667,-35.907,461.4337,156.9274,534.1284,68.9269,83.2462,4.6574,134.5555],[116.1,-33.1266,460.3857,158.5421,537.4818,68.8881,83.2116,4.419,136.3956],[116.1333,-30.3568,459.3352,160.2044,540.6832,68.8003,83.179,4.1382,138.3394],[116.1667,-27.604,458.2797,161.9203,543.7125,68.6671,83.1486,3.8158,140.3899],[116.2,-24.8764,457.2177,163.6951,546.5497,68.4923,83.1206,3.4541,142.5486],[116.2333,-22.1838,456.1479,165.5334,549.1702,68.2801,83.0953,3.0566,144.8155],[116.2667,-19.5374,455.0696,167.4391,551.5392,68.0345,83.0731,2.6281,147.1891],[116.3,-16.9488,453.9832,169.4147,553.6063,67.76,83.0544,2.175,149.6658],[116.3333,-14.4289,452.8896,171.4617,555.305,67.4613,83.0397,1.7054,152.24],[116.3667,-11.9859,451.7914,173.5799,556.5605,67.143,83.0302,1.2287,154.8669],[116.4,-9.6236,450.6929,175.7672,557.3048,66.8103,83.0274,0.7555,157.266],[116.4333,-7.3392,449.5998,178.0201,557.4947,66.4684,83.0332,0.2972,159.2818],[116.4667,-5.1237,448.519,180.3353,557.1236,66.1226,83.0502,-0.1346,160.8121],[116.5,-2.9628,447.4565,182.7111,556.2241,65.7784,83.0806,-0.5285,161.781],[116.5333,-0.8397,446.4169,185.1491,554.8612,65.4412,83.1265,-0.8743,162.1413],[116.5667,1.2616,445.4021,187.6553,553.1216,65.116,83.189,-1.1632,161.8742],[116.6,3.3545,444.4118,190.2386,551.1041,64.8076,83.2684,-1.3888,160.988],[116.6333,5.4486,443.4436,192.9096,548.9124,64.5201,83.3645,-1.5472,159.5161],[116.6667,7.5492,442.4949,195.6786,546.6514,64.2568,83.4763,-1.6372,157.5173],[116.7,9.6579,441.5627,198.5535,544.4248,64.0202,83.6028,-1.6608,155.0769],[116.7333,11.7733,440.6447,201.5389,542.3338,63.812,83.7427,-1.6228,152.3104],[116.7667,13.8911,439.7388,204.6355,540.4737,63.6328,83.8949,-1.5302,149.3676],[116.8,16.0053,438.8435,207.84,538.9272,63.4823,84.058,-1.3922,146.4367],[116.8333,18.1087,437.9575,211.1453,537.7555,63.3596,84.2308,-1.2192,143.7481],[116.8667,20.1933,437.0797,214.541,536.9867,63.263,84.4119,-1.0224,141.5772],[116.9,22.2515,436.2091,218.0148,536.6089,63.1904,84.6001,-0.8126,140.2454],[116.9333,24.2762,435.3447,221.5527,536.5706,63.1393,84.7941,-0.6004,140.0],[116.9667,26.2619,434.4853,225.1408,536.7936,63.107,84.9926,-0.3947,140.0],[117.0,28.2047,433.6297,228.7667,537.1915,63.0908,85.1942,-0.2031,140.0],[117.0333,30.1028,432.7763,232.4202,537.688,63.0883,85.3979,-0.0314,140.0],[117.0667,31.9566,431.9231,236.0951,538.2269,63.097,85.6021,0.1167,140.0],[117.1,33.7693,431.0671,239.7899,538.7731,63.115,85.8058,0.2391,140.0],[117.1333,35.5461,430.205,243.5084,539.3077,63.1407,86.0074,0.3353,140.0],[117.1667,37.2948,429.3319,247.2603,539.8216,63.1728,86.2059,0.4061,140.0],[117.2,39.0251,428.4424,251.0609,540.3106,63.2103,86.3999,0.4534,140.0],[117.2333,40.7482,427.5296,254.931,540.7724,63.2527,86.5881,0.4794,140.0],[117.2667,42.4766,426.5857,258.8956,541.2056,63.2999,86.7692,0.4867,140.0],[117.3,44.2236,425.6021,262.9833,541.6088,63.3519,86.942,0.4783,140.0],[117.3333,46.0023,424.5694,267.225,541.9809,63.409,87.1051,0.4566,140.0],[117.3667,47.8254,423.4777,271.6518,542.3204,63.4719,87.2573,0.424,140.0],[117.4,49.7047,422.3172,276.2945,542.626,63.5414,87.3972,0.3825,140.0],[117.4333,51.6505,421.0774,281.1826,542.8963,63.6185,87.5237,0.334,140.0],[117.4667,53.672,419.747,286.346,543.1297,63.7045,87.6356,0.2797,140.0],[117.5,55.7777,418.311,291.821,543.3243,63.8006,87.7317,0.2209,140.0],[117.5333,57.9779,416.7457,297.6633,543.478,63.9083,87.8114,0.1585,140.0],[117.5667,60.288,415.0113,303.9674,543.5883,64.0292,87.8745,0.0933,140.0],[117.6,62.7319,413.0435,310.8887,543.6528,64.1647,87.9217,0.026,140.0],[117.6333,65.3439,410.7497,318.6551,543.6688,64.3162,87.9546,-0.0427,140.0],[117.6667,68.1664,408.0139,327.5562,543.6339,64.485,87.9758,-0.1122,140.0],[117.7,71.2428,404.7121,337.9057,543.5462,64.6722,87.9883,-0.1818,140.0],[117.7333,74.6063,400.7338,349.9859,543.4045,64.8784,87.9949,-0.2508,140.0],[117.7667,78.2706,396.003,363.994,543.2087,65.104,87.998,-0.3187,140.0],[117.8,82.2239,390.4906,380.0081,542.9599,65.349,87.9993,-0.3848,140.0],[117.8333,86.4282,384.2169,397.9795,542.6599,65.6128,87.9998,-0.4483,140.0],[117.8667,90.8249,377.2457,417.7465,542.3115,65.8945,87.9999,-0.5087,140.0],[117.9,95.3415,369.6735,439.0631,541.9183,66.1928,88.0,-0.5654,140.0],[117.9333,99.9012,361.616,461.6335,541.4842,66.5058,88.0,-0.618,140.0],[117.9667,104.4296,353.1946,485.1476,541.0136,66.8314,88.0,-0.6659,140.0],[118.0,108.8621,344.5238,509.3146,540.5109,67.1672,88.0,-0.7089,140.0],[118.0333,113.147,335.7011,533.89,539.9806,67.5105,88.0,-0.7467,140.0],[118.0667,117.2477,326.7996,558.6945,539.4273,67.8583,88.0,-0.7792,140.0],[118.1,121.1412,317.8652,583.6219,538.8558,68.2078,88.0,-0.8064,140.0],[118.1333,124.8159,308.9175,608.6376,538.2706,68.5561,88.0,-0.8284,140.0],[118.1667,128.2672,299.9545,633.7665,537.6763,68.9001,88.0,-0.8455,140.0],[118.2,131.4929,290.9591,659.0751,537.0775,69.2372,88.0,-0.8579,140.0],[118.2333,134.4885,281.9076,684.6492,536.4787,69.5648,88.0,-0.8662,140.0],[118.2667,137.2442,272.7784,710.5717,535.8839,69.8806,88.0,-0.8707,140.0],[118.3,139.7425,263.558,736.904,535.297,70.1827,87.9998,-0.8721,140.0],[118.3333,141.959,254.2456,763.6767,534.7212,70.4697,87.9995,-0.871,140.0],[118.3667,143.8656,244.8518,790.8937,534.1586,70.7403,87.9983,-0.8678,140.0],[118.4,145.4372,235.3918,818.5518,533.6104,70.994,87.9955,-0.8632,140.0],[118.4333,146.6604,225.8756,846.6742,533.0762,71.2304,87.9891,-0.8577,140.0],[118.4667,147.5411,216.2959,875.3412,532.5544,71.4498,87.9763,-0.8517,140.0],[118.5,148.108,206.623,904.703,532.0421,71.6528,87.9537,-0.8455,140.0],[118.5333,148.4084,196.8092,934.9579,531.5359,71.8401,87.917,-0.8394,140.0],[118.5667,148.498,186.8021,966.3021,531.0319,72.0129,87.8626,-0.8333,140.0],[118.6,148.4297,176.5614,998.8732,530.5269,72.1723,87.7881,-0.8272,140.0],[118.6333,148.2453,166.0702,1032.7118,530.0183,72.3198,87.6922,-0.8211,140.0],[118.6667,147.9728,155.3386,1067.7553,529.505,72.4565,87.5752,-0.8145,140.0],[118.7,147.6292,144.3982,1103.8595,528.9866,72.5837,87.4383,-0.8073,140.0],[118.7333,147.2239,133.2927,1140.8328,528.4641,72.7026,87.2834,-0.7989,140.0],[118.7667,146.7624,122.0691,1178.4707,527.9392,72.814,87.1127,-0.7891,140.0],[118.8,146.2483,110.7697,1216.5821,527.4142,72.9188,86.9287,-0.7774,140.0],[118.8333,145.6842,99.4284,1255.0059,526.8917,73.0175,86.7337,-0.7633,140.0],[118.8667,145.0719,88.0679,1293.6189,526.3748,73.1108,86.5302,-0.7467,140.0],[118.9,144.4123,76.7002,1332.3352,525.8663,73.1988,86.3205,-0.7271,140.0],[118.9333,143.7056,65.3289,1371.0995,525.3693,73.2818,86.1073,-0.7045,140.0],[118.9667,142.9514,53.9523,1409.8747,524.887,73.3599,85.8927,-0.6788,140.0],[119.0,142.1487,42.5677,1448.6266,524.4224,73.4331,85.6795,-0.6499,140.0],[119.0333,141.2964,31.1759,1487.3084,523.9787,73.5014,85.4698,-0.618,140.0],[119.0667,140.3936,19.7854,1525.8463,523.5588,73.5648,85.2663,-0.5833,140.0],[119.1,139.44,8.415,1564.129,523.1659,73.6233,85.0713,-0.5461,140.0],[119.1333,138.436,-2.9043,1602.0036,522.8028,73.6768,84.8873,-0.5068,140.0],[119.1667,137.3828,-14.1303,1639.2779,522.4723,73.7253,84.7166,-0.4659,140.0],[119.2,136.2821,-25.2115,1675.7309,522.1766,73.769,84.5618,-0.4239,140.0],[119.2333,135.1351,-36.0922,1711.1309,521.9177,73.8078,84.4251,-0.3813,140.0],[119.2667,133.9393,-46.7186,1745.2606,521.6964,73.8419,84.3085,-0.3387,140.0],[119.3,132.6858,-57.0457,1777.9476,521.5128,73.8715,84.2138,-0.2967,140.0],[119.3333,131.3546,-67.044,1809.092,521.3656,73.8969,84.1421,-0.2557,140.0],[119.3667,129.9123,-76.7027,1838.6841,521.2523,73.9184,84.0933,-0.2164,140.0],[119.4,128.3146,-86.0286,1866.8011,521.1694,73.9364,84.0666,-0.179,140.0],[119.4333,126.5123,-95.0415,1893.5822,521.1126,73.9511,84.0604,-0.1438,140.0],[119.4667,124.4613,-103.7673,1919.1924,521.0775,73.963,84.0726,-0.1112,140.0],[119.5,122.1301,-112.2341,1943.7923,521.0598,73.9724,84.1011,-0.0813,140.0],[119.5333,119.5018,-120.4718,1967.5257,521.056,73.9798,84.1443,-0.054,140.0],[119.5667,116.5703,-128.5149,1990.5239,521.0634,73.9855,84.201,-0.0295,140.0],[119.6,113.3345,-136.4042,2012.9147,521.0802,73.9897,84.2707,-0.0076,140.0],[119.6333,109.7932,-144.1851,2034.8239,521.1057,73.9929,84.3529,0.0116,140.0],[119.6667,105.944,-151.9019,2056.3645,521.1397,73.9952,84.4474,0.0284,140.0],[119.7,101.7869,-159.5893,2077.6169,521.1821,73.9968,84.5539,0.043,140.0],[119.7333,97.3295,-167.2643,2098.609,521.2332,73.9979,84.6723,0.0553,140.0],[119.7667,92.5942,-174.9194,2119.301,521.2929,73.9986,84.8023,0.0657,140.0],[119.8,87.6262,-182.5163,2139.5738,521.3607,73.9991,84.9432,0.0743,140.0],[119.8333,82.504,-189.9781,2159.216,521.4349,73.9995,85.0935,0.0812,140.0],[119.8667,77.3514,-197.1782,2177.9051,521.513,73.9997,85.2501,0.0867,140.0],[119.9,72.3475,-203.9321,2195.1954,521.5908,73.9998,85.4077,0.0908,140.0],[119.9333,67.7199,-210.0053,2210.5438,521.6637,73.9999,85.5584,0.0937,140.0],[119.9667,63.7078,-215.156,2223.4121,521.727,73.9999,85.693,0.0955,140.0],[120.0,55.0,-226.0,2250.0,521.7773,73.9999,85.8035,0.0963,140.0]]
function shotAt(ms){
 const p=Math.min(3600,Math.max(0,ms*.03)),j=Math.min(3599,Math.floor(p)),u=p-j
 return flight[j].map((v,k)=>v+(flight[j+1][k]-v)*u)
}
const JIT=[0,0];window.setJitter=(x,y)=>{JIT[0]=x*2/PW;JIT[1]=y*2/PH}
function place([t,x,z,y,heading,dip,hf,roll]){
 const agl=Math.max(3,y-(elevation(x,z)||0))
 artFocus=arguments[0][8];cine=true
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
 let day=t<75.93?1:0
 let v=manualDay??day;sunup.value=v;post.uniforms.day.value=v;post.uniforms.tl.value=t;post.uniforms.cloudTime.value=9.55*Math.sin(t*PI/60)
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
 vec3 m=vec3(.352,.272,.547);
 vec3 apricot=vec3(1.,.76,.55);
 vec3 aqua=vec3(1.,.908,.704);
 return layers(m,apricot,aqua,h);
}
vec3 lithoSky(vec3 ray,float m){
 float y=ray.y;
 vec3 base=airColor(m);
 vec3 top=layers(vec3(.165,.09,.36),vec3(.20,.43,.58),vec3(.33,.815,.905),m);
 vec3 c=mix(base,top,smoothstep(-.018,.335,y));
 vec2 az=ray.xz;
 float turn=dot(az,vec2(.914,.406));
 vec2 p=vec2(turn*.73+ray.x*.125,y);
 float bank=wash(p*vec2(5.,19.)+vec2(tl*.019,7.4));
 float wisps=wash(p*vec2(22.,74.)+bank*1.8+vec2(tl*.047,7.4));
 float cl=bank*.76+wisps*.24-.12*smoothstep(.20,.55,y);
 vec3 cloud=layers(vec3(.149,.226,.401),vec3(1.,.873,.684),vec3(1.,.978,.856),m);
 // Scalloped clouds in warm gouache with peach undersides.
 float angle=atan(ray.z,ray.x);
 vec2 bp=vec2(5.09296*angle+tl*.027,ray.y*5.9);
 float fleecy=wash(bp*vec2(1.8,2.3))*.16;
 for(int i=0;i<2;i++){
   vec2 uv=bp+vec2(float(i)*1.72,-.78*float(i));
   float id=floor((uv.x+2.)/4.);
   float phase=mod(id,8.)+float(i);
   uv.x=mod(uv.x+2.,4.)-2.;
   uv.x*=1.29+.255*cos(phase*.785398*3.);
   uv.y*=1.06+.17*sin(phase*.785398*5.);
   uv.y-=.47+.23*cos(phase*6.283185*.375);
   float puff=length((uv-vec2(-.15,.06))*vec2(.79,1.56))-.622;
   puff=min(puff,length((uv-vec2(-.77,-.077))*vec2(.9,1.55))-.413);
   puff=min(puff,length((uv-vec2(.55,-.063))*vec2(.72,1.7))-.49);
   puff=min(puff,length((uv-vec2(.98,-.17))*vec2(.75,1.7))-.28);
   puff+=fleecy-.06+.026*(wisps-.5);
   vec3 pink=mix(vec3(.30,.29,.556),vec3(1.,.765,.663),m);
   vec3 puffColor=mix(pink,cloud,smoothstep(-.34,.08,uv.y+fleecy-.14));
   c=mix(c,puffColor,(1.-smoothstep(-.036,.026,puff))*(.8-.24*float(i)));
   c+=vec3(.047,.041,.028)*(1.-smoothstep(.005,.031,abs(puff+.065)));
 }
 c=mix(c,cloud,.22*smoothstep(.47,.59,cl));
 if(m<.64&&y>.01){
    vec2 sq=vec2(angle*61.1155,y*53.);
    vec2 sw=abs(fract(sq)-.5);
    float spark=step(.948,fleck(floor(sq)))*(.68+.32*sin(tl*2.+sq.x));
    c+=vec3(.83,.76,.49)*spark*(1.-smoothstep(.022,.33,min(sw.x+.19*sw.y,sw.y+.19*sw.x)*3.+.4*length(sw)))*(1.-m);
 }
 vec3 axis=normalize(mix(vec3(.645,.29,1.),vec3(.50,.266,-1.),smoothstep(.56,.88,m)));
 float dd=length(ray-axis),sun=1.-smoothstep(.064,.0655,dd);
 c+=vec3(.205,.119,.05)*exp(-dd*7.);
 c=mix(c,mix(vec3(.935,.946,1.),vec3(1.,.935,.667),m),sun*(1.-.68*stepInk(cl,.555)));
 c+=.044*vec3(1.,.86,.65)*(1.-smoothstep(.0,.0018,abs(dd-.077)));
 float ridge=.008+.055*wash(az*8.+3.5)+.018*wash(az*38.);
 vec3 farRidge=layers(vec3(.115,.21,.314),vec3(.57,.55,.628),vec3(.46,.71,.71),m);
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
  vec3 shadowGreen=vec3(.12,.314,.347);
  vec3 pine=vec3(.11,.484,.4);
  vec3 jade=vec3(.394,.695,.334);
  vec3 lime=vec3(.808,.846,.231);
  vec3 tip=vec3(1.,.921,.354);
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
  weight=.32;
 }else if(glass||skyGlass){
  float glassL=clamp(.24*wood+.57*lum+.10*l+.21*(a-.48),0.,1.);
  C=layers(vec3(.045,.171,.223),vec3(.156,.474,.562),vec3(.667,.79,.733),glassL);
  nocturne=mix(darkInk,vec3(.085,.316,.405),glassL);
  if(skyGlass&&rgb.b>rgb.g*1.28&&rgb.b>.58)C=mix(C,vec3(.02,.39,.63),.78);
  C+=vec3(.071,.097,.084)*smoothstep(.31,.78,a+.16*sin((q.x+q.y)*.12));
  weight=.27;
 }else if(warm){
  float brick=stepInk(rgb.r-rgb.g,.158)*stepInk(rgb.r-rgb.b,.218);
  vec3 ochre=layers(vec3(.436,.198,.337),vec3(.895,.397,.258),vec3(1.,.668,.367),tone);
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
  weight=.32;
 }
 if(waterPlane||(!foliage&&n.y>.9&&skyGlass&&world.y<-.6&&rgb.g>.43&&rgb.b>rgb.g*1.04)){
  float wave=wash(q*vec2(.132,1.68)+vec2(tl*.16,tl*.56));
  float flash=smoothstep(.60,.81,lum2);
  C=layers(vec3(.102,.427,.56),vec3(.098,.778,.713),vec3(.758,1.,.797),.09+.59*lum2+.37*wave);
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
 float hallY=h+8.;
 bool hall=abs(H.x)<66.9&&H.y<32.1&&H.y> -32.&&hallY> -8.75;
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
   float height=library?h-4.:mainBlock?h-8.:hallY;
   float period=library?2.84:mainBlock?4.67:abs(H.x)<16.?5.23:4.48;
   float stripe=abs(fract(u/period)-.5);
   float washUp=exp(-stripe*stripe*mix(65.,9.,smoothstep(0.,20.,height)));
   float wall=1.-smoothstep(.1,.94,abs(n.y));
   float lip=smoothstep(.68,.92,lum);
   float up=1.-smoothstep(.5,21.,height);
   nocturne=nightBase*.81+wall*(brass*(.23+.35*washUp+.24*up)+ivoryLight*.43*lip);
   if(n.y>.6)nocturne+=lamp*.17;
   if(warm&&n.y>.4)nocturne+=vec3(.19,.049,.018);
   float cornice=library?min(abs(h-22.08),abs(h-29.74)):mainBlock?min(abs(h-30.45),abs(h-11.94)):(abs(H.x)<22.1?min(abs(hallY-15.15),abs(hallY-19.)):abs(hallY-14.82));
   nocturne+=ivoryLight*.57*exp(-2.85*cornice);
   if(hall)nocturne=mix(nightBase+lamp*.46,nocturne,smoothstep(-5.6,-.35,hallY));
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
 // Stable world-space grain and joinery, ahead of atmospheric perspective.
 if(!skyPix){
   vec3 natural=rgb*(.69+.33*wood+.16*l)*vec3(1.012,1.,.97);
   if(glass)natural=mix(rgb,vec3(.54,.72,.79),.10);
   if(foliage)natural=mix(natural,C,.27);
   if(!waterPlane&&abs(cr.a-.59)>.018){
    float sideLight=1.-abs(n.y);
    vec2 surf=vec2(dot(world.xz,normalize(vec2(.00001)+vec2(n.z,-n.x))),world.y);
    float detail=.98+.055*(fine-.5)+.051*(feathers-.5);
    if(warm&&plane>.5&&!glass){
      vec2 brick=surf/vec2(.41,.164);
      brick.x+=.5*mod(floor(brick.y),2.);
      vec2 joints=abs(fract(brick)-.5);
      float mortar=smoothstep(.43,.49,max(joints.x,joints.y));
      detail+=.077*(mortar-.34)*(1.-smoothstep(.025,.19,foot));
    }
    if(n.y>.24&&n.y<.985&&warm){
     float tiles=cos(25.*world.y)*.04+sin((world.x+world.z)*23.)*.042;
     detail+=tiles*(1.-smoothstep(.038,.18,foot));
    }
    natural*=mix(1.,detail,fade);
    C=mix(C,natural,light*(foliage?.05:glass?.24:.21));
   }
   C=mix(vec3(value(C)),C,1.135);
    if(leafGreen && !foliage && n.y>.795 && !waterPlane && abs(cr.a-.648)>.029){
      float hill=wash(world.xz*.043);
      vec3 sunGrass=mix(vec3(.516,.763,.33),vec3(1.,.844,.242),smoothstep(.28,.69,hill+.23*(b-.48)));
      C=mix(C,sunGrass*(.74+.29*l),.74*light);
    }
    if(foliage && !bloom && !warm){
     float paintMark=wash(vec2(q.x+q.y*.54,q.y)*vec2(2.15,4.13));
     float highlight=smoothstep(.621,.723,paintMark)*smoothstep(.36,.86,wood)*fade;
     C=mix(C,vec3(1.,.936,.445),highlight*.68*light);
    }
    if(abs(cr.a-.59)>.018 && !foliage && !glass && !waterPlane && n.y<.89){
     float ht=dot(world,vec3(.71,1.,.36))*.92;
     float crosshatch=smoothstep(.76,.91,fract(ht*4.05+fine*.38))*(1.-smoothstep(.016,.118,foot));
     C*=1.-.18*crosshatch*(1.-l)*light;
    }
    // Keep the roof, interior water and Yun Lake separate from the meadow wash.
    if(abs(world.x+674.)<23.&&abs(world.z+347.)<23.&&abs(world.y+30.25)<2.3){
      vec2 panel=world.xz-vec2(-673.73,-347.27);
      if(abs(dot(panel,vec2(-.829038,-.559193))+9.315)<.063&&abs(dot(panel,vec2(-.559193,.829038)))<4.63&&abs(n.y)<.25)
        C=mix(vec3(.35,.298,.235),vec3(.99,.942,.84)*(.89+.1*b),light);
    }
    if(world.x>900.&&world.x<1100.&&world.z< -25.&&world.z> -290.){
      vec2 SQ=world.xz-vec2(1041.,-224.);
      vec2 UVpool=vec2(dot(SQ,vec2(.694658,.719340)),dot(SQ,vec2(-.719340,.694658)));
      if(abs(UVpool.x)<33.1&&abs(UVpool.y)<20.8&&world.y>-.85&&n.y>.49){
        float span=clamp(.38+.26*wood-.013*UVpool.y+.12*(b-.5),0.,1.);
        C=mix(vec3(.11,.21,.32),mix(vec3(.215,.29,.385),vec3(.665,.806,.87),span)+vec3(.027)*sin(UVpool.y*3.71),light);
      }
      if((abs(world.y+14.12)<.37&&rgb.b>rgb.r*1.17&&n.y>.83)||(abs(UVpool.x)<25.1&&abs(UVpool.y)<12.6&&abs(world.y+12.295)<.014&&n.y>.93)){
        float ripple=wash(world.xz*vec2(.23,1.65)+vec2(tl*.08,tl*.25));
        C=mix(vec3(.045,.205,.3),mix(vec3(.06,.506,.635),vec3(.44,.89,.852),.23+.42*b+.19*ripple),light);
      }
    }
    vec2 brush=mix(world.xz,vec2(world.x+world.z,world.y),1.-abs(n.y));
    float stroke=wash(brush*.33+vec2(.07,.25));
    float shade=1.-smoothstep(.14,.75,value(C));
    if(foliage){
      float blade=wash(brush*vec2(1.6,2.8)+stroke);
      C*=.91+smoothstep(.32,.71,blade)*.17;
      C+=vec3(.13,.087,-.022)*light*smoothstep(.45,.73,stroke);
    }
    C=mix(C,vec3(.295,.233,.41)+C*.48,shade*.31*light);
    C+=light*vec3(.076,.047,.024)*(stroke-.47);
    C+=vec3(.062,.036,.125)*(1.-light)*shade;
 
 }
 float inkPress=clamp(.56+.45*fleck(px*.031)+.105*fleck(px*.72),.4,1.);
 float engraving=1.-smoothstep(.016,.18,abs(fract(dot(px,vec2(.105,.134))+.24*fine)-.5));
 C=mix(C,darkInk,engraving*(1.-l)*.008*fade);
 C=mix(C,darkInk,weight*edges*.58*inkPress*(1.-.78*fire));
 float ds=max(0.,z-focusD*.91);
 float depth=1.-exp(-ds/(86.+focusD*.53));
 float mist=depth*mix(.31,.47,light)*(1.-smoothstep(340.,1120.,camPos.y));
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
 if(morning>.5&&abs(tl-75.9)<.222&&!skyPix){
  float cover=(1.-smoothstep(.032,.215,abs(tl-75.9)))*(1.-smoothstep(3.,11.,z));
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
        float hatchOn = step(.018,abs(texture2D(tC,vUv).a-.59)) * sh * castOnly * (1. - smoothstep(.3, .65, fw));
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
 float time=tl-mix(11.2,16.42,morning);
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
 if(!isSky&&zl<350.){
   float contact=0.;
   for(int j=0;j<8;j++){
    float a=float(j)*2.4;
    vec2 uv=vUv+vec2(cos(a),sin(a))*(2.+float(j)*1.5)/res;
    float dz=zl-lin(texture2D(tD,uv).r);
    contact+=smoothstep(.04,.42,dz)*(1.-smoothstep(1.,3.6,dz));
   }
   C*=1.-.039*contact*(1.-smoothstep(145.,350.,zl));
 }
 if(morning>.5){
   float bank=1.-smoothstep(.21,1.71,min(tl,120.-tl));
   if(bank>.0){
    float billow=fbm(vec2(vUv.x*4.+.3*cos(tl*.05236),vUv.y*3.+.4*sin(tl*.05236)));
    C=mix(C,mix(vec3(.73,.835,.92),vec3(1.,.985,.935),smoothstep(.15,.8,billow+.18*vUv.y)),smoothstep(0.,1.,bank*1.6+billow*.44-.39));
   }
 }
 vec3 scatter=vec3(0.);
 for(int k=0;k<16;k++){
  float a=float(k)*2.39996, r=(4.+float(k)*2.1)*(res.x/2160.);
  vec3 source=texture2D(tC,vUv+vec2(cos(a),sin(a))*r/res).rgb;
  scatter+=min(max(source-.54,0.),vec3(1.))*(1.-float(k)/17.);
 }
 C+=scatter*vec3(.041,.036,.028)*(1.-smoothstep(.1,.49,day));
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
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.015);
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
 uv+=paperJitter*vec2(1.72,1.39)/dims;
 vec3 main=texture2D(plate,uv).rgb;
 vec3 ink=vec3(0.);
 float rr=(.84+falloff*5.8)/1080.;
 for(int i=0;i<15;i++){
 float a=float(i)*2.39996,r=sqrt((float(i)+.5)/15.)*rr;
 ink+=texture2D(plate,uv+vec2(.5*cos(a),sin(a))*r).rgb;
 }
 ink/=15.;
 vec3 c=mix(main,ink,clamp(.11+falloff*1.53,.0,.968));
 float grain=(pebble(px)-.5)*.063+(fibre(px*vec2(.34,.92))-.5)*.043+(fibre(px*.052)-.5)*.022;
 float v=dot(uv-.5,uv-.5);
 c*=1.044-.26*v;
 c+=grain*.49*vec3(.98,.94,.84)*(.58+.42*day);
 if(day<.39){
   vec3 halo=vec3(0.);
   for(int i=0;i<22;i++){
    float u=(float(i)+.5)/22.,phi=float(i)*2.39996;
    vec2 d=vec2(cos(phi),sin(phi))*(2.+u*u*41.)/1080.*vec2(dims.y/dims.x,1.);
    vec3 q=texture2D(plate,uv+d).rgb;
    halo+=max(q-.49,0.)*smoothstep(.61,.95,max(q.b,q.r));
   }
   c+=halo*.021*(1.-smoothstep(.04,.39,day));
 }
 c+=vec3(.047,.018,0.)*smoothstep(.37,.92,day)*uv.y*(1.-uv.x);
 // Pigment pooling along contours, mottled dry-brush pigment on warm paper.
 vec2 dt=vec2(1.1)/dims;
 vec3 sideA=texture2D(plate,uv+dt).rgb,sideB=texture2D(plate,uv-dt).rgb;
 float pen=smoothstep(.076,.54,length(sideA-sideB))*(1.-falloff*.91);
 float y=dot(c,vec3(.27,.61,.12));
 float granule=fibre(px*.43)+.74*fibre(px*.094)+.36*fibre(px*.022)-1.05;
 float dash=fibre(vec2(px.x*.19-px.y*.18,px.x*.037+px.y*.033));
 vec3 nib=mix(vec3(.061,.045,.143),vec3(.282,.115,.16),day);
 c=mix(c,min(c,nib),pen*(.255+.37*dash)*(.67+.33*day));
 vec3 paper=vec3(1.,.962,.84);
 c=mix(c*vec3(1.03,1.014,.988),paper,(.037+.053*smoothstep(.57,.95,y))*day);
 c+=vec3(1.,.89,.71)*granule*(.038+.023*day);
 c+=vec3(.024,.013,-.021)*smoothstep(.29,.88,y)*day;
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
   let x=-124+dx+7.6*(t-110),y=46+dy+Math.sin(b+t),z=488+dz+(t-110)*2.7,wing=.61*Math.cos(t*5.4+b)+.17
   for(let s of [-1,1]){
    for(let [l,h,p] of [[0,0,.15],[.73,.43+wing*.40,.05],[.31,-.12,-.46],[.31,-.12,-.46],[.73,.43+wing*.40,.05],[1.77,wing,-.49]])xy.setXYZ(i++,x+s*l*w+p*.48,y+h*w,z+s*l*.55-p)
   }
  }
  xy.needsUpdate=true
 })
})()


