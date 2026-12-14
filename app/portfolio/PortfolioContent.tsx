'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BorderBeam } from '@/components/BorderBeam';

/* -- deal data -- */
interface DealMetric {
  val: string;
  label: string;
}

interface Deal {
  tag: string;
  tagClass: string;
  price: string;
  priceNote?: string;
  name: string;
  logo?: string;
  logoWidth?: number;
  logoHeight?: number;
  oneLiner: string;
  metrics: DealMetric[];
  storyLink?: string;
  fullWidth?: boolean;
}

const deals: Deal[] = [
  {
    tag: 'Due Diligence',
    tagClass: 'diligence',
    price: '$1.8M',
    priceNote: 'Portfolio audited',
    name: 'Inspire3',
    logo: '/images/portfolio-logos/inspire3.webp',
    logoWidth: 376,
    logoHeight: 376,
    oneLiner:
      'A wellness business put a $1.8M portfolio of 19 websites and 30,134 transactions in front of us. We checked every dollar in under 15 days and flagged the ones the seller had missed.',
    metrics: [
      { val: '30,134', label: 'Transactions Validated' },
      { val: '19', label: 'Websites Audited' },
      { val: '7+', label: 'Discrepancies Found' },
      { val: '$1.4M', label: 'Revenue Audited' },
      { val: '<15 Days', label: 'Turnaround' },
    ],
    storyLink: '/stories/inspire3',
    fullWidth: true,
  },
  {
    tag: 'Deal Advisory',
    tagClass: 'advisory',
    price: '£1-5M',
    name: 'UK Immigration Advisory',
    oneLiner:
      'A buyer wanted to grow by acquisition in a sector where almost nobody sells. We mapped the market from scratch and handed them a list of real, contactable owners — work that would have cost them about £11.5K to do in-house.',
    metrics: [
      { val: '2,600+', label: 'Outreach Touches' },
      { val: '8-10', label: 'Opportunities' },
      { val: '£70-80K', label: 'Pipeline Value' },
      { val: '6 Wks', label: 'Sprint' },
    ],
    storyLink: '/stories/borderless',
  },
  {
    tag: 'Sourcing to Close',
    tagClass: 'sourcing',
    price: '$39K',
    name: 'Dino Games',
    // Logo intentionally omitted: the previous asset was Google's well-known
    // Chrome offline T-Rex graphic, which read as a borrowed brand mark
    // rather than this company's own logo. Card falls back to text-only.
    oneLiner:
      'A buyer asked us to find a profitable mobile game that was already paying for itself. Eight weeks later they owned one — and an operator was running it.',
    metrics: [
      { val: '500+', label: 'Outbound' },
      { val: '~130', label: 'Conversations' },
      { val: '1.1x', label: 'Revenue Multiple' },
      { val: '~8 Wks', label: 'Time to Close' },
    ],
    storyLink: '/stories/dino-games',
  },
  {
    tag: 'Sourcing to Close',
    tagClass: 'sourcing',
    price: '$110K',
    name: 'Runify',
    logo: '/images/portfolio-logos/runify.webp',
    logoWidth: 400,
    logoHeight: 400,
    oneLiner:
      'A $110K mobile app deal where the buyer only had to put $20K in cash on the table at closing. The rest is paid out of the app\'s own future revenue.',
    metrics: [
      { val: '~500', label: 'Outbound' },
      { val: '~45 Days', label: 'Time to Close' },
      { val: '$20K', label: 'Upfront Capital' },
      { val: '33%', label: 'MRR Correction' },
    ],
    storyLink: '/stories/runify',
  },
  {
    tag: 'Full Mandate',
    tagClass: 'mandate',
    price: '$12K',
    name: 'SmartPrompt',
    oneLiner:
      'We walked away from two deals before finding the right one. The buyer paid $12K for an education business that comparable buyers were paying ~200x more for.',
    metrics: [
      { val: '~300', label: 'Evaluated' },
      { val: '2 of 3', label: 'Deals Killed' },
      { val: '12 Wks', label: 'Time to Close' },
      { val: '200x', label: 'Pricing Efficiency' },
    ],
    storyLink: '/stories/smartprompt',
  },
  {
    tag: 'Due Diligence',
    tagClass: 'diligence',
    price: '$21M',
    name: 'Confidential MSP',
    oneLiner:
      'A ~$21M managed-services business, buy-side DD end-to-end — every one of 303 customer agreements modeled and 51,063 hours re-costed, turning a distrusted 32% blend into a defensible 45% recurring margin.',
    metrics: [
      { val: '303', label: 'Agreements Modeled' },
      { val: '51,063', label: 'Time Entries Re-Costed' },
      { val: '3', label: 'Systems Reconciled' },
      { val: '~45%', label: 'True Recurring Margin' },
    ],
    storyLink: '/stories/msp-buy-side-diligence',
  },
  {
    tag: 'Due Diligence · Handover',
    tagClass: 'diligence',
    price: '~$500K',
    name: 'Personal Development Digital Business',
    oneLiner:
      'A personal-development digital business with an email list of 2.4 million people. We ran diligence and the handover on an asset purchase that closed in May 2026.',
    metrics: [
      { val: '2.4M', label: 'Email List' },
      { val: 'Asset', label: 'Purchase' },
      { val: 'May 2026', label: 'Closed' },
    ],
  },
  {
    tag: 'Sourcing to Close',
    tagClass: 'sourcing',
    price: '$30K',
    name: 'Obsidian Plugin',
    oneLiner:
      'An Obsidian plugin doing $1,500 MRR with minimal founder involvement. Found the seller on X, structured a deal with 33% upfront and the rest over 12 months.',
    metrics: [
      { val: '$1.5K', label: 'MRR' },
      { val: '33%', label: 'Upfront' },
      { val: '12 Mo', label: 'Earnout' },
      { val: 'X/Twitter', label: 'Source' },
    ],
  },
  {
    tag: 'Sourcing to Close',
    tagClass: 'sourcing',
    price: '$8K',
    name: 'Finance Newsletter',
    oneLiner:
      'A 16,000-subscriber finance newsletter sold to a media roll-up operator. All-cash deal, no earnout.',
    metrics: [
      { val: '16K', label: 'Subscribers' },
      { val: 'All Cash', label: 'Structure' },
      { val: 'Finance', label: 'Niche' },
      { val: 'Roll-Up', label: 'Buyer Type' },
    ],
  },
];

/* -- stats bar (now rendered inline with NumberTicker) -- */

/* -- component -- */
export default function PortfolioContent() {
  const gridRef = useRef<HTMLDivElement>(null);

  /* scroll-reveal */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 },
    );
    gridRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page portfolio-page">
      {/* -- Hero -- */}
      <div className="page-hero">
        <div className="section-eyebrow">Case Studies</div>
        <h1 className="section-title">Deal Portfolio</h1>
        <p className="section-body">
          What we've actually done for buyers — finding deals, checking the numbers, and getting them across the line.
        </p>

        {/* Stats bar */}
        <div className="dash-stats-bar">
          <div className="dash-stat">
            <div className="ds-val">8</div>
            <div className="ds-label">Deals closed</div>
          </div>
          <div className="dash-stat">
            <div className="ds-val">~$3M</div>
            <div className="ds-label">Closed deal value</div>
          </div>
          <div className="dash-stat">
            <div className="ds-val">$53.2M</div>
            <div className="ds-label">Diligenced</div>
          </div>
          <div className="dash-stat">
            <div className="ds-val">10,000+</div>
            <div className="ds-label">Founders contacted</div>
          </div>
        </div>
      </div>

      {/* -- Deal Grid -- */}
      <div className="content-section" ref={gridRef}>
        <div className="deal-grid">
          {deals.map((d, i) => {
            const inner = (
              <>
                <div className="deal-card-top">
                  <span className={`deal-tag ${d.tagClass}`}>{d.tag}</span>
                  <div style={{ textAlign: 'right' }}>
                    <span className="deal-price">{d.price}</span>
                    {d.priceNote && (
                      <span
                        style={{
                          display: 'block',
                          fontSize: 10,
                          letterSpacing: 2,
                          textTransform: 'uppercase',
                          color: 'var(--text-muted)',
                          marginTop: 4,
                        }}
                      >
                        {d.priceNote}
                      </span>
                    )}
                  </div>
                </div>
                {d.logo && (
                  <div className="deal-logo">
                    <img
                      src={d.logo}
                      alt={`${d.name} – ${d.tag} – Kautilya Portfolio`}
                      width={d.logoWidth}
                      height={d.logoHeight}
                    />
                  </div>
                )}
                <div className="deal-name">{d.name}</div>
                <div className="deal-one-liner">{d.oneLiner}</div>
                <div className="deal-metrics">
                  {d.metrics.map((m) => (
                    <div className="deal-metric" key={m.label}>
                      <div className="dm-val">{m.val}</div>
                      <div className="dm-label">{m.label}</div>
                    </div>
                  ))}
                </div>
                {d.storyLink && <div className="deal-card-cta">View Case Study →</div>}
              </>
            );

            if (d.storyLink) {
              return (
                <Link
                  key={d.name}
                  href={d.storyLink}
                  className={`deal-card reveal${d.fullWidth ? ' full-width' : ''}`}
                  style={{ textDecoration: 'none', animationDelay: `${i * 0.08}s` }}
                >
                  {inner}
                </Link>
              );
            }

            return (
              <div
                key={d.name}
                className={`deal-card reveal${d.fullWidth ? ' full-width' : ''}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {inner}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '56px 24px' }}>
        <h2 className="section-title" style={{ fontSize: 30, marginBottom: 8 }}>What we checked, and what it changed</h2>
        <h3 className="section-title" style={{ fontSize: 24, margin: '36px 0 12px' }}>Runify: the revenue was in another currency</h3>
        <p className="section-body" style={{ maxWidth: 'none', marginBottom: 16 }}>
          The seller referred to about $3,000 of monthly recurring revenue. It turned out to be in Australian dollars, not US dollars. The buyer was taking on a three-month-old app, so the deal was built to pay for what had been proven: $20K in cash at close on a $110K price, with the rest tied to future revenue. <Link href="/stories/runify" style={{ color: "inherit", textDecoration: "underline" }}>Read the Runify case study</Link>.
        </p>
        <h3 className="section-title" style={{ fontSize: 24, margin: '36px 0 12px' }}>Dino Games: one title carved out of nine</h3>
        <p className="section-body" style={{ maxWidth: 'none', marginBottom: 16 }}>
          The game had about 8M Android installs and was one of nine titles in a studio portfolio. Installs did not set the price; verified revenue did. It closed at $39K, roughly 1.1x revenue, with platform and handover risk handled in the deal terms. <Link href="/stories/dino-games" style={{ color: "inherit", textDecoration: "underline" }}>Read the Dino Games case study</Link>.
        </p>
        <h3 className="section-title" style={{ fontSize: 24, margin: '36px 0 12px' }}>SmartPrompt: two deals killed first</h3>
        <p className="section-body" style={{ maxWidth: 'none', marginBottom: 16 }}>
          A first-time acquirer came with $50K and an open interest in AI and SaaS. We set go or no-go rules before looking, screened about 300 opportunities, walked away from two serious negotiations and closed the third at $12K. <Link href="/stories/smartprompt" style={{ color: "inherit", textDecoration: "underline" }}>Read the SmartPrompt case study</Link>.
        </p>
        <h3 className="section-title" style={{ fontSize: 24, margin: '36px 0 12px' }}>A $21M managed-services business: the margin was misleading</h3>
        <p className="section-body" style={{ maxWidth: 'none', marginBottom: 16 }}>
          The seller’s accounts showed a blended margin of about 32% and could not say why. We modelled 303 customer agreements, re-costed 51,063 hours and reconciled three systems. The recurring book on its own ran at about 45%. <Link href="/stories/msp-buy-side-diligence" style={{ color: "inherit", textDecoration: "underline" }}>Read the diligence case study</Link>.
        </p>
      </div>

      {/* Service Cards */}
      <div className="portfolio-services">
        <div className="engage-service-card">
          <BorderBeam duration={10} colorFrom="rgba(198,232,242,0.7)" colorTo="rgba(198,232,242,0.05)" />
          <div className="service-accent service-accent--advisory" />
          <div className="service-eyebrow">BUY-SIDE ADVISORY</div>
          <p className="service-desc">
            Tell us what you want to buy. We'll find the companies, check them out, and help you close — even in markets where nothing is for sale.
          </p>
          <Link href="/engage" className="service-cta">Start a mandate →</Link>
        </div>
        <div className="engage-service-card">
          <BorderBeam duration={10} delay={5} colorFrom="rgba(198,232,242,0.5)" colorTo="rgba(198,232,242,0.05)" />
          <div className="service-accent service-accent--intelligence" />
          <div className="service-eyebrow">MARKET INTELLIGENCE</div>
          <p className="service-desc">
            Long-form notes on the deals we worked on, why we walked from the ones we didn't, and what we'd do differently. Written from the chair, not a textbook.
          </p>
          <Link href="/stories" className="service-cta">Read our stories →</Link>
        </div>
      </div>
    </div>
  );
}
