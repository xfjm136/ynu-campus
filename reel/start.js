// Three encodes share the same independent pictures at 0, 1, 4, 7, ... 118 s.
(() => {
 if(location.search.includes('capture'))return
 const files=[[["low-00-0a508832.m4s",1857],["low-01-d78a8c56.m4s",70021],["low-02-f636653b.m4s",505551],["low-03-c5affe5a.m4s",501676],["low-04-4ad9f8f1.m4s",478505],["low-05-f9c80581.m4s",550275],["low-06-d43b8187.m4s",453353],["low-07-1b38fe95.m4s",514869],["low-08-79c604f6.m4s",491459],["low-09-3cb99a3d.m4s",455259],["low-10-6d56610a.m4s",457803],["low-11-b4a000b4.m4s",512780],["low-12-03bd41ff.m4s",480084],["low-13-3447a6d7.m4s",531691],["low-14-144b6727.m4s",499289],["low-15-6436fbf2.m4s",495359],["low-16-48009649.m4s",508154],["low-17-c683a1f4.m4s",484346],["low-18-338bf16a.m4s",498772],["low-19-a8e6a04f.m4s",479658],["low-20-2f023342.m4s",510724],["low-21-7ca3b4cf.m4s",486505],["low-22-ffa23f50.m4s",498650],["low-23-9626d856.m4s",498475],["low-24-f76fb4d0.m4s",483402],["low-25-9400a6ac.m4s",481203],["low-26-c7bf2b68.m4s",478424],["low-27-c734cb4c.m4s",418136],["low-28-12bfba2e.m4s",502546],["low-29-1b401dca.m4s",531347],["low-30-c2450e8f.m4s",490554],["low-31-281ebc19.m4s",468649],["low-32-fe5388f2.m4s",441021],["low-33-c06e5ec4.m4s",529101],["low-34-7ed74098.m4s",493161],["low-35-b2ae9608.m4s",472078],["low-36-2452cfa3.m4s",498105],["low-37-50dfe059.m4s",537387],["low-38-8ddb3a4c.m4s",364155],["low-39-6c76cee6.m4s",544778],["low-40-c22beeb7.m4s",464227],["low-41-cea873e9.m4s",307513]],[["mid-00-d08de92b.m4s",1856],["mid-01-5b3a3f51.m4s",181115],["mid-02-91d8a27b.m4s",1170025],["mid-03-2fe09b10.m4s",1178815],["mid-04-219101a5.m4s",1103785],["mid-05-0e521a2f.m4s",1285210],["mid-06-1213961a.m4s",1028956],["mid-07-ba310e17.m4s",1210688],["mid-08-dcbe690e.m4s",1160294],["mid-09-60066105.m4s",1043750],["mid-10-5569270e.m4s",1093760],["mid-11-5c81e8c1.m4s",1174972],["mid-12-575cbfc3.m4s",1126360],["mid-13-da57ec64.m4s",1224463],["mid-14-27c1f0b9.m4s",1167341],["mid-15-0e9a69ac.m4s",1139532],["mid-16-24bd37ca.m4s",1188872],["mid-17-36839c1b.m4s",1114203],["mid-18-4cfc0652.m4s",1144307],["mid-19-d994c426.m4s",1116560],["mid-20-5fd9905d.m4s",1181932],["mid-21-754b18d6.m4s",1115816],["mid-22-02c78008.m4s",1168972],["mid-23-70ee0833.m4s",1168982],["mid-24-aab0ee92.m4s",1112748],["mid-25-8ffdba40.m4s",1125636],["mid-26-64d5eaeb.m4s",1199662],["mid-27-62258d03.m4s",1012367],["mid-28-0c5ee85b.m4s",1201499],["mid-29-fe491b41.m4s",1226331],["mid-30-019ce041.m4s",1143378],["mid-31-92fc4235.m4s",1080991],["mid-32-30b06cc0.m4s",1089990],["mid-33-6f95c959.m4s",1212194],["mid-34-ac7ab2f1.m4s",1111822],["mid-35-8a88560b.m4s",1146454],["mid-36-ed9f01ab.m4s",1140617],["mid-37-e7a59b17.m4s",1263503],["mid-38-2080e1c7.m4s",881665],["mid-39-aad3382b.m4s",1281884],["mid-40-daa7e50f.m4s",1057175],["mid-41-d94e4451.m4s",718874]],[["hd-00-1f37ffff.m4s",1859],["hd-01-ec831c86.m4s",435724],["hd-02-7bb36539.m4s",2108400],["hd-03-db9e2b2a.m4s",2137656],["hd-04-5c8b0f22.m4s",2035323],["hd-05-759ae079.m4s",2235208],["hd-06-b52f8748.m4s",1850637],["hd-07-dd7e8d2a.m4s",2202575],["hd-08-9c1b3b32.m4s",2115058],["hd-09-564f1a5e.m4s",1876013],["hd-10-e078a09c.m4s",2161772],["hd-11-152df116.m4s",1935848],["hd-12-0fd6da4c.m4s",2053383],["hd-13-deb64600.m4s",2243233],["hd-14-d16b267c.m4s",2068558],["hd-15-8b088e02.m4s",2033366],["hd-16-49d19c90.m4s",2149412],["hd-17-181e86bd.m4s",2060942],["hd-18-a4a3e445.m4s",2033010],["hd-19-7213d3a7.m4s",2041288],["hd-20-284e3c3d.m4s",2078858],["hd-21-1c9b076a.m4s",2024424],["hd-22-7681f555.m4s",2139682],["hd-23-2d631e9a.m4s",2072473],["hd-24-395d6c6c.m4s",2009409],["hd-25-1797afef.m4s",2087601],["hd-26-c1354ee6.m4s",2122790],["hd-27-c260c3b7.m4s",2018101],["hd-28-514c96fa.m4s",2071656],["hd-29-946df7d0.m4s",2182361],["hd-30-eaca0935.m4s",2046239],["hd-31-6b3a29d3.m4s",2026725],["hd-32-849f8a4a.m4s",1915226],["hd-33-745ece4d.m4s",2137690],["hd-34-80da1ffe.m4s",2053172],["hd-35-7369733b.m4s",2075053],["hd-36-387ccb01.m4s",2041458],["hd-37-459019f0.m4s",2249637],["hd-38-3057a226.m4s",1786250],["hd-39-5e0939a6.m4s",2315851],["hd-40-78df18c4.m4s",1875642],["hd-41-1c60dfb3.m4s",1353855]]]
 const video=document.querySelector('#reel'), net=navigator.connection
 const mobile=matchMedia('(pointer:coarse)').matches||innerWidth<880
 const ceil=net?.saveData||/2g/.test(net?.effectiveType)?0:mobile?1:2
 const mime='video/mp4; codecs="avc1.640032, mp4a.40.2"'
 const live=()=>document.body.matches('.intro,.cinema')
 const sleep=ms=>new Promise(done=>setTimeout(done,ms))
 const url=f=>'reel/'+f
 let mode=-1,source,estimate=0,generation=0,loading=false
 function play(){if(live()&&video.paused)video.play().catch(()=>{})}
 function once(el,name){
   return new Promise((resolve,reject)=>{
     const done=()=>{el.removeEventListener(name,ok);el.removeEventListener('error',fail)}
     const ok=()=>{done();resolve()}
     const fail=()=>{done();reject(Error('Media loading failed'))}
     el.addEventListener(name,ok,{once:true});el.addEventListener('error',fail,{once:true})
   })
 }
 const buffers=new Map()
 async function load(q,index){
   let [file,size]=files[q][index]
   if(index===0&&buffers.has(q))return buffers.get(q).slice(0)
   const abort=new AbortController(),start=performance.now()
   const timer=setTimeout(()=>abort.abort(),index===0?4800:q===0?15000:7400)
   try{
     const r=await fetch(url(file),{signal:abort.signal})
     if(!r.ok)throw Error(String(r.status))
     const data=await r.arrayBuffer()
     if(data.byteLength!==size)throw Error('Truncated fragment')
     if(index===0)buffers.set(q,data.slice(0))
     else {
       const rate=8*size/Math.max(60,performance.now()-start)/1000
       estimate=estimate?.56*estimate+.44*rate:rate
     }
     return data
   }finally{clearTimeout(timer)}
 }
 async function progressive(){
   const gen=++generation
   source=new MediaSource()
   const ready=once(source,'sourceopen')
   const address=URL.createObjectURL(source)
   video.src=address;await ready;URL.revokeObjectURL(address)
   const sb=source.addSourceBuffer(mime)
   source.duration=120;sb.appendWindowEnd=120.0001
   let current=-1,hold=0
   const append=async data=>{const end=once(sb,'updateend');sb.appendBuffer(data);await end}
   for(let i=1;i<files[0].length;i++){
    const start=i===1?0:1+(i-2)*3
    while(gen===generation&&!live()&&start>video.currentTime+9)await sleep(240)
    if(gen!==generation)return
    if(hold>0)hold--
    const choice=estimate>7.9?2:estimate>3.9?1:0
    let q=i===1?0:Math.min(ceil,choice,hold?Math.max(0,current):2)
    for(let attempt=0;;attempt++){
      try{
       const init=q===current?null:await load(q,0)
       const bytes=await load(q,i)
       if(gen!==generation)return
       if(init)await append(init)
       await append(bytes);current=q
       if(i===1)play()
       break
      }catch(err){
       if(gen!==generation)return
       if(attempt>=3||source.readyState!=='open')throw err
       q=0;hold=4;await sleep(160*(attempt+1))
      }
    }
   }
   if(gen===generation)source.endOfStream()
 }
 async function fallback(){
   if(loading)return
   loading=true;generation++
   const t=video.currentTime||0
   try{
     const blocks=[]
     for(let n=0;n<files[0].length;n+=3){
       const rows=await Promise.all(files[0].slice(n,n+3).map((_,j)=>load(0,n+j)))
       blocks.push(...rows)
     }
     video.src=URL.createObjectURL(new Blob(blocks,{type:'video/mp4'}))
     if(t>0)video.currentTime=t
     play()
   }catch{
     loading=false
     if(live())setTimeout(fallback,4000)
   }
 }
 video.addEventListener('error',fallback,{once:true})
 if(!window.MediaSource&&video.canPlayType('application/vnd.apple.mpegurl')){
   video.src=url(['low','mobile','main'][ceil]+'.m3u8')
   play()
 }else if(window.MediaSource&&MediaSource.isTypeSupported(mime))progressive().catch(fallback)
 else fallback()
})()

