import type { Metadata } from 'next';
import Link from 'next/link';

const BASE_URL = 'https://www.kautilya-pe.com';
const PAGE_URL = `${BASE_URL}/team/dev-shah`;
const LINKEDIN_URL = 'https://www.linkedin.com/in/devlikesbizness';
const DESCRIPTION =
  'Dev Shah founded Kautilya and leads every mandate. He has bought 7 businesses and sold 2, starting with Sourcely in 2023.';

export const metadata: Metadata = {
  title: { absolute: 'Dev Shah | Founder | Kautilya' },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL, languages: { 'en': PAGE_URL, 'x-default': PAGE_URL } },
  openGraph: {
    type: 'profile',
    title: 'Dev Shah | Founder | Kautilya',
    url: PAGE_URL,
    description: DESCRIPTION,
    images: [{ url: '/images/Dev.webp', alt: 'Dev Shah, Founder, Kautilya' }],
  },
  other: {
    'DC.title': 'Dev Shah | Founder | Kautilya',
    'DC.creator': 'Dev Shah',
    pagename: 'Kautilya: Dev Shah',
    'og:see_also': `${BASE_URL}/team`,
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: PAGE_URL,
  mainEntity: {
    '@type': 'Person',
    name: 'Dev Shah',
    jobTitle: 'Founder',
    description: DESCRIPTION,
    url: PAGE_URL,
    image: `${BASE_URL}/images/Dev.webp`,
    worksFor: { '@type': 'Organization', name: 'Kautilya', url: BASE_URL },
    sameAs: [LINKEDIN_URL],
    knowsAbout: ['Buy-side M&A advisory', 'Acquisitions of small businesses', 'Search funds', 'Off-market deal sourcing', 'Due diligence'],
    alumniOf: { '@type': 'Organization', name: 'Sourcely' },
  },
};

const FAQS = [
  { q: 'Who is Dev Shah?', a: 'Dev Shah is the founder of Kautilya, a buy-side M&A advisory firm in Mumbai. He has bought 7 businesses and sold 2, starting with Sourcely in 2023, and leads every Kautilya mandate.' },
  { q: 'What is Kautilya?', a: 'Kautilya is a buy-side M&A advisory firm for private equity funds, search funds, family offices and holding companies. It builds proprietary target lists, runs off-market founder outreach and coordinates forensic due diligence across 8 workstreams.' },
  { q: 'What was Dev Shah\'s first acquisition?', a: 'Sourcely, an AI student tool he bought for $4,000 in 2023. It was the first of the 7 businesses he has bought.' },
  { q: 'How many deals has Kautilya closed?', a: 'Kautilya has closed 8 deals and contacted more than 10,000 founders off-market.' },
  { q: 'How can I work with Dev?', a: 'Start with a scoping call through the Kautilya engage page. Every mandate is led by Dev and run by a dedicated analyst.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Team', item: `${BASE_URL}/team` },
    { '@type': 'ListItem', position: 3, name: 'Dev Shah', item: PAGE_URL },
  ],
};

export default function DevShahPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <style>{`
        .dsp-wrap{max-width:1040px;margin:0 auto}
        .dsp-hero{display:grid;grid-template-columns:260px 1fr;gap:48px;align-items:center}
        .dsp-photo{width:260px;height:260px;border-radius:28px;object-fit:cover;border:1px solid rgba(56,41,33,.22);box-shadow:0 24px 60px -24px rgba(56,41,33,.35)}
        .dsp-role{font-size:11px;letter-spacing:3px;text-transform:uppercase;margin:6px 0 20px}
        .dsp-lede{font-size:18px;line-height:1.7;max-width:560px;margin:0}
        body .page-hero .dsp-actions a.dsp-btn{background:var(--brand-brown);color:#fff!important;text-decoration:none;padding:13px 28px;border-radius:999px;font-size:14px}
        .dsp-actions{display:flex;gap:24px;align-items:center;flex-wrap:wrap;margin-top:28px}
        .dsp-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:56px 0 8px}
        .dsp-stat{background:rgba(255,255,255,.45);padding:22px 20px;border:1px solid rgba(56,41,33,.22);border-radius:16px}
        .dsp-stat b{display:block;font-size:34px;line-height:1;font-weight:500;margin-bottom:8px}
        .dsp-stat span{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;opacity:.75}
        .dsp-sec{margin-top:64px}
        .dsp-sec h2{font-size:26px;margin:0 0 16px}
        .dsp-sec p{font-size:15px;line-height:1.85;max-width:720px}
        .dsp-sec p+p{margin-top:16px}
        .dsp-deals{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:24px}
        .dsp-deal{text-decoration:none!important;background:rgba(255,255,255,.45);padding:20px 22px;border:1px solid rgba(56,41,33,.22);border-radius:16px;transition:transform .2s,border-color .2s}
        .dsp-deal:hover{transform:translateY(-2px);border-color:currentColor}
        .dsp-deal *{text-decoration:none!important}.dsp-deal h3{font-size:17px;margin:0 0 6px}
        .dsp-deal p{font-size:13px;line-height:1.6;margin:0;opacity:.8}
        .dsp-links{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px}
        .dsp-links a{background:rgba(255,255,255,.45);text-decoration:none!important;padding:10px 18px;border:1px solid rgba(56,41,33,.22);border-radius:999px;font-size:13px;text-decoration:none}
        .dsp-faq details{border-bottom:1px solid rgba(56,41,33,.22);padding:18px 0}
        .dsp-faq summary,.dsp-faq summary:hover{color:var(--brand-brown)!important;cursor:pointer;font-size:17px;font-weight:500;list-style:none}
        .dsp-faq summary::after{content:'+';float:right}
        .dsp-faq details[open] summary::after{content:'–'}
        .dsp-faq details p{margin:12px 0 0}
        @media(max-width:760px){.dsp-hero{grid-template-columns:1fr;gap:28px}.dsp-photo{width:180px;height:180px}.dsp-stats{grid-template-columns:repeat(2,1fr)}.dsp-deals{grid-template-columns:1fr}}
      `}</style>
      <div className="page">
        <div className="page-hero dsp-wrap" style={{ maxWidth: 1040 }}>
          <div className="dsp-hero">
            <img src="/images/Dev.webp" alt="Dev Shah, Founder, Kautilya" width={260} height={260} className="dsp-photo" />
            <div>
              <div className="section-eyebrow">The Counsel</div>
              <h1 className="section-title">Dev Shah</h1>
              <div className="dsp-role">Founder, Kautilya</div>
              <p className="section-body dsp-lede">
                Dev Shah founded Kautilya and leads every mandate. He has bought 7 businesses and sold 2, starting with
                Sourcely, a $4,000 student tool, in 2023.
              </p>
              <div className="dsp-actions">
                <Link href="/engage" className="dsp-btn">Contact Dev</Link>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="service-cta">LinkedIn →</a>
              </div>
            </div>
          </div>

          <div className="dsp-stats">
            <div className="dsp-stat"><b>7</b><span>Businesses bought</span></div>
            <div className="dsp-stat"><b>2</b><span>Businesses sold</span></div>
            <div className="dsp-stat"><b>8</b><span>Deals closed</span></div>
            <div className="dsp-stat"><b>10,000+</b><span>Founders contacted</span></div>
          </div>

          <section className="dsp-sec">
            <h2 className="section-title">What Dev works on</h2>
            <p className="section-body">
              Dev leads every Kautilya mandate, from defining the acquisition thesis to closing the deal. Kautilya is a
              buy-side M&amp;A advisory firm in Mumbai for private equity funds, search funds, family offices and holding
              companies. It builds proprietary target lists, runs founder outreach, and coordinates forensic due
              diligence across 8 workstreams.
            </p>
          </section>

          <section className="dsp-sec">
            <h2 className="section-title">How it started</h2>
            <p className="section-body">
              In May 2023 Dev and a partner, Elman Mansimov, bought Sourcely for $4,000, about 8x its monthly
              recurring revenue. They had first seen it on Microns.io with a $7,000 offer on it and passed, then
              found it again on Acquire.com at a lower price. Monthly recurring revenue went from $500 to $4.5K in five
              months.{' '}
              <Link href="/stories/sourcely">Read the Sourcely story</Link>.
            </p>
            <p className="section-body">
              In October 2023 Pocket Fund began as a student-led $5,000 search fund for small online businesses, a
              model that later grew into Kautilya. <Link href="/stories/pocket-fund">Read how Pocket Fund began</Link>.
            </p>
          </section>

          <section className="dsp-sec">
            <h2 className="section-title">Track record</h2>
            <p className="section-body">It started with Sourcely in 2023. Selected deals since:</p>
            <div className="dsp-deals">
              <Link href="/stories/runify" className="dsp-deal"><h3>Runify</h3><p>$110K mobile app, structured with only $20K deployed at close.</p></Link>
              <Link href="/stories/dino-games" className="dsp-deal"><h3>Dino Games</h3><p>$39K cash-flow-positive mobile game, sourced off-market.</p></Link>
              <Link href="/stories/smartprompt" className="dsp-deal"><h3>SmartPrompt</h3><p>$12K education platform, bought after two other deals were killed.</p></Link>
              <Link href="/stories/msp-buy-side-diligence" className="dsp-deal"><h3>Confidential MSP</h3><p>Buy-side diligence on a $21M managed-services business.</p></Link>
            </div>
            <div className="dsp-links"><Link href="/portfolio">Full deal portfolio →</Link></div>
          </section>

          <section className="dsp-sec">
            <h2 className="section-title">Writing and guides</h2>
            <div className="dsp-links">
              <Link href="/blog/buy-side-m-a-advisory-what-it-is-and-how-it-works">Buy-side M&amp;A advisory</Link>
              <Link href="/blog/what-is-sell-side-ma-advisory">Sell-side advisory</Link>
              <Link href="/blog/how-to-buy-a-business-with-no-money-down">Buying a business with little cash</Link>
              <Link href="/approach">Our approach</Link>
            </div>
          </section>

          <section className="dsp-sec dsp-faq">
            <h2 className="section-title">Questions</h2>
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p className="section-body">{f.a}</p>
              </details>
            ))}
          </section>

          <div style={{ marginTop: 56 }}>
            <Link href="/team" className="service-cta">← Back to the team</Link>
          </div>
        </div>
      </div>
    </>
  );
}
