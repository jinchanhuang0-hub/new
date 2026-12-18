'use client';

import { useEffect } from 'react';

function setupCoinMobileSlides() {
  const groups = [
    ['[data-coin-slides="products"]', 'Design'],
    ['[data-coin-slides="certificates"]', 'Certificate'],
    ['#reviews .customer-review-grid', 'Review'],
  ];
  const cleanups = groups.map(([selector, label]) => setupPager(document.querySelector(selector), label));
  return () => cleanups.forEach(cleanup => cleanup?.());
}

function setupPager(track, label) {
  if (!track) return;
  const cards = Array.from(track.children);
  if (cards.length < 2) return;

  const mobile = window.matchMedia('(max-width: 767px)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pager = document.createElement('div');
  pager.className = 'coin-slide-pager';
  pager.setAttribute('role', 'group');
  pager.setAttribute('aria-label', 'Browse ' + label.toLowerCase() + 's');
  const count = document.createElement('span');
  count.setAttribute('aria-live', 'polite');
  count.setAttribute('aria-atomic', 'true');

  const makeButton = (label, delta) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', label);
    button.addEventListener('click', () => move(delta));
    return button;
  };
  const prev = makeButton('Previous ' + label.toLowerCase(), -1);
  const next = makeButton('Next ' + label.toLowerCase(), 1);
  pager.append(prev, count, next);

  let index = 0;
  let start = null;
  let swiped = false;
  function move(delta) {
    const target = Math.max(0, Math.min(cards.length - 1, index + delta));
    if (target === index) return;
    const focusInside = cards[index].contains(document.activeElement);
    show(target);
    if (focusInside) (delta === 1 ? next : prev).focus({ preventScroll: true });
    if (!reduceMotion.matches) {
      cards[target].animate?.([
        { transform: 'translateX(' + (delta * 100) + '%)' },
        { transform: 'translateX(0)' },
      ], { duration: 220, easing: 'ease-out' });
    }
  }

  function show(i) {
    index = i;
    cards.forEach((card, n) => { card.hidden = n !== i; });
    prev.setAttribute('aria-disabled', String(i === 0));
    next.setAttribute('aria-disabled', String(i === cards.length - 1));
    count.textContent = label + ' ' + (i + 1) + ' of ' + cards.length;
  }

  function onStart(event) {
    swiped = false;
    if (!event.isPrimary || event.button !== 0) { start = null; return; }
    start = { x: event.clientX, y: event.clientY, pointer: event.pointerId };
    if (event.pointerType === 'mouse' && event.target.tagName === 'IMG' && !event.target.closest('a')) {
      track.setPointerCapture?.(event.pointerId);
    }
  }
  function onEnd(event) {
    if (!start || start.pointer !== event.pointerId) return;
    const x = event.clientX - start.x, y = event.clientY - start.y;
    start = null;
    if (Math.abs(x) < 36 || Math.abs(x) < 1.5 * Math.abs(y)) return;
    swiped = true;
    move(x < 0 ? 1 : -1);
  }
  function onDrag(event) {
    if (event.target.tagName === 'IMG') event.preventDefault();
  }
  function onCancel() { start = null; }
  function onClick(event) {
    if (swiped && event.detail) event.preventDefault();
    swiped = false;
  }
  function onKey(event) {
    if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  }

  const events = [
    ['pointerdown', onStart], ['pointerup', onEnd], ['pointercancel', onCancel],
    ['click', onClick], ['keydown', onKey], ['dragstart', onDrag],
  ];
  function detach() {
    events.forEach(([type, handler]) => track.removeEventListener(type, handler));
    pager.removeEventListener('keydown', onKey);
    pager.remove();
    track.removeAttribute('data-coin-track');
    cards.forEach(card => { card.hidden = false; });
    start = null;
  }
  function applyLayout() {
    if (!mobile.matches) {
      if (pager.isConnected) detach();
      return;
    }
    track.setAttribute('data-coin-track', label.toLowerCase());
    track.before(pager);
    events.forEach(([type, handler]) => track.addEventListener(type, handler));
    pager.addEventListener('keydown', onKey);
    show(index);
  }

  applyLayout();
  mobile.addEventListener('change', applyLayout);
  return () => {
    mobile.removeEventListener('change', applyLayout);
    if (pager.isConnected) detach();
  };
}

// Keep this campaign's video directly accessible if the browser cannot play it inline.
function setupVideoFallback() {
  const video = document.querySelector('video[data-coin-video]');
  const source = video?.querySelector('source');
  if (!source) return;
  const link = document.createElement('a');
  link.href = source.src;
  link.download = 'company-overview.mp4';
  link.textContent = 'Download the factory video (MP4)';
  const offerDownload = () => {
    if (!link.isConnected) video.parentElement.querySelector('h2')?.after(link);
  };
  source.addEventListener('error', offerDownload);
  video.addEventListener('error', offerDownload);
  if (video.error || video.networkState === 3) offerDownload();
  return () => {
    source.removeEventListener('error', offerDownload);
    video.removeEventListener('error', offerDownload);
    link.remove();
  };
}

export default function CoinPageEffects() {
  useEffect(setupCoinMobileSlides, []);
  useEffect(setupVideoFallback, []);
  return null;
}
