'use client';

import { useCallback } from 'react';
import Link from 'next/link';
import { useReadingProgressAndShareBar } from '@/components/useReadingProgressAndShareBar';

export default function BlogWhatIsMicroPrivateEquity() {
  useReadingProgressAndShareBar();

  const shareTwitter = useCallback(() => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent("What Is Micro Private Equity? How Bootstrapped Buyouts Work, via @kautilya_pe");
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
  }, []);

  const shareLinkedIn = useCallback(() => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
  }, []);

  const shareEmail = useCallback(() => {
    const subject = encodeURIComponent("What Is Micro Private Equity? How Bootstrapped Buyouts Work");
    const body = encodeURIComponent(`Thought you'd find this useful: ${window.location.href}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }, []);

  const copyLink = useCallback((btn: HTMLButtonElement) => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      btn.classList.add('copied');
      const tooltip = btn.querySelector('.tooltip');
      if (tooltip) tooltip.textContent = 'Copied!';
      setTimeout(() => {
        btn.classList.remove('copied');
        if (tooltip) tooltip.textContent = 'Copy link';
      }, 2000);
    });
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .blog-author-byline {
          font-family: var(--font-lora), 'Lora', serif;
          font-size: 13px;
          color: var(--text-muted);
          margin-top: 14px;
          margin-bottom: 0;
        }
        .blog-author-byline a {
          color: var(--gold);
          text-decoration: none;
          border-bottom: 1px solid transparent;
          transition: border-color 0.2s;
        }
        .blog-author-byline a:hover { border-bottom-color: var(--gold); }

        .key-takeaways {
          margin: 32px 0;
          padding: 22px 26px;
          border: 1px solid var(--border);
          border-left: 3px solid var(--gold);
          border-radius: 3px;
          background: rgba(255,255,255,0.02);
        }
        .key-takeaways .phase-label { margin-bottom: 12px; }
        .key-takeaways ul { margin: 0; padding-left: 18px; }
        .key-takeaways li {
          font-family: var(--font-lora), 'Lora', serif;
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.8;
        }

        /* Deal-style data tables, reused for the advisor comparison table */
        .deal-table-wrap {
          margin: 32px 0;
          border: 1px solid var(--border);
          border-radius: 3px;
          overflow-x: auto;
        }
        .deal-table {
          width: 100%;
          border-collapse: collapse;
          font-family: var(--font-lora), 'Lora', serif;
          font-size: 13.5px;
        }
        .deal-table th {
          text-align: left;
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--gold);
          padding: 12px 18px;
          border-bottom: 1px solid var(--border);
          background: rgba(255,255,255,0.02);
        }
        .deal-table td {
          padding: 12px 18px;
          border-bottom: 1px solid var(--border);
          color: var(--text-secondary);
          line-height: 1.6;
          vertical-align: top;
        }
        .deal-table tr:last-child td { border-bottom: none; }
        .deal-table td:first-child {
          color: var(--text-primary);
          font-weight: 500;
          white-space: nowrap;
        }

        /* Below ~560px the three-column comparison table gets too cramped to
           read (labels collide with values), so it restacks into cards —
           one per row, with each cell's column header shown inline. */
        @media (max-width: 560px) {
          .deal-table-wrap { overflow-x: visible; }
          .deal-table, .deal-table thead, .deal-table tbody, .deal-table tr, .deal-table td {
            display: block;
            width: 100%;
          }
          .deal-table thead { display: none; }
          .deal-table tr {
            padding: 14px 18px;
            border-bottom: 1px solid var(--border);
          }
          .deal-table tr:last-child { border-bottom: none; }
          .deal-table td {
            padding: 4px 0;
            border-bottom: none;
            white-space: normal;
          }
          .deal-table td:first-child {
            padding-top: 0;
            font-size: 11px;
            letter-spacing: 1px;
            text-transform: uppercase;
            color: var(--gold);
          }
          .deal-table td[data-label]:not(:first-child)::before {
            content: attr(data-label);
            display: block;
            font-size: 10px;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            color: var(--text-muted);
            margin-top: 8px;
          }
        }

        /* Editorial images */
        .blog-hero-image {
          margin: 32px 0 40px;
          border-radius: 3px;
          overflow: hidden;
          border: 1px solid var(--border);
        }
        .blog-hero-image img { width: 100%; height: auto; display: block; }

        .blog-figure {
          margin: 40px 0;
          border-radius: 3px;
          overflow: hidden;
          border: 1px solid var(--border);
          background: rgba(255,255,255,0.015);
        }
        .blog-figure img { width: 100%; height: auto; display: block; }

        /* FAQ */
        .blog-faq {
          margin-top: 64px;
          padding-top: 48px;
          border-top: 1px solid var(--border);
        }
        .blog-faq-item {
          border-bottom: 1px solid var(--border);
          padding: 22px 0;
        }
        .blog-faq-q {
          font-family: var(--font-fraunces), 'Fraunces', serif;
          font-size: 20px;
          font-weight: 500;
          color: var(--text-primary);
          line-height: 1.35;
          margin-bottom: 10px;
        }
        .blog-faq-a {
          font-family: var(--font-lora), 'Lora', serif;
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.9;
          margin: 0;
        }

        /* Sources & method appendix */
        .sources-appendix {
          margin-top: 56px;
          padding-top: 32px;
          border-top: 1px solid var(--border);
        }
        .sources-appendix h3 {
          font-family: var(--font-fraunces), 'Fraunces', serif;
          font-size: 15px;
          letter-spacing: 1px;
          color: var(--text-primary);
          margin: 24px 0 8px;
        }
        .sources-appendix p,
        .sources-appendix li {
          font-family: var(--font-lora), 'Lora', serif;
          font-size: 12.5px;
          color: var(--text-muted);
          line-height: 1.8;
        }
        .sources-appendix ul { margin: 0 0 16px; padding-left: 18px; }

        /* CTA button inside story-coda */
        .story-coda .coda-link {
          display: inline-block;
          margin-top: 24px;
          font-size: 10px;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: var(--canvas);
          background: var(--gold);
          padding: 13px 30px;
          border-radius: 2px;
          text-decoration: none;
          transition: opacity 0.2s;
        }
        .story-coda .coda-link:hover { opacity: 0.88; }

      ` }} />

      <div className="reading-progress" id="readingProgress" />

      <div className="share-bar" id="shareBar">
        <button className="share-btn" onClick={shareTwitter} aria-label="Share on Twitter">
          <svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
          <span className="tooltip">Twitter / X</span>
        </button>
        <button className="share-btn" onClick={shareLinkedIn} aria-label="Share on LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
          <span className="tooltip">LinkedIn</span>
        </button>
        <button className="share-btn" onClick={(e) => copyLink(e.currentTarget)} aria-label="Copy link">
          <svg viewBox="0 0 24 24"><path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="tooltip">Copy link</span>
        </button>
        <button className="share-btn" onClick={shareEmail} aria-label="Share via email">
          <svg viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="tooltip">Email</span>
        </button>
      </div>


      <div className="story-hero" id="storyStart">
        <Link href="/blog" className="back-link">← Blog</Link>
        <div className="meta-row">
          <span className="meta-tag">Micro PE</span>
          <span className="meta-tag">7 min read</span>
        </div>
        <h1>What Is Micro Private Equity? How Bootstrapped Buyouts Work</h1>
        <p className="blog-author-byline">By <a href="/team/dev-shah">Dev Shah</a>&nbsp;&nbsp;·&nbsp;&nbsp;12 December 2026</p>
        <div className="hero-line" />
      </div>

      <article className="story-body">

<p><strong>The short answer:</strong> Micro private equity (micro PE) is buying and running small businesses, typically with revenues between $100K and $5M, using a private equity playbook: find a target, verify the numbers, structure the price, buy it, then improve it. A <strong>bootstrapped buyout</strong> is a micro PE deal funded without a fund behind you. The buyer pays mostly from a small amount of cash, a seller who defers part of the price, and the business&rsquo;s own future profit.</p>
<p>Kautilya is a buy-side M&amp;A advisory firm that works with micro PE buyers, search funds, family offices and holding companies. Founder Dev Shah has bought 7 businesses and sold 2. This guide explains the model using deals Kautilya has actually closed, so every number below comes from a real engagement.</p>

<div className="key-takeaways">
<div className="phase-label">Key Takeaways</div>
<ul><li><strong>Micro PE is small-business buying with PE discipline:</strong> a written thesis, a mapped target universe, transaction-level diligence, and a structured price.</li>
<li><strong>Bootstrapped means the seller and the business help fund the deal.</strong> Cash at close is kept small; unproven value moves into an earn-out or deferred payment.</li>
<li><strong>Most deals die in diligence, and that is the point.</strong> Kautilya has killed 2 of every 8 LOIs to protect buyers.</li>
<li><strong>The best targets are off-market.</strong> The owner never listed the business, so there is less competition and more room on price.</li></ul>
</div>

<h2>What is a micro private equity fund?</h2>
<p>A micro PE fund or buyer acquires businesses far smaller than those a traditional PE firm looks at. Revenue is typically between $100K and $5M. The owner is often the operator, the books are informal, and there is usually no banker running a sale. Because these businesses are too small for large funds, the buyer can be an individual operator, a search fund, a family office or a small holding company.</p>
<p>What makes it &ldquo;PE&rdquo; and not just &ldquo;buying a small business&rdquo; is the process: a defined acquisition thesis, a systematic search, forensic diligence and deliberate deal structuring, then a plan for the business after close.</p>

<h2>How do bootstrapped buyouts work?</h2>
<p>A bootstrapped buyout replaces a fund&rsquo;s capital with structure. The core method Kautilya uses is to underwrite the base price only on verified, collected cash, keep the cash paid at close small, and move every unproven variable into a profit-indexed earn-out or deferred payment. The seller stays aligned because their upside depends on real performance.</p>
<p>Applied on a real $110K acquisition of a 3-month-old fitness app: $20K cash at close (about 25% of the roughly $77K base valuation), up to $57K in a 20% net-profit-share earn-out over 24 months, and the remainder in salary, milestone bonuses and retained minority equity. The deal closed in 45 days. Read the full case in <Link href="/stories/runify">How to Buy a Business With Seller Financing</Link>.</p>

<h2>How are bootstrapped deals structured?</h2>
<div className="deal-table-wrap">
<table className="deal-table">
<thead><tr><th><strong>Lever</strong></th><th><strong>What it does</strong></th><th><strong>Real example</strong></th></tr></thead>
<tbody>
<tr><td>Small cash at close</td><td>Limits the buyer&rsquo;s downside</td><td>$20K paid at close on a ~$77K base valuation</td></tr>
<tr><td>Profit-indexed earn-out</td><td>Pays the seller only if the business performs</td><td>Up to $57K as 20% of net profit over 24 months</td></tr>
<tr><td>Deferred consideration</td><td>Prices platform and transition risk without cutting the headline price</td><td>A mobile game closed at $39K: 56% at close, 44% over 12 months</td></tr>
<tr><td>Retained equity or bonuses</td><td>Keeps the founder invested after close</td><td>Salary, milestone bonuses and minority equity in the fitness-app deal</td></tr>
</tbody>
</table>
</div>

<h2>Why do most bootstrapped deals fail, and how do you avoid it?</h2>
<p>They fail because the numbers were never verified. Kautilya&rsquo;s rule is to verify revenue at the payment processor, not the seller&rsquo;s dashboard. On a $1.8M UK digital wellness portfolio of 19 sites, Kautilya validated 30,134 transactions to a 99.83% monetary match rate in under 15 days, reclassified a $3.1M affiliate-payables line and surfaced a $57K unreconciled revenue gap. Details: <Link href="/stories/inspire3">How to Verify Revenue When Buying an Online Business</Link>.</p>
<p>The second protection is a go/no-go discipline. Kautilya applies five gates: financial reality, risk identification, market validation, price discipline and deal structure. Failing any gate is an automatic disqualification. Across a $50K first-time-buyer mandate, about 300 opportunities were screened, 2 of 3 serious deals were killed, and one education platform was closed at $12K. See <Link href="/stories/smartprompt">When to Walk Away From an Acquisition</Link>.</p>

<h2>Where do micro PE buyers find deals?</h2>
<p>Mostly off-market. A business that was never listed has had no broker running an auction, so the buyer faces less competition and has more room to negotiate on price and terms. Kautilya builds a proprietary pipeline per mandate: it maps the whole target universe (typically 500 to 2,500 companies), then contacts founders with personalised outreach. Response rates move from under 5% on generic outreach to 20&ndash;40% after channel optimisation. See <Link href="/stories/borderless">How to Source Off-Market Business Deals Without a Broker</Link>.</p>

<h2>Micro PE vs search fund vs traditional private equity</h2>
<div className="deal-table-wrap">
<table className="deal-table">
<thead><tr><th><strong></strong></th><th><strong>Micro PE</strong></th><th><strong>Search fund</strong></th><th><strong>Traditional PE</strong></th></tr></thead>
<tbody>
<tr><td>Typical target</td><td>$100K&ndash;$5M revenue</td><td>One company, bought and run by the searcher</td><td>Much larger companies</td></tr>
<tr><td>Capital</td><td>Own cash, seller structure, small investors</td><td>Raised from investors to fund the search and the purchase</td><td>Institutional fund</td></tr>
<tr><td>Who runs it</td><td>The buyer or a placed operator</td><td>The searcher, as CEO</td><td>Hired management</td></tr>
</tbody>
</table>
</div>
<p>For the search fund model in depth, see <Link href="/blog/what-is-a-search-fund">What Is a Search Fund?</Link> and <Link href="/blog/search-fund-vs-self-funded-search-vs-independent-sponsor">Search Fund vs Self-Funded Search vs Independent Sponsor</Link>.</p>

<h2>Frequently asked questions</h2>
<div className="blog-faq">
<div className="blog-faq-item">
<div className="blog-faq-q">What is a micro private equity fund?</div>
<p className="blog-faq-a">A buyer or fund that acquires and operates small businesses, typically with revenues between $100K and $5M, using a private equity process: a thesis, a systematic search, forensic diligence and structured pricing.</p>
</div>
<div className="blog-faq-item">
<div className="blog-faq-q">How do bootstrapped buyouts work?</div>
<p className="blog-faq-a">The buyer pays a small amount at close and moves unproven value into earn-outs, deferred payments or retained equity, so the seller is paid from the business&rsquo;s real future performance rather than from a fund&rsquo;s capital.</p>
</div>
<div className="blog-faq-item">
<div className="blog-faq-q">How much cash do you need to buy a small business this way?</div>
<p className="blog-faq-a">It depends on the structure. On Kautilya&rsquo;s fitness-app deal, cash at close was $20K on a roughly $77K base valuation, with up to $57K more paid from profit over 24 months.</p>
</div>
<div className="blog-faq-item">
<div className="blog-faq-q">What is the difference between micro PE and a search fund?</div>
<p className="blog-faq-a">A search fund raises investor capital to fund a one to two year search for a single company that the searcher then runs. Micro PE is a broader approach to buying small businesses, often self-funded or seller-structured.</p>
</div>
<div className="blog-faq-item">
<div className="blog-faq-q">Why use a buy-side advisor for a micro PE deal?</div>
<p className="blog-faq-a">A buy-side advisor works only for the buyer. Kautilya builds the target pipeline from scratch for each mandate, runs transaction-level diligence, and has killed 2 of every 8 LOIs to protect buyers from bad deals.</p>
</div>
<div className="blog-faq-item">
<div className="blog-faq-q">How long does a micro PE acquisition take?</div>
<p className="blog-faq-a">Typically 30&ndash;90 days from engagement start to close. Kautilya has closed a deal in as few as 7 days and delivered full forensic diligence in under 15 days.</p>
</div>
</div>

<div className="sources-appendix">
<div className="phase-label" style={{ marginBottom: 20 }}>Sources &amp; Method</div>
<ul>
<li>All deal figures come from Kautilya&rsquo;s own anonymised engagements, published as case studies on this site: Runify, SmartPrompt, Inspire3, Borderless and Dino Games.</li>
<li>Micro PE revenue range and process definitions follow Kautilya&rsquo;s published methodology on the <Link href="/approach">approach page</Link>.</li>
</ul>
</div>

        <p className="coda-text">Buying a small business and want a pipeline and diligence built for your thesis? See how <Link href="/blog/buy-side-m-a-advisory-what-it-is-and-how-it-works">buy-side M&amp;A advisory</Link> works.</p>

        <div className="story-coda">
<p className="coda-text">Tell us what you want to buy and we will map the market, source the targets and diligence the deal.</p>
          <Link href="/engage" className="coda-link">Begin the Conversation</Link>
        </div>
      </article>
    </>
  );
}
