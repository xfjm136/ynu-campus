// The intro and menu replay share one video and one timeline.
(() => {
  if (location.search.includes('capture')) return
  const video = document.getElementById('reel')
  const parts = [["lake-00-5ff7c00.m4s",1970159],["lake-01-a38728d.m4s",1488824],["lake-02-6375803.m4s",1394417],["lake-03-e3c7f2a.m4s",1484304],["lake-04-6a6f658.m4s",1660144],["lake-05-c937701.m4s",1665713],["lake-06-b87522e.m4s",1390590],["lake-07-f3c03b2.m4s",1881962],["lake-08-57415b3.m4s",1396505],["lake-09-997f230.m4s",1380580],["lake-10-1aca25c.m4s",1377869],["lake-11-f0edf66.m4s",1428617],["lake-12-8b0a05e.m4s",1466797],["lake-13-2b338b3.m4s",1394992],["lake-14-9fcde6f.m4s",1605763],["lake-15-7c23aa6.m4s",1400486],["lake-16-4fd43ac.m4s",1553111],["lake-17-d0e25cd.m4s",1601220],["lake-18-48de2ab.m4s",1689709],["lake-19-6bfeb1f.m4s",1461466],["lake-20-52aa6e2.m4s",1690352],["lake-21-074957b.m4s",1999355],["lake-22-72c2145.m4s",1905649],["lake-23-b76eab1.m4s",1828412],["lake-24-9f9a046.m4s",1474388],["lake-25-ebc55fd.m4s",1186463]]
  const mime = 'video/mp4; codecs="avc1.64001f, mp4a.40.2"'
  const media = window.MediaSource
  const playable = () => document.body.matches('.intro,.cinema')
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
  const chunks = []
  async function fetchPart([file,size]) {
    for (let i = 0; i < 4; ++i) {
      const cancel = new AbortController()
      const timer = setTimeout(() => cancel.abort(), 30000)
      try {
        const response = await fetch('lake/'+file, {signal:cancel.signal,cache:i?'reload':'default'})
        if (!response.ok) throw Error('HTTP '+response.status)
        const data = await response.arrayBuffer()
        if (data.byteLength !== size) throw Error('Incomplete video')
        return new Blob([data])
      } catch(e) {
        if (i===3) throw e
        await wait(600 * (i+1))
      } finally {clearTimeout(timer)}
    }
  }
  const load = i => chunks[i] ||= fetchPart(parts[i]).catch(error => ({error}))
  async function get(i) {
    for(let j=i;j<Math.min(parts.length,i+3);j++) load(j)
    const chunk = await load(i)
    if(chunk.error) {chunks[i]=null; throw chunk.error}
    return chunk
  }
  function playIfVisible() {
    if (playable() && video.paused) video.play().catch(()=>{})
  }
  const once = (emitter,event) => new Promise((resolve,reject)=>{
    function clean() {
      emitter.removeEventListener(event,ok)
      emitter.removeEventListener('error',fail)
    }
    function ok(){clean();resolve()}
    function fail(){clean();reject(Error('Video buffer error'))}
    emitter.addEventListener(event,ok,{once:true})
    emitter.addEventListener('error',fail,{once:true})
  })
  async function stream() {
    if(!media || !media.isTypeSupported(mime)) return whole()
    const source = new media()
    const ready = once(source,'sourceopen')
    const url = URL.createObjectURL(source)
    video.src=url
    await ready
    URL.revokeObjectURL(url)
    const buffer=source.addSourceBuffer(mime)
    source.duration=60
    buffer.appendWindowEnd=60.0001
    for(let i=0;i<parts.length;i++){
      const bytes=await (await get(i)).arrayBuffer()
      if (source.readyState!=='open') throw Error('Media source closed')
      buffer.appendBuffer(bytes)
      await once(buffer,'updateend')
      if(i===0)playIfVisible()
    }
    source.endOfStream()
  }
  // Browsers without Media Source Extensions play the same bytes as a local MP4.
  let assembling=false
  async function whole(){
    if(assembling)return
    assembling=true
    const time=video.currentTime||0
    try {
      const all=[]
      for(let i=0;i<parts.length;i++) all.push(await get(i))
      video.src=URL.createObjectURL(new Blob(all,{type:'video/mp4'}))
      if(time>0)video.currentTime=time
      playIfVisible()
    }catch(e){
      assembling=false
      console.warn(e)
      if(playable())setTimeout(whole,3000)
    }
  }
  video.addEventListener('error',whole,{once:true})
  stream().catch(whole)
})()
