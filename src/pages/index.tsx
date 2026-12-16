import { useRef, useState } from "react";
import type { GetStaticProps } from "next";
import Link from "next/link";
import KelmBorder from "../components/KelmBorder";
import KelmDivider from "../components/KelmDivider";
import KelmInitial from "../components/KelmInitial";
import type { KelmBorderHandle } from "../components/kelm-border";
import type { BlogPost } from "../types/blog";
import { getAllPosts } from "../utils/posts";

interface HomeProps {
  posts: BlogPost[];
}

type BorderSpecies = "acanthus-large" | "grape-large" | "rose-large";

const SPECIES_OPTIONS: Array<{ id: BorderSpecies; label: string }> = [
  { id: "acanthus-large", label: "Acanthus" },
  { id: "grape-large", label: "Grapevine" },
  { id: "rose-large", label: "Rose" },
];

export default function Home({ posts }: HomeProps) {
  const [activeSpecies, setActiveSpecies] = useState<BorderSpecies>("acanthus-large");
  const outerBorderRef = useRef<KelmBorderHandle | null>(null);

  return (
    <div className="folio-stage">
      <KelmBorder
        ref={outerBorderRef}
        className="folio-outer"
        species={activeSpecies}
        margin={70}
        mobileMargin={26}
        bottomRatio={1.35}
        animate
        animateSeconds={4.2}
        ink="#120f0c"
        paper="#f4edd9"
      >
        <main className="folio-sheet">
          {/* 1. Masthead */}
          <header className="masthead">
            <p className="rubric-eyebrow">San Francisco &middot; Est. MMXXV</p>
            <h1 className="gothic masthead-title">Jubilee Studio</h1>
            <p className="masthead-deck">
              Brand craft, marketing strategy, and living digital work by Eileen &amp; Calvin Jubilee
            </p>
            <nav className="masthead-nav" aria-label="Primary">
              <a href="#studio">Studio</a>
              <span className="fleuron" aria-hidden="true">&#10087;</span>
              <a href="#work">Selected Work</a>
              <span className="fleuron" aria-hidden="true">&#10087;</span>
              <a href="#journal">Journal</a>
              <span className="fleuron" aria-hidden="true">&#10087;</span>
              <a href="#contact">Contact</a>
            </nav>
          </header>

          {/* 2. Studio Introduction */}
          <section id="studio" className="opening-spread" aria-label="Introduction">
            <p>
              <KelmInitial letter="J" species="acanthus-small" size={92} seed={42} />
              ubilee Studio is the family creative practice of Eileen and Calvin Jubilee. We
              partner with independent founders, studios, and community organizations to build
              enduring brands and the marketing engines that carry them into the world.
            </p>
            <p>
              Our work marries old-world craft with modern tools: expressive typography, living
              software, and thoughtful positioning rooted in real human connection rather than
              disposable templates.
            </p>
          </section>

          {/* 3. Botanical Woodcut Frieze */}
          <KelmDivider species="grape-small" height={42} seed={17} />

          {/* 4. Offerings (Nested Kelmscott Wave Borders) */}
          <section className="section-block" aria-labelledby="offerings-heading">
            <div className="section-header">
              <p className="rubric-eyebrow">The Practice</p>
              <h2 id="offerings-heading" className="gothic section-title">
                Two Halves of the Studio
              </h2>
            </div>

            <div className="offerings-grid">
              <KelmBorder
                className="offering-frame"
                species="acanthus-small"
                margin={26}
                mobileMargin={16}
                bottomRatio={1.0}
                seed={101}
                ink="#120f0c"
                paper="#f9f4e6"
              >
                <div className="offering-card">
                  <div>
                    <p className="rubric-eyebrow">Design &amp; Systems</p>
                    <h3>Brand &amp; Craft</h3>
                    <p>
                      Visual identity systems, custom typography, generative woodcut illustration,
                      and bespoke websites built with uncommon care and technical depth.
                    </p>
                  </div>
                  <p className="offering-lead">Led by Calvin Jubilee</p>
                </div>
              </KelmBorder>

              <KelmBorder
                className="offering-frame"
                species="rose-small"
                margin={26}
                mobileMargin={16}
                bottomRatio={1.0}
                seed={202}
                ink="#120f0c"
                paper="#f9f4e6"
              >
                <div className="offering-card">
                  <div>
                    <p className="rubric-eyebrow">Growth &amp; Editorial</p>
                    <h3>Strategy &amp; Marketing</h3>
                    <p>
                      Full-service brand positioning, focused consulting sprints, ongoing marketing
                      coaching, and narrative campaigns tailored for solopreneurs.
                    </p>
                  </div>
                  <p className="offering-lead">Led by Eileen Jubilee</p>
                </div>
              </KelmBorder>
            </div>
          </section>

          {/* 5. Selected Work Ledger */}
          <section id="work" className="section-block" aria-labelledby="work-heading">
            <div className="section-header">
              <p className="rubric-eyebrow">Catalogue</p>
              <h2 id="work-heading" className="gothic section-title">
                Selected Work
              </h2>
            </div>

            <div className="work-ledger">
              <div className="work-row">
                <div>
                  <h3 className="work-client">The Fold</h3>
                  <span className="work-role">Brand Identity &amp; Playground</span>
                </div>
                <p className="work-desc">
                  Complete brand sprint, visual guidelines, custom logomarks, and an interactive
                  hosted brand playground built for a thriving neighborhood creative community.
                </p>
              </div>

              <div className="work-row">
                <div>
                  <h3 className="work-client">Cuties</h3>
                  <span className="work-role">Positioning &amp; Growth Sprint</span>
                </div>
                <p className="work-desc">
                  Focused marketing strategy and campaign sprint helping the founder sharpen her
                  offering and grow into earning her full-time income from the platform.
                </p>
              </div>

              <div className="work-row">
                <div>
                  <h3 className="work-client">ListList</h3>
                  <span className="work-role">In-House Studio Product</span>
                </div>
                <p className="work-desc">
                  A joyful, social wishlist and gifting app designed and built under Jubilee Studio
                  for families curating and sharing thoughtful gifts year-round.
                </p>
              </div>
            </div>
          </section>

          {/* 6. Inverted Ink Contact Folio */}
          <section id="contact" className="contact-section" aria-labelledby="contact-heading">
            <KelmBorder
              species="rose-large"
              margin={46}
              mobileMargin={22}
              bottomRatio={1.15}
              seed={303}
              ink="#f4edd9"
              paper="#120f0c"
            >
              <div className="inverted-cta">
                <p className="rubric-eyebrow">Commissions &amp; Sprints</p>
                <h2 id="contact-heading" className="gothic">
                  Work With Us
                </h2>
                <p>
                  We take on a small number of brand design, marketing strategy, and consulting
                  sprint engagements each season. Write to us with what you&rsquo;re building.
                </p>
                <a
                  href="mailto:eileen@jubil.ee?subject=Working%20with%20Jubilee%20Studio"
                  className="folio-button"
                >
                  Write to eileen@jubil.ee
                </a>
              </div>
            </KelmBorder>
          </section>

          {/* 7. Family Journal & Newsletters */}
          <section id="journal" className="section-block" aria-labelledby="journal-heading">
            <div className="section-header">
              <p className="rubric-eyebrow">Letters &amp; Dispatches</p>
              <h2 id="journal-heading" className="gothic section-title">
                The Family Journal
              </h2>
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

          {/* 8. Colophon & Interactive Species Switcher */}
          <footer className="colophon">
            <p className="colophon-note">
              Set in UnifrakturMaguntia &amp; EB Garamond. Procedural floral borders drawn live in
              Rust &amp; WebAssembly via{" "}
              <a
                href="https://github.com/seeddisperser/kelmscott-borders"
                target="_blank"
                rel="noreferrer"
              >
                kelmscott-borders
              </a>
              .
            </p>
            <div className="colophon-controls" aria-label="Border controls">
              {SPECIES_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveSpecies(option.id)}
                  className={`species-btn ${
                    activeSpecies === option.id ? "species-btn--active" : ""
                  }`}
                >
                  {option.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => outerBorderRef.current?.replay()}
                className="species-btn"
              >
                Regrow &#8635;
              </button>
            </div>
          </footer>
        </main>
      </KelmBorder>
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
