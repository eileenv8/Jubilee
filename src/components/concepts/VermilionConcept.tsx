import { Fragment, useRef, useState } from "react";
import Link from "next/link";
import KelmBorder from "../KelmBorder";
import type { KelmBorderHandle } from "../kelm-border";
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

export default function VermilionConcept({ posts }: ConceptProps) {
  const [species, setSpecies] = useState<BorderSpecies>("rose-large");
  const borderRef = useRef<KelmBorderHandle | null>(null);

  return (
    <div className="concept-shell verm-stage">
      <div className="verm-frame-wrap">
        {/* Stylized Kelmscott Mono toggle with electric vermilion active indicator */}
        <div className="border-toggle-dock verm-toggle-dock" role="toolbar" aria-label="Generative border style">
          <span className="toggle-bracket" aria-hidden="true">[</span>
          {SPECIES_OPTIONS.map((opt, idx) => (
            <Fragment key={opt.id}>
              {idx > 0 && <span className="toggle-dot" aria-hidden="true">&middot;</span>}
              <button
                type="button"
                aria-pressed={species === opt.id}
                onClick={() => setSpecies(opt.id)}
                className={`species-btn ${species === opt.id ? "verm-btn--active" : "verm-btn"}`}
              >
                {opt.label}
              </button>
            </Fragment>
          ))}
          <span className="toggle-slash" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => borderRef.current?.replay()}
            className="species-btn verm-btn--regrow"
          >
            &#123; regrow &#8635; &#125;
          </button>
          <span className="toggle-bracket" aria-hidden="true">]</span>
        </div>

        <KelmBorder
          ref={borderRef}
          className="verm-outer"
          species={species}
          margin={62}
          mobileMargin={22}
          bottomRatio={1.2}
          animate
          animateSeconds={3.4}
          ink="#080808"
          paper="#f7f6f2"
        >
          <main className="verm-sheet">
            <header className="verm-masthead">
              <div className="verm-proof-pill">
                <span className="verm-dot" aria-hidden="true" />
                <span>ACCEPTING Q1 COMMISSIONS</span>
              </div>
              <h1 className="gothic verm-title">Jubilee Studio</h1>
              <p className="verm-deck">
                Brand craft, marketing strategy, and living digital work by Eileen &amp; Calvin Jubilee
              </p>
              <nav className="verm-nav" aria-label="Primary">
                <a href="#verm-studio">Studio</a>
                <span aria-hidden="true">&middot;</span>
                <a href="#verm-work">Selected Work</a>
                <span aria-hidden="true">&middot;</span>
                <a href="#verm-journal">Journal</a>
                <span aria-hidden="true">&middot;</span>
                <a href="#verm-contact">Contact</a>
              </nav>
            </header>

            <section id="verm-studio" className="verm-intro">
              <p>
                We are a monochrome darkroom for modern craft: Calvin Jubilee builds tactile
                identities, custom typefaces, and procedural systems; Eileen Jubilee shapes
                positioning, narrative campaigns, and founder marketing sprints.
              </p>
            </section>

            <section className="verm-practice" aria-label="Studio disciplines">
              <div className="verm-card">
                <span className="verm-card-code">01 / CALVIN JUBILEE</span>
                <h2 className="gothic">Brand &amp; Craft</h2>
                <p>
                  Visual identity systems, custom typography, generative woodcut borders, and
                  living web craft built without disposable templates.
                </p>
              </div>
              <div className="verm-card">
                <span className="verm-card-code">02 / EILEEN JUBILEE</span>
                <h2 className="gothic">Strategy &amp; Marketing</h2>
                <p>
                  Full-service brand positioning, consulting sprints, and marketing coaching for
                  independent founders and community spaces.
                </p>
              </div>
            </section>

            <section id="verm-work" className="verm-work">
              <div className="verm-section-head">
                <h2 className="gothic">Selected Work</h2>
                <span className="verm-section-code">INDEX / 01&ndash;03</span>
              </div>

              <div className="verm-ledger">
                <div className="verm-row">
                  <span className="verm-row-idx">01</span>
                  <div>
                    <h3 className="verm-row-title">The Fold</h3>
                    <span className="verm-row-role">Brand Identity &amp; Living Playground</span>
                  </div>
                  <p className="verm-row-desc">
                    Visual identity, 20 custom logomarks, and an interactive browser brand
                    playground for a San Francisco creative space.
                  </p>
                  <span className="verm-row-arrow" aria-hidden="true">&#8599;</span>
                </div>

                <div className="verm-row">
                  <span className="verm-row-idx">02</span>
                  <div>
                    <h3 className="verm-row-title">Cuties</h3>
                    <span className="verm-row-role">Positioning &amp; Growth Sprint</span>
                  </div>
                  <p className="verm-row-desc">
                    Strategic positioning and growth sprint supporting the founder&rsquo;s shift to
                    full-time income on her platform.
                  </p>
                  <span className="verm-row-arrow" aria-hidden="true">&#8599;</span>
                </div>

                <div className="verm-row">
                  <span className="verm-row-idx">03</span>
                  <div>
                    <h3 className="verm-row-title">ListList</h3>
                    <span className="verm-row-role">In-House Studio Product</span>
                  </div>
                  <p className="verm-row-desc">
                    A curated social wishlist and gifting product conceived, designed, and built at
                    Jubilee Studio.
                  </p>
                  <span className="verm-row-arrow" aria-hidden="true">&#8599;</span>
                </div>
              </div>
            </section>

            <section id="verm-contact" className="verm-contact">
              <span className="verm-card-code">DIRECT INQUIRIES</span>
              <h2 className="gothic">Start a Conversation</h2>
              <p>
                Tell us what you&rsquo;re building &mdash; we take on a focused slate of brand and
                marketing engagements each season.
              </p>
              <a
                href="mailto:eileen@jubil.ee?subject=Working%20with%20Jubilee%20Studio"
                className="verm-cta"
              >
                Write to eileen@jubil.ee
              </a>
            </section>

            <section id="verm-journal" className="verm-journal">
              <div className="verm-section-head">
                <h2 className="gothic">The Family Journal</h2>
                <span className="verm-section-code">LETTERS</span>
              </div>
              <ul className="verm-journal-list">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/posts/${post.slug}`} className="verm-journal-link">
                      <span className="verm-journal-title">{post.title}</span>
                      <time className="verm-journal-date">
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </main>
        </KelmBorder>
      </div>
    </div>
  );
}
