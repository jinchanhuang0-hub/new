const slug = "top-10-custom-keychain-manufacturers";
const directory = "/assets/images/keychain-manufacturers";
const banner = `${directory}/custom-metal-keychains-unique-pin`;
const detail = `${directory}/custom-metal-keychains-detail.webp`;
const coverTitle = "Custom Metal Keychains | Unique Pin";
const imageSizes = "(max-width: 980px) 100vw, (max-width: 1406px) calc(100vw - 300px), 1080px";

const questions = [
  {
    question: "Who makes custom keychains in the USA?",
    answer: `WizardPins identifies its digitally printed brass keychains as U.S.-made. PinLine lists its KT0900 series as made in the USA. If domestic production is a contract requirement, get written confirmation for the exact item number.`,
  },
  {
    question: "Can I order custom keychains without a minimum?",
    answer: `THE/STUDIO lists no minimum for embroidered keychains. GS-JJ accepts single-piece orders, as does Vograce for clear acrylic charms. Check the full cost of one piece, including setup and delivery.`,
  },
  {
    question: "How long do bulk keychain orders take?",
    answer: `The Monterey Company lists 10–20 business days for production after proof approval. MFG Merch lists 3–5 weeks after sampling. When ordering custom keychains in bulk, confirm whether the quoted date is for shipment or delivery.`,
  },
  {
    question: "What affects the cost of a custom keychain?",
    answer: `Size, material, finish, quantity and the number of decorated sides all affect price. Compare <a href="/blog/keychain-attachments-guide">keychain attachment options</a> and specify the same ring or clasp in both quotes. Add any tooling, freight and import charges excluded from the unit price before comparing totals.`,
  },
  {
    question: "Can a manufacturer work from a sketch?",
    answer: `Yes. The Monterey Company and MFG Merch both accept sketches. Mark the details that must remain legible. This <a href="/blog/custom-metal-keychain-size-attachment-guide">keychain measurement guide</a> shows how to specify the body size and overall length with the ring attached.`,
  },
  {
    question: "Do I need to pay a mold fee for reorders?",
    answer: `Policies vary. GS-JJ says it keeps molds for two years and waives a new mold charge for identical reorders within that period. If you change the size or outline, send the original order number and ask whether the mold can still be used.`,
  },
];

export const topCustomKeychainManufacturers = {
  slug,
  title: "Top 10 Custom Keychain Manufacturers (2027)",
  headline: "Top 10 Custom Keychain Manufacturers & Suppliers for 2027",
  description: "Compare 10 custom keychain manufacturers by minimum order, sample options and lead time. See how mold fees affect the cost of 50 PVC or metal keychains.",
  author: "Sunny Huang",
  authorType: "Person",
  authorUrl: "https://uccrafts.com/about/sunny-huang",
  datePublished: "2026-12-14",
  schemaType: "BlogPosting",
  image: detail,
  imageAlt: "Custom metal souvenir and emblem keychains from Unique Pin’s metal keychain collection.",
  hideFooterInquiry: true,
  faq: questions.map(({ question, answer }) => ({ question, answer: answer.replace(/<[^>]*>/g, "") })),
};

const article = topCustomKeychainManufacturers;
const table = (kind, label, headers, rows) => `<div class="blog-table-wrap">
  <table class="blog-table kc-${kind}" aria-label="${label}">
    <thead><tr>${headers.map((text) => `<th scope="col">${text}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(([first, ...values]) => `<tr>
      <th scope="row">${kind === "pricing" ? '<span class="kc-label" aria-hidden="true">Quantity</span>' : ""}${first}</th>
      ${values.map((text, i) => `<td><span class="kc-label" aria-hidden="true">${headers[i + 1]}</span>${text}</td>`).join("")}
    </tr>`).join("\n")}</tbody>
  </table>
</div>`;

const pricingTable = table("pricing", "Monterey 2-inch soft enamel keychains, first order before freight, December 2026",
  ["Quantity", "Listed unit price", "Mold and setup", "Subtotal", "Cost per piece"],
  [
    ["50", "$3.97", "$100", "$298.50", "$5.97"],
    ["100", "$3.73", "$100", "$473", "$4.73"],
    ["300", "$3.08", "$100", "$1,024", "$3.41"],
  ],
);

const companies = [
  {
    id: "unique-pin",
    company: "Unique Pin",
    heading: "Custom Metal Keychains for Brands and Distributors",
    domain: "uccrafts.com",
    alt: "Unique Pin homepage with a gold finisher medal, enamel pins, a belt buckle and metal keychains.",
    product: "Enamel storefront charm",
    quantity: "50 pieces",
    timing: "12–15 working days for production. Allow 5–7 working days for a physical sample if requested.",
    width: 1835,
    height: 719,
    body: [
      `<p>Look at the striped awning on our <a href="/products/custom-metal-keychains/plant-shop-storefront-keychain">Plant Shop Storefront Keychain (UP-KEY-011)</a>. It extends past both walls, and two planters rise above the roof. Those details form part of the metal outline.</p>`,
      `<p>A rectangular tag could carry the same illustration. To get the shaped piece, ask whether the quote covers a custom outline or just the artwork on a stock tag.</p>`,
      `<p>We make <a href="/products/custom-metal-keychains">custom metal keychains</a> for brands and distributors at <a href="/about">our factory in Zhongshan, China</a>. Our OEM and ODM services include free design assistance and a digital proof.</p>`,
      `<p>Orders for this die-cast zinc alloy style start at 50 pieces. We calculate mold fees and unit prices for each project.</p>`,
    ],
  },
  {
    id: "monterey",
    company: "The Monterey Company",
    heading: "Keychains Across Multiple Materials",
    domain: "montereycompany.com",
    alt: "The Monterey Company homepage with customized pins, patches, hats and other products.",
    product: "Metal, PVC, leather, acrylic or embroidery",
    quantity: "50 per design",
    timing: "10–20 business days for production after proof approval.",
    width: 2026,
    height: 1058,
    body: [
      `<p>The Monterey Company can turn a sketch into a digital proof showing the proposed outline. Its <a href="https://montereycompany.com/collections/custom-keychains">published price examples</a> also let a retailer compare two materials at the same size and quantity.</p>`,
      `<p>For 50 single-sided, 2-inch keychains, Monterey lists <a href="https://montereycompany.com/products/pvc-rubber-keychains">2D PVC with up to six colors</a> at $1.88 each plus a $75 mold fee. That comes to $169, or $3.38 each. The same run in <a href="https://montereycompany.com/products/metal-keychains">soft enamel on metal</a> costs $3.97 per piece plus $100 for the mold and setup. That works out to $298.50, or $5.97 each. Both totals exclude shipping.</p>`,
      `<p><strong>At a $15 retail price, a 50% gross margin allows $7.50 in landed cost per piece.</strong> That leaves $4.12 per PVC keychain or $1.53 per metal keychain for freight and other costs. If the museum prefers metal, ask for a delivered total of <strong>$375 or less for all 50</strong>.</p>`,
    ],
  },
  {
    id: "gs-jj",
    company: "GS-JJ",
    heading: "Online Ordering for Small and Bulk Purchases",
    domain: "gs-jj.com",
    alt: "GS-JJ homepage showing custom metal pins, coins and embroidered patches.",
    product: "Online orders, including single pieces",
    quantity: "1 piece available",
    timing: "Confirm the delivery date for your order when you approve the artwork.",
    width: 2051,
    height: 996,
    body: [
      `<p>An agency preparing a client presentation can request a digital mockup from GS-JJ before paying. It can also order a single finished keychain online.</p>`,
      `<p>For logo placement, the mockup may be enough. A stock sample can show the finish. To judge how the client’s own shape balances on a ring, request a custom sample and check the tooling and shipping charges.</p>`,
      `<p>Check <a href="https://www.gs-jj.com/keychains/Custom-Keychains">GS-JJ’s mold fee policy</a> before ordering just one. Die-cast zinc alloy and soft PVC styles carry tooling charges. On a single piece, tooling can dominate the total.</p>`,
    ],
  },
  {
    id: "the-studio",
    company: "THE/STUDIO",
    heading: "Embroidered Keychains and Design Support",
    domain: "thestudio.com",
    alt: "THE/STUDIO homepage showing its custom manufacturing service and a model wearing a backpack.",
    product: "Embroidered tags",
    quantity: "No minimum for this style",
    timing: "Standard, rush or urgent service after proof approval.",
    width: 1836,
    height: 776,
    body: [
      `<p>A jacket logo might include a company name, a city and a founding date. On a narrow embroidered key tag, the smallest line can become difficult to read.</p>`,
      `<p>THE/STUDIO’s <a href="https://www.thestudio.com/custom-keychains/embroidered-keychains/">embroidered keychain service</a> includes one-on-one design assistance and conversion of artwork into a digital embroidery file.</p>`,
      `<p>Ask for a layout showing the stitched border and eyelet. Print it at actual size. If the city disappears at arm’s length, dropping that line may give the brand name enough room to stand out. If the city must stay, ask for a physical sample to check the stitching.</p>`,
    ],
  },
  {
    id: "vograce",
    company: "Vograce",
    heading: "Acrylic Charms for Artists and Retail Collections",
    domain: "vograce.com",
    alt: "Vograce homepage with an illustrated holiday banner and a navigation link for keychains.",
    product: "Double-sided clear acrylic",
    quantity: "1 piece",
    timing: "Use the calculator for production and shipping. Allow extra time to approve the proof.",
    width: 1793,
    height: 897,
    body: [
      `<p>Turn over a clear acrylic charm and the artist’s signature may read backward even when the illustration looks right.</p>`,
      `<p>According to <a href="https://vograce.com/products/custom-clear-acrylic-keychains">Vograce’s artwork instructions</a>, choosing the same design on both sides mirrors the reverse image. For readable lettering on both faces, select “Double sided different designs” and supply the back artwork separately.</p>`,
      `<p>Dark outlines can also show through the acrylic. Keep a small copyright line clear of heavy outlines on the opposite side. For five pieces or fewer, request a proof in the order notes to review both faces.</p>`,
    ],
  },
  {
    id: "mfg-merch",
    company: "MFG Merch",
    heading: "PVC and Leather Keychains for Branded Merchandise",
    domain: "mfgmerch.com",
    alt: "MFG Merch homepage showing the brand logo and custom clothing manufacturing services.",
    product: "Shaped PVC or leather fobs",
    quantity: "Standard runs from 12. Varies by project.",
    timing: "10–14 business days for sampling, then 3–5 weeks for production.",
    width: 978,
    height: 499,
    body: [
      `<p>An outdoor retailer might want a miniature hiking boot for its checkout display. A leather goods brand might prefer a fob that matches its wallets. MFG Merch offers custom PVC keychains in 2D and 3D shapes, along with genuine leather options.</p>`,
      `<p>Standard runs start at 12 pieces, with the minimum depending on the project.</p>`,
      `<p><a href="https://mfgmerch.com/services/keychain-manufacturer/">MFG Merch’s published timeline</a> allows 10–14 business days for sampling and another 3–5 weeks for production. On a five-day workweek, the shortest sequence takes <strong>about five weeks before shipping</strong>, assuming immediate approval. A four-week launch would need a faster schedule.</p>`,
    ],
  },
  {
    id: "wizardpins",
    company: "WizardPins",
    heading: "U.S.-Made Printed Keychains for Tight Deadlines",
    domain: "wizardpins.com",
    alt: "WizardPins homepage showing a selection of custom enamel pins and the keychains menu.",
    product: "U.S.-made printed brass",
    quantity: "25 per design in the specs",
    timing: "5–7 business days for production plus 3–5 in transit. Allow extra time for 500+.",
    width: 1848,
    height: 696,
    body: [
      `<p>WizardPins advises allowing a few extra business days for orders of 500 pieces or more. The museum’s giveaway order falls right at that threshold.</p>`,
      `<p>For <a href="https://wizardpins.com/products/custom-digitally-printed-made-in-usa-keychains">WizardPins’ U.S.-made printed brass keychains</a>, average production takes 5–7 business days after proof approval. Transit adds 3–5 business days. That puts a typical smaller order at <strong>8–12 business days after approval</strong>.</p>`,
      `<p>The order form also shows a 10-piece option, while the written minimum is 25 per design. Confirm availability below 25.</p>`,
    ],
  },
  {
    id: "sticker-mule",
    company: "Sticker Mule",
    heading: "Short Runs of Full-Color Acrylic Keychains",
    domain: "stickermule.com",
    alt: "Sticker Mule homepage showing custom printing and product categories including acrylics.",
    product: "Single-sided acrylic",
    quantity: "As few as 10",
    timing: "Standard U.S. orders take 4 business days to produce, plus shipping.",
    width: 1794,
    height: 596,
    body: [
      `<p>A bookstore hosting a local illustrator might want ten keychains for a weekend signing. <a href="https://www.stickermule.com/products/custom-keychains">Sticker Mule’s acrylic keychains</a> come in custom shapes with full-color printing on one side, a clear connector and a stainless steel ring.</p>`,
      `<p>Sticker Mule accepts orders as small as ten. Its <a href="https://www.stickermule.com/faqs/stickermule/turnaround-time">standard U.S. schedule</a> allows four business days for production plus two days for shipping. Check the date for the store’s ZIP code at checkout. That <a href="https://www.stickermule.com/stickermule/faqs/shipping">delivery estimate</a> assumes you approve the proof within 24 hours.</p>`,
      `<p>If the store plans to reorder, record signing-day sales separately. Demand during an artist appearance can overstate what the same keychain will sell on an ordinary weekend.</p>`,
    ],
  },
  {
    id: "pinline",
    company: "PinLine",
    heading: "U.S.-Made Die-Struck Brass Keychains",
    domain: "pinline.com",
    alt: "PinLine homepage with custom metal keychains and the PinMachine.com acquisition notice.",
    product: "U.S.-made die-struck brass",
    quantity: "First listed tier is 100. Confirm the minimum.",
    timing: "The listing gives two production ranges, 15–20 and 20–25 days. Confirm timing for your design.",
    width: 1793,
    height: 897,
    body: [
      `<p>PinLine’s KT0900 series suits commemorative designs such as a museum seal or an anniversary emblem struck into solid brass.</p>`,
      `<p><a href="https://pinline.com/product/die-struck-keychain-made-usa/">PinLine’s KT0900 price table</a> was last updated on June 10, 2025. Its first price tier is 100 pieces. Ask PinLine to confirm the minimum and send a dated quote for your 2027 order.</p>`,
      `<p>For the museum seal, request prices for 100 and 250 KT0900G keychains in a standard shape up to 1¼ inches across. Specify one struck side, satin antique brass and no color fills. Ask for setup, a pre-production sample and freight as separate line items. A custom building outline needs a separate tooling quote.</p>`,
    ],
  },
  {
    id: "promotionalkeychains",
    company: "PromotionalKeychains.biz",
    heading: "Custom Vinyl Keychains for Bulk Orders",
    domain: "promotionalkeychains.biz",
    alt: "PromotionalKeychains.biz homepage featuring round and rectangular metal keychains beside a gift box.",
    product: "Full-color custom vinyl",
    quantity: "500 pieces",
    timing: "7 business days for production after proof approval, plus shipping.",
    width: 1793,
    height: 897,
    body: [
      `<p>The museum’s 500-piece order meets the minimum for the <a href="https://www.promotionalkeychains.biz/products/your-unique-custom-shaped-vinyl-keychains-in-full-color">full-color custom vinyl style</a>, which lists seven business days for production. The <a href="https://www.promotionalkeychains.biz/products/your-unique-custom-shaped-vinyl-keychains">classic vinyl option</a> starts at 1,000 and lists 14 business days.</p>`,
      `<p>At 500 pieces, the full-color price table lists $0.89 each for front printing and $1.03 for both sides. Adding the opening date to the back would raise the subtotal from $445 to $515 before shipping. The standard sample shows an existing design. Request a free proof to check the museum’s artwork.</p>`,
      `<p><strong>When we checked on December 23, 2026, PromotionalKeychains.biz was not accepting new reseller applications.</strong> Its <a href="https://www.promotionalkeychains.biz/pages/resellers">reseller program</a> offers blind shipping to eligible accounts. Confirm eligibility before promising an unbranded shipment to your client.</p>`,
    ],
  },
];

const comparison = table("compare", "Custom keychain supplier order sizes and lead times",
  ["Supplier", "Product", "Order size", "Timing and what it covers"],
  companies.map(({ id, company, product, quantity, timing }) => [
    `<a href="#${id}">${company}</a>`, product, quantity, timing,
  ]),
);

const contents = `<nav aria-label="Guide sections">
  <a href="#quick-answer">Quick answer</a>
  <a href="#comparison">Compare all 10 suppliers</a>
  ${companies.map(({ id, company }, i) => `<a href="#${id}">${i + 1}. ${company}</a>`).join("\n  ")}
  <a href="#choosing">How to choose</a>
  <a href="#faq">FAQ</a>
  <a href="#quote">Request a quote</a>
</nav>`;

const sample = `<figure class="blog-article-image kc-sample">
  <img src="/assets/images/type-keychains-plant-shop-storefront.jpg" width="750" height="750" style="aspect-ratio: 1" loading="lazy" decoding="async" title="Plant Shop Storefront Keychain UP-KEY-011" alt="Plant shop enamel keychain with a striped awning, two rooftop planters, a split ring and a swivel clasp.">
  <figcaption>Unique Pin UP-KEY-011. The charm typically measures 1–3 inches, excluding the chain and ring.</figcaption>
</figure>`;

const profiles = companies.map(({ id, company, heading, width, height, alt, domain, body }, i) => {
  const screenshot = `${directory}/${id}-homepage`;
  return `
    <h2 id="${id}">${i + 1}. ${company} — ${heading}</h2>
    <figure class="blog-article-image kc-site">
      <a href="${screenshot}.webp" target="_blank" rel="noopener" aria-label="View ${company} homepage screenshot at full size in a new tab">
        <img src="${screenshot}.webp" srcset="${screenshot}-800.webp 800w, ${screenshot}.webp ${width}w" sizes="${imageSizes}" width="${width}" height="${height}" style="aspect-ratio: ${width} / ${height}" alt="${alt}" title="${company} Homepage" loading="lazy" decoding="async">
        <span class="kc-credit"><span>${domain}</span><strong>View full size <span aria-hidden="true">↗</span></strong></span>
      </a>
      ${id === "pinline" ? '<figcaption class="kc-note">PinLine’s homepage announces its acquisition by PinMachine.com. Confirm current ordering terms for the KT0900 series.</figcaption>' : ""}
    </figure>
    ${body.join("\n    ")}
    ${id === "unique-pin" ? sample : ""}`;
}).join("\n");

export const keychainManufacturersCardHtml = `<a class="blog-feature-card" href="/blog/${slug}" data-card-image-fit="full" data-blog-category="Custom Keychains" aria-label="Read ${article.headline}">
  <img src="${detail}" width="880" height="495" data-use-original="true" alt="${article.imageAlt}" title="${coverTitle}">
  <div class="blog-feature-body">
    <div class="blog-feature-meta"><span>Custom Keychains</span><span>Buyer Guide</span></div>
    <h2>${article.headline}</h2>
    <p>${article.description}</p>
    <span class="blog-feature-link">Read More</span>
  </div>
</a>`;

export const keychainManufacturersArticleHtml = `<article id="${slug}" class="section blog-article-section keychain-sourcing">
  <div class="blog-article-shell">
    <aside class="blog-article-toc" aria-label="Article contents"><strong>In This Guide</strong>${contents}</aside>
    <div class="container blog-article blog-article-with-toc">
      <header class="blog-article-header">
        <a class="blog-back-link" href="/blog">Back to Blog</a>
        <h1>${article.headline}</h1>
        <figure class="blog-article-image blog-article-hero-image" style="--kc-wide: url('${banner}.webp'); --kc-medium: url('${banner}-1137.webp')">
          <picture>
            <source media="(min-width: 1141px)" srcset="${banner}.webp" width="1841" height="499">
            <source media="(min-width: 641px)" srcset="${banner}-1137.webp" width="1137" height="359">
            <img src="${detail}" width="880" height="495" alt="${article.imageAlt}" title="${coverTitle}" loading="eager" fetchpriority="high">
          </picture>
        </figure>
        <p>Suppose you’re comparing custom keychain manufacturers for a museum opening a new wing. The gift shop wants a miniature of the building to sell for $15. The membership team needs 500 logo keychains for opening night.</p>
        <p>The shop needs a custom outline at a price that leaves room for a retail margin. For the event, a logo printed on a standard tag may work, provided the whole order arrives on time.</p>
        <div class="blog-quick-answer" id="quick-answer">
          <p class="kc-title"><strong>Quick Answer</strong></p>
          <p>For a custom metal silhouette, start with <strong>Unique Pin</strong> and <strong>The Monterey Company</strong>. For 500 event giveaways, <strong>PromotionalKeychains.biz</strong> lists seven business days to produce full-color vinyl keychains after proof approval. Allow time for shipping.</p>
          <p>For U.S.-made brass, compare <strong>WizardPins</strong> for printed artwork and <strong>PinLine</strong> for a die-struck seal. Allow extra time at WizardPins for 500 or more. Ask PinLine for a fresh quote because its price table dates to 2025.</p>
        </div>
        <p class="kc-title"><strong>How We Selected These Manufacturers</strong></p>
        <p>We chose companies serving U.S. buyers that publish ordering terms for at least one custom keychain style. We compared product specifications, minimums, design support, fees and timelines. U.S. manufacturing claims apply only to the products identified.</p>
        <p><strong>Unique Pin publishes this guide and appears first.</strong> We based this shortlist on public information. We did not conduct independent product tests or assign quality scores.</p>
        <p class="kc-note">Supplier terms reviewed <time datetime="2026-12-23">December 23, 2026</time>. Homepage screenshots taken <time datetime="2026-12-14">December 14, 2026</time>. Confirm prices and delivery dates before ordering.</p>
      </header>
      <details class="blog-mobile-toc"><summary>In This Guide</summary>${contents}</details>
      <div class="blog-article-main">
        <p id="comparison" class="kc-title"><strong>Top 10 Custom Keychain Manufacturers at a Glance</strong></p>
        <p>Select a supplier to see its product details and sources. Pricing tiers and order presets can differ from minimum order quantities (MOQs). Add transit time wherever a supplier lists production alone.</p>
        ${comparison}
        ${profiles}
        <h2 id="choosing">How to Choose a Custom Keychain Manufacturer for Your Business</h2>
        <p><strong>Does the shape drive the sale?</strong> If the museum’s architecture is the draw, keep the silhouette and compare <a href="/blog/custom-metal-keychain-materials">custom metal keychain materials</a>. If a museum seal works equally well, a standard brass shape opens up another option.</p>
        <p><strong>How much inventory can the shop sell?</strong> Compare three quantities for a first order of 2-inch, single-sided soft enamel keychains using <a href="#monterey">Monterey’s prices</a>. Each order includes one $100 mold and setup fee. The figures exclude freight and optional extras.</p>
        ${pricingTable}
        <p>At 25 sales a month, the shop would sell 100 pieces in four months. Ordering 300 brings the cost down to about $3.41 each, but the shop pays <strong>$551 more up front</strong> and still has 200 pieces on the shelf after four months.</p>
        <p>For an “Opening Weekend” design, the 100-piece order covers the forecast. If the shop wants the lower unit cost on 300, consider leaving the date off the keychain so it can sell year-round.</p>
        <p><strong>When must the giveaways arrive?</strong> If staff need two days to prepare, put that earlier receiving date on the purchase order. Ask for the latest date you can approve the artwork and still receive all 500 pieces on time.</p>
        <p><strong>Whose name will the client see?</strong> Ask the custom keychain supplier to confirm the return address, packing slip and tracking email. Even with a plain carton, a tracking email can identify the supplier.</p>
        <h2 id="faq">Frequently Asked Questions About Custom Keychain Manufacturers</h2>
        <div class="blog-faq">
          ${questions.map(({ question, answer }) => `<details>
            <summary><h3>${question}</h3></summary>
            <p>${answer}</p>
          </details>`).join("\n")}
        </div>
        <section class="blog-article-cta blog-inquiry-cta" aria-labelledby="quote">
          <div>
            <p class="kc-title" id="quote"><strong>Planning a metal keychain order?</strong></p>
            <p>Send your quantity, preferred size, delivery ZIP code and required arrival date. A sketch or photo helps us see which details matter. For resale orders, share your target unit cost if you have one.</p>
          </div>
          <div class="blog-cta-actions"><a class="btn btn-yellow" href="/contact?product=Keychains">Request a quote from Unique Pin</a></div>
        </section>
      </div>
    </div>
  </div>
</article>`;
