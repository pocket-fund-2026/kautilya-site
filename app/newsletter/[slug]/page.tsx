import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { NEWSLETTER_SLUGS, NEWSLETTER_META, type NewsletterSlug } from '@/lib/newsletters';
import NewsletterAurumHousing from '@/components/newsletters/NewsletterAurumHousing';
import NewsletterPharmaValuation from '@/components/newsletters/NewsletterPharmaValuation';
import NewsletterLockheedUltraMaritime from '@/components/newsletters/NewsletterLockheedUltraMaritime';
import NewsletterJSWAkzoNobel from '@/components/newsletters/NewsletterJSWAkzoNobel';
import NewsletterCoforgeEncora from '@/components/newsletters/NewsletterCoforgeEncora';
import NewsletterChrysCapitalNovartis from '@/components/newsletters/NewsletterChrysCapitalNovartis';
import NewsletterSunPharmaOrganon from '@/components/newsletters/NewsletterSunPharmaOrganon';
import NewsletterCVCKKRHealthcareGlobal from '@/components/newsletters/NewsletterCVCKKRHealthcareGlobal';
import NewsletterCVCAavasFinanciers from '@/components/newsletters/NewsletterCVCAavasFinanciers';
import NewsletterEverstoneWingifyBootstrappedBuyout400500mPlatform from '@/components/newsletters/NewsletterEverstoneWingifyBootstrappedBuyout400500mPlatform';
import NewsletterBrookfieldAmericanTowerIndiaAltiusAcquisitionExplained from '@/components/newsletters/NewsletterBrookfieldAmericanTowerIndiaAltiusAcquisitionExplained';
import NewsletterBainCapitalManappuramFinanceAcquisitionExplained from '@/components/newsletters/NewsletterBainCapitalManappuramFinanceAcquisitionExplained';
import NewsletterOngcNtpcAyana19500CroreDealMostlyDebt from '@/components/newsletters/NewsletterOngcNtpcAyana19500CroreDealMostlyDebt';
import NewsletterTheMergerWithNoBuyerHowASponsorCombinesTwoCompanies from '@/components/newsletters/NewsletterTheMergerWithNoBuyerHowASponsorCombinesTwoCompanies';
import NewsletterScarcityPremiumWhyOneKolkataMallWasWorth3250Crore from '@/components/newsletters/NewsletterScarcityPremiumWhyOneKolkataMallWasWorth3250Crore';
import NewsletterJswEnergyKskMahanadiAcquisitionCreditorsKept26Percent from '@/components/newsletters/NewsletterJswEnergyKskMahanadiAcquisitionCreditorsKept26Percent';
import NewsletterDisciplinedIntoASaleWhyA1GrowthYearMadePeoplestrongBuyable from '@/components/newsletters/NewsletterDisciplinedIntoASaleWhyA1GrowthYearMadePeoplestrongBuyable';
import NewsletterWhereTheMoneyActuallyGoesWhy2100CroreIsMostlyNotAPayout from '@/components/newsletters/NewsletterWhereTheMoneyActuallyGoesWhy2100CroreIsMostlyNotAPayout';
import NewsletterTheTinyDealTheMarketDislikedWhyItcsStockFell155Crore from '@/components/newsletters/NewsletterTheTinyDealTheMarketDislikedWhyItcsStockFell155Crore';
import NewsletterJindalPowerJhajjarPowerAcquisitionTeardown from '@/components/newsletters/NewsletterJindalPowerJhajjarPowerAcquisitionTeardown';
import NewsletterThe8CroreFootholdWhyAWorthlessCompanyWasWorthRescuing from '@/components/newsletters/NewsletterThe8CroreFootholdWhyAWorthlessCompanyWasWorthRescuing';

const BASE = 'https://www.kautilya-pe.com';

const NEWSLETTER_COMPONENTS: Record<NewsletterSlug, React.ComponentType> = {
  'aurum-housing-com-acquisition': NewsletterAurumHousing,
  'torrent-jb-chemicals-pharma-valuation': NewsletterPharmaValuation,
  'lockheed-ultra-maritime-acquisition-teardown': NewsletterLockheedUltraMaritime,
  'jsw-paints-akzo-nobel-dulux-acquisition-explained': NewsletterJSWAkzoNobel,
  'coforge-encora-acquisition-explained': NewsletterCoforgeEncora,
  'chryscapital-novartis-india-acquisition-explained': NewsletterChrysCapitalNovartis,
  'sun-pharma-organon-acquisition-explained': NewsletterSunPharmaOrganon,
  'cvc-kkr-healthcare-global-acquisition-explained': NewsletterCVCKKRHealthcareGlobal,
  'cvc-aavas-financiers-acquisition-explained': NewsletterCVCAavasFinanciers,
  'everstone-wingify-bootstrapped-buyout-400-500m-platform': NewsletterEverstoneWingifyBootstrappedBuyout400500mPlatform,
  'brookfield-american-tower-india-altius-acquisition-explained': NewsletterBrookfieldAmericanTowerIndiaAltiusAcquisitionExplained,
  'bain-capital-manappuram-finance-acquisition-explained': NewsletterBainCapitalManappuramFinanceAcquisitionExplained,
  'ongc-ntpc-ayana-19500-crore-deal-mostly-debt': NewsletterOngcNtpcAyana19500CroreDealMostlyDebt,
  'the-merger-with-no-buyer-how-a-sponsor-combines-two-companies': NewsletterTheMergerWithNoBuyerHowASponsorCombinesTwoCompanies,
  'scarcity-premium-why-one-kolkata-mall-was-worth-3250-crore': NewsletterScarcityPremiumWhyOneKolkataMallWasWorth3250Crore,
  'jsw-energy-ksk-mahanadi-acquisition-creditors-kept-26-percent': NewsletterJswEnergyKskMahanadiAcquisitionCreditorsKept26Percent,
  'disciplined-into-a-sale-why-a-1-growth-year-made-peoplestrong-buyable': NewsletterDisciplinedIntoASaleWhyA1GrowthYearMadePeoplestrongBuyable,
  'where-the-money-actually-goes-why-2100-crore-is-mostly-not-a-payout': NewsletterWhereTheMoneyActuallyGoesWhy2100CroreIsMostlyNotAPayout,
  'the-tiny-deal-the-market-disliked-why-itcs-stock-fell-155-crore': NewsletterTheTinyDealTheMarketDislikedWhyItcsStockFell155Crore,
  'jindal-power-jhajjar-power-acquisition-teardown': NewsletterJindalPowerJhajjarPowerAcquisitionTeardown,
  'the-8-crore-foothold-why-a-worthless-company-was-worth-rescuing': NewsletterThe8CroreFootholdWhyAWorthlessCompanyWasWorthRescuing,
};

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return NEWSLETTER_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = NEWSLETTER_META[slug as NewsletterSlug];
  if (!meta) return {};

  const fullTitle = meta.subtitle ? `${meta.title}: ${meta.subtitle}` : meta.title;
  const pageTitle = `${meta.title} | Kautilya`;
  const kw = meta.keywords ?? [];

  return {
    title: { absolute: pageTitle },
    description: meta.description,
    category: 'Finance & M&A Advisory',
    authors: [{ name: meta.author, url: `${BASE}/team` }],
    creator: meta.author,
    publisher: 'Kautilya',
    keywords: kw,
    alternates: {
      canonical: `${BASE}/newsletter/${slug}`,
      languages: { en: `${BASE}/newsletter/${slug}`, 'x-default': `${BASE}/newsletter/${slug}` },
    },
    openGraph: {
      type: 'article',
      locale: 'en_US',
      url: `${BASE}/newsletter/${slug}`,
      title: `${fullTitle} | Kautilya`,
      description: meta.description,
      siteName: 'Kautilya',
      publishedTime: meta.datePublished,
      modifiedTime: meta.datePublished,
      authors: [meta.author],
      section: meta.category,
      tags: kw.slice(0, 6),
      images: [
        meta.image
          ? { url: meta.image.startsWith('/') ? `${BASE}${meta.image}` : meta.image, width: 1200, height: 630, alt: meta.title }
          : { url: `${BASE}/opengraph-image`, width: 1200, height: 630, alt: meta.title },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${fullTitle} | Kautilya`,
      description: meta.description,
      images: [meta.image ? (meta.image.startsWith('/') ? `${BASE}${meta.image}` : meta.image) : `${BASE}/opengraph-image`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    other: {
      'DC.title': fullTitle,
      'DC.creator': meta.author,
      'DC.subject': kw.slice(0, 8).join(', '),
      'DC.description': meta.description,
      'DC.publisher': 'Kautilya',
      'DC.contributor': 'Kautilya Team',
      'DC.date': meta.datePublished,
      'DC.type': 'Text',
      'DC.format': 'text/html',
      'DC.language': 'en',
      'DC.rights': '© 2026 Kautilya. All rights reserved.',
      'DC.coverage': 'India',
      'article:published_time': meta.datePublished,
      'article:modified_time': meta.datePublished,
      'article:author': meta.author,
      'article:section': meta.category,
      'article:tag': kw.slice(0, 8).join(','),
      pagename: `Kautilya India Deal Sheet — ${meta.title}`,
      subject: meta.description,
      topic: `${meta.category}, M&A advisory India, deal structure analysis`,
      classification: 'Finance / M&A Advisory / Market Intelligence',
      abstract: meta.description,
      summary: `${meta.title}. ${meta.subtitle ?? ''}. Published ${meta.datePublished} by ${meta.author} at Kautilya.`,
      language: 'English',
      distribution: 'Global',
      'og:locale': 'en_US',
      'og:locale:alternate': 'en_GB',
      'og:see_also': `${BASE}/newsletter`,
    },
  };
}

function NewsletterJsonLd({ slug, meta }: { slug: string; meta: (typeof NEWSLETTER_META)[NewsletterSlug] }) {
  const fullTitle = meta.subtitle ? `${meta.title}: ${meta.subtitle}` : meta.title;

  const org = {
    '@type': 'Organization',
    name: 'Kautilya',
    url: BASE,
    logo: { '@type': 'ImageObject', url: `${BASE}/icon.png`, width: 400, height: 400 },
    sameAs: ['https://www.linkedin.com/company/kautilya-pe'],
  };

  const author = {
    '@type': 'Person',
    name: meta.author,
    url: `${BASE}/team`,
    worksFor: org,
  };

  const faqItems = meta.faqs ?? [];

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    '@id': `${BASE}/newsletter/${slug}`,
    headline: fullTitle,
    name: fullTitle,
    description: meta.description,
    datePublished: meta.datePublished,
    dateModified: meta.dateModified ?? meta.datePublished,
    articleSection: meta.category,
    keywords: (meta.keywords ?? []).join(', '),
    wordCount: meta.wordCount ?? 2200,
    inLanguage: 'en-US',
    timeRequired: `PT${parseInt(meta.readTime)}M`,
    isAccessibleForFree: true,
    author,
    publisher: org,
    image: {
      '@type': 'ImageObject',
      url: meta.image ? (meta.image.startsWith('/') ? `${BASE}${meta.image}` : meta.image) : `${BASE}/opengraph-image`,
      width: 1200,
      height: 630,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE}/newsletter/${slug}`,
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
          { '@type': 'ListItem', position: 2, name: 'Newsletter', item: `${BASE}/newsletter` },
          { '@type': 'ListItem', position: 3, name: meta.title, item: `${BASE}/newsletter/${slug}` },
        ],
      },
    },
    isPartOf: {
      '@type': 'Blog',
      name: 'The Kautilya India Deal Sheet',
      url: `${BASE}/newsletter`,
      publisher: org,
    },
    about: (meta.about ?? []).map((name) => ({ '@type': 'Thing', name })),
    mentions: (meta.mentions ?? []).map((m) => ({
      '@type': 'Organization',
      name: m.name,
      ...(m.sameAs ? { sameAs: m.sameAs } : {}),
    })),
    ...(faqItems.length
      ? {
          hasPart: {
            '@type': 'FAQPage',
            '@id': `${BASE}/newsletter/${slug}#faq`,
            mainEntity: faqLd.mainEntity,
          },
        }
      : {}),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '.story-body > p:first-child'],
    },
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Newsletter', item: `${BASE}/newsletter` },
      { '@type': 'ListItem', position: 3, name: meta.title, item: `${BASE}/newsletter/${slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      {faqItems.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    </>
  );
}

export default async function NewsletterIssuePage({ params }: Props) {
  const { slug } = await params;
  if (!NEWSLETTER_SLUGS.includes(slug as NewsletterSlug)) notFound();

  const meta = NEWSLETTER_META[slug as NewsletterSlug];
  const NewsletterComponent = NEWSLETTER_COMPONENTS[slug as NewsletterSlug];

  return (
    <>
      <NewsletterJsonLd slug={slug} meta={meta} />
      <NewsletterComponent />
    </>
  );
}
