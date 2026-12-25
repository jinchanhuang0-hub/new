// Static content only. Never interpolate user input into the page HTML.
export const markup = String.raw`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="library">
  <symbol id="magnify" viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.7"/><path d="m15 15 5.5 5.5M7 10h6m-3-3v6"/></symbol>
  <symbol id="whats" viewBox="0 0 24 24"><path d="M20.9 11.7A9 9 0 0 1 7.6 19.6L3 21l1.3-4.7A9 9 0 1 1 20.9 11.7Z"/><path fill="currentColor" stroke="none" d="M9.1 7.1c-.3-.55-1.1-.52-1.4-.24-1.1.9-1.2 2.3-.42 3.92 1.12 2.3 3.18 4.45 5.78 5.29 1.48.48 3.55.24 3.82-1.63.07-.5-.02-.68-.34-.84l-2.02-.98c-.37-.16-.55-.16-.82.18l-.78.97c-.21.23-.4.24-.7.11a7.85 7.85 0 0 1-3.03-2.65c-.19-.27-.18-.43.03-.64l.63-.76c.2-.23.25-.48.12-.81Z"/></symbol>
  <symbol id="plus" viewBox="0 0 24 24"><path d="M5 12h14M12 5v14"/></symbol>
  <symbol id="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
  <symbol id="close" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></symbol>
  <symbol id="upload" viewBox="0 0 24 24"><path d="M12 15V3m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/></symbol>
  <symbol id="tick" viewBox="0 0 24 24"><path d="M5 12.5 10 17.5 19 7.5"/></symbol>
  <symbol id="clip" viewBox="0 0 24 24"><path d="m20 11-8.6 8.6A5.65 5.65 0 1 1 3.4 11.6L13 2a3.94 3.94 0 0 1 5.6 5.55l-9.5 9.51a2.07 2.07 0 0 1-2.91-2.94l8.2-8.2"/></symbol>
  <symbol id="envelope" viewBox="0 0 24 24"><rect x="2.5" y="4.5" width="19" height="15" rx="2.25"/><path d="m3 6.5 7.6 6a2.3 2.3 0 0 0 2.8 0l7.6-6"/></symbol>
</svg>
<header class="top" id="top">
  <div class="wrap top-inner">
    <a href="#top" class="kc-brand" aria-label="Unique Pin home"><img src="/keychain-assets/images/unique-pin.png" width="40" height="47" alt="">Unique Pin</a>
    <nav aria-label="Page navigation">
      <a href="#styles">Keychain Styles</a><a href="#timing">Samples &amp; Timing</a>
      <a href="#company">Our Factory</a>
      <a href="#inquiry">Request a Quote</a>
      <a class="contact" href="https://wa.me/8618895316838?text=Hi%20Unique%20Pin%2C%20I%27d%20like%20a%20quote%20for%20custom%20keychains." target="_blank" rel="noopener noreferrer"><svg><use href="#whats"/></svg>WhatsApp</a>
    </nav>
  </div>
</header>
<main>
  <section class="kc-hero" id="hero" aria-labelledby="title">
    <picture class="hero-photo">
      <source media="(max-width: 700px)" srcset="/keychain-assets/images/factory-mobile.webp">
      <img src="/keychain-assets/images/factory-desktop.webp" fetchpriority="high" alt="Six custom keychain designs displayed on a metal rail in a factory">
    </picture>
    <div class="wrap hero-inner">
      <div class="copy">
        <h1 id="title">Custom Keychains<br>with Your Logo</h1>
        <p id="intro"><strong>Bulk orders from 50 pieces</strong><span class="d-extra"> for brands, retailers and events</span>.</p>
        <a href="#inquiry" class="cta" id="hero-cta" data-campaign-quote>Get a Free Quote</a>
      </div>
      <div id="featured" hidden></div>
    </div>
  </section>

  <section id="timing" aria-label="Quote, sample and production times">
    <div class="wrap answers">
      <div class="answer">
        <svg viewBox="0 0 48 48" aria-hidden="true"><rect width="27" height="34" x="7" y="5" rx="3.8"/><path d="M14 14h13m-13 6h7m-7 6h4"/><circle cx="32.7" cy="32.4" r="11.1" fill="var(--yellow)"/><path d="M32.7 26.6v6l4.2 2.2"/></svg>
        <div><h2>Quote within 1 day</h2><p>Once we confirm all project details.</p></div>
      </div>
      <div class="answer">
        <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4.6 13.8 23 4.2l18.4 9.6v19.7L23 43.1 4.6 33.5Z"/><path d="m4.6 13.8 18.4 9.7 18.4-9.7M23 23.5V43m-9-34.2 18 9.6"/><path fill="var(--yellow)" d="m13.8 18.7 18.4-9.6 5 2.6L18.8 21.3v7.1l-5-2.6Z"/></svg>
        <div><h2>Physical samples available</h2><p id="sample-time">Usually 5–7 working days, or 3–5 for PVC.</p></div>
      </div>
      <div class="answer">
        <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 17V12a4 4 0 0 1 4-4h29a4 4 0 0 1 4 4v5Z" fill="var(--yellow)"/><path d="M5 17v20a4 4 0 0 0 4 4h29a4 4 0 0 0 4-4V17M15 4.5V12M32 4.5V12m-16 17 5 5 10.5-11"/></svg>
        <div><h2>Production after approval</h2><p id="bulk-time">Typically 12–15 working days, or 8–15 for PVC. Shipping time is separate.</p></div>
      </div>
    </div>
  </section>

  <section class="wrap products" id="styles" aria-labelledby="styles-title">
    <h2 class="section-title" id="styles-title">Choose Your Keychain Style</h2>
    <div class="product-grid" id="catalog"></div>
    <div class="help"><span>Not sure which style fits your logo?</span> <a href="#inquiry" id="recommend">Ask for a recommendation</a></div>
  </section>

  <section id="company" aria-labelledby="company-heading">
    <div class="wrap company-content">
      <div class="tour">
        <video id="company-film" width="1280" height="720" playsinline controls preload="none" aria-label="Unique Pin factory tour, 34 seconds" aria-describedby="tour-summary">
          <source src="/keychain-assets/media/factory-360.mp4" media="(max-width: 767px)" type="video/mp4">
          <source src="/keychain-assets/media/factory-720.mp4" type="video/mp4">
          <a href="/keychain-assets/media/factory-360.mp4">Watch the factory tour</a>
        </video>
        <p id="movie-error" hidden role="status">The video couldn’t load. <a href="/keychain-assets/media/factory-360.mp4">Open the smaller MP4</a></p>
      </div>
      <div class="profile">
        <p class="maker">Custom Metal Gifts Manufacturer</p>
        <h2 class="section-title" id="company-heading">Meet Unique Pin</h2>
        <p id="tour-summary">Take a 34-second look inside our 6,000 m² factory in Zhongshan, China. With 34 production machines, our in-house team manages CNC engraving, die casting, polishing, plating, enamel coloring, inspection and packing.</p>
        <p>We manufacture custom enamel pins, challenge coins, medals, keychains and belt buckles for distributors, brands, clubs and event organizers—from artwork proofing to global delivery.</p>
      </div>
    </div>
  </section>

  <section id="certificates" class="wrap papers" aria-labelledby="documents-heading">
    <div class="doc-head">
      <h2 class="section-title" id="documents-heading">Certificates &amp; Audits</h2>
      <div class="rail-tools">
        <button id="rail-prev" aria-label="Previous documents" aria-controls="rail" type="button" disabled><svg class="prev"><use href="#chev"/></svg></button>
        <button id="rail-next" aria-label="Next documents" aria-controls="rail" type="button"><svg class="next"><use href="#chev"/></svg></button>
      </div>
    </div>
    <div class="rail" id="rail" role="group" aria-label="Select a document to enlarge it">
      <button type="button" class="paper" aria-haspopup="dialog" aria-label="View ISO 9001 quality management certificate">
        <span class="scan"><img loading="lazy" decoding="async" alt="" width="1058" height="1482" src="/keychain-assets/images/docs/iso-9001.webp"><svg aria-hidden="true"><use href="#magnify"/></svg></span>
        <strong>ISO 9001</strong><span>Quality management</span>
      </button>
      <button type="button" class="paper" aria-haspopup="dialog" aria-label="View ISO 14001 environmental management certificate">
        <span class="scan"><img loading="lazy" decoding="async" alt="" width="1054" height="1480" src="/keychain-assets/images/docs/iso-14001.webp"><svg aria-hidden="true"><use href="#magnify"/></svg></span>
        <strong>ISO 14001</strong><span>Environmental management</span>
      </button>
      <button type="button" class="paper" aria-haspopup="dialog" aria-label="View CE document for lapel pins">
        <span class="scan"><img loading="lazy" decoding="async" alt="" width="589" height="825" src="/keychain-assets/images/docs/ce.webp"><svg aria-hidden="true"><use href="#magnify"/></svg></span>
        <strong>CE</strong><span>Lapel pins</span>
      </button>
      <button type="button" class="paper" aria-haspopup="dialog" aria-label="View RoHS document for lapel pins">
        <span class="scan"><img loading="lazy" decoding="async" alt="" width="586" height="825" src="/keychain-assets/images/docs/rohs.webp"><svg aria-hidden="true"><use href="#magnify"/></svg></span>
        <strong>RoHS</strong><span>Lapel pins</span>
      </button>
      <button type="button" class="paper" aria-haspopup="dialog" aria-label="View FSC chain of custody certificate">
        <span class="scan"><img loading="lazy" decoding="async" alt="" width="531" height="752" src="/keychain-assets/images/docs/fsc.webp"><svg aria-hidden="true"><use href="#magnify"/></svg></span>
        <strong>FSC</strong><span>Wood and paper products</span>
      </button>
      <button type="button" class="paper" aria-haspopup="dialog" aria-label="View SMETA audit report cover">
        <span class="scan"><img loading="lazy" decoding="async" alt="" width="452" height="641" src="/keychain-assets/images/docs/smeta.webp"><svg aria-hidden="true"><use href="#magnify"/></svg></span>
        <strong>SMETA</strong><span>Audit report cover</span>
      </button>
    </div>
    <p class="doc-note">Guangdong Custom Cultural Creative Gifts Co., Ltd. holds the ISO and FSC certificates. <a href="#inquiry">Ask which documents apply to your order.</a></p>
  </section>

  <section class="quote" id="inquiry" aria-labelledby="quote-title">
    <div class="wrap quote-grid">
      <div class="quote-copy">
        <h2 id="quote-title" class="section-title">Get a Free Quote</h2>
        <p><span class="d-extra">Share your idea or artwork. </span>Get a quote within one day after we confirm the details.</p>
        <div class="quote-advice">
          <div><h3>No finished artwork yet?</h3><p>A sketch or reference photo helps us recommend a material, size and finish.</p></div>
          <div><h3>Working to a deadline?</h3><p>Include your delivery date and postal code so we can check production and shipping times together.</p></div>
        </div>
        <div class="quote-email">
          <h3>Prefer to email your artwork?</h3>
          <a href="mailto:ceo@chinauniquepin.com?subject=Custom%20Keychain%20Quote%20Request"><svg aria-hidden="true"><use href="#envelope"/></svg><span>ceo@chinauniquepin.com</span></a>
        </div>
      </div>
      <form id="quote-form" method="dialog">
        <input type="hidden" name="product" value="Keychains">
        <div class="fields">
          <label>Name <span class="req" aria-hidden="true">*</span><input name="name" type="text" autocomplete="name" required maxlength="120"></label>
          <label>Email <span class="req" aria-hidden="true">*</span><input name="email" type="email" inputmode="email" autocomplete="email" required maxlength="254" placeholder="you@company.com"></label>
          <label class="wide">Country or region <span class="req" aria-hidden="true">*</span><input name="country" type="text" autocomplete="country-name" required maxlength="120"></label>
          <div class="qty">
            <label><span class="qty-full">Quantity</span><span class="qty-short">Qty</span> <span class="optional">(optional)</span><input name="quantity" aria-label="Quantity (optional)" type="text" inputmode="numeric" placeholder="e.g. 50" maxlength="9" pattern="[1-9][0-9]*" title="Enter the number of pieces, e.g. 50" aria-describedby="quantity-hint low-qty"></label>
            <small id="quantity-hint"><span class="d-extra">Minimum order of</span><span class="short-min">Min.</span> <strong>50 pieces</strong></small>
          </div>
          <label class="style-label">Keychain style<div class="select"><select id="chosen" name="style"><option value="">Help me choose</option></select><svg aria-hidden="true"><use href="#chev"/></svg></div></label>
          <div class="wide quote-info" aria-live="polite"><p id="lead-times" hidden></p><p id="low-qty" hidden></p></div>
          <div class="wide attachments">
            <input type="file" multiple accept=".jpg,.jpeg,.png,.pdf,.ai,.eps,.psd,.cdr,.webp,.heic,.heif,.svg" id="art" class="sr" aria-describedby="limits upload-msg">
            <label for="art" class="drop-area">
              <svg aria-hidden="true"><use href="#upload"/></svg>
              <span><strong id="upload-title">Upload artwork</strong> <span class="optional">(optional)</span><small>A logo, sketch or photo is fine.</small></span>
            </label>
            <div class="file-help">
              <button id="formats" type="button" aria-controls="file-formats" aria-expanded="false"><span id="limits">Up to 3 files · 4 MB total</span><svg aria-hidden="true"><use href="#chev"/></svg></button>
              <a class="artwork-mail" href="mailto:ceo@chinauniquepin.com">Email large files</a>
            </div>
            <p id="file-formats" hidden>JPG, PNG, PDF, AI, EPS, PSD or CDR. Supported photos up to 10 MB, including WebP and compatible HEIC, can be reduced on your device. Simple SVGs up to 128 KB can be converted to PNG. These are reference copies. Email larger originals separately.</p>
            <div id="files" aria-live="polite"></div>
            <p id="upload-status" role="status"></p>
            <div id="file-warning" hidden>
              <div id="upload-msg" role="alert" tabindex="-1"></div>
              <div class="file-actions">
                <button type="button" id="reselect">Choose another file</button>
                <button type="button" id="skip-files">Continue without artwork</button>
              </div>
            </div>
          </div>
          <label class="wide check"><input name="sample" type="checkbox">I’d like a physical sample first</label>
          <details class="wide extra-info" id="extras">
            <summary>Phone &amp; project details <span class="optional">(optional)</span><svg aria-hidden="true"><use href="#chev"/></svg></summary>
            <label>Phone number <span class="optional">(optional)</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="Include country code" maxlength="40" dir="ltr"></label>
            <label>Project details <span class="optional">(optional)</span><textarea name="message" rows="2" placeholder="Size, delivery date, postal code or design notes" maxlength="4000"></textarea></label>
          </details>
        </div>
        <p id="submit-error" tabindex="-1" role="alert"></p>
        <button class="cta send" type="submit" disabled>Get a Free Quote</button>
        <p class="privacy" id="notice">We use your details to respond to your inquiry.</p>
        <noscript>Please enable JavaScript or email <a href="mailto:ceo@chinauniquepin.com">ceo@chinauniquepin.com</a> to request your quote.</noscript>
      </form>
    </div>
  </section>
</main>
<footer>
  <div class="wrap footer-inner"><strong>Unique Pin</strong>
    <a href="mailto:ceo@chinauniquepin.com"><svg><use href="#envelope"/></svg>ceo@chinauniquepin.com</a>
    <a href="https://wa.me/8618895316838" rel="noopener noreferrer" target="_blank"><svg><use href="#whats"/></svg>+86 188 9531 6838</a>
    <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
  </div>
</footer>
<div class="sticky" id="sticky" hidden><a class="cta" href="#inquiry">Get a Free Quote</a></div>
<dialog id="viewer" aria-labelledby="doc-title" aria-describedby="doc-scope">
  <div class="viewer-top">
    <button type="button" aria-label="Previous document" id="doc-prev"><svg class="prev"><use href="#chev"/></svg></button>
    <strong id="doc-title" aria-live="polite"></strong>
    <button type="button" aria-label="Next document" id="doc-next"><svg class="next"><use href="#chev"/></svg></button>
    <button type="button" aria-label="Close document" class="close" autofocus><svg><use href="#close"/></svg></button>
  </div>
  <div class="viewer-body">
    <div class="doc-viewport" id="doc-viewport"><img id="large-doc" alt=""></div>
    <div class="doc-caption">
      <button id="zoom" type="button" aria-pressed="false"><svg aria-hidden="true"><use href="#magnify"/></svg><span>Zoom in</span></button>
      <p id="doc-scope"></p><p id="doc-holder"></p><p id="doc-valid"></p>
    </div>
  </div>
</dialog>
<dialog id="details" aria-labelledby="detail-title" aria-describedby="detail-desc">
  <div class="detail-head">
    <h2 id="detail-title"></h2>
    <button class="close" type="button" aria-label="Close details" autofocus><svg aria-hidden="true"><use href="#close"/></svg></button>
  </div>
  <div class="kc-detail-layout" id="detail-scroll" tabindex="0" role="region" aria-label="Product details and lead times">
    <div class="detail-photo"><img alt="" id="detail-image"></div>
    <div class="detail-copy">
      <p id="detail-desc"></p>
      <dl>
        <div><dt>Minimum order</dt><dd>50 pieces</dd></div>
        <div><dt>Sample</dt><dd id="detail-sample"></dd></div>
        <div><dt>Production</dt><dd id="detail-bulk"></dd></div>
      </dl>
      <small>Production starts after approval. Shipping time and costs are separate.</small>
    </div>
  </div>
  <div class="detail-action">
    <button class="cta" id="use-style" type="button">Get a Free Quote</button>
  </div>
</dialog>
<dialog id="review" aria-labelledby="review-title">
  <button class="close" type="button" aria-label="Close request preview"><svg><use href="#close"/></svg></button>
  <h2 id="review-title">Review your request</h2>
  <p>Private preview only. Your details and artwork stay on this device.</p>
  <pre id="brief"></pre>
  <div class="options"><button class="cta" id="copy-request" type="button">Copy request</button><button class="back" type="button">Edit details</button></div>
  <p id="copy-status" role="status"></p>
  <a class="preview-link" href="/custom-keychains/thank-you" target="_blank" rel="noopener">Preview the thank-you page</a>
</dialog>`;
