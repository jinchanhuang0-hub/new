const slug = "police-challenge-coins-shoulder-patch";
const cover = "/assets/images/river-glen-shoulder-patch-police-challenge-coin.webp";
const coverSrcset = "/assets/images/river-glen-shoulder-patch-police-challenge-coin-750.webp 750w, /assets/images/river-glen-shoulder-patch-police-challenge-coin-1120.webp 1120w, /assets/images/river-glen-shoulder-patch-police-challenge-coin.webp 1672w";
const coverAlt = "River Glen shoulder patch beside two coin faces showing the shield on the front and a bridge above SERVICE on the reverse.";
const diagram = "/assets/images/police-challenge-coin-shield-clearance-comparison.webp";

export const policeShoulderPatchCoins = {
  title: "How to Fit a Shoulder Patch on Round Police Challenge Coins",
  description: "Print actual-size layouts for 1.75-inch and 2-inch police challenge coins. Check how your shoulder patch fits and choose wording for the rim and reverse.",
  author: "Sunny Huang",
  authorType: "Person",
  authorUrl: "https://uccrafts.com/about/sunny-huang",
  datePublished: "2026-12-02",
  schemaType: "BlogPosting",
  image: cover,
  hideFooterInquiry: true,
  faq: [
    {
      question: "Is a shoulder patch photo enough to start?",
      answer: "Yes. Send a straight-on photo and confirm the current lettering and border colors with the department.",
    },
    {
      question: "How do we print the layout at actual size?",
      answer: "Print the PDF at 100%. The calibration line should measure 20 mm.",
    }
  ],
};

const contents = `<nav>
  <a href="#patch-at-coin-size">Recognizable patch details</a>
  <a href="#shield-and-rim">Shield and rim clearance</a>
  <a href="#wording-on-the-rim">Wording and approval</a>
  <a href="#reverse-design">What goes on the reverse</a>
  <a href="#faq">FAQ</a>
</nav>`;

export const policeShoulderPatchCoinsCardHtml = `<a class="blog-feature-card" href="/blog/${slug}" data-card-image-fit="full" data-blog-category="Custom Coins,Patches" aria-label="Read ${policeShoulderPatchCoins.title}">
  <img src="${cover}" srcset="${coverSrcset}" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 46vw, 405px" data-use-original="true" width="1672" height="941" alt="${coverAlt}">
  <div class="blog-feature-body">
    <div class="blog-feature-meta"><span>Custom Coins</span><span>Patches</span></div>
    <h2>${policeShoulderPatchCoins.title}</h2>
    <p>Compare three printable shield layouts and decide which words belong on the patch, around the rim, or on the reverse.</p>
    <span class="blog-feature-link">Read More</span>
  </div>
</a>`;

export const policeShoulderPatchCoinsArticleHtml = `
<article id="${slug}" class="section blog-article-section">
  <div class="blog-article-shell">
    <aside class="blog-article-toc" aria-label="Article contents"><strong>In This Guide</strong>${contents}</aside>
    <div class="container blog-article blog-article-with-toc">
      <header class="blog-article-header">
        <a class="blog-back-link" href="/blog">Back to Blog</a>
        <h1>${policeShoulderPatchCoins.title}</h1>
        <div class="blog-quick-answer"><p><strong>Quick Answer.</strong> Keep the shield’s proportions when adapting a shoulder patch for round police challenge coins. At the intended coin diameter, look for space around both upper corners and the tip. Read the department name at that size. If the lettering crowds the shield, ask the department whether the motto can move to the outer band.</p></div>
        <figure class="blog-article-image blog-article-hero-image">
          <img src="${cover}" srcset="${coverSrcset}" sizes="(max-width: 767px) 100vw, (max-width: 1200px) calc(100vw - 48px), 1040px" data-use-original="true" width="1672" height="941" loading="eager" fetchpriority="high" decoding="async" title="River Glen Shoulder Patch and Police Challenge Coin" alt="${coverAlt}">
          <figcaption>AI-generated illustration of the fictional River Glen shoulder patch and coin. The reverse shown here carries the bridge and the word “SERVICE.”</figcaption>
        </figure>
      </header>
      <details class="blog-mobile-toc"><summary>In This Guide</summary>${contents}</details>
      <div class="blog-article-main">
        <h2 id="patch-at-coin-size">What Makes the Shoulder Patch Recognizable at Coin Size?</h2>
        <p>On a copy of the fictional River Glen patch, circle the shield outline, the opening under the bridge arch, and the department name. “RIVER GLEN” runs above the bridge and “POLICE” below it. Together they identify the community and the agency. Leave both in place as you size the bridge for the coin.</p>
        <p>The joints between the stones trace the curve of the arch. The fine parallel ridges across each stone come from the embroidery thread. Tracing every ridge into metal could make the bridge look striped. Preserve the opening under the arch first, then see which stone joints are still distinct at coin size.</p>
        <p>If a photo is your only reference, ask for a straight-on view and confirm the patch version, exact lettering, and border colors with the department. A highlight on worn thread can look like a second outline. Circle the line on the photo and ask whether it belongs in the design.</p>

        <h2 id="shield-and-rim">How Can a Tall Shield Fit Inside a Round Rim?</h2>
        <p>A 1.75-inch coin measures 44.45 mm across. In this example, the decorative band extends 3 mm inward on each side. Subtract that width twice to get an inner circle <strong>38.45 mm</strong> across. That width is available only through the center. Higher up, the circle narrows. The shield tip can clear the bottom while both upper corners reach into the band.</p>
        <p>Print the <a href="/downloads/police-challenge-coin-shield-fit.pdf">actual-size shield layout sheet</a> at 100% and measure the 20 mm line with a ruler. All three layouts use one example shield, 28 mm wide and 34 mm tall. In the first, both upper corners extend about 0.6 mm into the band. If your artwork has space below the tip, try moving the shield down slightly and check all three points again.</p>
        <figure class="blog-article-image patch-clearance-figure">
          <a class="patch-diagram-link" href="${diagram}">
            <picture>
              <source media="(max-width: 640px)" srcset="/assets/images/police-challenge-coin-shield-clearance-comparison-mobile.webp" width="400" height="1518">
              <img src="${diagram}" width="1216" height="498" loading="lazy" decoding="async" title="Shield Clearance on 1.75-Inch and 2-Inch Challenge Coins" alt="The shield’s upper corners overlap the band by 0.57 mm in the first layout, then clear it by 0.43 mm and 2.60 mm in the other two.">
            </picture>
            <span>View the full-size comparison</span>
          </a>
          <figcaption>The dots mark the two upper corners and the tip. Print the linked PDF at 100% and check the 20 mm calibration line.</figcaption>
        </figure>
        <p>If the coin must fit an existing presentation case, try narrowing the band to 2 mm. The inner circle grows to <strong>40.45 mm</strong>. On this drawing, each corner now clears the band by about 0.4 mm. Check whether the border pattern still fits, and ask the supplier whether that gap will stay visible with the proposed finish.</p>
        <p>If the motto needs the full 3 mm band, a 2-inch coin gives you an inner diameter of <strong>44.80 mm</strong>. Compare the <a href="/blog/challenge-coin-size-guide#size-comparison-chart">outside coin diameters</a> with the opening in the intended holder before choosing the larger size.</p>

        <h2 id="wording-on-the-rim">Which Words Can Move to the Rim With the Department’s Approval?</h2>
        <p>For an awards banquet, a distributor may receive a shoulder patch from the department and an event title from the organizer. If the department requires its complete mark, keep its name where it appears on the patch. Moving those words to the rim changes the emblem even if the spelling stays the same.</p>
        <p>The <a href="https://www.lapdpolicecom.lacity.org/032222/BPC_22-063.pdf#page=19">Los Angeles Police Department’s 2022 approval notice</a> records where the words go on its Officer Representation Section coin. The department name sits at the top of the front face and its motto at the bottom.</p>
        <div class="blog-table-wrap">
          <table class="blog-table patch-wording-table" aria-label="Proposed coin wording and department approval questions">
            <thead><tr><th scope="col">Wording</th><th scope="col">Placement to propose</th><th scope="col">Ask the department</th></tr></thead>
            <tbody>
              <tr>
                <th scope="row">Official department name</th>
                <td><span class="patch-mobile-label" aria-hidden="true">Placement to propose</span>Keep it in its original position when the full patch is required.</td>
                <td><span class="patch-mobile-label" aria-hidden="true">Ask the department</span>Must the full name stay inside the shield exactly as shown?</td>
              </tr>
              <tr>
                <th scope="row">Department motto</th>
                <td><span class="patch-mobile-label" aria-hidden="true">Placement to propose</span>Move it to the band around the shield with department approval.</td>
                <td><span class="patch-mobile-label" aria-hidden="true">Ask the department</span>May we place the full motto on the outer band of the coin face?</td>
              </tr>
              <tr>
                <th scope="row">Event name and year</th>
                <td><span class="patch-mobile-label" aria-hidden="true">Placement to propose</span>Put the inscription added for this presentation on the reverse.</td>
                <td><span class="patch-mobile-label" aria-hidden="true">Ask the department</span>Which event title and year should appear together?</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Draw an arrow to the proposed motto. “Around the edge” could mean the flat band on the face or the narrow side of the coin. If the motto is too long, offer the full phrase on the reverse or submit a specific abbreviation for approval.</p>
        <figure class="blog-article-image patch-lettering-example">
          <img src="/assets/images/air-line-pilots-association-coin-outer-band-lettering.webp" srcset="/assets/images/air-line-pilots-association-coin-outer-band-lettering-480.webp 480w, /assets/images/air-line-pilots-association-coin-outer-band-lettering.webp 800w" sizes="(max-width: 624px) calc(100vw - 48px), 520px" data-use-original="true" width="800" height="800" loading="lazy" decoding="async" title="Air Line Pilots Association Coin Rim Lettering" alt="Two Air Line Pilots Association coin faces, one showing a winged globe with a name above it and PRESIDENT below on the rim.">
          <figcaption>On this Air Line Pilots Association coin, the name and the title “PRESIDENT” follow the outer band. The winged emblem has the center to itself.</figcaption>
        </figure>

        <h2 id="reverse-design">What Should the Reverse Add to the Patch Design?</h2>
        <p>On the River Glen coin, “SERVICE” could thank a volunteer for any number of projects. For a coin going to community partners, <em>Community Partnership / 2027</em> identifies the program and the year. If the department wants to honor one neighborhood association, add its approved name beneath the inscription. The patch on the front already identifies who presented the coin.</p>
        <p>A department that reserves the front for its badge can put the patch on the reverse. The <a href="https://www.danville-va.gov/Archive/ViewFile/Item/4747#page=10">Danville Sheriff’s Office 2021 annual report</a> shows a sheriff’s star on the front of its standard round coin. On the back, the motto “Working Together to Make a Difference” curves above the office patch. The place name “Danville, Virginia” runs below it.</p>
        <p>The <a href="/products/custom-challenge-coins/vancouver-police-service-challenge-coin">Vancouver Police Service challenge coin</a> pairs the department crest on one face with “FOR SERVICE” on the other. The inscription gives a reason for recognition and leaves the presentation date open. Before adding a year to a standing award, ask the person who presents it whether a coin left in stock in December could still be handed out in January.</p>

        <h2 id="faq">FAQ</h2>
        ${policeShoulderPatchCoins.faq.map(({ question, answer }) => `<h3>${question}</h3><p>${answer}</p>`).join("\n")}
        <p class="patch-inquiry"><a href="/contact">Send us your shoulder patch artwork or a clear photo</a>, along with your target coin diameter. Mark the lettering that must stay in place and tell us what the reverse should show.</p>
      </div>
    </div>
  </div>
</article>`;
