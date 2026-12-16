import { Fragment, useState } from "react";
import Link from "next/link";
import KelmPanelRail from "../KelmPanelRail";
import type { BlogPost } from "../../types/blog";

interface ConceptProps {
  posts: BlogPost[];
}

type BorderSpecies = "acanthus-large" | "grape-large" | "rose-large";

const SPECIES_OPTIONS: Array<{ id: BorderSpecies; label: string }> = [
  { id: "acanthus-large", label: "01 acanthus" },
  { id: "grape-large", label: "02 grapevine" },
  { id: "rose-large", label: "03 rose" },
];

export default function ArchitecturalConcept({ posts }: ConceptProps) {
  const [species, setSpecies] = useState<BorderSpecies>("acanthus-large");
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="concept-shell arch-stage">
      <div className="arch-frame">
        {/* Stylized Kelmscott Mono toggle straddling the top architectural grid line */}
        <div className="border-toggle-dock arch-toggle-dock" role="toolbar" aria-label="Botanical spine style">
          <span className="toggle-bracket" aria-hidden="true">[</span>
          {SPECIES_OPTIONS.map((opt, idx) => (
            <Fragment key={opt.id}>
              {idx > 0 && <span className="toggle-dot" aria-hidden="true">&middot;</span>}
              <button
                type="button"
                aria-pressed={species === opt.id}
                onClick={() => setSpecies(opt.id)}
                className={`species-btn ${species === opt.id ? "species-btn--active" : ""}`}
              >
                {opt.label}
              </button>
            </Fragment>
          ))}
          <span className="toggle-slash" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="species-btn species-btn--regrow"
          >
            &#123; regrow &#8635; &#125;
          </button>
          <span className="toggle-bracket" aria-hidden="true">]</span>
        </div>

        {/* Left Botanical Spine */}
        <aside className="arch-spine">
          <KelmPanelRail
            species={species}
            seed={11}
            ink="#090909"
            paper="#f5f5f3"
            animate
            animateSeconds={3.2}
            unit={52}
            maxScrolls={22}
            density={0.9}
            replayKey={replayKey}
            className="arch-rail"
          />
        </aside>

        {/* Right Swiss Architectural Grid */}
        <main className="arch-canvas">
          <header className="arch-topbar">
            <span>JUBILEE STUDIO</span>
            <span>37.7749&deg; N / 122.4194&deg; W</span>
            <span>EST. MMXXV</span>
          </header>

          <section className="arch-hero">
            <p className="arch-wordmark gothic">Jubilee Studio</p>
            <h1 className="arch-headline">Enduring craft for independent founders.</h1>
            <p className="arch-subcopy">
              The family creative practice of Eileen and Calvin Jubilee. We build distinctive
              visual identities, living software, and durable marketing systems &mdash; pairing
              old-world craft with Swiss structural clarity.
            </p>
          </section>

          <section className="arch-practice" aria-label="Studio practice">
            <div className="arch-cell">
              <div className="arch-cell-head">
                <span className="arch-num">01 /</span>
                <span className="arch-tag">DESIGN &amp; SYSTEMS</span>
              </div>
              <h2 className="arch-cell-title">Brand &amp; Craft</h2>
              <p className="arch-cell-body">
                Visual identity systems, custom typography, generative illustration, and bespoke
                websites engineered for longevity. Led by Calvin Jubilee.
              </p>
            </div>

            <div className="arch-cell">
              <div className="arch-cell-head">
                <span className="arch-num">02 /</span>
                <span className="arch-tag">GROWTH &amp; EDITORIAL</span>
              </div>
              <h2 className="arch-cell-title">Strategy &amp; Marketing</h2>
              <p className="arch-cell-body">
                Sharp brand positioning, focused consulting sprints, ongoing marketing coaching,
                and narrative campaigns for solopreneurs. Led by Eileen Jubilee.
              </p>
            </div>
          </section>

          <section className="arch-table-section" aria-label="Selected work">
            <div className="arch-section-bar">
              <span>SELECTED WORK</span>
              <span>CATALOGUE / 01&ndash;03</span>
            </div>

            <div className="arch-table">
              <div className="arch-row">
                <span className="arch-num">01</span>
                <span className="arch-row-client">The Fold</span>
                <span className="arch-row-scope">Brand Identity &amp; Living Playground</span>
                <p className="arch-row-desc">
                  Visual guidelines, 20 custom logomarks, and a generative browser design tool for
                  a San Francisco collective.
                </p>
              </div>

              <div className="arch-row">
                <span className="arch-num">02</span>
                <span className="arch-row-client">Cuties</span>
                <span className="arch-row-scope">Positioning &amp; Growth Sprint</span>
                <p className="arch-row-desc">
                  Focused positioning and launch sprint helping the founder transition to full-time
                  platform income.
                </p>
              </div>

              <div className="arch-row">
                <span className="arch-num">03</span>
                <span className="arch-row-client">ListList</span>
                <span className="arch-row-scope">In-House Studio Product</span>
                <p className="arch-row-desc">
                  A social wishlist and thoughtful gifting platform designed and built inside Jubilee
                  Studio.
                </p>
              </div>
            </div>
          </section>

          <section className="arch-bottom-split">
            <div className="arch-split-col">
              <div className="arch-section-bar">
                <span>FAMILY JOURNAL</span>
                <span>DISPATCHES</span>
              </div>
              <ul className="arch-journal-list">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/posts/${post.slug}`} className="arch-journal-link">
                      <span className="arch-journal-title">{post.title}</span>
                      <span className="arch-num">
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                        })}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="arch-split-col">
              <div className="arch-section-bar">
                <span>COMMISSIONS</span>
                <span>SAN FRANCISCO</span>
              </div>
              <p className="arch-contact-copy">
                Taking on select brand design and marketing sprint engagements each season.
              </p>
              <a
                href="mailto:eileen@jubil.ee?subject=Working%20with%20Jubilee%20Studio"
                className="arch-cta-btn"
              >
                eileen@jubil.ee &rarr;
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
