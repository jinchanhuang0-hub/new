// Keep the preview summary and the existing website form fields consistent.
export function readRequest(formData, style, attachments) {
  const val = name => String(formData.get(name) || '').trim();
  return {
    name: val('name'), email: val('email'), country: val('country'),
    phone: val('phone'), quantity: val('quantity'), style: style || 'Help me choose',
    sample: formData.has('sample'), notes: val('message'), attachments
  };
}

export function quoteSummary(q) {
  return [['Name',q.name],['Email',q.email],['Country or region',q.country],
    ['Phone number',q.phone],['Style',q.style],['Quantity',q.quantity],
    ['Physical sample first',q.sample ? 'Yes' : ''],['Project details',q.notes],
    ['Selected files',q.attachments.map(f=>f.name).join(', ')]]
    .filter(([,value])=>value).map(([key,value])=>key+': '+value).join('\n');
}

export function inquiryPayload(q, page) {
  const data = new FormData();
  for (const key of ['name','email','country','quantity']) data.set(key,q[key]);
  data.set('whatsapp',q.phone);
  data.set('product','Keychains');
  data.set('details',[
    'Keychain style: '+q.style, 'Physical sample requested: '+(q.sample?'Yes':'No'),
    q.notes && 'Project details: '+q.notes
  ].filter(Boolean).join('\n'));
  for (const file of q.attachments) data.append('artwork',file,file.name);
  const url = new URL(page.url);
  data.set('pageUrl',url.origin+url.pathname);
  data.set('pageTitle',page.title);
  return data;
}
