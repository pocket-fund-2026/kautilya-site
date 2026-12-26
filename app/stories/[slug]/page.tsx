import { SEO_OVERRIDES } from '@/lib/seoOverrides';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { STORY_SLUGS, STORY_META, STORY_FAQ, STORY_HOWTO, type StorySlug } from '@/lib/stories';
import StoryContent from './StoryContent';

const BASE_URL = 'https://www.kautilya-pe.com';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return STORY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = STORY_META[slug as StorySlug];
  if (!meta) return {};
  const seo = SEO_OVERRIDES[`stories/${slug}`];
  return {
    title: seo?.title ? { absolute: seo.title } : meta.title,
    description: seo?.description ?? meta.description,
    authors: [{ name: meta.author, url: `${BASE_URL}/team` }],
    creator: meta.author,
    keywords: [
      'acquisition case study', 'buy a business India', 'M&A deal India',
      'off-market acquisition', 'micro private equity', 'search fund India',
      'business acquisition story', 'due diligence India', meta.title,
    ],
    alternates: { canonical: `${BASE_URL}/stories/${slug}`, languages: { 'en': `${BASE_URL}/stories/${slug}`, 'x-default': `${BASE_URL}/stories/${slug}` } },
    openGraph: {
      title: `${meta.title} | Kautilya`,
      url: `${BASE_URL}/stories/${slug}`,
      description: meta.description,
      type: 'article',
      siteName: 'Kautilya',
      ...(meta.datePublished ? { publishedTime: meta.datePublished, modifiedTime: meta.datePublished } : {}),
      authors: [meta.author],
      ...(meta.image ? { images: [{ url: meta.image, width: 1200, height: 630, alt: meta.title }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${meta.title} | Kautilya`,
      description: meta.description,
      ...(meta.image ? { images: [meta.image] } : {}),
    },
    other: {
      'DC.title': meta.title,
      'DC.creator': meta.author,
      'DC.subject': 'Acquisition entrepreneurship, M&A case study, buy-side advisory India, micro private equity',
      'DC.type': 'Text',
      'DC.publisher': 'Kautilya',
      'DC.language': 'en',
      ...(meta.datePublished ? { 'DC.date': meta.datePublished, 'article:published_time': meta.datePublished } : {}),
      'article:author': meta.author,
      'article:section': 'Acquisitions',
      'article:tag': 'M&A, buy-side advisory, acquisition, India, micro private equity, deal sourcing',
      pagename: `Kautilya Stories — ${meta.title}`,
      abstract: meta.description,
      summary: meta.description,
    },
  };
}

function StoryJsonLd({ slug, meta }: { slug: string; meta: typeof STORY_META[StorySlug] }) {
  const articleLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: meta.title,
    alternativeHeadline: meta.description,
    description: meta.description,
    articleSection: 'Acquisitions & Market Intelligence',
    keywords: 'acquisition, buy-side advisory, off-market deals, micro private equity, India M&A, deal sourcing, forensic due diligence',
    inLanguage: 'en-US',
    copyrightYear: '2024',
    copyrightHolder: { '@type': 'Organization', name: 'Kautilya', url: BASE_URL },
    author: {
      '@type': 'Person',
      name: meta.author,
      url: `${BASE_URL}/team`,
      nationality: 'Indian',
      knowsAbout: ['Micro private equity', 'Acquisition entrepreneurship', 'M&A advisory India', 'Off-market deal sourcing'],
      worksFor: { '@type': 'Organization', name: 'Kautilya', url: BASE_URL },
    },
    publisher: {
      '@type': 'Organization',
      name: 'Kautilya',
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/icon.png`,
        width: 512,
        height: 512,
      },
    },
    about: [
      { '@type': 'Thing', name: 'Acquisition entrepreneurship' },
      { '@type': 'Thing', name: 'Buy-side M&A advisory India' },
      { '@type': 'Thing', name: 'Off-market deal sourcing' },
      { '@type': 'Thing', name: 'Micro private equity' },
    ],
    audience: {
      '@type': 'Audience',
      audienceType: 'Private equity funds, search funds, family offices and holding companies',
    },
    teaches: 'How to source, evaluate, and close off-market business acquisitions in India and globally.',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/stories/${slug}`,
    },
    isPartOf: {
      '@type': 'Blog',
      name: 'Kautilya Stories',
      url: `${BASE_URL}/stories`,
    },
    isAccessibleForFree: true,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '.story-byline'],
    },
  };

  if (meta.datePublished) {
    articleLd.datePublished = meta.datePublished;
    articleLd.dateModified = meta.datePublished;
  }
  const imageUrl = meta.image ? `${BASE_URL}${meta.image}` : `${BASE_URL}/opengraph-image`;
  articleLd.image = { '@type': 'ImageObject', url: imageUrl, width: 1200, height: 630 };
  articleLd.thumbnailUrl = imageUrl;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Stories', item: `${BASE_URL}/stories` },
      { '@type': 'ListItem', position: 3, name: meta.title, item: `${BASE_URL}/stories/${slug}` },
    ],
  };

  const faqItems = STORY_FAQ[slug as StorySlug];
  const faqLd = faqItems && faqItems.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  } : null;

  const howTo = STORY_HOWTO[slug as StorySlug];
  const howToLd = howTo ? {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: howTo.name,
    step: howTo.steps.map((step) => ({
      '@type': 'HowToStep',
      name: step.name,
      text: step.text,
    })),
  } : null;

  const videoLd = slug === 'edition-zero' ? {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'Edition Zero: How This Is Bizness Began',
    description: meta.description,
    thumbnailUrl: ['https://img.youtube.com/vi/M7AGB7itYFk/maxresdefault.jpg'],
    uploadDate: `${meta.datePublished ?? '2023-05-01'}T00:00:00+05:30`,
    embedUrl: 'https://www.youtube.com/embed/M7AGB7itYFk',
    contentUrl: 'https://www.youtube.com/watch?v=M7AGB7itYFk',
    publisher: {
      '@type': 'Organization',
      name: 'Kautilya',
      url: BASE_URL,
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/icon.png` },
    },
  } : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
      {howToLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToLd) }}
        />
      )}
      {videoLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoLd) }}
        />
      )}
    </>
  );
}

function StoryByline({ meta }: { meta: typeof STORY_META[StorySlug] }) {
  const hasDate = !!meta.datePublished;
  const formatted = hasDate
    ? new Date(meta.datePublished!).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .story-byline { display:flex; align-items:center; gap:8px; padding:0 24px; margin-bottom:32px; font-family:var(--font-lora),"Lora",serif; font-size:13px; letter-spacing:0.04em; color:var(--text-muted,#999); }
        .story-byline-author { color:var(--gold,#c6e8f2); text-decoration:none; border-bottom:1px solid transparent; transition:border-color 0.2s; }
        .story-byline-author:hover { border-bottom-color:var(--gold,#c6e8f2); }
      `}} />
      <div className="story-byline">
        <a href="/team" className="story-byline-author">{meta.author}</a>
        {hasDate && (
          <>
            <span style={{ opacity: 0.88 }}>·</span>
            <time dateTime={meta.datePublished}>{formatted}</time>
          </>
        )}
      </div>
    </>
  );
}

function MoreStories({ slug }: { slug: StorySlug }) {
  const currentIndex = STORY_SLUGS.indexOf(slug);
  const related = STORY_SLUGS
    .filter((s) => s !== slug)
    .slice(currentIndex + 1)
    .concat(STORY_SLUGS.filter((s) => s !== slug))
    .slice(0, 3);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .more-stories { max-width: 760px; margin: 0 auto; padding: 48px 24px 80px; border-top: 1px solid var(--border, color-mix(in srgb, #0b485d 85%, #c6e8f2)); }
        .more-stories-title { font-family: var(--font-fraunces), 'Fraunces', serif; font-size: 24px; font-weight: 400; color: var(--gold, #c6e8f2); margin: 32px 0 20px; }
        .more-stories-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .more-stories-card { display: block; text-decoration: none; padding: 16px; border: 1px solid var(--border, color-mix(in srgb, #0b485d 85%, #c6e8f2)); border-radius: 8px; transition: border-color 0.2s; }
        .more-stories-card:hover { border-color: var(--gold, #c6e8f2); }
        .more-stories-card-title { font-family: var(--font-fraunces), 'Fraunces', serif; font-size: 17px; color: var(--text-primary, #f2f2f2); margin-bottom: 6px; }
        .more-stories-card-desc { font-size: 13px; line-height: 1.6; color: var(--text-secondary, #999); }
        @media (max-width: 768px) { .more-stories-grid { grid-template-columns: 1fr; } }
      `}} />
      <div className="more-stories">
        <div className="more-stories-title">More Stories</div>
        <div className="more-stories-grid">
          {related.map((s) => (
            <a key={s} href={`/stories/${s}`} className="more-stories-card">
              <div className="more-stories-card-title">{STORY_META[s].title}</div>
              <div className="more-stories-card-desc">{STORY_META[s].description}</div>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  if (!STORY_SLUGS.includes(slug as StorySlug)) {
    notFound();
  }
  const meta = STORY_META[slug as StorySlug];
  return (
    <>
      <StoryJsonLd slug={slug} meta={meta} />
      <StoryByline meta={meta} />
      <StoryContent slug={slug} />
      <MoreStories slug={slug as StorySlug} />
    </>
  );
}
