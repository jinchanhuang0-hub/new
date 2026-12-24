// This file belongs only to the preview test branch. No customer form or mail imports.
import {createHash,createHmac,randomUUID,timingSafeEqual} from 'node:crypto'
import {hostname} from 'node:os'
import {performance} from 'node:perf_hooks'
import {storeConfig,receiptStore} from './inquiryReceipts.server.mjs'
import {makeDelivery} from './delivery.server.mjs'
import {page} from './view.server.mjs'

const fixture = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='
const png = Buffer.from(fixture, 'base64')
const headers = {'cache-control':'private, no-store','x-robots-tag':'noindex, nofollow, noarchive',
  'referrer-policy':'no-referrer','x-content-type-options':'nosniff','x-frame-options':'DENY'}
const deny = (status = 404) => new Response(null,{status,headers})
const digest = text => createHash('sha256').update(text).digest('hex')
const pause = ms => new Promise(resolve=>setTimeout(resolve,ms))
const modes = new Map([
  ['plain','plain'],['art','art'],['changed','art'],['slow','slow'],['long','long'],
  ['reject','reject'],['unknown','unknown']
])
let minute = 0, budget = 0
async function withinLimit(config) {
  const stamp = Math.floor(Date.now()/60000)
  if (minute!==stamp) {minute=stamp; budget=0}
  if (++budget>60) return false
  const key = config.prefix+'budget:'+Math.floor(Date.now()/3600000)
  const response = await fetch(config.url,{
    method:'POST',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(10000),
    headers:{'content-type':'application/json',authorization:'Bearer '+config.token},
    body:JSON.stringify(['EVAL',
      'local n=redis.call("INCR",KEYS[1]); if n==1 then redis.call("EXPIRE",KEYS[1],3600) end; return n','1',key])
  })
  if (!response.ok) throw Error()
  const data = await response.json()
  if(data.error || !Number.isSafeInteger(data.result) || data.result<=0) throw Error()
  return data.result<=96
}
export async function handle(req,side) {
  try {
    const env=process.env, host=req.headers.get('host')
    if(env.VERCEL_ENV!=='preview' || env.VERCEL!=='1' ||
      env.VERCEL_GIT_COMMIT_REF!=='qa/inquiry-redis-20261224' ||
      !/^[a-z0-9-]+\.vercel\.app$/.test(host) ||
      env.VERCEL_URL!==host || env.VERCEL_PROJECT_PRODUCTION_URL===host ||
      (env.VERCEL_TARGET_ENV && env.VERCEL_TARGET_ENV!=='preview')) return deny()
    if(req.method==='GET' && side==='a') {
      const nonce=randomUUID().replaceAll('-','')
      return new Response(page(nonce,fixture),{headers:{...headers,'content-type':'text/html; charset=utf-8',
        'content-security-policy':"default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'nonce-"+nonce+"'; connect-src 'self'; frame-ancestors 'none'; form-action 'none'; base-uri 'none'"}})
    }
    const get=name=>req.headers.get('x-qa-'+name)
    if(req.method!=='POST'||req.headers.get('origin')!=='https://'+host||
      req.headers.get('sec-fetch-site')!=='same-origin'||get('client')!=='receipt-check') return deny()
    // Explicit preview-only credentials. No accidental fallback to a team's other stores.
    const config=storeConfig({VERCEL_ENV:'preview',
      INQUIRY_REDIS_REST_URL:env.INQUIRY_REDIS_REST_URL,INQUIRY_REDIS_REST_TOKEN:env.INQUIRY_REDIS_REST_TOKEN,
      UPSTASH_REDIS_REST_URL:env.UPSTASH_REDIS_REST_URL,UPSTASH_REDIS_REST_TOKEN:env.UPSTASH_REDIS_REST_TOKEN})
    if(!config) return deny(503)
    config.prefix+='qa:'+digest(host).slice(0,16)+':'
    const mac=text=>createHmac('sha256',config.token).update(config.prefix+text).digest('hex')
    // Host name, PID and stream never leave the server. Avoid route-specific
    // identifiers in the process marker to detect pooled execution reliably.
    const marker=mac('process:'+JSON.stringify([hostname(),process.pid,performance.timeOrigin,env.AWS_LAMBDA_LOG_STREAM_NAME||''])).slice(0,16)
    const info={side,marker,region:env.VERCEL_REGION||'unknown'}
    const answer=(data,status=200)=>Response.json({...info,...data},{headers,status})
    const mode=get('mode'),kind=get('kind')
    const empty=async()=>!Number(req.headers.get('content-length'))&&(!req.body||(await req.body.getReader().read()).done)
    if(mode==='begin'&&side==='a'&&await empty()) {
      if(!await withinLimit(config))return deny(429)
      const seed=Date.now()+'.'+randomUUID()
      return answer({ticket:seed+'.'+mac('run:'+seed)})
    }
    const ticket=get('ticket')||''
    if(!/^\d{13}\.[a-f0-9-]{36}\.[a-f0-9]{64}$/.test(ticket))return deny(403)
    const [start,run,sig]=ticket.split('.'),age=Date.now()-Number(start)
    if(age< -2500||age>300000||!timingSafeEqual(Buffer.from(sig),Buffer.from(mac('run:'+start+'.'+run))))return deny(403)
    if(!modes.has(mode)||!['send','status'].includes(kind))return deny(400)
    const expectsPNG=kind==='send'&&['art','slow','long'].includes(mode)
    if(expectsPNG) {
      if(Number(req.headers.get('content-length'))!==png.length || req.headers.get('content-type')!=='image/png'||
        !Buffer.from(await req.arrayBuffer()).equals(png)) return deny(400)
    } else if(!await empty()) return deny(400)
    if(!await withinLimit(config))return deny(429)
    const id=mac('fixture:'+run+'/'+modes.get(mode))
    const {sendOnce,receiptResponse}=makeDelivery(config)
    let calls=0
    const attachments=expectsPNG?[{filename:'synthetic.png',contentType:'image/png',content:png}]:[]
    const simulate=async()=>{
      calls++
      if(mode==='slow'||mode==='long')await pause(mode==='long'?95000:2200)
      return mode==='reject'?'rejected':mode==='unknown'?'unknown':'accepted'
    }
    const response=kind==='status'
      ?receiptResponse(await receiptStore(config).read(id))
      :await sendOnce(id,{test:'inquiry-qa'},randomUUID(),{attachments,simulate})
    const result=await response.json()
    return answer({calls,receipt:result.inquiry_id||null,bytes:expectsPNG?png.length:0},response.status)
  } catch {return deny(503)}
}
