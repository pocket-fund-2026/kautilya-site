'use client';

import { useState } from 'react';
import BuySideAdvisorySection from './BuySideAdvisorySection';
import Link from 'next/link';
import { Highlighter } from '@/components/Highlighter';

type TabButtonProps = {
  active: boolean;
  number: string;
  title: string;
  onClick: () => void;
  className?: string;
};

function TabButton({ active, number, title, onClick, className = '' }: TabButtonProps) {
  return (
    <button className={`${className} ${active ? 'active' : ''}`.trim()} onClick={onClick}>
      <span className="tab-num">{number}</span>
      <span className="tab-title">{title}</span>
    </button>
  );
}

export default function ApproachContent() {
  const [activeService, setActiveService] = useState(0);
  const [activePhase, setActivePhase] = useState(0);

  return (
    <div className="page approach-page-methodology">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .approach-page-methodology {
              --bg: var(--canvas);
              --bg2: rgba(255,255,255,0.012);
              --bg3: rgba(255,255,255,0.02);
              --gold: #c6e8f2;
              --gold-dim: rgba(198,232,242,0.82);
              --gold-faint: rgba(198,232,242,0.08);
              --text: var(--text-primary);
              --text-dim: color-mix(in srgb, var(--text-primary) 82%, #ffffff 18%);
              --text-faint: color-mix(in srgb, var(--text-primary) 64%, #ffffff 36%);
              --border: rgba(198,232,242,0.2);
              --border-dim: var(--border);
              --card-bg: rgba(255,255,255,0.02);
              --card-hover: rgba(198,232,242,0.06);
              --red: #c4614a;
              --green: #6a9e72;
            }

            .approach-page-methodology *,
            .approach-page-methodology *::before,
            .approach-page-methodology *::after {
              box-sizing: border-box;
            }

            .approach-page-methodology {
              color: var(--text);
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 16px;
              line-height: 1.75;
              overflow-x: hidden;
            }

            .approach-page-methodology .hero {
              padding: 108px 80px 76px;
              max-width: 1300px;
              margin: 0 auto;
              position: relative;
            }

            .approach-page-methodology .section-eyebrow {
              color: #c6e8f2;
            }

            .approach-page-methodology .hero-headline {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: clamp(42px, 5vw, 72px);
              font-weight: 400;
              line-height: 1.1;
              color: var(--text);
              margin-bottom: 16px;
            }

            .approach-page-methodology .hero-headline em {
              font-style: italic;
              color: var(--gold);
            }

            .approach-page-methodology .hero-sub {
              max-width: 620px;
              color: var(--text-dim);
              font-size: 16px;
              line-height: 1.9;
              margin-bottom: 8px;
            }

            .approach-page-methodology .hero-sub--accent {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 22px;
              color: var(--text);
              line-height: 1.6;
              margin-bottom: 4px;
            }

            .approach-page-methodology .hero-headline { text-wrap: balance; max-width: 900px; margin-bottom: 40px; }
            .approach-page-methodology .hero-grid { display: grid; grid-template-columns: minmax(0, 1fr) 420px; gap: 64px; align-items: start; }
            .approach-page-methodology .hero-grid .hero-sub { margin-bottom: 16px; }
            .approach-page-methodology .hero-grid .hero-sub--accent { margin-bottom: 4px; }
            .approach-page-methodology .hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 24px; margin-top: 32px; }
            body .approach-page-methodology .hero .hero-btn { background: var(--brand-brown); color: #fff !important; padding: 14px 28px; border-radius: 999px; text-decoration: none; font-size: 14px; }
            body .approach-page-methodology .hero .hero-link { color: var(--brand-teal) !important; font-size: 14px; }
            .approach-page-methodology .hero-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 0; }
            .approach-page-methodology .hero-stats > div { display: flex; flex-direction: column-reverse; justify-content: flex-end; background: rgba(255,255,255,.5); border: 1px solid rgba(56,41,33,.2); border-radius: 16px; padding: 22px 20px; }
            .approach-page-methodology .hero-stats dd { margin: 0 0 8px; white-space: nowrap; font-size: clamp(25px, 6.5vw, 32px); line-height: 1.1; }
            .approach-page-methodology .hero-stats dt { font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; line-height: 1.5; }
            body .approach-page-methodology .hero .hero-stats :is(dt, dd) { color: var(--brand-brown); }
            @media (max-width: 1024px) { .approach-page-methodology .hero-grid { grid-template-columns: 1fr; gap: 40px; } }

            .approach-page-methodology .services-section {
              border-top: 1px solid var(--border-dim);
              border-bottom: 1px solid var(--border-dim);
              background: var(--bg2);
              padding: 80px 0 0;
              margin-bottom: 0;
            }

            .approach-page-methodology .services-inner {
              max-width: 1300px;
              margin: 0 auto;
              padding: 0 80px;
            }

            .approach-page-methodology .services-headline {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: clamp(32px, 4vw, 52px);
              font-weight: 400;
              color: var(--text);
              margin-bottom: 14px;
              line-height: 1.1;
            }

            .approach-page-methodology .services-sub {
              color: var(--text-dim);
              font-size: 16px;
              max-width: 560px;
              line-height: 1.8;
              margin-bottom: 48px;
            }

            .approach-page-methodology .services-nav {
              display: flex;
              border-bottom: 1px solid var(--border-dim);
              margin-bottom: 0;
              overflow-x: auto;
              overflow-y: hidden;
              overscroll-behavior-x: contain;
              scrollbar-width: none;
              -webkit-overflow-scrolling: touch;
              touch-action: pan-x;
            }

            .approach-page-methodology .services-nav::-webkit-scrollbar { display: none; }

            .approach-page-methodology .service-tab {
              display: flex;
              flex: 0 0 auto;
              flex-direction: column;
              padding: 16px 28px 14px;
              cursor: pointer;
              border: none;
              background: none;
              text-align: left;
              border-bottom: 2px solid transparent;
              margin-bottom: -1px;
              transition: all 0.2s;
              white-space: nowrap;
            }

            .approach-page-methodology .service-tab:hover .tab-title { color: var(--text); }
            .approach-page-methodology .service-tab.active { border-bottom-color: var(--gold); }
            .approach-page-methodology .service-tab.active .tab-num { color: var(--gold); }
            .approach-page-methodology .service-tab.active .tab-title { color: var(--gold); }

            .approach-page-methodology .service-panel {
              display: none;
              padding: 56px 0 72px;
              animation: fadeIn 0.35s ease;
            }

            .approach-page-methodology .service-panel.active { display: block; }

            .approach-page-methodology .service-body {
              display: block;
              max-width: 760px;
            }

            .approach-page-methodology .service-stat-row {
              display: flex;
              gap: 0;
              border: 1px solid var(--border);
              border-radius: 2px;
              overflow: hidden;
              margin: 36px 0;
            }

            .approach-page-methodology .service-stat {
              flex: 1;
              padding: 18px 22px;
              border-right: 1px solid var(--border);
              min-width: 0;
            }

            .approach-page-methodology .service-stat:last-child { border-right: none; }

            .approach-page-methodology .service-stat-num {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 30px;
              font-weight: 500;
              color: var(--gold);
              line-height: 1;
              margin-bottom: 4px;
            }

            .approach-page-methodology .service-stat-label {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 10px;
              letter-spacing: 0.14em;
              color: var(--text-faint);
              text-transform: uppercase;
              line-height: 1.4;
            }

            .approach-page-methodology .service-tag {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 10px;
              letter-spacing: 0.18em;
              color: var(--gold-dim);
              text-transform: uppercase;
              margin-bottom: 16px;
            }

            .approach-page-methodology .service-title {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 32px;
              font-weight: 400;
              color: var(--text);
              line-height: 1.3;
              margin-bottom: 24px;
            }

            .approach-page-methodology .service-body p {
              font-size: 16px;
              color: var(--text-dim);
              line-height: 1.9;
              margin-bottom: 20px;
            }

            .approach-page-methodology .service-includes {
              margin-top: 36px;
              padding-top: 28px;
              border-top: 1px solid var(--border-dim);
            }

            .approach-page-methodology .si-label {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 9.5px;
              letter-spacing: 0.2em;
              color: var(--text-faint);
              text-transform: uppercase;
              margin-bottom: 14px;
            }

            .approach-page-methodology .si-grid {
              display: flex;
              flex-wrap: wrap;
              gap: 8px;
            }

            .approach-page-methodology .si-grid span {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 10px;
              letter-spacing: 0.1em;
              color: var(--text-dim);
              background: var(--card-bg);
              border: 1px solid var(--border-dim);
              padding: 5px 10px;
              border-radius: 1px;
              text-transform: uppercase;
              /* These look button-shaped but are not interactive — block
                 selection so accidental clicks don't highlight the text. */
              user-select: none;
              -webkit-user-select: none;
              cursor: default;
            }

            .approach-page-methodology .methodology-nav {
              position: sticky;
              top: 0;
              z-index: 100;
              background: color-mix(in srgb, var(--canvas) 90%, transparent);
              backdrop-filter: blur(12px);
              border-bottom: 1px solid var(--border-dim);
              padding: 0 80px;
              overflow-x: auto;
              overflow-y: hidden;
              -webkit-overflow-scrolling: touch;
              scrollbar-width: none;
            }

            .approach-page-methodology .methodology-nav::-webkit-scrollbar { display: none; }

            .approach-page-methodology .nav-inner {
              max-width: 1300px;
              width: max-content;
              min-width: 100%;
              margin: 0 auto;
              display: flex;
              align-items: stretch;
              overflow-x: auto;
              overflow-y: hidden;
              overscroll-behavior-x: contain;
              scrollbar-width: none;
              -webkit-overflow-scrolling: touch;
              touch-action: pan-x;
            }

            .approach-page-methodology .nav-inner::-webkit-scrollbar { display: none; }

            .approach-page-methodology .nav-tab {
              display: flex;
              flex: 0 0 auto;
              flex-direction: column;
              padding: 18px 28px 16px;
              cursor: pointer;
              position: relative;
              border: none;
              background: none;
              text-align: left;
              transition: all 0.2s;
              border-bottom: 2px solid transparent;
              margin-bottom: -1px;
              white-space: nowrap;
            }

            .approach-page-methodology .nav-tab:hover .tab-title { color: var(--text); }
            .approach-page-methodology .nav-tab.active { border-bottom-color: var(--gold); }
            .approach-page-methodology .nav-tab.active .tab-num { color: var(--gold); }
            .approach-page-methodology .nav-tab.active .tab-title { color: var(--gold); }

            .approach-page-methodology .tab-num {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 10px;
              letter-spacing: 0.2em;
              color: var(--text-faint);
              margin-bottom: 4px;
              transition: color 0.2s;
              text-transform: uppercase;
            }

            .approach-page-methodology .tab-title {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 17px;
              font-weight: 500;
              color: color-mix(in srgb, var(--text-dim) 90%, #ffffff 10%);
              transition: color 0.2s;
            }

            .approach-page-methodology .phases-container {
              max-width: 1300px;
              margin: 0 auto;
              padding: 0 80px 120px;
            }

            .approach-page-methodology .phase-panel {
              display: none;
              padding-top: 64px;
              animation: fadeIn 0.35s ease;
            }

            .approach-page-methodology .phase-panel.active { display: block; }

            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }

            .approach-page-methodology .phase-header {
              margin-bottom: 56px;
              padding-bottom: 40px;
              border-bottom: 1px solid var(--border-dim);
            }

            .approach-page-methodology .phase-eyebrow {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 10px;
              letter-spacing: 0.25em;
              color: var(--gold);
              text-transform: uppercase;
              margin-bottom: 16px;
              opacity: 0.7;
            }

            .approach-page-methodology .phase-title {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: clamp(36px, 4vw, 56px);
              font-weight: 400;
              line-height: 1.1;
              color: var(--text);
              margin-bottom: 20px;
            }

            .approach-page-methodology .phase-hook {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 24px;
              font-style: italic;
              color: var(--text-dim);
              max-width: 760px;
              line-height: 1.5;
            }

            .approach-page-methodology .phase-body {
              display: grid;
              grid-template-columns: 1fr 380px;
              gap: 64px;
              align-items: start;
            }

            .approach-page-methodology .phase-body.wide {
              grid-template-columns: 1fr;
            }

            .approach-page-methodology .narrative p {
              color: var(--text-dim);
              font-size: 15px;
              line-height: 1.9;
              margin-bottom: 20px;
            }

            .approach-page-methodology .narrative ul {
              margin: 0 0 20px 22px;
              padding: 0;
            }

            .approach-page-methodology .narrative li {
              color: var(--text-dim);
              font-size: 15px;
              line-height: 1.9;
              margin-bottom: 10px;
            }

            .approach-page-methodology .narrative li::marker {
              color: var(--gold);
            }

            .approach-page-methodology .narrative li:last-child { margin-bottom: 0; }

            .approach-page-methodology .narrative p:last-child { margin-bottom: 0; }
            .approach-page-methodology .narrative strong { color: var(--text); font-weight: 700; }
            .approach-page-methodology .narrative em { font-style: italic; color: var(--text); }

            .approach-page-methodology .pull-quote {
              border-left: 2px solid var(--gold);
              padding: 20px 0 20px 28px;
              margin: 32px 0;
            }

            .approach-page-methodology .pull-quote p {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 22px;
              font-style: italic;
              color: var(--text) !important;
              line-height: 1.55;
              margin: 0 !important;
            }

            .approach-page-methodology .cards-column {
              display: grid;
              grid-template-columns: 1fr 1fr;
              grid-auto-rows: auto;
              gap: 12px;
              position: sticky;
              top: 80px;
              align-content: start;
            }

            .approach-page-methodology .cards-column .proof-card.wide { grid-column: span 2; }
            .approach-page-methodology .cards-column .proof-card.tall { grid-row: span 2; }

            .approach-page-methodology .cards-column .proof-card.tall,
            .approach-page-methodology .cards-column .proof-card.wide {
              display: flex;
              flex-direction: column;
              justify-content: center;
              align-items: flex-start;
              text-align: left;
            }

            .approach-page-methodology .proof-card {
              background: var(--card-bg);
              border: 1px solid var(--border-dim);
              border-radius: 2px;
              padding: 20px 22px;
              transition: all 0.25s;
              position: relative;
              overflow: hidden;
            }

            .approach-page-methodology .proof-card::before {
              content: '';
              position: absolute;
              top: 0;
              left: 0;
              width: 2px;
              height: 100%;
              background: var(--gold);
              opacity: 0;
              transition: opacity 0.25s;
            }

            .approach-page-methodology a.proof-card-link,
            .approach-page-methodology a.deal-card-link {
              text-decoration: none;
              color: inherit;
              display: contents;
            }

            .approach-page-methodology .proof-card:hover {
              background: var(--card-hover);
              border-color: var(--border);
              cursor: pointer;
            }

            .approach-page-methodology .proof-card:hover::before { opacity: 1; }

            .approach-page-methodology .proof-card.highlight {
              background: var(--gold-faint);
              border-color: var(--border);
            }

            .approach-page-methodology .proof-card.highlight::before { opacity: 1; }

            .approach-page-methodology .card-label {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 9.5px;
              letter-spacing: 0.2em;
              color: var(--gold-dim);
              text-transform: uppercase;
              margin-bottom: 10px;
            }

            .approach-page-methodology .card-metric {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 36px;
              font-weight: 500;
              color: var(--gold);
              line-height: 1;
              margin-bottom: 6px;
            }

            .approach-page-methodology .card-metric.small { font-size: 26px; }

            .approach-page-methodology .card-desc {
              font-size: 14px;
              color: var(--text-dim);
              line-height: 1.6;
            }

            .approach-page-methodology .card-desc strong { color: var(--text); font-weight: 700; }

            .approach-page-methodology .card-tag {
              display: inline-block;
              margin-top: 10px;
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 9px;
              letter-spacing: 0.15em;
              color: var(--text-faint);
              text-transform: uppercase;
              border: 1px solid var(--border-dim);
              padding: 3px 8px;
              border-radius: 1px;
            }

            .approach-page-methodology .cards-column .proof-card.tall .card-tag,
            .approach-page-methodology .cards-column .proof-card.wide .card-tag {
              align-self: flex-start;
            }

            .approach-page-methodology .findings-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 16px;
              margin: 40px 0;
            }

            .approach-page-methodology .finding-card {
              background: var(--card-bg);
              border: 1px solid var(--border-dim);
              padding: 24px;
              border-radius: 2px;
              transition: all 0.25s;
              position: relative;
              overflow: hidden;
            }

            .approach-page-methodology .finding-card::after {
              content: '';
              position: absolute;
              bottom: 0;
              left: 0;
              right: 0;
              height: 1px;
              background: linear-gradient(90deg, var(--gold-dim), transparent);
              opacity: 0;
              transition: opacity 0.25s;
            }

            .approach-page-methodology .finding-card:hover {
              background: var(--card-hover);
              border-color: var(--border);
            }

            .approach-page-methodology .finding-card:hover::after { opacity: 1; }

            .approach-page-methodology .finding-num {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 42px;
              font-weight: 500;
              color: var(--gold);
              line-height: 1;
              margin-bottom: 8px;
            }

            .approach-page-methodology .finding-title {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 10px;
              letter-spacing: 0.15em;
              color: var(--gold-dim);
              text-transform: uppercase;
              margin-bottom: 10px;
            }

            .approach-page-methodology .finding-desc {
              font-size: 14px;
              color: var(--text-dim);
              line-height: 1.65;
            }

            .approach-page-methodology .finding-desc strong { color: var(--text); }

            .approach-page-methodology .funnel-viz {
              margin: 32px 0;
              display: flex;
              flex-direction: column;
              gap: 0;
            }

            .approach-page-methodology .funnel-row {
              display: flex;
              align-items: center;
              gap: 16px;
              padding: 14px 0;
              border-bottom: 1px solid var(--border-dim);
            }

            .approach-page-methodology .funnel-row:last-child { border-bottom: none; }

            .approach-page-methodology .funnel-bar-wrap {
              flex: 1;
              height: 2px;
              background: var(--border-dim);
              border-radius: 1px;
              overflow: hidden;
            }

            .approach-page-methodology .funnel-bar {
              height: 100%;
              background: linear-gradient(90deg, var(--gold), var(--gold-dim));
              border-radius: 1px;
            }

            .approach-page-methodology .funnel-num {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 24px;
              color: var(--gold);
              min-width: 60px;
              text-align: right;
            }

            .approach-page-methodology .funnel-label {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 10px;
              letter-spacing: 0.12em;
              color: var(--text-dim);
              text-transform: uppercase;
              min-width: 180px;
            }

            .approach-page-methodology .channel-table {
              width: 100%;
              border-collapse: collapse;
              margin: 24px 0;
            }

            .approach-page-methodology .channel-table th {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 9.5px;
              letter-spacing: 0.2em;
              color: var(--text-faint);
              text-transform: uppercase;
              text-align: left;
              padding: 8px 12px;
              border-bottom: 1px solid var(--border-dim);
            }

            .approach-page-methodology .channel-table td {
              font-size: 14px;
              color: var(--text-dim);
              padding: 12px;
              border-bottom: 1px solid var(--border-dim);
              vertical-align: top;
            }

            .approach-page-methodology .channel-table td:first-child { color: var(--text); }
            .approach-page-methodology .channel-table td.gold {
              color: var(--gold);
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 18px;
            }

            .approach-page-methodology .channel-table tr.top-row td { background: rgba(198,232,242,0.04); }

            .approach-page-methodology .scorecard {
              margin-top: 48px;
              padding: 32px;
              background: var(--card-bg);
              border: 1px solid var(--border);
              border-radius: 2px;
            }

            .approach-page-methodology .scorecard-title {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 10px;
              letter-spacing: 0.25em;
              color: var(--gold);
              text-transform: uppercase;
              margin-bottom: 24px;
            }

            .approach-page-methodology .scorecard-grid {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 24px;
            }

            .approach-page-methodology .sc-num {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 32px;
              color: var(--text);
              line-height: 1;
              margin-bottom: 4px;
            }

            .approach-page-methodology .sc-num.gold { color: var(--gold); }
            .approach-page-methodology .sc-num.zero { color: var(--green); }

            .approach-page-methodology .sc-label {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 9.5px;
              letter-spacing: 0.12em;
              color: var(--text-faint);
              text-transform: uppercase;
              line-height: 1.4;
            }

            .approach-page-methodology .deal-cards-row {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 16px;
              margin: 40px 0;
            }

            .approach-page-methodology .deal-card {
              background: var(--card-bg);
              border: 1px solid var(--border-dim);
              padding: 24px;
              border-radius: 2px;
              transition: all 0.25s;
            }

            .approach-page-methodology .deal-card:hover {
              background: var(--card-hover);
              border-color: var(--border);
            }

            .approach-page-methodology .deal-card-name {
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 10px;
              letter-spacing: 0.2em;
              color: var(--gold-dim);
              text-transform: uppercase;
              margin-bottom: 14px;
            }

            .approach-page-methodology .deal-card-headline {
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 22px;
              color: var(--text);
              line-height: 1.3;
              margin-bottom: 12px;
            }

            .approach-page-methodology .deal-card-body {
              font-size: 14px;
              color: var(--text-dim);
              line-height: 1.65;
            }

            .approach-page-methodology .deal-card-body strong { color: var(--text); }

            .approach-page-methodology .deal-status {
              display: inline-block;
              margin-top: 14px;
              font-family: var(--font-lora), 'Lora', serif;
              font-size: 9px;
              letter-spacing: 0.15em;
              text-transform: uppercase;
              padding: 3px 8px;
              border-radius: 1px;
            }

            .approach-page-methodology .status-closed {
              background: rgba(106,158,114,0.1);
              color: var(--green);
              border: 1px solid rgba(106,158,114,0.2);
            }

            .approach-page-methodology .status-killed {
              background: rgba(196,97,74,0.1);
              color: var(--red);
              border: 1px solid rgba(196,97,74,0.2);
            }

            .approach-page-methodology .section-divider {
              width: 1px;
              height: 60px;
              border: none;
              background: linear-gradient(to bottom, transparent, var(--gold-dim), transparent);
              margin: 0 auto;
            }

            .approach-page-methodology .inline-metric {
              display: inline-block;
              background: var(--gold-faint);
              border: 1px solid var(--border);
              padding: 1px 8px;
              border-radius: 1px;
              font-family: var(--font-fraunces), 'Fraunces', serif;
              font-size: 18px;
              color: var(--gold);
              vertical-align: middle;
              margin: 0 2px;
            }

            .approach-page-methodology .story-link {
              color: var(--gold);
              text-decoration: none;
              border-bottom: 1px solid rgba(198,232,242,0.3);
              transition: border-color 0.2s;
            }

            .approach-page-methodology .story-link:hover {
              border-bottom-color: var(--gold);
            }

            @media (max-width: 1024px) {
              .approach-page-methodology .hero,
              .approach-page-methodology .phases-container {
                padding-left: 40px;
                padding-right: 40px;
              }

              .approach-page-methodology .methodology-nav { padding: 0 40px; }
              .approach-page-methodology .phase-body { grid-template-columns: 1fr; }
              .approach-page-methodology .cards-column { position: static; }
              .approach-page-methodology .scorecard-grid { grid-template-columns: repeat(2, 1fr); }
              .approach-page-methodology .deal-cards-row { grid-template-columns: repeat(2, 1fr); }
              .approach-page-methodology .findings-grid { grid-template-columns: 1fr; }
              .approach-page-methodology .services-inner { padding: 0 40px; }
              .approach-page-methodology .service-stat-row { flex-wrap: wrap; }
              .approach-page-methodology .service-stat { min-width: 45%; }
            }

            @media (max-width: 680px) {
              .approach-page-methodology .hero,
              .approach-page-methodology .phases-container {
                padding-left: 20px;
                padding-right: 20px;
              }

              .approach-page-methodology .methodology-nav { padding: 0 20px; }
              .approach-page-methodology .services-inner { padding: 0 20px; }
              .approach-page-methodology .services-section { padding-top: 56px; }
              .approach-page-methodology .deal-cards-row { grid-template-columns: 1fr; }
              .approach-page-methodology .scorecard-grid { grid-template-columns: repeat(2, 1fr); }
              .approach-page-methodology .service-tab,
              .approach-page-methodology .nav-tab { padding: 14px 16px 12px; }
              .approach-page-methodology .tab-title { font-size: 17px; }
              .approach-page-methodology .funnel-label { min-width: 120px; }
            }
          `,
        }}
      />

      <section className="hero" data-fluid-light>
        <div className="section-eyebrow">Buy-Side M&amp;A Advisory in India · The Methodology</div>
        <h1 className="hero-headline">
          The right acquisition does not find you.<br />
          <em>You find it.</em>
        </h1>
        <div className="hero-grid">
          <div>
        <p className="hero-sub">
          Kautilya is a buy-side M&amp;A advisory firm in India. We build proprietary acquisition
          pipelines for private equity funds, search funds, family offices and holding companies, and
          run the mandate from definition to close.
        </p>
        <p className="hero-sub">
          Most buyers come to us after the same experience: months of deal flow that went
          nowhere, a term sheet that fell apart in diligence, or capital deployed into
          something that made sense on paper and did not in practice.
        </p>
        <p className="hero-sub hero-sub--accent">
          <em>The problem was never the{' '}
          <Highlighter action="strike-through" color="#382921" strokeWidth={3} animationDuration={2000} isView>
            market
          </Highlighter>.</em>
        </p>
        <p className="hero-sub hero-sub--accent">
          <em>The problem was the{' '}
          <Highlighter action="circle" color="#382921" strokeWidth={2} animationDuration={2000} padding={6} isView>
            process
          </Highlighter>.</em>
        </p>
            <div className="hero-actions">
              <Link href="/engage" className="hero-btn">Book a scoping call</Link>
              <Link href="/portfolio" className="hero-link">See closed deals →</Link>
            </div>
          </div>
          <dl className="hero-stats">
            <div><dt>Deals closed for buyers</dt><dd>8</dd></div>
            <div><dt>Businesses diligenced</dt><dd>$53.2M</dd></div>
            <div><dt>Founders contacted</dt><dd>10,000+</dd></div>
            <div><dt>Diligence delivered in</dt><dd>&lt;15 days</dd></div>
          </dl>
        </div>
      </section>

      <section className="services-section">
        <div className="services-inner">
          <div className="section-eyebrow">What We Do</div>
          <h2 className="services-headline">Four ways to work with us.</h2>
          <p className="services-sub">
            Kautilya, a buy-side M&amp;A advisory firm, offers four services: Fractional M&amp;A, which
            runs an acquisition from mandate to close; Fractional CFO, which rebuilds the books and
            forecasting of a business after it is bought; Forensic Due Diligence, which traces a
            seller&apos;s numbers back to source before the buyer signs; and Buyer Presence, which
            builds the buyer&apos;s website, acquisition messaging and LinkedIn page. To date Kautilya
            has closed 8 deals for buyers and contacted 10,000+ founders. Some clients come before they have found a deal. Some come mid-process when something
            does not feel right. Some come after close, needing someone who understands the
            business they just bought to help them run it.
          </p>

          <nav className="services-nav" aria-label="Services tabs">
            <TabButton
              className="service-tab"
              active={activeService === 0}
              number="01"
              title="Fractional M&A"
              onClick={() => setActiveService(0)}
            />
            <TabButton
              className="service-tab"
              active={activeService === 1}
              number="02"
              title="Fractional CFO"
              onClick={() => setActiveService(1)}
            />
            <TabButton
              className="service-tab"
              active={activeService === 2}
              number="03"
              title="Forensic Due Diligence"
              onClick={() => setActiveService(2)}
            />
            <TabButton
              className="service-tab"
              active={activeService === 3}
              number="04"
              title="Buyer Presence"
              onClick={() => setActiveService(3)}
            />
          </nav>

          <div className={`service-panel ${activeService === 0 ? 'active' : ''}`}>
            <div className="service-body">
              <div className="service-tag">Dealflow. Structuring. Negotiation. Close.</div>
              <h3 className="service-title">
                For buyers who need a full acquisition capability without building one in-house.
              </h3>
              <p>
                You have a thesis, capital, and a calendar that is already full. What you do not
                have is the infrastructure to run a disciplined acquisition process from search to
                close without momentum overriding judgment at every turn.
              </p>
              <p>
                We provide that. End to end. Mandate formation, proprietary sourcing, founder
                outreach, diligence, structuring, negotiation, and closing. You stay focused on
                running your business. We find you the right one to buy next.
              </p>

              <div className="service-stat-row">
                <div className="service-stat">
                  <div className="service-stat-num">8</div>
                  <div className="service-stat-label">Deals closed</div>
                </div>
                <div className="service-stat">
                  <div className="service-stat-num">10,000+</div>
                  <div className="service-stat-label">Founders contacted</div>
                </div>
                <div className="service-stat">
                  <div className="service-stat-num">2 of 8+</div>
                  <div className="service-stat-label">LOI<span style={{ textTransform: 'none' }}>s</span> killed to protect buyer</div>
                </div>
              </div>

              <div className="service-includes">
                <div className="si-label">What is included</div>
                <div className="si-grid">
                  <span>Mandate formation</span>
                  <span>Universe construction</span>
                  <span>Founder outreach</span>
                  <span>Deal screening</span>
                  <span>Financial diligence</span>
                  <span>Deal structuring</span>
                  <span>Negotiation support</span>
                  <span>Closing assistance</span>
                </div>
              </div>
            </div>
          </div>

          <div className={`service-panel ${activeService === 1 ? 'active' : ''}`}>
            <div className="service-body">
              <div className="service-tag">Books. Accounts. Strategy. Growth.</div>
              <h3 className="service-title">
                For operators running a business whose financial infrastructure has not kept up.
              </h3>
              <p>
                After most acquisitions, the buyer inherits a P and L formatted for a sale process,
                not for running a company. The cost structure is unmapped. There is no model that
                tells you what is driving margin, what is exposed, or where to put the next pound
                of capital.
              </p>
              <p>
                We start at the foundation. Clean up the books, rebuild accounts from source data,
                and make sure what you are looking at every month actually reflects what the
                business is doing. Then we build on top of it: forecasting, scenario modelling, and
                a strategy layer that connects your numbers to where you are trying to go.
              </p>

              <div className="service-stat-row">
                <div className="service-stat">
                  <div className="service-stat-num"><Link href="/stories/inspire3" className="story-link">Inspire3</Link></div>
                  <div className="service-stat-label">
                    First client we now run as fractional CFOs
                  </div>
                </div>
                <div className="service-stat">
                  <div className="service-stat-num">15 days</div>
                  <div className="service-stat-label">From diligence to operating handover</div>
                </div>
                <div className="service-stat">
                  <div className="service-stat-num">Source data</div>
                  <div className="service-stat-label">
                    Every number traced back before we model from it
                  </div>
                </div>
              </div>

              <div className="service-includes">
                <div className="si-label">What is included</div>
                <div className="si-grid">
                  <span>Monthly bookkeeping</span>
                  <span>Accounts reconciliation</span>
                  <span>Cash flow forecasting</span>
                  <span>Management accounts</span>
                  <span>Financial modelling</span>
                  <span>Scenario analysis</span>
                  <span>Budget and variance tracking</span>
                  <span>Strategic finance</span>
                </div>
              </div>
            </div>
          </div>

          <div className={`service-panel ${activeService === 2 ? 'active' : ''}`}>
            <div className="service-body">
              <div className="service-tag">
                For buyers who have found a deal and need it checked before they sign.
              </div>
              <h3 className="service-title">A seller&apos;s numbers are formatted for a sale.</h3>
              <p>
                We trace every one back to source: transactions, processor statements, cost
                structure. You see what you are actually buying before you pay for it.
              </p>
              <p>
                What you get is not a report that tells you what you already know. It is an
                independently verified picture of the target&apos;s financial position. Every gap,
                inconsistency, and hidden exposure surfaced before you sign, while it is still your
                negotiating leverage.
              </p>

              <div className="service-stat-row">
                <div className="service-stat">
                  <div className="service-stat-num">7+</div>
                  <div className="service-stat-label">Material findings per engagement on average</div>
                </div>
                <div className="service-stat">
                  <div className="service-stat-num">99.83%</div>
                  <div className="service-stat-label">Monetary match rate on transaction audit</div>
                </div>
                <div className="service-stat">
                  <div className="service-stat-num">15 days</div>
                  <div className="service-stat-label">Full scope on a $1.8M portfolio</div>
                </div>
                <div className="service-stat">
                  <div className="service-stat-num">30,134</div>
                  <div className="service-stat-label">Transactions validated on one engagement</div>
                </div>
              </div>

              <div className="service-includes">
                <div className="si-label">What is included</div>
                <div className="si-grid">
                  <span>Transaction-level audit</span>
                  <span>Processor reconciliation</span>
                  <span>P and L reconstruction</span>
                  <span>Cost structure verification</span>
                  <span>Partner economics review</span>
                  <span>Cash flow analysis</span>
                  <span>Risk and findings register</span>
                  <span>Investor-ready summary</span>
                </div>
              </div>
            </div>
          </div>

          <div className={`service-panel ${activeService === 3 ? 'active' : ''}`}>
            <div className="service-body">
              <div className="service-tag">Website. Messaging. LinkedIn.</div>
              <h3 className="service-title">
                For buyers whose name means nothing to a seller yet.
              </h3>
              <p>
                Sellers check who is calling before they take the call. A buyer with no website, no
                clear thesis and no LinkedIn presence loses the conversation before it starts.
              </p>
              <p>
                We build your website, your acquisition messaging and your LinkedIn presence, so the
                founder who looks you up recognises a serious buyer.
              </p>

              <div className="service-includes">
                <div className="si-label">What is included</div>
                <div className="si-grid">
                  <span>Buyer website</span>
                  <span>Acquisition thesis and messaging</span>
                  <span>LinkedIn page</span>
                  <span>Seller-facing one-pager</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BuySideAdvisorySection />

      <nav className="methodology-nav" aria-label="Methodology phases">
        <div className="nav-inner">
          <TabButton
            className="nav-tab"
            active={activePhase === 0}
            number="01"
            title="Mandate Definition"
            onClick={() => setActivePhase(0)}
          />
          <TabButton
            className="nav-tab"
            active={activePhase === 1}
            number="02"
            title="Universe Construction"
            onClick={() => setActivePhase(1)}
          />
          <TabButton
            className="nav-tab"
            active={activePhase === 2}
            number="03"
            title="Targeted Outreach"
            onClick={() => setActivePhase(2)}
          />
          <TabButton
            className="nav-tab"
            active={activePhase === 3}
            number="04"
            title="Diligence and Structuring"
            onClick={() => setActivePhase(3)}
          />
          <TabButton
            className="nav-tab"
            active={activePhase === 4}
            number="05"
            title="Execution and Close"
            onClick={() => setActivePhase(4)}
          />
        </div>
      </nav>

      <div className="phases-container">
        <div className={`phase-panel ${activePhase === 0 ? 'active' : ''}`}>
          <div className="phase-header">
            <div className="phase-eyebrow">Phase 01</div>
            <h2 className="phase-title">Mandate Definition</h2>
            <p className="phase-hook">
              Most acquisitions fail before the first conversation is ever made. Not in diligence.
              Not at the negotiation table. They fail the moment a buyer starts searching without
              knowing precisely what they are looking for.
            </p>
          </div>

          <div className="phase-body">
            <div className="narrative">
              <p>
                You have seen it. Months of deal flow that goes nowhere. Opportunities that feel
                right until they do not. <strong>Capital sitting idle while you evaluate things
                that were never going to fit.</strong> That is not a sourcing problem, it is a
                mandate problem.
              </p>
              <p>
                We fix it first. The buyers who move fastest and waste least are the ones who
                started with the <strong>clearest brief</strong>, not a vague sector preference and
                not a rough budget range.
              </p>
              <p>
                <strong>For <Link href="/stories/borderless" className="story-link">a UK immigration platform</Link></strong>, generating 2 to 3M ARR and heading into a Series A,
                the mandate was not to find a business to acquire. It was to identify 50K to 250K
                in annualised cashflow through structures the market had not seen before.
              </p>

              <div className="pull-quote">
                <p>
                  The mandate we build with you becomes the lens everything else gets evaluated
                  through. It is the reason we can move quickly when the right deal appears, and
                  walk away cleanly when it does not.
                </p>
              </div>

              <p>
                <strong>For <Link href="/stories/smartprompt" className="story-link">SmartPrompt</Link></strong>, we explored four categories before submitting a
                single LOI. That process produced a filter precise enough to disqualify two serious
                candidates mid-engagement.
              </p>
            </div>

            <div className="cards-column">
              <Link href="/stories/borderless" className="proof-card-link">
                <div className="proof-card highlight wide">
                  <div className="card-label">UK Immigration - Reframing the brief</div>
                  <div className="card-metric small">Not acquire a firm</div>
                  <div className="card-desc">
                    The original ask was to buy an immigration business. We redefined it:
                    <strong> acquire recurring cashflow, not ownership.</strong>
                  </div>
                  <span className="card-tag">Immigration - UK</span>
                </div>
              </Link>

              <Link href="/stories/dino-games" className="proof-card-link">
                <div className="proof-card tall">
                  <div className="card-label">Dino Games - Thesis before sourcing</div>
                  <div className="card-metric small">20+ yrs experience</div>
                  <div className="card-desc">
                    A seasoned PE-exit operator entering consumer mobile for the first time.
                    <strong> Mapped before a single target was contacted.</strong>
                  </div>
                  <span className="card-tag">Mobile Gaming</span>
                </div>
              </Link>

              <Link href="/stories/runify" className="proof-card-link">
                <div className="proof-card">
                  <div className="card-label">Runify - Risk tolerance</div>
                  <div className="card-metric small">3 months old</div>
                  <div className="card-desc">
                    The mandate defined exactly how much unproven durability the buyer could absorb.
                    <strong> Structure followed from that.</strong>
                  </div>
                  <span className="card-tag">Consumer Fitness</span>
                </div>
              </Link>

              <Link href="/stories/smartprompt" className="proof-card-link">
                <div className="proof-card">
                  <div className="card-label">SmartPrompt - Mandate before market</div>
                  <div className="card-metric small">4 categories</div>
                  <div className="card-desc">
                    Criteria emerged from structured market exposure, not sector enthusiasm.
                    <strong> The brief got sharper with every round.</strong>
                  </div>
                  <span className="card-tag">AI / GPT - SaaS</span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className={`phase-panel ${activePhase === 1 ? 'active' : ''}`}>
          <div className="phase-header">
            <div className="phase-eyebrow">Phase 02</div>
            <h2 className="phase-title">Universe Construction</h2>
            <p className="phase-hook">
              The best deals are not listed anywhere. The operators who built them are not looking
              to sell, until the right conversation finds them.
            </p>
          </div>

          <div className="phase-body">
            <div className="narrative">
              <p>
                The opportunities on open marketplaces have already been seen by everyone.
                <strong> The information asymmetry is gone before you arrive.</strong>
              </p>
              <p>
                The deals worth doing are the ones nobody else has found yet.
                <strong> Every universe we build starts from zero:</strong> primary research,
                proprietary data, and channels that require effort to access.
              </p>

              <div className="pull-quote">
                <p>
                  For a UK immigration advisory client, we built a target universe that had never existed before, mapping
                  a market that had never been systematically approached for M and A.
                </p>
              </div>

              <p>
                For <Link href="/stories/dino-games" className="story-link">Dino Games</Link>, scraping infrastructure pulled App Store and Google Play data across
                thousands of titles before contacting a single founder. The asset that closed was
                not on any marketplace.
              </p>

              <div className="funnel-viz">
                <div className="funnel-row">
                  <div className="funnel-label">Targets identified</div>
                  <div className="funnel-bar-wrap"><div className="funnel-bar" style={{ width: '100%' }} /></div>
                  <div className="funnel-num">500</div>
                </div>
                <div className="funnel-row">
                  <div className="funnel-label">Conversations initiated</div>
                  <div className="funnel-bar-wrap"><div className="funnel-bar" style={{ width: '26%' }} /></div>
                  <div className="funnel-num">130</div>
                </div>
                <div className="funnel-row">
                  <div className="funnel-label">Mandate-aligned deals</div>
                  <div className="funnel-bar-wrap"><div className="funnel-bar" style={{ width: '8%' }} /></div>
                  <div className="funnel-num">20</div>
                </div>
                <div className="funnel-row">
                  <div className="funnel-label">Serious candidates</div>
                  <div className="funnel-bar-wrap"><div className="funnel-bar" style={{ width: '1.6%' }} /></div>
                  <div className="funnel-num">3</div>
                </div>
                <div className="funnel-row">
                  <div className="funnel-label">Closed</div>
                  <div className="funnel-bar-wrap"><div className="funnel-bar" style={{ width: '0.4%' }} /></div>
                  <div className="funnel-num">1</div>
                </div>
              </div>

              <p>
                The universe we build is not a starting point we hand off. It is a living research
                asset, continuously refined as feedback comes in and as conversations surface new
                operators.
              </p>
            </div>

            <div className="cards-column">
              <Link href="/stories/borderless" className="proof-card-link">
                <div className="proof-card">
                  <div className="card-label">UK Immigration - Universe built</div>
                  <div className="card-metric">1,500</div>
                  <div className="card-desc">
                    Advisors mapped from GOV.UK, Companies House, ILB, and WhatsApp communities.
                    <strong> Built from scratch.</strong>
                  </div>
                  <span className="card-tag">Never done before</span>
                </div>
              </Link>

              <Link href="/stories/dino-games" className="proof-card-link">
                <div className="proof-card">
                  <div className="card-label">Dino Games - Off-market find</div>
                  <div className="card-metric small">8M installs</div>
                  <div className="card-desc">
                    Found via Reddit. No broker. No listing.
                    <strong> 3K monthly net profit.</strong>
                  </div>
                  <span className="card-tag">Proprietary sourcing</span>
                </div>
              </Link>

              <Link href="/stories/smartprompt" className="proof-card-link">
                <div className="proof-card wide highlight">
                  <div className="card-label">SmartPrompt - Pricing edge from going off-market</div>
                  <div className="card-metric">200x</div>
                  <div className="card-desc">
                    Discount versus comparable market transactions, only possible because the asset
                    was sourced before it was widely shopped.
                  </div>
                  <span className="card-tag">AI / GPT platform</span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className={`phase-panel ${activePhase === 2 ? 'active' : ''}`}>
          <div className="phase-header">
            <div className="phase-eyebrow">Phase 03</div>
            <h2 className="phase-title">Targeted Outreach</h2>
            <p className="phase-hook">
              There is a reason most outreach does not work. It is built for volume, not trust.
              Trust is the only currency that opens doors in markets like these.
            </p>
          </div>

          <div className="phase-body">
            <div className="narrative">
              <p>
                The first thing most sourcing operations do is launch a campaign. Thousands of
                emails, templated messaging, broad targeting. We tested that and moved channels
                quickly once data showed weak conversion.
              </p>

              <p>
                Response rates shifted from below 5 percent to 20-40 percent by moving toward
                social and context-rich outreach.
                <strong> Not a template. A real opening to a real conversation.</strong>
              </p>

              <div className="pull-quote">
                <p>
                  Personalization was treated as a first-order variable, not an optimization layer.
                  Each message was a real opening to a real conversation.
                </p>
              </div>

              <p>
                For this engagement, we ran channels in parallel and measured conversion in real time.
              </p>

              <table className="channel-table">
                <thead>
                  <tr>
                    <th>Channel</th>
                    <th>Volume</th>
                    <th>Ranking</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="top-row">
                    <td>Cold calls</td>
                    <td>~200-250</td>
                    <td className="gold">#1</td>
                  </tr>
                  <tr>
                    <td>Direct email</td>
                    <td>~1,500</td>
                    <td className="gold">#2</td>
                  </tr>
                  <tr>
                    <td>LinkedIn</td>
                    <td>included</td>
                    <td className="gold">#3</td>
                  </tr>
                  <tr>
                    <td>Social (FB/WA)</td>
                    <td>~600</td>
                    <td className="gold">#4</td>
                  </tr>
                </tbody>
              </table>

              <p>
                Cold calls ranked first. The data set resource allocation. Result: 43+ serious
                conversations and 8 to 10 aligned operators.
              </p>
            </div>

            <div className="cards-column">
              <Link href="/stories/dino-games" className="proof-card-link">
                <div className="proof-card wide highlight">
                  <div className="card-label">Dino Games - Channel pivot</div>
                  <div className="card-metric">&lt;5% to 40%</div>
                  <div className="card-desc">
                    Response rate after shifting from email to Reddit and Twitter.
                    <strong> 3 LOIs issued in the same week.</strong>
                  </div>
                  <span className="card-tag">Week 1 to Week 3</span>
                </div>
              </Link>

              <Link href="/stories/borderless" className="proof-card-link">
                <div className="proof-card tall">
                  <div className="card-label">UK Immigration - Outreach result</div>
                  <div className="card-metric small">43+</div>
                  <div className="card-desc">
                    Serious conversations with operators in a market never approached for M and A
                    before. <strong>8 to 10 aligned operators surfaced.</strong>
                  </div>
                  <span className="card-tag">UK Immigration</span>
                </div>
              </Link>

              <Link href="/stories/runify" className="proof-card-link">
                <div className="proof-card">
                  <div className="card-label">Runify - Social vs email</div>
                  <div className="card-metric small">20-30%</div>
                  <div className="card-desc">
                    Response rate via Twitter and Reddit versus <strong>below 5% on email.</strong>
                  </div>
                  <span className="card-tag">Consumer fitness</span>
                </div>
              </Link>

              <div className="proof-card">
                <div className="card-label">Intel gathered beyond the deal</div>
                <div className="card-metric small">1,000-1,500</div>
                <div className="card-desc">
                  Operators mapped for pricing, capacity, and exit appetite through conversations
                  that never converted.
                </div>
                <span className="card-tag">Competitive intel</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`phase-panel ${activePhase === 3 ? 'active' : ''}`}>
          <div className="phase-header">
            <div className="phase-eyebrow">Phase 04</div>
            <h2 className="phase-title">Diligence and Structuring</h2>
            <p className="phase-hook">
              You are about to spend six figures on a business you have never operated. The seller
              is friendly and the numbers look clean. The version you are shown is rarely complete.
            </p>
          </div>

          <div className="phase-body wide">
            <div className="narrative">
              <p>
                Most sellers do not have a full picture of their own financials either. Historical
                accounting choices, drifted data logic, and legacy payment routing do not show up on
                summary sheets. They become your problem at close.
              </p>
              <p>
                This is not worst-case. <strong>This is a normal deal.</strong> The only way to
                find what is actually there is source-level reconstruction.
              </p>
            </div>

            <div className="findings-grid">
              <div className="finding-card">
                <div className="finding-num">60x</div>
                <div className="finding-title">Database vs actual cash - Inspire3</div>
                <div className="finding-desc">
                  A cost figure in the database was 60 times larger than actual cash leaving the
                  business. <strong>Modelling from it made the business look loss-making.</strong>
                </div>
              </div>
              <div className="finding-card">
                <div className="finding-num">57K</div>
                <div className="finding-title">Unreconciled income gap - Inspire3</div>
                <div className="finding-desc">
                  Difference between processor-level receipts and accounting records on a major
                  income line. <strong>Material and previously unspotted.</strong>
                </div>
              </div>
              <div className="finding-card">
                <div className="finding-num">38</div>
                <div className="finding-title">Transactions to wrong account - Inspire3</div>
                <div className="finding-desc">
                  Completed customer payments routing through legacy infrastructure tied to old
                  arrangements. <strong>Caught and shut down before signing.</strong>
                </div>
              </div>
            </div>

            <div className="narrative">
              <div className="pull-quote">
                <p>
                  7 material findings. 30,134 transactions validated. 99.83 percent monetary match
                  rate. Surfaced within 15 calendar days, before capital changed hands.
                </p>
              </div>
              <p>
                The diligence work was so operationally grounded that the buyer asked us to keep
                running the business as fractional CFOs.
              </p>
            </div>

            <hr className="section-divider" />

            <div className="narrative">
              <p>
                On other deals, findings looked different but the principle was the same.
                Verification before commitment.
              </p>
              <ul>
                <li>
                  <strong><Link href="/stories/dino-games" className="story-link">Dino Games</Link>:</strong> discrepancies found across payment platforms, plus
                  legacy monetization mechanics requiring shutdown before close.
                </li>
                <li>
                  <strong><Link href="/stories/runify" className="story-link">Runify</Link>:</strong> quoted MRR did not match collected cash after currency
                  and collection timing adjustments.
                </li>
                <li>
                  <strong><Link href="/stories/smartprompt" className="story-link">SmartPrompt</Link>:</strong> two LOIs terminated before closing the right asset.
                  Price looked attractive; probability-weighted downside did not.
                </li>
              </ul>
            </div>

            <div className="deal-cards-row">
              <Link href="/stories/dino-games" className="deal-card-link">
                <div className="deal-card">
                  <div className="deal-card-name">Dino Games</div>
                  <div className="deal-card-headline">44% of consideration deferred over 12 months</div>
                  <div className="deal-card-body">
                    Not price compression, <strong>risk reallocation</strong>. Seller kept headline.
                    Buyer kept downside protection.
                  </div>
                  <span className="deal-status status-closed">Closed - 39K</span>
                </div>
              </Link>
              <Link href="/stories/runify" className="deal-card-link">
                <div className="deal-card">
                  <div className="deal-card-name">Runify</div>
                  <div className="deal-card-headline">82% of consideration paid after close</div>
                  <div className="deal-card-body">
                    <strong>20K cash at close</strong> on a 110K deal, about 30K guaranteed capital at
                    risk, after revenue quality adjustments.
                  </div>
                  <span className="deal-status status-closed">Closed - 110K</span>
                </div>
              </Link>
              <Link href="/stories/smartprompt" className="deal-card-link">
                <div className="deal-card">
                  <div className="deal-card-name">SmartPrompt</div>
                  <div className="deal-card-headline">2 LOIs terminated before right close</div>
                  <div className="deal-card-body">
                    80%+ churn, zero proprietary tech, and founder dependency.
                    <strong> Momentum bias overruled by discipline.</strong>
                  </div>
                  <span className="deal-status status-killed">2 LOI<span style={{ textTransform: 'none' }}>s</span> killed</span>
                </div>
              </Link>
            </div>

            <div className="scorecard">
              <div className="scorecard-title">Diligence scorecard - across all engagements</div>
              <div className="scorecard-grid">
                <div className="sc-item">
                  <div className="sc-num gold">30,134</div>
                  <div className="sc-label">Transactions validated individually</div>
                </div>
                <div className="sc-item">
                  <div className="sc-num gold">15+</div>
                  <div className="sc-label">Material findings surfaced</div>
                </div>
                <div className="sc-item">
                  <div className="sc-num gold">15 days</div>
                  <div className="sc-label">Full DD on a $1.8M portfolio</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`phase-panel ${activePhase === 4 ? 'active' : ''}`}>
          <div className="phase-header">
            <div className="phase-eyebrow">Phase 05</div>
            <h2 className="phase-title">Execution and Close</h2>
            <p className="phase-hook">
              Getting to LOI is not the hard part. Holding discipline from LOI to close while
              pressure builds is where most deals fail quietly.
            </p>
          </div>

          <div className="phase-body wide">
            <div className="narrative">
              <p>
                We have closed across five asset classes. Execution was not paperwork, it was
                discipline: holding structure, refusing unsafe mechanics, and ensuring operational
                readiness on day one.
              </p>
            </div>

            <div className="deal-cards-row">
              <Link href="/stories/smartprompt" className="deal-card-link">
                <div className="deal-card">
                  <div className="deal-card-name">SmartPrompt</div>
                  <div className="deal-card-headline">LOI to close in 7 days. Zero post-close lag.</div>
                  <div className="deal-card-body">
                    Operator recruited in parallel with diligence.
                    <strong> Transition-ready before APA signature.</strong>
                  </div>
                  <span className="deal-status status-closed">12K - All cash - 7 days</span>
                </div>
              </Link>

              <Link href="/stories/dino-games" className="deal-card-link">
                <div className="deal-card">
                  <div className="deal-card-name">Dino Games</div>
                  <div className="deal-card-headline">Seller proposed no escrow. Flat rejection.</div>
                  <div className="deal-card-body">
                    Signed APA, inspection period, milestone releases, or no deal.
                    <strong> Safety over speed, every time.</strong>
                  </div>
                  <span className="deal-status status-closed">39K - Structured close</span>
                </div>
              </Link>

              <Link href="/stories/runify" className="deal-card-link">
                <div className="deal-card">
                  <div className="deal-card-name">Runify</div>
                  <div className="deal-card-headline">Neither opening number. Both interests met.</div>
                  <div className="deal-card-body">
                    Seller wanted 30% upfront. We opened at 20%. Final structure solved liquidity
                    timing with performance linkage.
                  </div>
                  <span className="deal-status status-closed">110K - 20K upfront</span>
                </div>
              </Link>
            </div>

            <div className="narrative">
              <div className="pull-quote">
                <p>
                  The client entered its Series A with a live growth lever worth 70K to 80K
                  annually and a repeatable framework to keep deploying.
                </p>
              </div>

              <p>
                For <Link href="/stories/borderless" className="story-link">our UK immigration client</Link>: 1,500+ operators mapped and 43+ serious conversations converted to
                a referral partnership worth <span className="inline-metric">70K-80K / yr</span>
                and an enterprise-value impact up to <span className="inline-metric">1.6M</span>.
              </p>

              <p>
                For <Link href="/stories/inspire3" className="story-link">Inspire3</Link>: 15 days, seven findings resolved, and a verified financial model from
                independently validated source data. The engagement became an ongoing operating role
                as fractional CFO.
              </p>
            </div>

            <div className="scorecard">
              <div className="scorecard-title">The full scorecard</div>
              <div className="scorecard-grid">
                <div className="sc-item">
                  <div className="sc-num gold">10,000+</div>
                  <div className="sc-label">Founders contacted</div>
                </div>
                <div className="sc-item">
                  <div className="sc-num gold">300+</div>
                  <div className="sc-label">Founder conversations conducted</div>
                </div>
                <div className="sc-item">
                  <div className="sc-num gold">8+</div>
                  <div className="sc-label">LOI<span style={{ textTransform: 'none' }}>s</span> submitted</div>
                </div>
                <div className="sc-item">
                  <div className="sc-num gold">2</div>
                  <div className="sc-label">LOI<span style={{ textTransform: 'none' }}>s</span> terminated to protect buyer</div>
                </div>
                <div className="sc-item">
                  <div className="sc-num gold">8</div>
                  <div className="sc-label">Deals closed</div>
                </div>
                <div className="sc-item">
                  <div className="sc-num gold">1</div>
                  <div className="sc-label">Client now operated as fractional CFO</div>
                </div>
              </div>
            </div>

            <div className="pull-quote" style={{ marginTop: '48px' }}>
              <p>
                We do not close deals for the sake of closing deals. We close the right ones, and
                we have walked away from enough wrong ones to know the difference.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
