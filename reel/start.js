// Three encodes share the same independent pictures at 0, 1, 4, 7, ... 118 s.
(() => {
 if(location.search.includes('capture'))return
 const files=[[["low-00-7ea6c716.m4s",1857],["low-01-0b29f3b5.m4s",97204],["low-02-e63e1587.m4s",489563],["low-03-91d73759.m4s",530419],["low-04-ae1a5af3.m4s",476510],["low-05-98e58a73.m4s",519092],["low-06-a803c4be.m4s",489040],["low-07-55a77d9d.m4s",458012],["low-08-43256ddd.m4s",524263],["low-09-f9760248.m4s",485758],["low-10-c452a06f.m4s",470534],["low-11-7070687a.m4s",491790],["low-12-9ffe6a13.m4s",485130],["low-13-6c868ae4.m4s",514393],["low-14-3c1f383f.m4s",527381],["low-15-5b3c2e71.m4s",494885],["low-16-92da18e3.m4s",502653],["low-17-6c93fd22.m4s",486393],["low-18-3c1947f4.m4s",462963],["low-19-adb58fd8.m4s",505482],["low-20-eafb2e81.m4s",510045],["low-21-7bac7f44.m4s",500902],["low-22-1f0e6e27.m4s",483286],["low-23-01ae46dc.m4s",493709],["low-24-997b98b1.m4s",513693],["low-25-0021ba19.m4s",450806],["low-26-cbe485ae.m4s",527232],["low-27-c4c78e81.m4s",482952],["low-28-bdb909e5.m4s",496580],["low-29-5e26faf6.m4s",506140],["low-30-031e09e1.m4s",492557],["low-31-6f799f78.m4s",472714],["low-32-84735997.m4s",490398],["low-33-76f12dd7.m4s",488976],["low-34-1101cd54.m4s",504096],["low-35-e9450655.m4s",488634],["low-36-1f0d29e6.m4s",492259],["low-37-77e95738.m4s",544490],["low-38-6cefcb4b.m4s",387523],["low-39-166b0364.m4s",534505],["low-40-644f7f4d.m4s",451562],["low-41-b18d8ca8.m4s",310914]],[["mid-00-2a6fa60f.m4s",1856],["mid-01-b9d54d39.m4s",255800],["mid-02-ad399ae8.m4s",1153376],["mid-03-55da2282.m4s",1215001],["mid-04-c4c3639c.m4s",1106378],["mid-05-2adf8e6c.m4s",1221764],["mid-06-68dd219b.m4s",1126749],["mid-07-624bd65e.m4s",1090350],["mid-08-f216aca7.m4s",1195333],["mid-09-78dbf2d2.m4s",1114967],["mid-10-ed182d11.m4s",1111038],["mid-11-fee78715.m4s",1147509],["mid-12-b59c0ce9.m4s",1108435],["mid-13-d42bac22.m4s",1220858],["mid-14-2c456448.m4s",1195072],["mid-15-06e64dd4.m4s",1141480],["mid-16-c9b2cea2.m4s",1179521],["mid-17-75626d44.m4s",1115042],["mid-18-9551e274.m4s",1118576],["mid-19-61e0df7d.m4s",1120503],["mid-20-6c1118ce.m4s",1182724],["mid-21-7a843954.m4s",1162488],["mid-22-21468b1e.m4s",1135743],["mid-23-f18b08aa.m4s",1183706],["mid-24-904d6cdb.m4s",1117330],["mid-25-07228a65.m4s",1062352],["mid-26-f7e2a5f6.m4s",1257186],["mid-27-3c21c70c.m4s",1125672],["mid-28-c3ff3f34.m4s",1117489],["mid-29-adf37f9b.m4s",1196708],["mid-30-da131b14.m4s",1153346],["mid-31-9e4399b1.m4s",1104698],["mid-32-152c7a93.m4s",1112728],["mid-33-c174e5e8.m4s",1130626],["mid-34-3be8ac8b.m4s",1185795],["mid-35-9b057edc.m4s",1150960],["mid-36-a8e74427.m4s",1154586],["mid-37-ede69a96.m4s",1224505],["mid-38-03344375.m4s",952705],["mid-39-c911883d.m4s",1234532],["mid-40-0ff1e2cb.m4s",1078286],["mid-41-d4cd8433.m4s",714649]],[["hd-00-ac1a1f98.m4s",1859],["hd-01-68c7b31b.m4s",571815],["hd-02-f8212521.m4s",2161730],["hd-03-2aa147ac.m4s",2136761],["hd-04-8531f0b1.m4s",2019031],["hd-05-7a251493.m4s",2174678],["hd-06-1b1aea16.m4s",2030770],["hd-07-794cdba4.m4s",2001176],["hd-08-7b00a5d4.m4s",2168000],["hd-09-96ef33c3.m4s",2003979],["hd-10-5e786cb1.m4s",1974818],["hd-11-f3b6366f.m4s",2106659],["hd-12-9dd9a27f.m4s",1991725],["hd-13-766cac1a.m4s",2183405],["hd-14-a0847a3b.m4s",2148000],["hd-15-f231b68c.m4s",2020852],["hd-16-9c2488e6.m4s",2148746],["hd-17-b0a6df34.m4s",2024958],["hd-18-8428384f.m4s",2005614],["hd-19-16ac5d26.m4s",2013442],["hd-20-ee2b8c46.m4s",2135127],["hd-21-01fecd34.m4s",2094199],["hd-22-e2a4bc19.m4s",2043479],["hd-23-7108f930.m4s",2177256],["hd-24-2355492b.m4s",1988270],["hd-25-be1bb829.m4s",1925360],["hd-26-fa854031.m4s",2249673],["hd-27-bcd1174c.m4s",2055147],["hd-28-6ac106b1.m4s",2041554],["hd-29-b4360221.m4s",2138296],["hd-30-a1820266.m4s",2048377],["hd-31-fb0fbf28.m4s",2007371],["hd-32-289c6240.m4s",2039897],["hd-33-fdce4c81.m4s",2047096],["hd-34-95650fda.m4s",2085415],["hd-35-f805da7e.m4s",2113234],["hd-36-4b306368.m4s",2075009],["hd-37-79bcc849.m4s",2185094],["hd-38-1d05b706.m4s",1748315],["hd-39-6eb61b90.m4s",2257882],["hd-40-0eee041e.m4s",1933961],["hd-41-42d75e87.m4s",1252591]]]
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

