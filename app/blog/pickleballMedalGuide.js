const slug = "pickleball-medal-insert-vs-full-design";
const images = "/assets/images/pickleball-medal-guide";
const coverTitle = "Logo Insert vs. Custom Metal Rim";
const inquiry = "/contact?item=Custom+Pickleball+Medals&amp;product=Medals";

export const pickleballMedalGuide = {
  title: "Logo Inserts vs. Fully Custom Pickleball Medals",
  headline: "When Is a Logo Insert Enough for a Custom Pickleball Medal?",
  description: "Will your club crest fit a 2-inch insert? Compare custom pickleball medals, check white logo details and see when a custom metal rim is worth the extra cost.",
  author: "Sunny Huang",
  authorType: "Person",
  authorUrl: "https://uccrafts.com/about/sunny-huang",
  datePublished: "2026-12-08",
  schemaType: "BlogPosting",
  image: `${images}/pickleball-medal-logo-insert-vs-custom-rim.webp`,
  imageAlt: "Two gold Fall Classic 2027 pickleball medals, one with a printed insert and the other with raised lettering on the rim.",
  hideFooterInquiry: true,
  faq: [
    {
      question: "Can we use a PNG for a 2-inch medal insert?",
      answer: "Ask whether the printer accepts PNG files. If the template calls for 300 pixels per inch, a 2-inch circle needs 600 pixels across before bleed. Use the printer’s template to allow for any extra background beyond the cut line.",
    },
    {
      question: "How can we tell if our club name will be legible in podium photos?",
      answer: "Print the medal face at actual size and attach it to a ribbon. Take a group photo from your usual distance, then view it at the size you plan to post. If the name is hard to read, try a simpler version of the crest.",
    },
    {
      question: "Can we reuse the medal mold for next year’s tournament?",
      answer: "If only the printed year changes, the same metal frame may work again. Ask how long the supplier keeps the mold and whether a repeat order carries a setup fee. A year cast into the rim may require a tooling change.",
    },
  ],
};

const article = pickleballMedalGuide;
const contents = `<nav aria-label="Guide sections">
  <a href="#custom-text">Text or custom artwork?</a>
  <a href="#insert-size">Medal and insert sizes</a>
  <a href="#crest-fit">Will the crest fit?</a>
  <a href="#white-details">White logo details</a>
  <a href="#custom-metal">When to customize the metal</a>
  <a href="#club-artwork">Medal selection guide</a>
  <a href="#ordering-faq">Ordering FAQs</a>
</nav>`;

export const pickleballMedalCardHtml = `<a class="blog-feature-card" href="/blog/${slug}" data-card-image-fit="full" data-blog-category="Custom Medals" aria-label="Read ${article.headline}">
  <img src="${article.image}" width="1672" height="941" alt="${article.imageAlt}" title="${coverTitle}">
  <div class="blog-feature-body">
    <div class="blog-feature-meta"><span>Custom Medals</span></div>
    <h2>${article.headline}</h2>
    <p>See what fits on a 2-inch insert, how a metallic background affects white details and when to move the event name to the rim.</p>
    <span class="blog-feature-link">Read More</span>
  </div>
</a>`;

// Mobile cards retain each table's row and column labels.
const comparison = (label, columns, rows) => `
  <div class="blog-table-wrap">
    <table class="blog-table" aria-label="${label}">
      <thead><tr>${columns.map((column) => `<th scope="col">${column}</th>`).join("")}</tr></thead>
      <tbody>
        ${rows.map(([item, ...cells]) => `<tr>
          <th scope="row">${item}</th>
          ${cells.map((cell, i) => `<td><span class="pb-column" aria-hidden="true">${columns[i + 1]}</span>${cell}</td>`).join("")}
        </tr>`).join("\n")}
      </tbody>
    </table>
  </div>`;

// Link the two diagrams to their full-resolution files so fine labels can be enlarged.
const diagram = (name, title, alt) => `<figure class="blog-article-image pb-diagram">
  <a href="${images}/${name}.webp" target="_blank" rel="noopener">
    <img src="${images}/${name}.webp" width="1600" height="900" alt="${alt}" title="${title}" loading="lazy" decoding="async">
    <span>View full-size diagram <span aria-hidden="true">↗</span></span>
  </a>
</figure>`;

export const pickleballMedalArticleHtml = `
<article id="${slug}" class="section blog-article-section">
  <div class="blog-article-shell">
    <aside class="blog-article-toc" aria-label="Article contents"><strong>In This Guide</strong>${contents}</aside>
    <div class="container blog-article blog-article-with-toc">
      <header class="blog-article-header">
        <a class="blog-back-link" href="/blog">Back to Blog</a>
        <h1>${article.headline}</h1>
        <p>You’re ordering 100 custom pickleball medals for your club’s Fall Classic. The order form has two boxes for text. “Fall Classic” goes above the crossed paddles and “2027” goes below them. Where does the club crest go?</p>
        <div class="blog-quick-answer">
          <strong>Quick Answer</strong>
          <p>Choose a logo insert if the supplier accepts your artwork, the crest and event name are legible at actual size, and the stock frame suits your club. Ask about a fully custom medal if no existing mold can reproduce the outline or raised lettering you need.</p>
        </div>
        <figure class="blog-article-image blog-article-hero-image">
          <img src="${article.image}" width="1672" height="941" alt="${article.imageAlt}" title="${coverTitle}" loading="eager" fetchpriority="high" decoding="async">
          <figcaption>Fall Classic 2027 appears on the printed insert at left and in raised metal on the rim at right.</figcaption>
        </figure>
      </header>
      <details class="blog-mobile-toc"><summary>In This Guide</summary>${contents}</details>
      <div class="blog-article-main">
        <h2 id="custom-text">Does “Custom Text” Let You Upload Your Club Logo?</h2>
        <p>A “custom text” option may leave the stock graphic in place. Look for a separate option to supply the center artwork.</p>
        <p>Just Award Medals sells two versions of its 063A medal. Each has a 2.75-inch frame and a 2-inch insert, the separate disc that carries the artwork.</p>
        ${comparison("Personalization options for the 063A medal",
          ["Option", "What goes on the front", "Listed minimum"], [
            ["<a href=\"https://www.justawardmedals.com/Pickleball-Full-Color-Insert-Medal-Emblem-p/063a-pickleball-custom.htm\">Custom text</a>", "A stock pickleball graphic with your wording above and below it", "12 medals with matching text and colors"],
            ["<a href=\"https://www.justawardmedals.com/Custom-Full-Color-Insert-Medal-063A-p/cust063a.htm\">Custom artwork</a>", "Your crest and event name on the CUST063A insert", "30 medals"],
          ])}
        <p>These minimums apply to the two listings above. On the custom text version, the seller can change the second line from medal to medal for an extra charge.</p>
        <p>An order of 100 meets both minimums. Only the custom artwork option lets your crest replace the stock graphic. If the crest needs to show in podium photos, an engraved tag on the back won’t help.</p>
        <p>Ask the supplier, “Can you replace the entire center graphic with our crest and tournament name?”</p>

        <h2 id="insert-size">Does a Larger Pickleball Medal Give Your Logo More Room?</h2>
        <p>Compare the 2.75-inch CUST063A with the <a href="https://www.expressmedals.com/3-Pickleball-Medal-p/d03-fcl521.htm">3-inch pickleball medal from Express Medals</a>. <strong>The extra quarter inch of diameter goes into the border.</strong></p>
        ${comparison("Medal and insert dimensions for two models",
          ["Measurement", "CUST063A", "D03-FCL521"], [
            ["Medal diameter", "2.75 in (69.85 mm)", "3 in (76.20 mm)"],
            ["Insert diameter", "2 in (50.8 mm)", "2 in (50.8 mm)"],
            ["Approximate insert area", "2,027 mm²", "2,027 mm²"],
            ["Insert area as a share of the outer circle", "52.9%", "44.4%"],
          ])}
        ${diagram("pickleball-medal-insert-size-comparison", "Different Medal Sizes, Same 2-Inch Insert", "A 2.75-inch medal and a 3-inch medal each have a 2-inch center insert.")}
        <p>The Express Medals model comes with a sports graphic. Before ordering, confirm whether the seller can replace it with your crest.</p>
        <p>The table gives the full area of each disc. The usable area for lettering can be smaller. The <strong>trim line</strong> marks the edge of the finished insert. Background color may extend beyond it as bleed, while the crest and lettering should stay inside the <strong>safe area</strong>.</p>
        <p>Before paying for a larger medal, ask, “What’s the diameter of the safe area for our logo and lettering?”</p>

        <h2 id="crest-fit">Will Your Club Crest and Tournament Name Fit a 2-Inch Insert?</h2>
        <p>Take the fictional Riverbend Pickleball Club. Its crest already spells out the club name around two crossed paddles and a ball. Putting “Riverbend Pickleball Club Fall Classic 2027” underneath would shrink the crest just to repeat three words. Keep the crest intact and add only <strong>“Fall Classic 2027”</strong> below it.</p>
        <p>For a rectangular crest, check the corners. A solid logo measuring 1.8 × 1.2 inches has a diagonal of about 2.16 inches (√(1.8² + 1.2²)). Even with the logo centered, all four corners extend beyond a 2-inch circle.</p>
        <p>At the same proportions, <strong>about 1.66 × 1.11 inches</strong> is the largest rectangle that fits. Its corners touch the edge, leaving no safety margin. You’ll need a smaller layout to accommodate the supplier’s margin and any separate line of text.</p>
        ${diagram("rectangular-logo-2-inch-insert", "Will a Rectangular Logo Fit a 2-Inch Insert?", "The corners of a 1.8 by 1.2-inch rectangle extend beyond a 2-inch circle. At about 1.66 by 1.11 inches they touch the edge.")}
        <p>If those corners are transparent, measure the visible artwork first. A round crest may fit even when the rectangular file boundary extends beyond the circle.</p>
        <h3>Test Your Pickleball Medal Design on Paper</h3>
        <ol class="pb-steps">
          <li>Print your crest, event name and year at actual size. Choose 100% scale and turn off “Fit to Page.”</li>
          <li>On a separate sheet of paper, draw a circle with a 1-inch radius. Check with a ruler that it measures 2 inches (50.8 mm) across.</li>
          <li>Cut out the circle to make a paper window. Lay the opening over the artwork to see which edges disappear.</li>
          <li>Ask someone who hasn’t seen the design to read the club name, event and year.</li>
          <li>Use the supplier’s template to <a href="/blog/custom-medal-design-proof-checklist">check the wording and layout at actual size</a>. The paper window shows only the outer edge.</li>
        </ol>
        <p>If the year is hard to read, try the club’s approved compact crest or ask for a larger insert.</p>

        <h2 id="white-details">Will the White Details in Your Logo Stay White?</h2>
        <p>Riverbend’s navy crest includes white court lines. On a gold medal, those lines can come out white or gold depending on the insert and the printing method.</p>
        <p><strong>If only the rim needs to be gold</strong>, a white insert in a gold-tone frame can work. The printer can leave the court lines unprinted so the white base shows through.</p>
        <p><strong>If gold should show around the crest</strong>, check how the supplier prints white. Just Award Medals leaves white areas unprinted on its CUST063A aluminum inserts with brushed gold, silver or copper finishes. On brushed gold, the court lines would appear gold too.</p>
        <p>To keep the lines white and the surrounding metal visible, ask whether another insert supports <strong>opaque white ink</strong>. If it does, mark the two areas separately in your file. A clear artwork note would read, “Print the court lines in white. Leave the area outside the crest unprinted.”</p>

        <h2 id="custom-metal">When Is a Fully Custom Pickleball Medal Worth It?</h2>
        <p>If Riverbend wants “Fall Classic 2027” in raised letters around the rim, what happens when the tournament returns in 2028? Ask what it would cost to change the date. If the frame accepts an insert, the club could keep “Fall Classic” in metal and print the year alongside the crest.</p>
        <p>On Unique Pin’s <a href="/products/custom-medals/custom-pickleball-championship-medal">Custom Pickleball Championship Medal</a>, the tournament name follows the outer rim. That leaves room for two navy paddles and a raised gold-tone ball in the center.</p>
        <figure class="blog-article-image pb-product">
          <img src="${images}/pickleball-medal-championship.webp" width="1024" height="1024" alt="Gold-tone pickleball championship medal with the tournament name around two navy paddles and a raised ball." title="Pickleball Championship Medal With Rim Lettering" loading="lazy" decoding="async">
        </figure>
        <p>The <a href="/products/custom-medals/custom-pickleball-open-shield-medal">Custom Pickleball Open Shield Medal</a> has an openwork net behind the ball. If you want to see through the net when you hold the medal up, mark those gaps as cutouts on your drawing. A printed grid would leave the surface solid.</p>
        <p>A standard shield frame may already suit your club. If the outline has to match your crest exactly, send the supplier the silhouette and ask which details would require a new mold.</p>
        <p>Suppose a supplier quotes a separate $150 tooling fee for 100 die-cast medals. That adds <strong>$1.50 per medal</strong>. If the quote already includes the die, use the quoted unit price. Compare both options with the same ribbon and delivery terms.</p>

        <h2 id="club-artwork">Which Medal Fits Your Club’s Artwork?</h2>
        ${comparison("How to choose a medal for your club artwork",
          ["What your club needs", "Where to start", "What to ask the supplier"], [
            ["Event wording on a stock graphic", "Custom text", "Which lines can we change?"],
            ["A club crest on the front", "Custom artwork insert", "Can we replace the entire center image?"],
            ["More room for the crest", "A compact crest or a larger insert", "How much space remains after adding the event name?"],
            ["White lines with a gold rim", "White insert in a gold-tone frame", "Can the white base form the court lines?"],
            ["White lines and exposed metal", "An insert that supports opaque white ink", "Which areas will show bare metal?"],
            ["A raised event name or a specific outline", "A matching mold or custom tooling", "Which details require a new mold?"],
          ])}

        <section id="ordering-faq" class="pb-faq" aria-labelledby="ordering-faq-title">
          <h3 id="ordering-faq-title">Pickleball Medal Ordering FAQs</h3>
          ${article.faq.map(({ question, answer }) => `<details>
            <summary>${question}</summary>
            <p>${answer}</p>
          </details>`).join("\n")}
        </section>
        <p>Our <a href="/products/custom-medals/custom-pickleball-medals">custom pickleball medals</a> for podium awards leave space below the paddles for first, second or third place. The minimum order for this design is 50 medals.</p>
        <figure class="blog-article-image pb-product">
          <img src="${images}/pickleball-medal-podium-set.webp" width="1024" height="1024" alt="Gold, silver and bronze Pickleball Invitational medals with first, second and third place below the crossed paddles." title="Pickleball Invitational Medals for First, Second and Third Place" loading="lazy" decoding="async">
          <figcaption>Each medal carries the event name above the paddles and the placing below the handles.</figcaption>
        </figure>
        <div class="pb-inquiry">
          <p><a href="${inquiry}">Send us your club crest</a> with the full tournament name, order quantity and required delivery date. We can suggest whether the lettering fits on an insert or belongs on the metal rim.</p>
          <a class="pb-button" href="${inquiry}">Send Your Medal Artwork</a>
        </div>
      </div>
    </div>
  </div>
</article>`;
