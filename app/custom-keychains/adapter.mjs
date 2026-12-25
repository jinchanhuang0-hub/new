import { inquiryPayload } from './requests.mjs';
import { appendCoinInquirySource } from '../lib/coinInquirySource.mjs';
import { canCountWithoutAdCookies, canSendProductionAnalytics, hasAdvertisingConsent } from '../lib/analyticsGate.mjs';
import { reportInquirySuccess } from '../lib/inquiryClient.mjs';
import {
  reportKeychainStart, reportKeychainArtwork, reportInquirySubmitClick, reportInquirySubmitAttempt,
  reportInquiryValidationError, reportInquiryError, inquiryHttpErrorCode,
} from '../lib/inquiryAnalytics.mjs';

const requests = new WeakMap();
const receipt = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const permissions = () => [canSendProductionAnalytics(),hasAdvertisingConsent(),canCountWithoutAdCookies()].join();
const uncertain = 'We couldn’t confirm delivery. Please email us before resending your inquiry.';
const messages = {
  preparation_failed: 'Check your details or email us to request a quote.',
  invalid_request: 'Check your details and artwork format. You can also email your artwork separately.',
  attachments_too_large: 'Attachments must total 4 MB or less. Remove a file or email larger originals separately.',
  rate_limited: 'Please wait 10 minutes before trying again, or contact us by email.',
  service_unavailable: 'The form is temporarily unavailable. Please try again later or email us.',
};

// Production routing is independent of consent. Local and preview builds only show a summary.
export function isLiveSite(production) {
  return production && ['uccrafts.com','www.uccrafts.com'].includes(window.location.hostname)
    && window.location.protocol === 'https:';
}
async function deliver(q,form) {
  if (!isLiveSite(true)) throw new Error('This preview cannot send inquiries.');
  const {href,pathname}=window.location;
  const before=permissions();
  let changed=false, code='preparation_failed', inquiryId, dispatched=false;
  const invalidate=()=>{changed=true;};
  const abort=new AbortController();
  window.addEventListener('uccrafts:analytics-consent-changed', invalidate);
  const timer=setTimeout(()=>abort.abort(),90000);
  try {
    const data=inquiryPayload(q,{url:href,title:document.title});
    if (window.crypto?.randomUUID) data.set('request_id',window.crypto.randomUUID());
    appendCoinInquirySource(data);
    reportInquirySubmitAttempt(form);
    code='network_error';
    dispatched=true;
    const response=await fetch('/api/inquiry',{
      method:'POST',body:data,signal:abort.signal,mode:'same-origin',redirect:'error',cache:'no-store'
    });
    if (!response.ok) {
      code=inquiryHttpErrorCode(response.status);
      throw new Error(code);
    }
    code='invalid_confirmation';
    const result=await response.json();
    if (response.status!==200 || result?.success!==true || result?.test ||
        typeof result.inquiry_id!=='string' || !receipt.test(result.inquiry_id)) throw new Error(code);
    inquiryId=result.inquiry_id;
  } catch {
    reportInquiryError(form,code);
    const error=new Error(messages[code] || uncertain);
    error.unconfirmed=dispatched && !messages[code];
    throw error;
  } finally {
    clearTimeout(timer);
    window.removeEventListener('uccrafts:analytics-consent-changed',invalidate);
  }
  let redirected=false;
  const navigate=()=>{
    if (redirected) return;
    redirected=true;
    try {window.location.assign('/custom-keychains/thank-you');} catch { /* Keep the inline link. */ }
  };
  try {
    if (!changed && before===permissions()) reportInquirySuccess({inquiryId,form,pathname,navigate});
    else navigate();
  } catch { navigate(); }
}
export const integration={
  artwork:reportKeychainArtwork,started:reportKeychainStart,click:reportInquirySubmitClick,
  invalid:reportInquiryValidationError,
  send(q,form){
    // Only a deliberate retry of a known rejection starts another POST.
    if(!requests.has(form)){
      requests.set(form,deliver(q,form).catch(error=>{
        if (!error.unconfirmed) requests.delete(form);
        throw error;
      }));
    }
    return requests.get(form);
  }
};
