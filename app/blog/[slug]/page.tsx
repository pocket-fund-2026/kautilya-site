import { SEO_OVERRIDES } from '@/lib/seoOverrides';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { BLOG_SLUGS, BLOG_META, type BlogSlug } from '@/lib/blogs';
import BlogFamilyBusinessAcquisition from '@/components/blogs/BlogFamilyBusinessAcquisition';
import BlogWhatIsASearchFund from '@/components/blogs/BlogWhatIsASearchFund';
import BlogAnalystDiariesDirectMailOutreach from '@/components/blogs/BlogAnalystDiariesDirectMailOutreach';
import BlogHowToFindAcquisitionCapital from '@/components/blogs/BlogHowToFindAcquisitionCapital';
import BlogWhatIsSellSideMAAdvisory from '@/components/blogs/BlogWhatIsSellSideMAAdvisory';
import BlogWhatIsPocketDeals from '@/components/blogs/BlogWhatIsPocketDeals';
import BlogWhatIsAPrivatePlacementMemorandum from '@/components/blogs/BlogWhatIsAPrivatePlacementMemorandum';
import BlogBuySideMAAdvisoryWhatItIsAndHowItWorks from '@/components/blogs/BlogBuySideMAAdvisoryWhatItIsAndHowItWorks';
import BlogAnalystDiariesKautilyaSeoFromZero from '@/components/blogs/BlogAnalystDiariesKautilyaSeoFromZero';
import BlogEbitdaMultiplesInIndiaWhatBusinessesActuallySellFor from '@/components/blogs/BlogEbitdaMultiplesInIndiaWhatBusinessesActuallySellFor';
import BlogTimelineOfASearchFundFromRaiseToAcquisition from '@/components/blogs/BlogTimelineOfASearchFundFromRaiseToAcquisition';
import BlogHowToBuyABusinessWithNoMoneyDown from '@/components/blogs/BlogHowToBuyABusinessWithNoMoneyDown';
import BlogSearchFundVsSelfFundedSearchVsIndependentSponsor from '@/components/blogs/BlogSearchFundVsSelfFundedSearchVsIndependentSponsor';
import BlogDoYouNeedAnMbaForASearchFundA20DealBuyerVsTheData from '@/components/blogs/BlogDoYouNeedAnMbaForASearchFundA20DealBuyerVsTheData';
import BlogShouldYouStartASearchFund from '@/components/blogs/BlogShouldYouStartASearchFund';
import BlogIsA500kSdeBusinessTooSmallToBuy from '@/components/blogs/BlogIsA500kSdeBusinessTooSmallToBuy';
import BlogSearchFundBudget2026 from '@/components/blogs/BlogSearchFundBudget2026';
import BlogWhatIsMicroPrivateEquity from '@/components/blogs/BlogWhatIsMicroPrivateEquity';
import BlogHowToFindABusinessToBuyWhenItIsntForSale from '@/components/blogs/BlogHowToFindABusinessToBuyWhenItIsntForSale';

const BASE = 'https://www.kautilya-pe.com';

const BLOG_COMPONENTS: Record<BlogSlug, React.ComponentType> = {
  'buying-family-owned-business-india': BlogFamilyBusinessAcquisition,
  'what-is-a-search-fund': BlogWhatIsASearchFund,
  'analyst-diaries-direct-mail-deal-origination': BlogAnalystDiariesDirectMailOutreach,
  'how-to-find-acquisition-capital': BlogHowToFindAcquisitionCapital,
  'what-is-sell-side-ma-advisory': BlogWhatIsSellSideMAAdvisory,
  'what-is-pocket-deals': BlogWhatIsPocketDeals,
  'what-is-a-private-placement-memorandum': BlogWhatIsAPrivatePlacementMemorandum,
  'buy-side-m-a-advisory-what-it-is-and-how-it-works': BlogBuySideMAAdvisoryWhatItIsAndHowItWorks,
  'analyst-diaries-kautilya-seo-from-zero': BlogAnalystDiariesKautilyaSeoFromZero,
  'ebitda-multiples-in-india-what-businesses-actually-sell-for': BlogEbitdaMultiplesInIndiaWhatBusinessesActuallySellFor,
  'timeline-of-a-search-fund-from-raise-to-acquisition': BlogTimelineOfASearchFundFromRaiseToAcquisition,
  'how-to-buy-a-business-with-no-money-down': BlogHowToBuyABusinessWithNoMoneyDown,
  'search-fund-vs-self-funded-search-vs-independent-sponsor': BlogSearchFundVsSelfFundedSearchVsIndependentSponsor,
  'do-you-need-an-mba-for-a-search-fund-a-20-deal-buyer-vs-the-data': BlogDoYouNeedAnMbaForASearchFundA20DealBuyerVsTheData,
  'should-you-start-a-search-fund': BlogShouldYouStartASearchFund,
  'is-a-500k-sde-business-too-small-to-buy': BlogIsA500kSdeBusinessTooSmallToBuy,
  'search-fund-budget-2026': BlogSearchFundBudget2026,
  'what-is-micro-private-equity-how-bootstrapped-buyouts-work': BlogWhatIsMicroPrivateEquity,
  'how-to-find-a-business-to-buy-when-it-isnt-for-sale': BlogHowToFindABusinessToBuyWhenItIsntForSale,
};

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BLOG_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = BLOG_META[slug as BlogSlug];
  if (!meta) return {};

  const fullTitle = meta.subtitle
    ? `${meta.title}: ${meta.subtitle}`
    : meta.title;

  const seo = SEO_OVERRIDES[`blog/${slug}`];
  const pageTitle = seo?.title ?? meta.seoTitle ?? `${meta.title} | Kautilya`;
  const kw = meta.keywords ?? [];

  return {
    title: { absolute: pageTitle },
    description: seo?.description ?? meta.description,
    category: 'Finance & M&A Advisory',
    authors: [{ name: meta.author, url: `${BASE}/team` }],
    creator: meta.author,
    publisher: 'Kautilya',
    keywords: kw,
    alternates: {
      canonical: `${BASE}/blog/${slug}`,
      languages: {
        en: `${BASE}/blog/${slug}`,
        'x-default': `${BASE}/blog/${slug}`,
      },
    },
    openGraph: {
      type: 'article',
      locale: 'en_US',
      url: `${BASE}/blog/${slug}`,
      title: `${fullTitle} | Kautilya`,
      description: meta.description,
      siteName: 'Kautilya',
      publishedTime: meta.datePublished,
      modifiedTime: meta.dateModified ?? meta.datePublished,
      authors: [meta.author],
      section: meta.category,
      tags: kw.slice(0, 6),
      images: [
        meta.image
          ? { url: `${BASE}${meta.image}`, width: 1200, height: 630, alt: meta.title }
          : { url: `${BASE}/opengraph-image`, width: 1200, height: 630, alt: meta.title },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${fullTitle} | Kautilya`,
      description: meta.description,
      images: [meta.image ? `${BASE}${meta.image}` : `${BASE}/opengraph-image`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    other: {
      // Dublin Core — full set matching root layout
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
      // Article-specific Open Graph / meta
      'article:published_time': meta.datePublished,
      'article:modified_time': meta.dateModified ?? meta.datePublished,
      'article:author': meta.author,
      'article:section': meta.category,
      'article:tag': kw.slice(0, 8).join(','),
      // Standard hidden meta
      pagename: `Kautilya Blog — ${meta.title}`,
      subject: meta.description,
      topic: `${meta.category}, M&A advisory India, pharma business valuation India`,
      classification: 'Finance / M&A Advisory / Market Intelligence',
      abstract: meta.description,
      summary: `${meta.title}. ${meta.subtitle ?? ''}. Published ${meta.datePublished} by ${meta.author} at Kautilya.`,
      language: 'English',
      distribution: 'Global',
      // OG extras
      'og:locale': 'en_US',
      'og:locale:alternate': 'en_GB',
      'og:see_also': `${BASE}/blog`,
    },
  };
}

function BlogJsonLd({ slug, meta }: { slug: string; meta: (typeof BLOG_META)[BlogSlug] }) {
  const fullTitle = meta.subtitle
    ? `${meta.title}: ${meta.subtitle}`
    : meta.title;

  const org = {
    '@type': 'Organization',
    name: 'Kautilya',
    url: BASE,
    logo: { '@type': 'ImageObject', url: `${BASE}/icon.png`, width: 400, height: 400 },
    sameAs: [
      'https://www.linkedin.com/company/kautilya-pe',
    ],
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
    '@type': 'BlogPosting',
    '@id': `${BASE}/blog/${slug}`,
    headline: fullTitle,
    name: fullTitle,
    description: meta.description,
    datePublished: meta.datePublished,
    dateModified: meta.dateModified ?? meta.datePublished,
    articleSection: meta.category,
    keywords: (meta.keywords ?? []).join(', '),
    wordCount: meta.wordCount ?? 2600,
    inLanguage: 'en-US',
    timeRequired: `PT${parseInt(meta.readTime)}M`,
    isAccessibleForFree: true,
    author,
    publisher: org,
    image: {
      '@type': 'ImageObject',
      url: meta.image ? `${BASE}${meta.image}` : `${BASE}/opengraph-image`,
      width: 1200,
      height: 630,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE}/blog/${slug}`,
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` },
          { '@type': 'ListItem', position: 3, name: meta.title, item: `${BASE}/blog/${slug}` },
        ],
      },
    },
    isPartOf: {
      '@type': 'Blog',
      name: 'The Kautilya Blog',
      url: `${BASE}/blog`,
      publisher: org,
    },
    about: (meta.about ?? []).map((name) => ({ '@type': 'Thing', name })),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '.story-body > p:first-of-type'],
    },
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` },
      { '@type': 'ListItem', position: 3, name: meta.title, item: `${BASE}/blog/${slug}` },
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

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  if (!BLOG_SLUGS.includes(slug as BlogSlug)) notFound();

  const meta = BLOG_META[slug as BlogSlug];
  const BlogComponent = BLOG_COMPONENTS[slug as BlogSlug];

  return (
    <>
      <BlogJsonLd slug={slug} meta={meta} />
      <BlogComponent />
    </>
  );
}
