import {createHash} from 'node:crypto';

// A short, per-process replay guard for the keychain page. No customer data or
// artwork bytes survive the send. No claim of coordination across instances.
const records=new Map();
const life=10*60_000;
const nonce=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export async function sendKeychainOnce(key, fields, attachments, inquiryId, send) {
  if (!nonce.test(key)) return {status:400};
  const hash=createHash('sha256').update(JSON.stringify(fields));
  for (const file of attachments) {
    hash.update(JSON.stringify([file.filename,file.contentType,file.content.length])).update(file.content);
  }
  const fingerprint=hash.digest('hex');
  const now=Date.now();
  for (const [k,v] of records) if (v.expiry<=now) records.delete(k);
  const existing=records.get(key);
  if(existing) {
    if(existing.fingerprint!==fingerprint) return {status:409};
    return existing.delivery;
  }
  if(records.size>=1024) return {status:503};
  const record={fingerprint,expiry:now+life};
  record.delivery=Promise.resolve().then(send).then(
    ()=>({status:200,id:inquiryId}),
    ()=>({status:502})
  );
  records.set(key,record);
  return record.delivery;
}
