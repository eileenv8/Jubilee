import { Fragment, useRef, useState } from "react";
import type { GetStaticProps } from "next";
import Link from "next/link";
import KelmBorder from "../components/KelmBorder";
import type { KelmBorderHandle } from "../components/kelm-border";
import type { BlogPost } from "../types/blog";
import { getAllPosts } from "../utils/posts";

interface HomeProps {
  posts: BlogPost[];
}

type BorderSpecies = "acanthus-large" | "grape-large" | "rose-large";

const SPECIES_OPTIONS: Array<{ id: BorderSpecies; label: string }> = [
  { id: "acanthus-large", label: "01 acanthus" },
  { id: "grape-large", label: "02 grapevine" },
  { id: "rose-large", label: "03 rose" },
];

export default function Home({ posts }: HomeProps) {
  const [activeSpecies, setActiveSpecies] = useState<BorderSpecies>("acanthus-large");
  const outerBorderRef = useRef<KelmBorderHandle | null>(null);

  return (
    <div className="folio-stage">
      <div className="folio-frame-wrap">
        <div className="border-toggle-dock" role="toolbar" aria-label="Generative border style">
          <span className="toggle-bracket" aria-hidden="true">[</span>
          {SPECIES_OPTIONS.map((option, idx) => (
            <Fragment key={option.id}>
              {idx > 0 && (
                <span className="toggle-dot" aria-hidden="true">&middot;</span>
              )}
              <button
                type="button"
                aria-pressed={activeSpecies === option.id}
                onClick={() => setActiveSpecies(option.id)}
                className={`species-btn ${
                  activeSpecies === option.id ? "species-btn--active" : ""
                }`}
              >
                {option.label}
              </button>
            </Fragment>
          ))}
          <span className="toggle-slash" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => outerBorderRef.current?.replay()}
            className="species-btn species-btn--regrow"
          >
            &#123; regrow &#8635; &#125;
          </button>
          <span className="toggle-slash" aria-hidden="true">/</span>
          <a
            href="https://github.com/seeddisperser/kelmscott-borders"
            target="_blank"
            rel="noreferrer"
            className="species-btn toggle-git-link"
          >
            git &#8599;
          </a>
          <span className="toggle-bracket" aria-hidden="true">]</span>
        </div>

        <KelmBorder
          ref={outerBorderRef}
          className="folio-outer"
          species={activeSpecies}
          margin={64}
          mobileMargin={22}
          bottomRatio={1.2}
          animate
          animateSeconds={3.6}
          ink="#090909"
          paper="#f4f3ef"
        >
          <main className="folio-sheet">
            {/* 1. Masthead */}
            <header className="masthead">
              <p className="eyebrow">San Francisco &middot; Est. MMXXV</p>
              <h1 className="gothic masthead-title">Jubilee Studio</h1>
              <nav className="masthead-nav" aria-label="Primary">
                <a href="#studio">Studio</a>
                <span className="nav-sep" aria-hidden="true">&middot;</span>
                <a href="#work">Selected Work</a>
                <span className="nav-sep" aria-hidden="true">&middot;</span>
                <a href="#journal">Journal</a>
                <span className="nav-sep" aria-hidden="true">&middot;</span>
                <a href="#contact">Contact</a>
              </nav>
            </header>

            {/* 2. Studio Introduction */}
            <section id="studio" className="opening-spread" aria-label="Introduction">
              <p>
                Jubilee Studio is the family creative practice of{" "}
                <a
                  href="https://eileen.jubil.ee"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-person-link"
                >
                  Eileen
                </a>{" "}
                and{" "}
                <a
                  href="https://calvin.ooo"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-person-link"
                >
                  Calvin
                </a>{" "}
                Jubilee. We partner with independent founders, studios, and community third spaces
                on brand identity, marketing strategy, and spatial design.
              </p>
              <p>
                We are also practicing artists and makers &mdash; blending old-world craft,
                generative systems, and tactile physical work across client engagements and private
                commissions.
              </p>
            </section>

            {/* 3. Selected Work Ledger */}
            <section id="work" className="section-block" aria-labelledby="work-heading">
              <div className="section-header">
                <h2 id="work-heading" className="gothic section-title">
                  Selected Work
                </h2>
              </div>

              <div className="work-ledger">
                <div className="work-row">
                  <span className="mono-index">01</span>
                  <div>
                    <h3 className="work-client">The Fold</h3>
                    <span className="work-role">Brand Identity &amp; Playground</span>
                  </div>
                  <p className="work-desc">
                    Complete brand sprint, visual guidelines, custom logomarks, and an interactive
                    hosted brand playground built for a thriving neighborhood creative community.
                  </p>
                  <span className="work-arrow" aria-hidden="true">&#8599;</span>
                </div>

                <div className="work-row">
                  <span className="mono-index">02</span>
                  <div>
                    <h3 className="work-client">Cuties</h3>
                    <span className="work-role">Positioning &amp; Growth Sprint</span>
                  </div>
                  <p className="work-desc">
                    Focused marketing strategy and campaign sprint helping the founder sharpen her
                    offering and grow into earning her full-time income from the platform.
                  </p>
                  <span className="work-arrow" aria-hidden="true">&#8599;</span>
                </div>

                <div className="work-row">
                  <span className="mono-index">03</span>
                  <div>
                    <h3 className="work-client">ListList</h3>
                    <span className="work-role">In-House Studio Product</span>
                  </div>
                  <p className="work-desc">
                    A joyful, social wishlist and gifting app designed and built under Jubilee
                    Studio for families curating and sharing thoughtful gifts year-round.
                  </p>
                  <span className="work-arrow" aria-hidden="true">&#8599;</span>
                </div>
              </div>
            </section>

            {/* 4. Contact */}
            <section id="contact" className="contact-section" aria-labelledby="contact-heading">
              <div className="contact-panel">
                <p className="eyebrow eyebrow--verm">Commissions &amp; Sprints</p>
                <h2 id="contact-heading" className="gothic">
                  Work With Us
                </h2>
                <p>
                  We take on a focused slate of brand design, marketing strategy, third-space
                  design, and art commissions each season. Write to us with what you&rsquo;re
                  building.
                </p>
                <a
                  href="mailto:eileen@jubil.ee?subject=Working%20with%20Jubilee%20Studio"
                  className="folio-button"
                >
                  Write to eileen@jubil.ee
                </a>
              </div>
            </section>

            {/* 5. Family Journal & Newsletters */}
            <section id="journal" className="section-block" aria-labelledby="journal-heading">
              <div className="section-header">
                <h2 id="journal-heading" className="gothic section-title">
                  The Family Journal
                </h2>
                <p className="eyebrow">Letters &amp; Dispatches</p>
              </div>

              <ul className="journal-list">
                {posts.map((post) => (
                  <li key={post.slug} className="journal-item">
                    <Link href={`/posts/${post.slug}`} className="journal-link">
                      <span className="journal-title">{post.title}</span>
                      <time className="journal-meta">
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                      {post.description && (
                        <span className="journal-excerpt">{post.description}</span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* 6. Minimal Colophon */}
            <footer className="colophon">
              <span>
                Procedural borders compiled from Rust &amp; WebAssembly via{" "}
                <a
                  href="https://github.com/seeddisperser/kelmscott-borders"
                  target="_blank"
                  rel="noreferrer"
                >
                  kelmscott-borders
                </a>
                .
              </span>
              <span>
                Jubilee Studio &middot; San Francisco &middot;{" "}
                <Link href="/concepts">Explore design concepts &rarr;</Link>
              </span>
            </footer>
          </main>
        </KelmBorder>
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const posts = getAllPosts();

  return {
    props: {
      posts,
    },
  };
};
