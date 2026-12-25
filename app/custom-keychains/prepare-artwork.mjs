// Local checks complement the server's signature checks. Never submit an SVG or HEIC directly.
const MiB = 1024 * 1024;
const mime = {
  jpg: ['image/jpeg'], jpeg: ['image/jpeg'], png: ['image/png'], pdf: ['application/pdf'],
  ai: ['application/pdf','application/postscript','application/illustrator','application/octet-stream'],
  eps: ['application/postscript','application/eps','application/octet-stream'],
  psd: ['image/vnd.adobe.photoshop','application/octet-stream'],
  cdr: ['application/cdr','application/x-cdr','application/vnd.corel-draw','application/octet-stream'],
  webp: ['image/webp'], heic: ['image/heic','image/heif'], heif: ['image/heif','image/heic'],
  svg: ['image/svg+xml']
};
const tooLarge = 'Keep attachments at 4 MB total or less, or email the original.';
const badSvg = 'Please export this design as a PNG or PDF, or email the original.';
const cannotConvert = 'This device could not convert the image. Try a JPG or PNG, or email the original.';
class ArtworkError extends Error {}
function fail(reason) { throw new ArtworkError(reason); }

function hasHeader(b, ext) {
  const first = String.fromCharCode(...b);
  const pdf = first.startsWith('%PDF-'), ps = first.startsWith('%!PS-Adobe-');
  switch (ext) {
    case 'jpeg': case 'jpg': return first.startsWith('\xff\xd8\xff');
    case 'png': return first.startsWith('\x89PNG\r\n\x1a\n');
    case 'ai': return pdf || ps;
    case 'pdf': return pdf;
    case 'eps': return ps;
    case 'psd': return first.startsWith('8BPS');
    case 'cdr': return first.startsWith('RIFF') && first.slice(8,11).toUpperCase() === 'CDR';
    case 'webp': return first.startsWith('RIFF') && first.slice(8,12) === 'WEBP';
    case 'heif': case 'heic': return /^ftyp(heic|heix|hevc|hevx|mif1|msf1)/.test(first.slice(4));
    default: return false;
  }
}

// Permit one root and a bounded list of flat geometry only. No XML parser,
// HTML insertion, arbitrary CSS, namespaces, entities or external resources.
function simpleSvg(text) {
  const root = /^<svg\s+([^<>]{1,1024})>([\s\S]*)<\/svg>$/.exec(text.trim());
  if (!root || /[&!?\\\x00-\x08\x0b\x0c\x0e-\x1f]/.test(text)) fail(badSvg);
  const number = /^-?(?:\d{1,6}(?:\.\d{1,8})?|\.\d{1,8})$/;
  function attrs(raw, svg) {
    const a = Object.create(null);
    const re = /\s+([A-Za-z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/y;
    const input = ' ' + raw.trim();
    while (re.lastIndex < input.length) {
      const part = re.exec(input);
      if (!part) fail(badSvg);
      const key = part[1], v = part[2] ?? part[3];
      if (key in a) fail(badSvg);
      const ok = (svg && key === 'xmlns' && v === 'http://www.w3.org/2000/svg') ||
        (svg && key === 'viewBox' && /^[-0-9.,\s]+$/.test(v)) ||
        (/^(fill|stroke)$/.test(key) && /^(?:#[a-f\d]{3}(?:[a-f\d]{3})?|[a-z]{1,24})$/i.test(v)) ||
        (/^(x|y|x1|x2|y1|y2|cx|cy|r|rx|ry|width|height|stroke-width|opacity)$/.test(key) && number.test(v)) ||
        (key === 'fill-rule' && /^(evenodd|nonzero)$/.test(v)) ||
        (!svg && key === 'd' && /^[Mm][MmZzLlHhVvCcSsQqTtAa0-9.,+\s-]+$/.test(v)) ||
        (!svg && key === 'points' && /^[-0-9.,\s]+$/.test(v));
      if (!ok) fail(badSvg);
      a[key] = v;
    }
    return a;
  }
  const rootAttrs = attrs(root[1], true);
  const box = (rootAttrs.viewBox || '0 0 ' + rootAttrs.width + ' ' + rootAttrs.height).trim().split(/[\s,]+/);
  if (box.length !== 4 || !box.every(x => number.test(x)) || !(box[2] > 0 && box[3] > 0)) fail(badSvg);
  const scale = 1920 / Math.max(box[2],box[3]);
  const width = Math.round(scale * box[2]), height = Math.round(scale * box[3]);
  if (width < 1 || height < 1) fail(badSvg);
  const shapes = root[2].trim();
  const tag = /\s*<(rect|circle|ellipse|path|polygon|polyline|line)\s([^<>]+)\/>/y;
  let count = 0;
  while (tag.lastIndex < shapes.length) {
    const match = tag.exec(shapes);
    if (!match || ++count > 256) fail(badSvg);
    attrs(match[2],false);
  }
  if (!count) fail(badSvg);
  const extra = ['fill','stroke','stroke-width','opacity','fill-rule'].filter(k=>k in rootAttrs)
    .map(k=>' '+k+'="'+rootAttrs[k]+'"').join('');
  const head = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+box.join(' ')+'" width="'+width+'" height="'+height+'"'+extra+'>';
  return new Blob([head,shapes,'</svg>'], {type:'image/svg+xml'});
}

async function renderReference(source, original, ext, limit) {
  const image = new Image(), canvas = document.createElement('canvas');
  const url = URL.createObjectURL(source);
  try {
    await new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>reject(new Error()),15000);
      image.onload=()=>{clearTimeout(timer);resolve()};
      image.onerror=()=>{clearTimeout(timer);reject(new Error())};
      image.src=url;
    });
    const w=image.naturalWidth,h=image.naturalHeight,long=Math.max(w,h);
    if (!w || !h || w*h>64e6 || long>16384) fail(cannotConvert);
    const ctx=canvas.getContext('2d');
    const encode=(type,q)=>new Promise(resolve=>canvas.toBlob(resolve,type,q));
    let transparent=false;
    for(const side of new Set([2400,1800,1400,1050].map(max=>Math.min(max,long)))) {
      canvas.width=Math.max(1,Math.round(side*w/long));
      canvas.height=Math.max(1,Math.round(side*h/long));
      ctx.imageSmoothingQuality='high';
      ctx.drawImage(image,0,0,canvas.width,canvas.height);
      if (side===Math.min(2400,long) && !['jpg','jpeg'].includes(ext)) {
        const px=ctx.getImageData(0,0,canvas.width,canvas.height).data;
        let visible=false;
        for(let i=3;i<px.length;i+=4) {
          if (px[i]<255) transparent=true;
          if (px[i]>0) visible=true;
          if (transparent && visible) break;
        }
        if (!visible) fail(ext==='svg'?badSvg:cannotConvert);
      }
      const png=transparent || ext==='svg' || ext==='png';
      const formats=png?['image/png']:['image/jpeg'];
      if (png && !transparent && ext!=='svg') formats.push('image/jpeg');
      for(const format of formats) {
        const blob=await encode(format,0.9);
        if (blob && blob.size>0 && blob.size<=limit && blob.type===format) {
          const name=original.name.replace(/\.[^.]+$/,'')+'-reference.'+(format==='image/png'?'png':'jpg');
          return new File([blob],name,{type:format,lastModified:original.lastModified});
        }
      }
    }
    fail(tooLarge);
  } finally {
    URL.revokeObjectURL(url);
    image.removeAttribute('src');
    canvas.width=canvas.height=0;
  }
}

export async function prepareArtwork(file, remainingBytes = 4 * MiB) {
  const limit = Math.min(4 * MiB, Math.floor(remainingBytes));
  if (!(limit > 0)) fail(tooLarge);
  if (!file || !file.size) fail('This file is empty. Please select another file.');
  const ext = /^.+\.([a-z]+)$/i.exec(file.name)?.[1].toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(mime,ext)) fail('Please choose a supported format or email the original.');
  if (file.type && !mime[ext].includes(file.type.toLowerCase())) fail('The file type does not match its name. Please export it again.');
  const image = ['jpg','jpeg','png','webp','heic','heif','svg'].includes(ext);
  if (ext==='svg' && file.size>128*1024) fail(badSvg);
  if (image && file.size>10*MiB) fail('Choose an image of 10 MB or less, or email the original.');
  if ((!image && file.size>limit) || (file.size>limit && limit<256*1024)) fail(tooLarge);
  try {
    if (ext==='svg') return await renderReference(simpleSvg(await file.text()),file,ext,limit);
    const head=new Uint8Array(await file.slice(0,32).arrayBuffer());
    if (!hasHeader(head,ext)) fail('This file does not match its format. Please export it again.');
    const normalized=file.type?file:new File([file],file.name,{type:mime[ext][0],lastModified:file.lastModified});
    if (file.size<=limit && !['webp','heic','heif'].includes(ext)) {
      if (image) {
        // Reject a truncated image without re-encoding a valid original.
        const photo=new Image(), src=URL.createObjectURL(normalized);
        let timer;
        try {
          photo.src=src;
          await Promise.race([photo.decode(),new Promise((_,reject)=>{
            timer=setTimeout(()=>reject(new Error()),15000);
          })]);
          if (!photo.naturalWidth || !photo.naturalHeight) fail(cannotConvert);
        } catch { fail('This image could not be opened. Please export a new copy or email the original.'); }
        finally { clearTimeout(timer); URL.revokeObjectURL(src); }
      }
      return normalized;
    }
    return await renderReference(normalized,file,ext,limit);
  } catch(error) {
    if (error instanceof ArtworkError) throw error;
    fail(image?cannotConvert:'Could not read this file. Please reselect it or email the original.');
  }
}
