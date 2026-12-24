export const page=(nonce,png)=>`<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>询盘回执 · Preview</title><style nonce="${nonce}">
body{margin:5vh auto;max-width:810px;padding:0 18px 60px;background:#eef3fa;color:#142f4a;font:16px/1.55 system-ui}
h1{font-size:clamp(23px,5vw,34px)}button{background:#0d4675;color:white;min-height:46px;border:0;border-radius:6px;padding:8px 14px;font-size:16px}
button:disabled{opacity:.62}pre{overflow-wrap:anywhere;white-space:pre-wrap;padding:14px;background:#fff;border-radius:10px;font:14px/1.7 system-ui}small{color:#475768}
</style><small>UNIQUE PIN　/　VERCEL PREVIEW</small><h1>询盘回执联合验收</h1>
<p>只使用内置测试数据和一张合成 PNG。邮件由本地计数器模拟接收。结果仅在此页面显示。</p>
<button id="run">运行快速验收</button> <button id="slow">运行 95 秒延迟验收</button>
<p id="summary">等待开始</p><pre id="log">A、B 为两个测试路由。进程标记一致时，不能证明跨进程恢复。</pre>
<script nonce="${nonce}">
'use strict'
const el=id=>document.getElementById(id)
const delay=ms=>new Promise(ok=>setTimeout(ok,ms))
const image=Uint8Array.from(atob('${png}'),c=>c.charCodeAt(0))
async function run(full){
  el('run').disabled=el('slow').disabled=true
  el('log').textContent=''
  el('summary').textContent='运行中，请保持页面打开'
  const start=Date.now()
  let ticket='',total=0
  const log=s=>{el('log').textContent+=((Date.now()-start)/1000).toFixed(2)+'s  '+s+'\\n'}
  const check=(ok,msg)=>{if(!ok)throw Error(msg);log('✓ '+msg);total++}
  const call=async(side,mode,kind='send',signal=AbortSignal.timeout(145000))=>{
    const body=kind==='send'&&['art','slow','long'].includes(mode)?image:undefined
    const headers={'x-qa-client':'receipt-check','x-qa-mode':mode,'x-qa-kind':kind,'x-qa-ticket':ticket}
    if(body)headers['content-type']='image/png'
    const reply=await fetch('/api/inquiry-qa/'+side,{method:'POST',mode:'same-origin',cache:'no-store',redirect:'error',headers,body,signal})
    const data=await reply.json().catch(()=>null)
    if(!data||data.side!==side||!data.marker)throw Error(side+' HTTP '+reply.status+'，请检查预览域名、分支、凭据与限额')
    log(side.toUpperCase()+' '+mode+' '+kind+' • '+reply.status+' • '+data.region+' / '+data.marker+
      (mode==='begin'?'':' • 模拟受理尝试 '+data.calls+' • 请求正文 '+data.bytes+' B'+(data.receipt?' • '+data.receipt:'')))
    return {...data,status:reply.status}
  }
  try{
    ticket=(await call('a','begin')).ticket
    const read=(side,mode)=>call(side,mode,'status')
    const missing=await read('b','plain')
    check(missing.status===404&&!missing.calls,'新请求未误报成功')
    const art=await call('a','art'),lookup=await read('b','art')
    check(art.status===200&&art.calls===1&&art.bytes===image.length&&art.receipt&&
      lookup.status===200&&lookup.receipt===art.receipt&&lookup.calls===0&&lookup.bytes===0,
      'A 接收一份合成图稿，B 仅查状态即获得原回执')
    const conflict=await call('b','changed')
    check(conflict.status===409&&conflict.calls===0,'同号去掉图稿后拒绝覆盖')
    const batch=await Promise.all(Array.from({length:12},(_,i)=>call(i%2?'b':'a','plain')))
    const [a,b]=await Promise.all([read('a','plain'),read('b','plain')])
    check(a.status===200&&a.receipt&&a.receipt===b.receipt&&b.status===200&&
      batch.every(r=>r.bytes===0&&(r.status===202||(r.status===200&&r.receipt===a.receipt)))&&
      batch.reduce((sum,r)=>sum+r.calls,0)===1,'无图稿的同一请求并发 12 次，仅触发一次模拟接收')
    check(a.receipt!==art.receipt,'不同询盘编号相互隔离')
    for(const mode of ['reject','unknown']){
      const one=await call('a',mode),two=await read('b',mode),three=await call('b',mode)
      check([one,two,three].every(r=>r.status===(mode==='reject'?502:202))&&
        one.calls===1&&!two.calls&&!three.calls,mode==='reject'?'明确拒绝后没有重复发送':'状态不明时不发第二次，也不误报成功')
    }
    // Independent of the long control test, drop the actual client connection
    // once the other process sees the reservation. Never retry the upload.
    const dropped=full?'slow':'long'
    if(full){
      const controller=new AbortController()
      const lost=call('a',dropped,'send',controller.signal).then(()=>false,e=>e.name==='AbortError')
      let pending
      for(const ms of [250,300,450,650]){
        await delay(ms)
        pending=await read('b',dropped)
        if(pending.status!==404)break
      }
      controller.abort()
      const cancelled=await lost
      check(cancelled&&pending?.status===202&&!pending.calls&&!pending.bytes,
        'B 确认原请求已受理且处理中，浏览器中断 A 的上传连接')
      let found
      for(const ms of [0,650,1800,3300,3500]){
        if(ms)await delay(ms)
        found=await read('b',dropped)
        if(found.status!==202)break
      }
      const verify=await read('a',dropped)
      check(found.status===200&&found.receipt&&verify.status===200&&found.receipt===verify.receipt&&
            !found.calls&&!verify.calls&&!found.bytes&&!verify.bytes&&found.marker!==verify.marker,
            '实际中断请求后，两进程仅查状态并返回同一回执')
    }
    const mode=full?'long':'slow'
    const original=call('a',mode)
    const timeout=await Promise.race([original.then(()=>false),delay(full?90000:600).then(()=>true)])
    check(timeout,'客户端模拟停止等待，原请求仍由服务处理')
    let recovered
    for(const ms of [0,650,1800,3300,3500,3500,3500,3500]){
      if(ms)await delay(ms)
      recovered=await read('b',mode)
      if(recovered.status!==202)break
    }
    const origin=await original
    check(origin.calls===1&&origin.receipt&&recovered.status===200&&recovered.calls===0&&
      recovered.bytes===0&&origin.receipt===recovered.receipt,'延迟后经 B 查回 A 的原编号，未重传图稿')
    const cross=art.marker!==lookup.marker&&origin.marker!==recovered.marker
    el('summary').textContent=total+' 项通过。'+(cross?'两组 A、B 回执读写均有不同进程标记。':'进程标记未能完全区分，跨进程验收待确认。')
    log('最后一组延迟对照保留原连接，核对返回的原始编号。')
  }catch(error){el('summary').textContent='验收未完成，已通过 '+total+' 项';log('× '+error.message)}
}
el('run').onclick=()=>run(false)
el('slow').onclick=()=>run(true)
</script></html>`
