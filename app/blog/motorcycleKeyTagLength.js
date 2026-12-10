const slug = "motorcycle-key-tag-length";
const imageDirectory = `/assets/images/${slug}`;
const cover = {
  file: "woven-motorcycle-key-tag-riding-gloves.webp",
  title: "Retrieving a Woven Motorcycle Key Tag With Riding Gloves",
  alt: "A black riding glove grips a red woven motorcycle key tag at the opening of a jacket pocket.",
  description: "An illustrated riding-gear shop scene shows how a gloved hand grasps the fabric end of a motorcycle key tag with the key and split ring attached.",
};
const pocket = {
  file: "4-inch-vs-5-inch-motorcycle-key-tags-pocket.webp",
  title: "4-Inch and 5-Inch Motorcycle Key Tags in the Same Pocket",
  alt: "Side-by-side views of 4-inch and 5-inch woven key tags resting in the same riding jacket pocket.",
  description: "Two equal-width tags are attached in turn to the same set of keys. Each view shows where the fabric end rests when the jacket pocket is reopened.",
};
const dimensions = {
  file: "woven-key-tag-fabric-length-and-split-ring-measurement.webp",
  title: "How to Measure a Woven Key Tag With Its Split Ring",
  alt: "Arrows mark fabric length, finished width and overall length from the split ring to the far end of a woven key tag.",
  description: "The fabric length runs from one finished end to the other. A separate arrow starts at the outer edge of the split ring to show the overall assembled length.",
};

export const motorcycleKeyTagLength = {
  title: "4-Inch vs. 5-Inch Motorcycle Key Tags for Riding Gloves",
  headline: "How to Choose a 4-Inch or 5-Inch Woven Motorcycle Key Tag",
  description: "Can riders grab a 4-inch tag with gloves on? Compare 4- and 5-inch woven motorcycle key tags and specify fabric length and overall length for your club order.",
  author: "Sunny Huang",
  authorType: "Person",
  authorUrl: "https://uccrafts.com/about/sunny-huang",
  datePublished: "2026-12-10",
  image: `${imageDirectory}/${cover.file}`,
  imageAlt: cover.alt,
  hideFooterInquiry: true,
  faq: [
    {
      question: "What if club members wear different thicknesses of riding gloves?",
      answer: "Ask a member who wears lightweight gloves and one who wears thicker gloves to try both tags. If both prefer the same length, use it for the club order. If their choices differ, ask which jacket pocket each rider used before attributing the difference to glove thickness.",
    },
    {
      question: "Can we use our existing club key tag as a size reference?",
      answer: "Yes. Lay it flat beside a ruler with both fabric ends visible. If members like the current grip, ask the supplier to match that body length and width. Include the ring in a second measurement if you also want the replacement to match the overall length.",
    },
  ],
};

const article = motorcycleKeyTagLength;
const contents = `<nav aria-label="Guide sections">
  <a href="#quick-answer">Quick answer</a>
  <a href="#pocket-position">Where the key sits</a>
  <a href="#glove-comparison">4-inch vs. 5-inch tags</a>
  <a href="#order-dimensions">Dimensions for the order</a>
  <a href="#key-tag-faq">Club ordering FAQ</a>
</nav>`;

const figure = (image, id) => {
  const src = `${imageDirectory}/${image.file}`;
  const hero = image === cover;
  return `<figure class="blog-article-image${hero ? " blog-article-hero-image" : ""}">
    <img src="${src}" width="1600" height="900" alt="${image.alt}" title="${image.title}" aria-describedby="${id}" loading="${hero ? "eager" : "lazy"}" decoding="async">
    <figcaption>${image === pocket ? "Illustrative comparison. " : ""}<span id="${id}">${image.description}</span>${hero ? "" : ` <a href="${src}">View full-size image</a>`}</figcaption>
  </figure>`;
};

export const motorcycleKeyTagCardHtml = `<a class="blog-feature-card" href="/blog/${slug}" data-card-image-fit="full" data-blog-category="Custom Keychains" aria-label="Read ${article.headline}">
  <img src="${article.image}" width="1600" height="900" alt="${cover.alt}" title="${cover.title}">
  <div class="blog-feature-body">
    <div class="blog-feature-meta"><span>Custom Keychains</span></div>
    <h2>${article.headline}</h2>
    <p>A five-inch fabric body gives a rider more to grip than a five-inch tag measured with the ring. Check the fit in a riding jacket before you specify the length.</p>
    <span class="blog-feature-link">Read More</span>
  </div>
</a>`;

export const motorcycleKeyTagArticleHtml = `<article id="${slug}" class="section blog-article-section">
  <div class="blog-article-shell">
    <aside class="blog-article-toc" aria-label="Article contents"><strong>In This Guide</strong>${contents}</aside>
    <div class="container blog-article blog-article-with-toc">
      <header class="blog-article-header">
        <a class="blog-back-link" href="/blog">Back to Blog</a>
        <h1>${article.headline}</h1>
        ${figure(cover, "gloved-grip-caption")}
        <p>A club member asks for a longer key tag because the current one is hard to grab with riding gloves. Before adding an inch to the next order, find out where the fabric goes when the keys drop into the jacket pocket. A longer tag can bring the end within reach, but it can also fold underneath the keys.</p>
      </header>
      <details class="blog-mobile-toc"><summary>In This Guide</summary>${contents}</details>
      <div class="blog-article-main">
        <h2 id="quick-answer">Quick Answer</h2>
        <p>Choose the shortest <strong>fabric body</strong> riders can pinch with their usual gloves while still being able to zip the pocket closed. Four inches (about 102 mm) and five inches (127 mm) are useful lengths to compare. Both measurements here are for the finished fabric alone. Show the length with the split ring separately on the order drawing.</p>
        <h2 id="pocket-position">Where Does the Key Sit in a Riding Jacket?</h2>
        <p>In a shallow side pocket, a key may lie flat with the end of the tag close to the opening. Put the same key in a deeper chest pocket and the fabric may fold back over the ring. Pocket depth alone tells you little about how much of the tag a rider can reach.</p>
        <p>With gloves on, open the pocket and notice what your thumb and forefinger touch first. If you can pinch the fabric and lift the keys in one motion, there is little reason to add length. If you have to feel past the ring for the loose end, try the longer tag in that same pocket.</p>
        <h2 id="glove-comparison">How Do 4-Inch and 5-Inch Tags Compare With Gloves On?</h2>
        <p>Use two woven tags of the same width and similar stiffness. If finished samples aren’t available, two strips of the same fabric will give you a starting point. Attach each one in turn to the same set of keys. Let it settle naturally, zip the pocket, then reopen it wearing riding gloves. Leave the strip where it falls. Straightening it by hand can make either length easier to grab.</p>
        ${figure(pocket, "pocket-comparison-caption")}
        <div class="blog-table-wrap">
          <table class="blog-table" aria-label="Choosing between 4-inch and 5-inch woven tags">
            <thead><tr><th scope="col">What happens with the keys in the pocket?</th><th scope="col">Which length makes sense?</th></tr></thead>
            <tbody>
              <tr><td>Both tags are easy to grip. The 5-inch end needs tucking back before the zipper closes.</td><td>Choose the 4-inch body. The shorter tag gives the rider enough grip and is easier to put away.</td></tr>
              <tr><td>The 4-inch end settles below reach. The rider can pinch the 5-inch end, and the zipper clears it.</td><td>Choose the 5-inch body for that jacket and glove combination.</td></tr>
              <tr><td>Both strips fold beneath the keys.</td><td>Check where the ring settles and how the fabric folds before ordering a longer tag.</td></tr>
            </tbody>
          </table>
        </div>
        <p>For a shop order, try this with a jacket and pair of gloves your customers commonly buy. Two retail listings give you a sense of the sizes on the market. Grandstand offers a <a href="https://egrandstand.com/4-inch-custom-woven-keytag-ktwov4">4-inch custom woven key tag</a>, and Moto Loot lists its <a href="https://motoloot.com/collections/moto-key-tags/products/no-touchy-motorcycle-keychain">No Touchy motorcycle key tag at 5.11 × 1.18 inches</a>.</p>
        <h2 id="order-dimensions">What Length Should a Club or Shop Put on the Order?</h2>
        <p>If the 5-inch fabric body worked for your riders, put <strong>“5-inch finished fabric body”</strong> on the purchase order. A drawing marked “5 inches” from the outside of the ring to the far end of the tag would give you less fabric to grip.</p>
        <div class="blog-table-wrap">
          <table class="blog-table" aria-label="Dimensions for a motorcycle key tag purchase order">
            <thead><tr><th scope="col">Order field</th><th scope="col">Where to measure</th></tr></thead>
            <tbody>
              <tr><th scope="row">Finished fabric body length</th><td>Lay the woven tag flat. Measure from one finished fabric end to the other.</td></tr>
              <tr><th scope="row">Finished fabric body width</th><td>Measure across the tag from edge to edge, including the stitched borders.</td></tr>
              <tr><th scope="row">Overall length with split ring</th><td>Remove the key and extend the ring and tag in a straight line. Measure from the outermost edge of the ring to the far fabric end.</td></tr>
            </tbody>
          </table>
        </div>
        ${figure(dimensions, "tag-dimensions-caption")}
        <p>For example, a buyer who wants a five-inch body and a one-inch width can write:</p>
        <blockquote><p>Finished woven body: 5 × 1 in., excluding the split ring. Please show the overall length with the ring attached as a separate dimension on the drawing.</p></blockquote>
        <p>For a closer look at how the stitched border, eyelet and ring fit together, see <a href="/products/custom-metal-keychains/red-performance-woven-label-keychain-set">Unique Pin’s motorsport woven key tag</a>.</p>
        <h2 id="key-tag-faq">Motorcycle Key Tag Length FAQ</h2>
        ${article.faq.map(({ question, answer }) => `<h3>${question}</h3><p>${answer}</p>`).join("\n")}
        <p class="key-tag-inquiry">Ordering for a motorcycle club or riding gear shop? <a href="/contact?item=Red+Performance+Woven+Label+Keychain+Set&amp;product=Keychains">Send your logo, quantity and preferred fabric body length</a>. If you’re matching an existing club tag, a photo beside a ruler gives the supplier a reference for the quote.</p>
      </div>
    </div>
  </div>
</article>`;
