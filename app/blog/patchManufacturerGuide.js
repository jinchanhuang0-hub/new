const slug = "how-to-choose-a-patch-manufacturer";
const imageDirectory = `/assets/images/${slug}`;

const images = {
  cover: {
    file: "embroidered-uniform-patch-hook-backing.webp",
    width: 1672,
    height: 941,
    title: "Removable Embroidered Patch on a Work Jacket",
    alt: "A hand lifts a corner of an embroidered uniform patch to show the hook backing and the loop panel sewn onto a navy jacket.",
    description: "In this example, the black hooks lift away with the patch. The softer loop panel stays on the jacket.",
  },
  cap: {
    file: "six-panel-cap-embroidered-patch-center-seam.webp",
    width: 1600,
    height: 900,
    title: "Patch Fit Across the Center Seam of a Six-Panel Cap",
    alt: "A blue embroidered mountain patch spans the center seam of a tan six-panel cap.",
    description: "This front view shows the patch centered over the seam. Ask for a side view as well to check for gaps under the edges.",
  },
  reorder: {
    file: "uniform-patch-reorder-thread-color-comparison.webp",
    width: 1536,
    height: 1024,
    title: "Comparing an Approved Patch With a Reorder Sample",
    alt: "Two embroidered uniform patches with the same logo lie side by side next to a thread color card.",
    description: "Compare the approved patch and the reorder sample under the same light. Check the thread colors, logo proportions and border width.",
  },
};

export const patchManufacturerGuide = {
  slug,
  title: "How to Choose a Custom Patch Manufacturer | 7 Checks",
  headline: "How to Choose the Right Patch Manufacturer",
  description: "Compare custom patch manufacturers on quality and delivery. See how a one-time fee can change which supplier costs less over three orders of 500 patches.",
  author: "Sunny Huang",
  authorType: "Person",
  authorUrl: "https://uccrafts.com/about/sunny-huang",
  datePublished: "2026-12-14",
  image: `${imageDirectory}/${images.cover.file}`,
  imageAlt: images.cover.alt,
  hideFooterInquiry: true,
  faq: [
    {
      question: "Should I choose a US or overseas patch manufacturer?",
      answer: "Confirm where the patches will be made and shipped from. Compare production capacity, freight, transit time and import charges. Check who can resolve issues during your business hours.",
    },
    {
      question: "What is the minimum order quantity for custom patches?",
      answer: "Minimums vary by supplier. At Unique Pin, standard orders start at 50 patches and sample orders at 10. For a 10-piece sample quote, email ceo@chinauniquepin.com with your patch size and design.",
    },
    {
      question: "Does paying a digitizing fee give me the embroidery file?",
      answer: "Not automatically. The fee may cover only the work of converting your artwork into stitch instructions. Confirm in writing who owns the file, whether you’ll receive it and whether another manufacturer may use it.",
    },
  ],
};

const article = patchManufacturerGuide;
const figure = (key) => {
  const image = images[key];
  const hero = key === "cover";
  const captionId = `patch-${key}-caption`;
  return `<figure class="blog-article-image${hero ? " blog-article-hero-image" : ""}">
    <img src="${imageDirectory}/${image.file}" width="${image.width}" height="${image.height}" style="aspect-ratio: ${image.width} / ${image.height}" alt="${image.alt}" title="${image.title}" aria-describedby="${captionId}" loading="${hero ? "eager" : "lazy"}" decoding="async">
    <figcaption id="${captionId}">${image.description}</figcaption>
  </figure>`;
};

const contents = `<nav aria-label="Guide sections">
  <a href="#quick-answer">Quick answer</a>
  <a href="#product-experience">1. Relevant work</a>
  <a href="#design-review">2. Design review</a>
  <a href="#approval">3. Proofs and samples</a>
  <a href="#claims">4. Production and claims</a>
  <a href="#delivery">5. Delivery deadline</a>
  <a href="#delivered-cost">6. Delivered cost</a>
  <a href="#reorder-cost">7. Reorder pricing</a>
  <a href="#faq">Frequently asked questions</a>
  <a href="#request-pricing">Request a quote</a>
</nav>`;

const table = (name, label, headers, rows) => `<div class="blog-table-wrap">
  <table class="blog-table patch-${name}" aria-label="${label}">
    <thead><tr>${headers.map((heading) => `<th scope="col">${heading}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(([heading, ...values]) => `<tr>
      <th scope="row">${heading}</th>
      ${values.map((value, i) => `<td>${name === "examples" ? `<span class="patch-field" aria-hidden="true">${headers[i + 1]}</span>` : ""}${value}</td>`).join("")}
    </tr>`).join("\n")}</tbody>
  </table>
</div>`;

const examplesTable = table(
  "examples",
  "Previous work to request for each patch application",
  ["What you sell", "What to request", "What to check"],
  [
    ["Apparel with a small logo", "Lettering at your finished width", "Can you distinguish adjacent letters?"],
    ["Removable uniform patches", "Front, back and installed views", "Does any hook material extend beyond the loop panel?"],
    ["Six-panel caps", "An angled view of a similar crown", "Does the patch lie flat on both sides of the center seam?"],
  ],
);

const approvalTable = table(
  "approval",
  "What each approval and inspection step verifies",
  ["Review stage", "What you can verify"],
  [
    ["Digital proof", "Spelling, layout and stated dimensions"],
    ["Production photo", "Visible stitching, lettering and edges on the piece shown"],
    ["Physical sample", "Thickness, texture and fit on the garment"],
    ["Inspection report", "Which revision the inspector used, how many pieces they checked and what they found"],
  ],
);

const costsTable = table(
  "costs",
  "Illustrative delivered costs for 500 embroidered patches in US dollars",
  ["Cost for 500 patches", "<span class=\"patch-long\">Manufacturer </span>A", "<span class=\"patch-long\">Manufacturer </span>B"],
  [
    ["Base price per patch", "$1.12", "$1.38"],
    ["Base order total", "$560", "$690"],
    ["Hook backing", "$90", "Included"],
    ["Digitizing", "$35", "Included"],
    ["Shipping", "$65", "$40"],
    ["<strong>Total delivered cost</strong>", "<strong>$750</strong>", "<strong>$730</strong>"],
    ["<strong>Delivered cost per patch</strong>", "<strong>$1.50</strong>", "<strong>$1.46</strong>"],
  ],
);

const reordersTable = table(
  "reorders",
  "Cumulative costs for orders of 500 patches in US dollars",
  ["Orders<span class=\"patch-long\"> of 500 patches</span>", "Total <span class=\"patch-long\">with </span>A", "Total <span class=\"patch-long\">with </span>B", "Lower cost"],
  [
    ["One", "$750", "$730", "B saves $20"],
    ["Two", "$1,465", "$1,460", "B saves $5"],
    ["Three", "$2,180", "$2,190", "A saves $10"],
  ],
);

export const patchManufacturerCardHtml = `<a class="blog-feature-card" href="/blog/${slug}" data-card-image-fit="full" data-blog-category="Patches" aria-label="Read ${article.headline}">
  <img src="${article.image}" width="${images.cover.width}" height="${images.cover.height}" alt="${images.cover.alt}" title="${images.cover.title}">
  <div class="blog-feature-body">
    <div class="blog-feature-meta"><span>Patches</span><span>Buyer Guide</span></div>
    <h2>${article.headline}</h2>
    <p>${article.description}</p>
    <span class="blog-feature-link">Read More</span>
  </div>
</a>`;

export const patchManufacturerArticleHtml = `<article id="${slug}" class="section blog-article-section patch-guide">
  <div class="blog-article-shell">
    <aside class="blog-article-toc" aria-label="Article contents"><strong>In This Guide</strong>${contents}</aside>
    <div class="container blog-article blog-article-with-toc">
      <header class="blog-article-header">
        <a class="blog-back-link" href="/blog">Back to Blog</a>
        <h1>${article.headline}</h1>
        ${figure("cover")}
        <p>Suppose a uniform distributor needs 500 embroidered patches for work jackets. One custom patch manufacturer quotes $1.12 per patch. Another quotes $1.38. The lower price appears to save $130.</p>
        <p>The jackets already have loop panels sewn onto the chest. Only the higher unit price includes the hook backing the distributor needs.</p>
        <div class="blog-quick-answer">
          <h2 id="quick-answer">Quick Answer</h2>
          <p>Choose a patch manufacturer that can show comparable work, spot design problems and explain how it handles defects. Among suppliers that can meet your deadline, compare delivered costs for confirmed orders. In this example, the supplier quoting $1.12 per patch costs $20 more for the first 500 patches but saves $10 over three identical orders.</p>
        </div>
      </header>
      <details class="blog-mobile-toc"><summary>In This Guide</summary>${contents}</details>
      <div class="blog-article-main">
        <h2 id="product-experience">1. Look for Experience With the Product You Sell</h2>
        <p>A five-inch back patch tells you little about how well the same lettering will read on a two-inch chest patch. Look for <a href="/products/custom-patches">custom patch examples</a> close to your finished size and application.</p>
        ${examplesTable}
        ${figure("cap")}
        <p>A three-inch patch with square corners can overhang a three-inch panel with rounded corners. Send a tracing of the panel and ask the supplier to overlay the proposed patch outline.</p>

        <h2 id="design-review">2. Ask for a Design Review at the Finished Size</h2>
        <p>A school wants its full name embroidered around a crest. The space above the jacket pocket fixes the maximum width, and the school won’t shorten its name.</p>
        <p>Ask each supplier to mark which letters might run together at that width and show where they would add space. If that means shrinking the crest, request a revised layout showing the new proportions.</p>
        <p>Compare <a href="/blog/woven-vs-embroidered-patches#when-are-woven-patches-better-for-small-text">woven and embroidered patches for small text</a> at the same width. Weaving may improve legibility and usually gives the crest a flatter finish. Be cautious if a supplier promises an exact match before checking the finished size.</p>

        <h2 id="approval">3. Know What Your Approval Covers</h2>
        <p>Before signing a digital proof, ask whether your approval releases all 500 patches for production or whether you’ll see a stitched sample first.</p>
        ${approvalTable}
        <p>For removable patches, <a href="/blog/custom-embroidered-patches-pilot-order-guide#test-patch-samples-on-the-actual-garments">test the fit on the actual garment</a>. Look for lifted edges and exposed hooks. For commercially laundered uniforms, ask whether the sample was tested under comparable washing and drying conditions.</p>
        <p>If you change the backing after approving a sample, check that the production order and inspection report both reference <strong>the latest approved revision</strong>.</p>

        <h2 id="claims">4. Verify Who Makes the Patches and Who Handles Claims</h2>
        <p>A supplier advertising “factory direct” may embroider the patches in-house and outsource the backing. Find out where each step takes place, who checks the finished order and who can authorize a correction.</p>
        <blockquote><p>If we order hook backing and receive sew-on patches, who handles the claim, and how soon do we need to report it?</p></blockquote>
        <p>Get the reporting deadline and evidence requirements in writing. <a href="/terms#terms-claims">Unique Pin’s inspection and claims terms</a>, for example, call for clear photos and order details. Ask when to expect a decision and who covers replacement shipping if the claim is approved.</p>

        <h2 id="delivery">5. Work Backward From Your Delivery Deadline</h2>
        <p>The distributor needs all 500 patches by September 15 for employee orientation. One supplier estimates delivery between September 13 and 17. Arrival on the 17th would be on schedule for the supplier and two days late for the buyer.</p>
        <blockquote><p>For delivery to our ZIP code by September 15, what are the deadlines for artwork approval and payment?</p></blockquote>
        <p>Confirm the expected ship date, delivery window and any rush charges. <strong>Plan around the last day of the estimated window.</strong> If that’s still September 17, get a price for an earlier option before promising the jackets to your customer.</p>

        <h2 id="delivered-cost">6. Compare Delivered Costs for the Same Order</h2>
        <p>After checking shipping options, the distributor compares two quotes for 500 embroidered company patches. Each patch measures 3 × 2 inches and needs hook backing only. The quotes use the same artwork and assume delivery to the same US ZIP code by September 15.</p>
        <p><em>These illustrative quotes assume no additional taxes, import charges or rush fees.</em></p>
        ${costsTable}
        <p>A’s $130 price advantage shrinks to $5 after backing and digitizing. Shipping costs $25 more with A, making <strong>B $20 cheaper on the first order</strong>.</p>
        <p>Before choosing B, verify that the $40 shipping service meets the deadline. A $20 upgrade for B alone would bring both quotes to $750.</p>

        <h2 id="reorder-cost">7. Would You Choose the Same Supplier for Three Orders?</h2>
        <p>Suppose A confirms in writing that the $35 digitizing fee applies only once. With the original shipping rates, identical specifications and all other charges unchanged, each 500-patch reorder costs $715 from A and $730 from B.</p>
        ${reordersTable}
        <p>If your customer commits to two orders and leaves a third optional, <strong>B still costs less on the confirmed volume</strong>. A saves $15 per reorder and pulls ahead only on the third order. If the next batch drops to 100 patches, request fresh pricing.</p>
        <p>Even across 1,500 patches, A saves just $10. For a uniform program, matching the first batch may matter more. Ask how long each supplier keeps the embroidery file and thread color references, and who approves substitutions if a thread becomes unavailable.</p>

        ${figure("reorder")}
        <h2 id="faq">Frequently Asked Questions</h2>
        <div class="blog-faq">
          ${article.faq.map(({ question, answer }) => `<details>
            <summary><h3>${question}</h3></summary>
            <p>${answer.replace("ceo@chinauniquepin.com", '<a href="mailto:ceo@chinauniquepin.com">ceo@chinauniquepin.com</a>')}</p>
          </details>`).join("\n")}
        </div>
        <section class="blog-article-cta blog-inquiry-cta" aria-labelledby="request-pricing">
          <div>
            <h2 id="request-pricing" class="blog-cta-title">Request First-Order and Reorder Pricing</h2>
            <p>Send your patch size, quantity, garment type, backing, ZIP code and required arrival date. Unsure about the backing? Attach a garment photo. Include expected reorder quantities so we can separate one-time fees from recurring costs.</p>
          </div>
          <div class="blog-cta-actions">
            <a class="btn btn-yellow" href="/contact?product=Patches">Get a Custom Patch Quote</a>
          </div>
        </section>
      </div>
    </div>
  </div>
</article>`;
