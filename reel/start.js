// Three encodes share the same independent pictures at 0, 1, 4, 7, ... 118 s.
(() => {
 if(location.search.includes('capture'))return
 const files=[[["low-00-18f79f7c.m4s",1857],["low-01-c85303e6.m4s",96859],["low-02-6172f93b.m4s",487952],["low-03-84a8ed8a.m4s",535387],["low-04-5c61c5de.m4s",473761],["low-05-25a6d476.m4s",520646],["low-06-51ff7f87.m4s",490580],["low-07-b36a3ca8.m4s",462551],["low-08-694b08df.m4s",517437],["low-09-e0023d9b.m4s",488657],["low-10-4c0659d6.m4s",465197],["low-11-47915386.m4s",495629],["low-12-813fe433.m4s",484632],["low-13-dab8a46d.m4s",518773],["low-14-6855103a.m4s",522076],["low-15-fa8e32c6.m4s",493232],["low-16-e07979e8.m4s",502299],["low-17-c35c71ab.m4s",487327],["low-18-b7b1e116.m4s",472535],["low-19-f2ab2ddb.m4s",508600],["low-20-9de45589.m4s",496357],["low-21-daea7218.m4s",493895],["low-22-8ca99e2e.m4s",487721],["low-23-39979a2c.m4s",503255],["low-24-7d0f9637.m4s",509345],["low-25-2ee3d3f4.m4s",449662],["low-26-bbd12121.m4s",529032],["low-27-0d33d9da.m4s",486263],["low-28-2c16ca39.m4s",492508],["low-29-d935ff24.m4s",514555],["low-30-dd14174d.m4s",492858],["low-31-a4fd0818.m4s",456561],["low-32-476babfe.m4s",500503],["low-33-5d88d221.m4s",484127],["low-34-e0e7ee7f.m4s",507339],["low-35-44bf3a31.m4s",483985],["low-36-0660eb29.m4s",494808],["low-37-e8e5ed44.m4s",550031],["low-38-37f26c03.m4s",388785],["low-39-dd5c1b50.m4s",536932],["low-40-b6b21a23.m4s",445428],["low-41-b6c64584.m4s",312743]],[["mid-00-3460a5ae.m4s",1856],["mid-01-2eb29fde.m4s",256489],["mid-02-5765b78e.m4s",1156628],["mid-03-a50589a8.m4s",1205486],["mid-04-e5e761db.m4s",1118066],["mid-05-3a301883.m4s",1214924],["mid-06-dca93714.m4s",1128162],["mid-07-8a1c0361.m4s",1086034],["mid-08-9f2de5f7.m4s",1179310],["mid-09-2025a2c4.m4s",1144227],["mid-10-def52cfb.m4s",1096607],["mid-11-5628bf5d.m4s",1156969],["mid-12-025b01b7.m4s",1108835],["mid-13-3c2ce572.m4s",1224177],["mid-14-04ace60d.m4s",1190414],["mid-15-aa6424df.m4s",1134851],["mid-16-05ad2d1c.m4s",1181684],["mid-17-e7182956.m4s",1117805],["mid-18-96fb4024.m4s",1100341],["mid-19-7daf5592.m4s",1169608],["mid-20-4fe28201.m4s",1150682],["mid-21-0673348a.m4s",1165966],["mid-22-1da8e1e2.m4s",1116044],["mid-23-b4943c40.m4s",1209238],["mid-24-cca7c220.m4s",1096960],["mid-25-35971e33.m4s",1070190],["mid-26-316032dd.m4s",1256997],["mid-27-36357946.m4s",1125325],["mid-28-ad14bf16.m4s",1127744],["mid-29-c83ec327.m4s",1188182],["mid-30-cdc11aad.m4s",1143759],["mid-31-cd8dc0d6.m4s",1096607],["mid-32-511733c3.m4s",1129006],["mid-33-a106d429.m4s",1135606],["mid-34-b7f92581.m4s",1173116],["mid-35-f18f2dd6.m4s",1154100],["mid-36-f7f1a689.m4s",1137067],["mid-37-71d12ef4.m4s",1235881],["mid-38-92340483.m4s",951116],["mid-39-f8728945.m4s",1246527],["mid-40-361e37cd.m4s",1049366],["mid-41-a7d55904.m4s",724473]],[["hd-00-7571de29.m4s",1859],["hd-01-2ab14864.m4s",599730],["hd-02-8acf35af.m4s",2115180],["hd-03-60be5f8f.m4s",2160398],["hd-04-88e59a20.m4s",2016137],["hd-05-e84433b7.m4s",2179527],["hd-06-c7a9c92f.m4s",2033478],["hd-07-4dcb82b1.m4s",2009126],["hd-08-b9491124.m4s",2097908],["hd-09-06639a94.m4s",2038126],["hd-10-2b31d382.m4s",1981063],["hd-11-2198d126.m4s",2113842],["hd-12-0ad7b62b.m4s",1996448],["hd-13-1828e96c.m4s",2189546],["hd-14-8a3e5fff.m4s",2140345],["hd-15-fa61332c.m4s",2053874],["hd-16-7efaf077.m4s",2122376],["hd-17-9620ae71.m4s",2028976],["hd-18-883aa5d4.m4s",1988331],["hd-19-6e44514e.m4s",2124906],["hd-20-0a4c4b91.m4s",2050929],["hd-21-ad920a81.m4s",2101793],["hd-22-f334b5e8.m4s",2047025],["hd-23-9828f824.m4s",2139655],["hd-24-bb9766b3.m4s",1994874],["hd-25-59b6299d.m4s",1942160],["hd-26-b817b629.m4s",2236241],["hd-27-9746a66c.m4s",2040900],["hd-28-20d0bcf2.m4s",2073687],["hd-29-dbfeafa1.m4s",2112056],["hd-30-2b67fd38.m4s",2046134],["hd-31-9ed19957.m4s",1972644],["hd-32-b3a23ce8.m4s",2036121],["hd-33-13543530.m4s",2070282],["hd-34-5186043d.m4s",2161894],["hd-35-64176a71.m4s",2069136],["hd-36-3afcc5c7.m4s",2082550],["hd-37-05543f8e.m4s",2181899],["hd-38-30365d67.m4s",1754420],["hd-39-a9b5d29b.m4s",2242664],["hd-40-c6e40873.m4s",1974011],["hd-41-497cd35e.m4s",1263864]]]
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

