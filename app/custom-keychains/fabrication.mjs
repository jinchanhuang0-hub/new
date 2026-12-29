import { keychainMaterials } from '../products/keychainMaterials.js';
import { keychainAttachments } from '../products/keychainAttachments.js';
import { keychainPackaging } from '../products/keychainPackaging.js';

// Trusted, local product records only. No form data is interpolated here.
const groups = [
  {
    id: 'materials', title: 'Materials', items: keychainMaterials.items,
    caption: 'See the same design in six materials.',
    icon: '<path d="M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    note: 'These illustrations show how the finish can vary. We’ll confirm colors and construction with your artwork.'
  },
  {
    id: 'attachments', title: 'Attachments', items: keychainAttachments.items,
    caption: 'Compare rings, clips, chains and straps.',
    icon: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L11.8 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.5"/>',
    note: 'Tell us where the keychain will hang so we can check the size, finish and fit of the hardware.'
  },
  {
    id: 'packaging', title: 'Packaging', items: [...keychainPackaging.items].sort((a,b) => Number(a.id==='backer-card') - Number(b.id==='backer-card')),
    caption: 'Compare packaging for retail or gifts.',
    icon: '<path d="M3 7.5 12 3l9 4.5v10L12 22l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v10M7.5 5.25l9 4.5v4"/>',
    note: 'We’ll check that your keychain and ring fit the packaging, including any printed card or insert.'
  }
];
const attr = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const card = ({id, label, image, alt, width, height}) => `
  <button type="button" class="fab-choice" data-option="${id}" aria-label="Enlarge ${attr(label)}" aria-haspopup="dialog">
    <span class="fab-pic"><img src="${attr(image)}" width="${width}" height="${height}" loading="lazy" decoding="async" fetchpriority="low" alt="${attr(alt)}"></span>
    <span class="fab-label">${label.replace('Screw-Lock','Screw‑Lock')}</span>
  </button>`;
export const fabrication = `<section id="fabrication" aria-labelledby="fab-title">
  <div class="wrap">
    <h2 class="section-title" id="fab-title">Keychain Fabrication Options</h2>
    <div class="fab-tabs" role="tablist" aria-label="Keychain options">
      ${groups.map(({id, title, icon}, i) => `<button id="fab-tab-${id}" role="tab" type="button" aria-selected="${!i}" aria-controls="fab-${id}" tabindex="${i ? -1 : 0}"><svg aria-hidden="true" viewBox="0 0 24 24">${icon}</svg>${title}</button>`).join('')}
    </div>
    ${groups.map(({id, caption, items}, i) => `<div id="fab-${id}" role="tabpanel" aria-labelledby="fab-tab-${id}" ${i ? 'hidden' : ''}>
      <p class="fab-caption">${caption}</p>
      <div class="fab-choices">${items.map(card).join('')}</div>
    </div>`).join('')}
  </div>
  <dialog aria-labelledby="fab-name" id="fab-zoom">
    <button class="close" type="button" aria-label="Close image" autofocus><svg aria-hidden="true"><use href="#close"/></svg></button>
    <img id="fab-large" alt="">
    <div class="fab-nav">
      <button type="button" id="fab-prev" aria-label="Previous image"><svg class="prev" aria-hidden="true"><use href="#chev"/></svg></button>
      <div aria-live="polite" aria-atomic="true"><strong id="fab-name"></strong><small id="fab-index"></small></div>
      <button type="button" id="fab-next" aria-label="Next image"><svg class="next" aria-hidden="true"><use href="#chev"/></svg></button>
    </div>
    <p id="fab-note"></p>
  </dialog>
</section>`;

export function bindFabrication(root, signal) {
  const get = id => root.querySelector('#fab-' + id);
  const tabs = Array.from(root.querySelectorAll('.fab-tabs [role=tab]'));
  const dialog = get('zoom');
  const large = get('large');
  let group = 0, at = 0;
  function select(index) {
    group = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected',String(i === group));
      tab.tabIndex = group === i ? 0 : -1;
      get(groups[i].id).hidden = group !== i;
    });
  }
  function view(index) {
    const {items, note} = groups[group];
    at = (index + items.length) % items.length;
    const item = items[at];
    large.src = get(groups[group].id).querySelectorAll('.fab-pic img')[at].src;
    large.alt = item.alt;
    get('name').textContent = item.label;
    get('index').textContent = (at + 1) + ' / ' + items.length;
    get('note').textContent = note;
    if (!dialog.open) dialog.showModal();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i), {signal});
    tab.addEventListener('keydown', e => {
      const dest = {ArrowLeft:i-1, ArrowRight:i+1, Home:0, End:tabs.length-1}[e.key];
      if (dest === undefined) return;
      e.preventDefault();
      select(dest);
      tabs[group].focus({preventScroll:true});
    }, {signal});
    get(groups[i].id).querySelectorAll('.fab-choice').forEach((button,index) => {
      button.addEventListener('click', () => view(index), {signal});
    });
  });
  get('prev').addEventListener('click', () => view(at-1), {signal});
  get('next').addEventListener('click', () => view(at+1), {signal});
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      view(at + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  }, {signal});
  let start;
  large.addEventListener('touchstart', e => {start=e.touches.length===1?e.touches[0]:null;}, {passive:true,signal});
  large.addEventListener('touchcancel', () => {start=null;}, {passive:true,signal});
  large.addEventListener('touchend', e => {
    if (!start || !e.changedTouches.length) return;
    const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
    start=null;
    if (Math.abs(dx)>45 && Math.abs(dx)>1.5*Math.abs(dy)) view(at + (dx<0 ? 1 : -1));
  }, {passive:true,signal});
}
