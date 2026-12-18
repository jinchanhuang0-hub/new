import CampaignPage from '../lp/custom-metal-gifts/CampaignPage';
import { productItems } from '../product-item/content';
import { renderCoinGuide } from './coinGuide';
import CoinPageEffects from './CoinPageEffects';
import '../styles/components/finish-gallery.css';
import './coin-guide.css';

const path = '/custom-challenge-coins';
const title = 'Custom Challenge Coins for Brands & Events';
const description = 'Create double-sided challenge coins with your logo, artwork and chosen finish. For brands, teams, distributors and event organisers.';
const desktopImage = '/assets/images/campaign-challenge-coins-desktop.webp';
const imageDirectory = '/assets/images/coin-campaign';
const heroAlt = 'Eight challenge coin faces displayed in a factory setting';

export const metadata = {
  title: `${title} | Unique Pin`,
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: path },
  openGraph: {
    type: 'website',
    siteName: 'Unique Pin',
    locale: 'en_US',
    url: path,
    title,
    description,
    images: [{ url: desktopImage, width: 1920, height: 640, alt: heroAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: desktopImage, alt: heroAlt }],
  },
};

const featuredCoins = [
  {
    slug: 'marine-corps-forces-north-challenge-coin',
    title: 'Custom Military Challenge Coins',
    description: 'Put your unit insignia on the front and your motto, deployment date or mission artwork on the back.',
  },
  {
    slug: 'cocoa-fire-department-challenge-coin',
    title: 'Custom Fire & EMS Coins',
    description: 'Pair your department emblem on the front with your station number or crew name on the back.',
  },
  {
    slug: 'law-enforcement-coins',
    alt: 'Assorted challenge coins with an eagle emblem, a SEAL Team coin and an Air Force coin in a blue presentation case',
    title: 'Custom Law Enforcement Coins',
    description: 'Feature your department badge on the front and your unit insignia or a dedication on the back.',
  },
  {
    slug: 'jennifer-jo-cobb-racing-challenge-coin',
    title: 'Custom Sports Challenge Coins',
    description: 'Show your team or race logo on the front and add the event name, date or race number on the back.',
  },
  {
    slug: '40-years-port-authority-challenge-coin',
    title: 'Custom Corporate Challenge Coins',
    description: 'Feature your company logo on the front and mark a service anniversary or team achievement on the back.',
  },
];

const campaign = {
  title,
  description,
  heroAlt,
  heroContrast: true,
  brandsAfterVideo: true,
  mobileSlides: true,
  hideMobileMap: true,
  showCustomerPhotos: false,
  videoPoster: `${imageDirectory}/video-poster.webp`,
  mobileVideo: '/assets/videos/coin-factory-360p.mp4',
  moqBenefit: 'Low MOQ',
  desktopImage,
  mobileImage: `${imageDirectory}/hero-mobile.webp`,
  mobileHeroAvif: `${imageDirectory}/hero-mobile.avif`,
  mobileCertificateImages: {
    'ISO 9001': `${imageDirectory}/cert-iso9001-540.webp`,
    'ISO 14001': `${imageDirectory}/cert-iso14001-540.webp`,
    CE: `${imageDirectory}/cert-ce-540.webp`,
    RoHS: `${imageDirectory}/cert-rohs-540.webp`,
    FSC: `${imageDirectory}/cert-fsc-540.webp`,
    SMETA: `${imageDirectory}/cert-smeta-540.webp`,
  },
  productHeading: 'Custom Double-Sided Challenge Coins',
  productSubtitle: 'Customise both sides with your logo, artwork and wording. Explore design ideas for your unit, team or company.',
  productColumns: 5,
  productInquiry: {
    heading: 'How many double-sided challenge coins do you need, and when do you need them?',
    description: 'Share your estimated quantity, delivery postcode and required delivery date. If you have artwork for either side of your coin, attach it to your inquiry.',
    button: 'Get a Custom Coin Quote',
  },
  defaultProduct: 'Challenge Coins',
  products: featuredCoins.map(({ slug, ...card }) => {
    const base = `${imageDirectory}/${slug}`;
    return {
      ...card,
      image: `${base}-768.webp`,
      srcSet: `${base}-384.webp 384w, ${base}-768.webp 768w`,
      alt: card.alt ?? `Front and reverse of the ${productItems[slug].alt}`,
    };
  }),
};

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={campaign.mobileHeroAvif} type="image/avif" media="(max-width: 600px)" fetchPriority="high" />
      <CampaignPage campaign={campaign}>
        <div dangerouslySetInnerHTML={{ __html: renderCoinGuide() }} />
        <CoinPageEffects />
      </CampaignPage>
    </>
  );
}
