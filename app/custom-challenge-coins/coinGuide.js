import { renderFinishGallery } from '../components/finishGalleryHtml';
import { platingFinishes } from '../products/platingFinishes';
import { coinEdges } from '../products/coinEdges';
import { coinPackaging } from '../products/coinPackaging';

// Both custom panels only interpolate static catalog copy and product asset names.
const reliefs = [
  ['2D Relief', '2d-challenge-coin-stepped-relief', 'Raised gold lettering around a flat enamel logo', 'Use raised metal lines and recessed color for crisp logos, names and dates.'],
  ['3D Relief', '3d-challenge-coin-sculpted-relief', 'Antique gold coin with a sculpted group of figures', 'Use sculpted surfaces to show the curves of a face, a mascot or a building.'],
  ['2D + 3D Relief', 'hybrid-2d-3d-challenge-coin', 'A raised central figure surrounded by a flat ring of lettering', 'Combine a sculpted centerpiece with a flat outer ring to keep small lettering clear.'],
];

const diameters = [
  ['1.5', '38.1', 'A simple logo with a short name or date'],
  ['1.75', '44.45', 'A unit crest and motto on a pocket coin'],
  ['2', '50.8', 'Detailed artwork and lettering on both sides'],
  ['2.25', '57.15', 'A building, vehicle or portrait with fine details'],
  ['2.5', '63.5', 'A display coin with deep relief or a full scene'],
];

const imageDirectory = '/assets/images/coin-campaign';
function withThumbnail(item) {
  return { ...item, thumbnail: `${imageDirectory}/option-${item.id}.webp` };
}

function guidePicture(file, alt, height) {
  const mobile = `${imageDirectory}/${file}-640.webp`;
  return `<picture data-coin-preview="${mobile}"><source media="(max-width:767px)" srcset="${mobile}"><img loading="lazy" decoding="async" width="1600" height="${height}" src="/assets/images/${file}.webp" alt="${alt}"></picture>`;
}

const reliefSection = {
  id: 'coin-relief',
  title: '2D & 3D Relief',
  description: 'Choose the relief for each side. You can pair a raised portrait on the front with a flat logo and dates on the back.',
  renderContent: () => `<div class="coin-relief-examples">${reliefs.map(([title, file, alt, description]) =>
    `<figure>
      ${guidePicture(file, alt, 841)}
      <figcaption><strong>${title}</strong>${description}</figcaption>
    </figure>`).join('')}</div>`,
};

const sizeSection = {
  id: 'coin-sizes',
  title: 'Coin Sizes',
  description: 'Choose a diameter based on the more detailed side. Check the smallest lettering on a proof printed at actual size.',
  renderContent: () => `<div class="coin-size-guide">
    <figure>
      ${guidePicture('blog-challenge-coin-size-guide-hero', 'Five round coins with the same crest, increasing from 1.5 to 2.5 inches in diameter', 900)}
      <figcaption>Relative sizes for comparison. On-screen measurements vary by device.</figcaption>
    </figure>
    <table aria-label="Suggested challenge coin diameters by design">
      <thead><tr><th scope="col">Diameter</th><th scope="col">Suggested use</th></tr></thead>
      <tbody>${diameters.map(([inches, mm, use]) =>
        `<tr><th scope="row">${inches}″ <span>${mm} mm</span></th><td>${use}</td></tr>`).join('')}</tbody>
    </table>
  </div>`,
};

export function renderCoinGuide() {
  return renderFinishGallery({
    ...platingFinishes,
    items: platingFinishes.items.map(withThumbnail),
    id: 'coin-fabrication-options',
    description: 'Compare finishes, edges, relief styles, sizes and packaging for your custom challenge coins.',
    subdescription: 'Choose a polished finish for shine or an antique finish to bring out recessed details.',
  }, [
    {
      ...coinEdges,
      items: coinEdges.items.map(withThumbnail),
      description: 'A standard edge leaves more room for lettering. A rope or cross-cut border frames the design.',
    },
    reliefSection,
    sizeSection,
    {
      ...coinPackaging,
      id: 'coin-packaging',
      description: 'Choose a poly bag for bulk handouts, a capsule to protect the finish or a velvet box for a presentation.',
      items: coinPackaging.items.map(item => ({ ...withThumbnail(item), alt: item.alt.replace(/custom lapel pins/g, 'custom coins') })),
    },
  ]);
}
