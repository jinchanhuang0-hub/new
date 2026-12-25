import { prepareArtwork } from './prepare-artwork.mjs';
import { readRequest, quoteSummary } from './requests.mjs';
const cap = 4 * 1024 * 1024;
const bytes = n => n < 1024 ? n+' B' : n < 1048576 ? Math.ceil(n/1024)+' KB' : (n/1048576).toFixed(2)+' MB';
const fingerprint = file => JSON.stringify([file.name,file.size,file.lastModified]);

export function bindQuote({$, root, form, review, choice, compact, styles, label, sample, production, element, integration, signal}) {
  const submit = form.querySelector('.send'), qty = form.elements.quantity, photo = $('art');
  const sampleBox = form.elements.sample, extras = $('extras');
  const warning = $('file-warning'), uploadMsg = $('upload-msg');
  const drop = form.querySelector('.drop-area'), errorBox = $('submit-error');
  let pending = false, preparing = false, done = false, expanded = false, touched = false;
  let unconfirmed = false;
  const selectedFiles = [], rejected = new Map();
  const listen = (node,type,fn) => node.addEventListener(type,fn,{signal});
  const style = () => styles.find(item=>item.key===choice.value);
  const sum = () => selectedFiles.reduce((total,entry)=>total+entry.file.size,0);
  function extraFields(){
    if (compact.matches) {
      extras.open = expanded || Boolean(form.elements.phone.value || form.elements.message.value);
    } else extras.open = true;
  }
  listen(extras,'toggle',()=>{ if(compact.matches) expanded=extras.open; });
  listen(compact,'change',extraFields);
  extraFields();
  function refreshQuote(){
    const item=style(), low = qty.validity.valid && Number(qty.value)>0 && Number(qty.value)<50;
    $('low-qty').hidden = !low;
    $('low-qty').textContent = low ? (sampleBox.checked ? 'We’ll confirm sample pricing and quantity with you.' : 'Bulk orders start at 50. You can still ask about samples.') : '';
    const otherStyle = item && item.key !== new URLSearchParams(location.search).get('style');
    $('lead-times').hidden = !otherStyle;
    $('lead-times').textContent = otherStyle ? item.type + ' · Samples ' + sample(item).split(' ')[0] + ' / Production ' + production(item).split(' ')[0] + ' working days. Shipping extra.' : '';
    form.querySelector('.quote-info').hidden = !(low || otherStyle);
    const subject = item ? 'Custom '+item.type+' Keychain Quote Request' : 'Custom Keychain Quote Request';
    const msg = 'Hi Unique Pin, I’d like a quote for custom '+(item ? label(item) : 'keychains')+'.';
    root.querySelectorAll('a[href^="mailto:"]').forEach(a=>{
      a.href='mailto:ceo@chinauniquepin.com?subject='+encodeURIComponent(subject);
    });
    root.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>{
      a.href='https://wa.me/8618895316838?text='+encodeURIComponent(msg);
    });
  }
  listen(choice,'change',refreshQuote);
  listen(qty,'input',refreshQuote);
  listen(sampleBox,'change',refreshQuote);
  refreshQuote();
  function busy() {
    submit.disabled = pending || preparing || done;
    submit.textContent = done ? 'Inquiry sent' : unconfirmed ? 'Email us to check delivery'
      : pending ? 'Sending…' : preparing ? 'Preparing artwork…' : 'Get a Free Quote';
    submit.formNoValidate=unconfirmed;
    photo.disabled=preparing || pending || done;
    $('reselect').disabled=photo.disabled;
    $('skip-files').disabled=photo.disabled;
    form.setAttribute('aria-busy',String(pending || preparing));
    form.querySelector('.fields').inert = pending || done;
    $('files').querySelectorAll('button').forEach(btn=>btn.disabled=photo.disabled);
  }
  const icon = id=>{
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    const use=document.createElementNS(svg.namespaceURI,'use');
    svg.setAttribute('aria-hidden','true');
    use.setAttribute('href','#'+id); svg.append(use);return svg;
  };
  function renderFiles(){
    $('files').replaceChildren();
    for (const entry of selectedFiles) {
      const row=element('div'), info=element('div','file-info');
      const ok=icon('tick'); ok.classList.add('ok');
      info.append(element('span','',entry.file.name), element('small','',
        bytes(entry.file.size)+(entry.converted?' · Reference copy of '+entry.original:' · Ready to send')));
      const remove=element('button');
      remove.type='button'; remove.setAttribute('aria-label','Remove '+entry.file.name);
      remove.append(icon('close'));
      remove.onclick=()=>{
        if (pending||preparing||done) return;
        selectedFiles.splice(selectedFiles.indexOf(entry),1);
        $('upload-status').textContent='';
        renderFiles();
        photo.focus({preventScroll:true});
      };
      row.append(ok,info,remove);$('files').append(row);
    }
    $('limits').textContent=selectedFiles.length ? selectedFiles.length+'/3 files · '+bytes(sum())+' of 4 MB' : 'Up to 3 files · 4 MB total';
    $('upload-title').textContent=selectedFiles.length ? 'Add artwork' : 'Upload artwork';
    warning.hidden=!rejected.size;
    uploadMsg.replaceChildren();
    for(const problem of rejected.values()) uploadMsg.append(element('p','',problem));
    $('skip-files').textContent=selectedFiles.length ? 'Keep selected files only' : 'Continue without artwork';
    busy();
  }
  listen($('formats'),'click',()=>{
    $('file-formats').hidden=!$('file-formats').hidden;
    $('formats').setAttribute('aria-expanded',String(!$('file-formats').hidden));
  });
  // A deliberate replacement resolves one failed selection. Cancel keeps the warning.
  let replacing = false;
  listen($('reselect'),'click',()=>{ replacing=true; photo.click(); });
  listen(photo,'cancel',()=>{replacing=false;});
  listen(drop,'click',()=>{replacing=false;});
  listen($('skip-files'),'click',()=>{
    rejected.clear();renderFiles();
    integration?.artwork(form,selectedFiles.length ? "ready" : "skipped");
    $('upload-status').textContent=selectedFiles.length ? 'Only the files listed above will be included.' : 'You can email your files later.';
  });
  async function addFiles(incoming,replace=false){
    if (pending || done || preparing || !incoming.length) return;
    preparing=true;busy();
    $('upload-status').textContent='Checking artwork on this device…';
    let duplicate=false;
    const outstanding = replace ? Array.from(rejected.keys()) : [];
    try {
      for (const f of incoming) {
        const key=fingerprint(f);
        if (selectedFiles.some(x=>x.key===key)) {duplicate=true;continue;}
        if (selectedFiles.length===3) {
          rejected.set(f.name,f.name+' was not added. Choose up to 3 files.');
          continue;
        }
        try {
          const file=await prepareArtwork(f,cap-sum());
          if (signal.aborted) return;
          selectedFiles.push({key,file,original:f.name,converted:f.name!==file.name});
          if (!rejected.delete(f.name)) {
            const prior = outstanding.find(name=>rejected.has(name));
            if(prior !== undefined) rejected.delete(prior);
          }
        } catch(e) {
          rejected.set(f.name,f.name+' was not added. '+e.message);
        }
      }
      $('upload-status').textContent=duplicate?'Duplicates were skipped. Each file is listed once.':'';
    } finally {
      preparing=false;
      renderFiles();
      if (rejected.size) uploadMsg.focus({preventScroll:true});
      if (!signal.aborted) {
        const outcome = rejected.size ? (selectedFiles.length ? 'partial' : 'rejected') : 'ready';
        integration?.artwork(form,outcome);
      }
    }
  }
  listen(photo,'change',()=>{const files=Array.from(photo.files);photo.value='';addFiles(files,replacing);replacing=false;});
  for (const name of ['dragover','dragleave','drop']) listen(drop,name,e=>{
    e.preventDefault();
    drop.classList.toggle('over',name==='dragover');
    if(name==='drop')addFiles(Array.from(e.dataTransfer.files));
  });
  for (const key of ['name','country','email']) {
    const input=form.elements.namedItem(key);
    listen(input,'input',()=>{
      const v=input.value.trim();
      const issue = input.value && !v ? 'Please complete this field.' :
        key==='email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Enter a valid email address, e.g. name@company.com.' : '';
      input.setCustomValidity(issue);
    });
  }
  if(integration){
    listen(submit,'click',()=>{ if(!unconfirmed) integration.click(form); });
    let invalidTask=false;
    form.addEventListener('invalid',()=>{
      if(invalidTask)return;
      invalidTask=true;
      queueMicrotask(()=>{invalidTask=false;});
      integration.invalid(form);
    },{capture:true,signal});
    listen(form,'input',()=>{ if(!touched){touched=true;integration.started(form);} });
  }
  else $('notice').textContent='Preview only. Your information stays on this device.';
  listen(form,'submit',async e=>{
    e.preventDefault();
    if(pending||done||preparing) return;
    if (unconfirmed) {
      window.location.href='mailto:ceo@chinauniquepin.com?subject=Please%20check%20my%20keychain%20inquiry';
      return;
    }
    if(!form.reportValidity()) return;
    if (rejected.size) {
      uploadMsg.focus();
      warning.scrollIntoView({block:'center'});
      integration?.invalid(form);
      return;
    }
    errorBox.textContent='';
    const q=readRequest(new FormData(form),style()?label(style()):'',selectedFiles.map(entry=>entry.file));
    if (!integration) {
      $('brief').textContent=quoteSummary(q);
      $('copy-status').textContent='';
      review.showModal();review.scrollTop=0;
      return;
    }
    pending=true;busy();
    try {
      await integration.send(q,form);
      done=true;
      const next=element('a','','Continue now');
      next.href='/custom-keychains/thank-you';
      $('notice').setAttribute('role','status');
      $('notice').replaceChildren('Your inquiry was sent. ',next);
    } catch(error) {
      unconfirmed = Boolean(error.unconfirmed);
      if(unconfirmed) $('notice').textContent='Contact ceo@chinauniquepin.com to check your request.';
      errorBox.textContent=error.message || 'Unable to confirm delivery. Please contact us before retrying.';
      errorBox.focus();
    } finally {pending=false;busy();}
  });
  busy();
}
