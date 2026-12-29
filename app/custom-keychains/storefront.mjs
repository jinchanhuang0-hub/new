import { bindFabrication } from './fabrication.mjs';
import { bindQuote } from './quote.mjs';

export function mountKeychains(root, integration = null) {
const elAbort = new AbortController();
const { signal } = elAbort;
const $ = id => root.querySelector('#' + id);
const styles = [
  {
    key:'enamel', type:'Enamel', alt:'Color-filled metal keychains with lettering, logos and illustrated characters',
    benefit:'Crisp lines for colorful logos.',
    lead:'Turn your logo into a metal keychain with enamel colors.',
    detail:'Thin metal lines separate the enamel colors in your logo or crest.'
  },
  {
    key:'3d-metal', type:'3D Metal', alt:'Dimensional metal keychains including a cast bison and a detailed wheel',
    benefit:'Raised details for landmarks.',
    lead:'Give your mascot or landmark depth in cast metal.',
    detail:'Raised metal details bring out the shape of a mascot, landmark or product.'
  },
  {
    key:'leather', type:'Leather', alt:'Stitched leather key fobs with metal emblems and loop straps',
    benefit:'Stitched fobs for dealership gifts.',
    lead:'Pair a stitched key fob with your dealership emblem.',
    detail:'Choose a stitched leather loop or a wider fob with a metal emblem.'
  },
  {
    key:'pvc', type:'PVC', alt:'Flexible PVC charms shaped like hot air balloons, a mouse and colorful brand marks',
    benefit:'Flexible charms for mascots.',
    lead:'Turn a mascot or logo into a flexible, colorful PVC charm.',
    detail:'Flexible PVC works well for colorful mascots with raised details.'
  },
  {
    key:'bottle-opener', type:'Bottle Opener', alt:'Metal bottle opener keychains with logo panels and different opener shapes',
    benefit:'Branded gear for breweries.',
    lead:'Make a pocket-size bottle opener with your brewery logo.',
    detail:'Put your logo on a flat opener or add a raised brewery badge.'
  },
  {
    key:'woven', type:'Woven', alt:'Woven fabric key tags with stitched edges, lettering and metal split rings',
    benefit:'Lightweight tags for riders.',
    lead:'Weave your club name or logo into an easy-to-grip fabric tag.',
    detail:'Weave your club name or logo into a lightweight fabric key tag.'
  }
];
const label = item => item.type + ' Keychains';
const pic = item => '/keychain-assets/images/' + item.key + '.webp';
const sample = item => (item.key === 'pvc' ? '3–5' : '5–7') + ' working days';
const production = item => (item.key === 'pvc' ? '8–15' : '12–15') + ' working days';
const selected = styles.find(item => item.key === new URLSearchParams(location.search).get('style'));
const view = selected ? [selected, ...styles.filter(item => item !== selected)] : styles;
const choice = $('chosen');
const form = $('quote-form');
let current;
const details = $('details'), review = $('review');
const element = (type, className, value) => {
  const part = document.createElement(type);
  if (className) part.className = className;
  if (value) part.textContent = value;
  return part;
};
if (selected) {
  root.classList.add('focused');
  const heading = 'Custom ' + label(selected);
  $('title').textContent = heading;
  document.title = heading + ' | Bulk Orders from 50 | Unique Pin';
  const lead = element('span','d-extra', selected.lead + ' ');
  $('intro').replaceChildren(lead, document.createTextNode('Bulk orders from 50 pieces.'));
  const photo = element('img');
  photo.alt = selected.alt;
  photo.fetchPriority = 'high';
  photo.src = pic(selected);
  $('featured').append(photo);
  $('featured').hidden = false;
  $('sample-time').textContent = selected.type + ' · ' + sample(selected) + '.';
  $('bulk-time').textContent = selected.type + ' · ' + production(selected) + '. Shipping time is separate.';
}
styles.forEach(item => choice.add(new Option(label(item), item.key)));
choice.value = selected ? selected.key : '';
const compact = matchMedia('(max-width: 700px)');
function updateOptions(){
  styles.forEach((item, i) => { choice.options[i+1].text = compact.matches ? item.type : label(item); });
}
updateOptions();
compact.addEventListener('change',updateOptions, {signal});
function showStyle(item) {
  current = item;
  $('detail-title').textContent = label(item);
  $('detail-image').src = pic(item);
  $('detail-image').alt = item.alt;
  $('detail-desc').textContent = item.detail;
  $('detail-sample').textContent = sample(item);
  $('detail-bulk').textContent = production(item);
  details.showModal();
  $('detail-scroll').scrollTop = 0;
}
for (const item of view) {
  const article = element('article', 'product');
  article.dataset.key = item.key;
  const button = element('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'View ' + label(item));
  button.setAttribute('aria-haspopup','dialog');
  const picture = element('span','pic');
  const photo = element('img');
  photo.alt = item.alt;
  photo.loading = 'lazy';
  photo.decoding = 'async';
  photo.width = 400;
  photo.height = 400;
  photo.src = pic(item);
  picture.append(photo);
  const caption = element('span','product-caption');
  const copy = element('span');
  const title = element('span','product-name');
  title.setAttribute('role','heading');
  title.setAttribute('aria-level','3');
  title.append(element('span','product-type',item.type),document.createTextNode(' Keychains'));
  copy.append(title,element('span','descr', item.benefit));
  const more = element('span','more');
  more.innerHTML = '<svg aria-hidden="true"><use href="#plus"/></svg>';
  caption.append(copy,more);
  button.append(picture,caption);
  article.append(button);
  button.addEventListener('click', () => showStyle(item));
  $('catalog').append(article);
}
$('use-style').addEventListener('click', () => {
  choice.value = current.key;
  choice.dispatchEvent(new Event('change', {bubbles:true}));
  details.close();
  requestAnimationFrame(() => {
    $('quote-title').tabIndex = -1;
    $('quote-title').focus({preventScroll:true});
    $('inquiry').scrollIntoView({block:'start',behavior:'instant'});
  });
});
$('recommend').addEventListener('click', () => {choice.value = '';choice.dispatchEvent(new Event('change',{bubbles:true}));});
bindFabrication(root, signal);
for (const modal of [review,details,$('viewer'),$('fab-zoom')]) {
  modal.querySelector('.close').onclick = () => modal.close();
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
}
review.querySelector('.back').onclick = () => review.close();

// Keep the ad landing screen light. The film stays paused until the visitor presses play.
const movie = $('company-film');
let nearby;
const network = navigator.connection;
const limited = network && (network.saveData || ['slow-2g','2g','3g'].includes(network.effectiveType) ||
  (network.downlink > 0 && network.downlink < 2.5));
const lightMovie = matchMedia('(max-width: 767px)').matches || limited;
const smallFilm = '/keychain-assets/media/factory-360.mp4';
if (limited) movie.src = smallFilm;
const moviePoster = lightMovie ? '/keychain-assets/images/company-poster-mobile.webp' : '/keychain-assets/images/company-poster.webp';
function prepareTour() {
  movie.poster = moviePoster;
  if (!limited && movie.paused && !movie.currentTime && movie.readyState === 0) movie.preload = 'metadata';
}
if ('IntersectionObserver' in window) {
  nearby = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    nearby.disconnect();
    prepareTour();
  }, {rootMargin:'360px 0px'});
  nearby.observe(movie);
} else {
  movie.poster = moviePoster;
}
let triedSmaller = !!lightMovie;
function recoverFilm() {
  if (triedSmaller) {
    $('movie-error').hidden = false;
    return;
  }
  triedSmaller = true;
  const resume = !movie.paused;
  const position = movie.currentTime;
  movie.src = smallFilm;
  if (position > 0) movie.currentTime = position;
  if (resume) movie.play().catch(() => {});
}
movie.addEventListener('error',recoverFilm);
movie.querySelector('source:last-of-type').addEventListener('error',recoverFilm);
movie.addEventListener('playing',()=>{ $('movie-error').hidden = true; });
const refreshSticky = () => {
  const frame = movie.getBoundingClientRect();
  const quoteNear = $('inquiry').getBoundingClientRect().top <= innerHeight - 12;
  const filmNear = frame.top < innerHeight - 15 && frame.bottom > 0;
  const tools = quoteNear || filmNear ? 'inline' : 'floating';
  if (root.dataset.quoteTools !== tools) root.dataset.quoteTools=tools;
  const coversControls = frame.bottom > innerHeight - 82 && frame.bottom < innerHeight + 56;
  $('sticky').hidden = coversControls || $('hero-cta').getBoundingClientRect().bottom > 0 ||
    $('inquiry').getBoundingClientRect().top <= innerHeight - 115 || !!root.querySelector('dialog[open]');
};
window.addEventListener('scroll',refreshSticky,{passive:true,signal});
window.addEventListener('resize',refreshSticky,{signal});
refreshSticky();

bindQuote({$, root, form, review, choice, compact, styles, label, sample, production, element, integration, signal});
$('copy-request').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('brief').textContent);
    $('copy-status').textContent = 'Request copied. Attach any artwork separately.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('brief'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('copy-status').textContent = 'Text selected. Use your device’s Copy command.';
  }
};

// Display the scope printed on each document. Original scans load only on demand.
const holder = 'Guangdong Custom Cultural Creative Gifts Co., Ltd.';
const applicant = 'Zhongshan Unique Metal Gift Co., Limited';
const documents = [
  {
    title:'ISO 9001:2015', file:'iso-9001.png',
    scope:'Quality management for the production of metal craft ornaments.',
    entity:holder, date:'NQA · 12 June 2026 – 11 June 2029'
  },
  {
    title:'ISO 14001:2015', file:'iso-14001.png',
    scope:'Environmental management for the production of metal craft ornaments.',
    entity:holder, date:'NQA · 12 June 2026 – 11 June 2029'
  },
  {
    title:'CE', file:'ce.webp',
    scope:'EMC conformity for lapel pin models UNQ-PIN-081 through UNQ-PIN-088 only.',
    entity:applicant, date:'SIT240808160101E · Issued 15 August 2024'
  },
  {
    title:'RoHS', file:'rohs.webp',
    scope:'RoHS conformity for lapel pin models UNQ-PIN-081 through UNQ-PIN-088 only.',
    entity:applicant, date:'SIT240808160101R · Issued 15 August 2024'
  },
  {
    title:'FSC', file:'fsc.png',
    scope:'Chain of custody for the wood and paper products listed on the certificate.',
    entity:holder, date:'AEN-COC-001214 · 18 August 2026 – 17 August 2031'
  },
  {
    title:'SMETA', file:'smeta.webp',
    scope:'Sedex Members Ethical Trade Audit Report, Version 7.',
    entity:'Report cover only. Contact us to request audit details.', date:''
  }
];
const rail = $('rail');
const items = Array.from(rail.querySelectorAll('.paper'));
const viewer = $('viewer');
const stage = $('doc-viewport');
const scan = $('large-doc');
let docAt = 0;
let firstTouch;
function updateRail() {
  $('rail-prev').disabled = rail.scrollLeft < 2;
  $('rail-next').disabled = rail.scrollWidth - rail.scrollLeft < rail.clientWidth + 2;
}
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function moveRail(steps) {
  const gap = items[1].offsetLeft - items[0].offsetLeft;
  rail.scrollBy({left:steps*gap*2,behavior:reducedMotion.matches?'instant':'smooth'});
}
function showAt(index) {
  docAt = (index + documents.length) % documents.length;
  const item = documents[docAt];
  $('doc-title').textContent = item.title;
  $('doc-scope').textContent = item.scope;
  $('doc-holder').textContent = item.entity;
  $('doc-valid').textContent = item.date;
  scan.alt = item.title + ' — ' + item.scope;
  scan.src = '/keychain-assets/documents/' + item.file;
  if (!viewer.open) viewer.showModal();
  setZoom(false);
  stage.parentNode.scrollTop = 0;
}
function setZoom(active){
  stage.classList.toggle('zoomed', active);
  $('zoom').setAttribute('aria-pressed',String(active));
  $('zoom').querySelector('span').textContent = active ? 'Zoom out' : 'Zoom in';
  stage.scrollTo(0,0);
}
function switchZoom(event){
  const goingIn = !stage.classList.contains('zoomed');
  if (event.target === scan && goingIn) {
    const bounds = scan.getBoundingClientRect();
    const u = (event.clientX - bounds.left) / bounds.width;
    const v = (event.clientY - bounds.top) / bounds.height;
    setZoom(true);
    stage.scrollTo(u * scan.offsetWidth - stage.clientWidth/2, v * scan.offsetHeight - stage.clientHeight/2);
  } else setZoom(goingIn);
}
rail.addEventListener('scroll', updateRail, {passive:true});
const railObserver = new ResizeObserver(updateRail);
railObserver.observe(rail);
$('rail-prev').onclick = () => moveRail(-1);
$('rail-next').onclick = () => moveRail(1);
items.forEach((item,i) => {item.onclick = () => showAt(i);});
$('zoom').onclick = switchZoom;
scan.onclick = switchZoom;
$('doc-prev').onclick = () => showAt(docAt-1);
$('doc-next').onclick = () => showAt(docAt+1);
viewer.addEventListener('keydown', event => {
  if (stage.classList.contains('zoomed')) return;
  if (event.key === 'ArrowLeft') showAt(docAt-1);
  if (event.key === 'ArrowRight') showAt(docAt+1);
});
stage.addEventListener('touchstart',event=>{
  firstTouch = event.touches.length===1 && !stage.classList.contains('zoomed') ? event.touches[0] : null;
}, {passive:true});
stage.addEventListener('touchend',event=>{
  if(!firstTouch || !event.changedTouches.length)return;
  const movement = event.changedTouches[0].clientX - firstTouch.clientX;
  const rise = event.changedTouches[0].clientY - firstTouch.clientY;
  firstTouch = null;
  if(Math.abs(movement)>45 && Math.abs(movement)>1.6*Math.abs(rise)) showAt(docAt+(movement<0?1:-1));
}, {passive:true});
stage.addEventListener('touchcancel',()=>{ firstTouch=null; });
for (const popup of [viewer,details,review,$('fab-zoom')]) popup.addEventListener('close',refreshSticky);
window.addEventListener('load',refreshSticky,{signal});
const section = { '#fabrication': 'fabrication', '#inquiry': 'inquiry', '#company': 'company', '#certificates': 'certificates' }[location.hash];
if (section) document.fonts.ready.then(() => {
  if (!signal.aborted && location.hash === '#' + section) {
    $(section).scrollIntoView({block:'start', behavior:'instant'});
    refreshSticky();
  }
});

return () => {
  elAbort.abort();
  nearby?.disconnect();
  railObserver.disconnect();
  movie.pause();
};
}
