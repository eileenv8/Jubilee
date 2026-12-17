/* eslint-disable @next/next/no-img-element */
import Head from "next/head";
import Link from "next/link";
import KelmBorder from "../../components/KelmBorder";

const PLAYGROUND_URL = "https://fold-brand-playground.vercel.app/";

const MARKS: Array<{ src: string; label: string; bg: string }> = [
  { src: "/work/the-fold/marks/fold-mark-01.svg", label: "Mark 01 · Paper", bg: "#FFF9F1" },
  { src: "/work/the-fold/marks/fold-mark-04.svg", label: "Mark 04 · Blue Wash", bg: "#C3DAFF" },
  { src: "/work/the-fold/marks/fold-mark-07.svg", label: "Mark 07 · Green Tint", bg: "#B9E3BB" },
  { src: "/work/the-fold/marks/fold-mark-11.svg", label: "Mark 11 · Orange Tint", bg: "#FFCEAB" },
  { src: "/work/the-fold/marks/fold-mark-15.svg", label: "Mark 15 · Oxblood Tint", bg: "#F4CFD5" },
  { src: "/work/the-fold/marks/fold-mark-19.svg", label: "Mark 19 · Warm Stock", bg: "#F8F3EC" },
];

const PALETTE: Array<{ name: string; role: string; hex: string; lightText?: boolean }> = [
  { name: "Paper 50", role: "Base paper ground", hex: "#FFF9F1" },
  { name: "Blue 500", role: "Primary", hex: "#5281EC", lightText: true },
  { name: "Green 400", role: "Secondary", hex: "#45B569" },
  { name: "Orange 400", role: "Signal & accent", hex: "#FF761E" },
  { name: "Oxblood 900", role: "Deep register", hex: "#53011C", lightText: true },
  { name: "Paper 950", role: "Deep ink", hex: "#1A1401", lightText: true },
];

const COMMUNITY_IMAGES = [
  { src: "/work/the-fold/images/community-01.jpg", alt: "Members gathering inside The Fold community space" },
  { src: "/work/the-fold/images/community-02.jpg", alt: "Neighborhood table and creative session at The Fold" },
  { src: "/work/the-fold/images/community-03.jpg", alt: "Evening gathering at The Fold in San Francisco" },
];

const TEXTURE_AND_DRAWINGS = [
  { src: "/work/the-fold/images/paint-01.jpg", alt: "Hand-painted pigment study for The Fold", paper: false },
  { src: "/work/the-fold/images/paint-04.jpg", alt: "Layered gouache surface texture for The Fold", paper: false },
  { src: "/work/the-fold/images/paint-07.jpg", alt: "Painterly wash backdrop used in flyer templates", paper: false },
  { src: "/work/the-fold/images/drawing-01.png", alt: "Hand-drawn ink spot illustration for The Fold", paper: true },
  { src: "/work/the-fold/images/drawing-03.png", alt: "Botanical ink line drawing for community flyers", paper: true },
  { src: "/work/the-fold/images/drawing-05.png", alt: "Tactile studio object ink drawing for The Fold", paper: true },
];

const GUIDELINE_SLIDES: Array<{ src: string; alt: string; caption: string; wide?: boolean }> = [
  {
    src: "/work/the-fold/guidelines/01-cover.jpg",
    alt: "Brand Guidelines title slide in orange on oxblood",
    caption: "Brand guidelines",
    wide: true,
  },
  {
    src: "/work/the-fold/guidelines/02-overlapping-connection.jpg",
    alt: "Overlapping blue, orange and green riso squares titled Overlapping connection",
    caption: "Roots · Overlapping connection",
  },
  {
    src: "/work/the-fold/guidelines/03-type.jpg",
    alt: "Type scale from Quilted space-time down to small caps labels",
    caption: "Type · Hierarchy",
  },
  {
    src: "/work/the-fold/guidelines/04-color-ramps.jpg",
    alt: "Five color ramps for paper, blue, green, orange and oxblood, steps 50 to 950",
    caption: "Color · Five ramps",
  },
  {
    src: "/work/the-fold/guidelines/05-generative-forms.jpg",
    alt: "Generated wireframe meshes, wobbling circles on grids and isometric blocks",
    caption: "Assets · Generative forms",
  },
  {
    src: "/work/the-fold/guidelines/06-dithered-surfaces.jpg",
    alt: "Eighteen dithered surfaces folding like cloth",
    caption: "Assets · Dithered surfaces",
  },
  {
    src: "/work/the-fold/guidelines/07-posters-and-jacket.jpg",
    alt: "Riso event posters on a wall and an orange work jacket with the FOLD patch",
    caption: "Application · Posters & workwear",
  },
  {
    src: "/work/the-fold/guidelines/08-storefront-and-flags.jpg",
    alt: "Storefront with the FOLD mark on the window and colored fabric flags on a line",
    caption: "Application · Storefront & flags",
  },
  {
    src: "/work/the-fold/guidelines/09-website.jpg",
    alt: "Website mockup with the headline Affirmative Futures",
    caption: "Application · Website",
  },
];

export default function TheFoldPortfolioPage() {
  return (
    <div className="folio-stage">
      <Head>
        <title>The Fold — Jubilee Studio</title>
        <meta
          name="description"
          content="Program design, brand identity, logomarks, and generative design tooling for The Fold in San Francisco by Jubilee Studio."
        />
      </Head>

      <div className="folio-frame-wrap">
        <KelmBorder
          className="folio-outer"
          species="acanthus-large"
          margin={58}
          mobileMargin={22}
          bottomRatio={1.2}
          animate
          animateSeconds={3.6}
          ink="#090909"
          paper="#f4f3ef"
        >
          <article className="folio-sheet folio-sheet--case">
            <div className="article-topbar">
              <Link href="/" className="back-link">
                &larr; Jubilee Studio
              </Link>
              <span className="eyebrow eyebrow--verm">Selected Work &middot; 01</span>
            </div>

            <header className="article-header case-header">
              <p className="eyebrow">Program Design, Brand Identity &amp; Generative Tooling &middot; San Francisco</p>
              <h1 className="gothic article-title">The Fold</h1>
              <p className="case-lead">
                Eileen prototyped and ran an event-host cooperative membership program for The Fold
                in the Mission District. Calvin led brand identity development &mdash; spanning visual
                guidelines, 20 custom logomarks, painted and drawn visual assets, and an interactive
                template playground built so anyone in the community can make posters that stay
                on-brand by construction.
              </p>
              <div className="case-actions">
                <a
                  href={PLAYGROUND_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="folio-button"
                >
                  Open Brand Playground &#8599;
                </a>
                <Link href="/#contact" className="case-secondary-link">
                  Commission similar work &rarr;
                </Link>
              </div>
            </header>

            {/* 01 · Interactive Brand Playground */}
            <section className="case-section" aria-labelledby="case-playground">
              <div className="case-section-head">
                <span className="mono-index">01</span>
                <div>
                  <h2 id="case-playground" className="gothic case-section-title">
                    Interactive Brand Playground
                  </h2>
                  <p className="eyebrow">Community-Owned Design System &amp; Flyer Engine</p>
                </div>
              </div>

              <p className="case-copy">
                Rather than handing off static slides that drift over time, we encoded the brand
                canon into a live canvas tool: seeded algorithmic textures, curated color pairs,
                duotone vintage plates, hand-drawn ink spots, and exportable formats for posters,
                slides, and social announcements.
              </p>

              <a
                href={PLAYGROUND_URL}
                target="_blank"
                rel="noreferrer"
                className="case-preview-frame"
              >
                <img
                  src="/work/the-fold/playground-preview.png"
                  alt="Live screenshot of The Fold Brand Playground web application"
                />
                <span className="case-preview-caption">
                  fold-brand-playground.vercel.app &mdash; Launch live generative canvas &#8599;
                </span>
              </a>
            </section>

            {/* 02 · Brand Guidelines */}
            <section className="case-section" aria-labelledby="case-guidelines">
              <div className="case-section-head">
                <span className="mono-index">02</span>
                <div>
                  <h2 id="case-guidelines" className="gothic case-section-title">
                    Brand Guidelines
                  </h2>
                  <p className="eyebrow">Roots, Type, Color, Assets &amp; Application</p>
                </div>
              </div>

              <p className="case-copy">
                Selected pages from the guideline deck. Three principles shaped the work:
                emergence, overlapping connection, and finding synthesis between organic and
                algorithmic forms. The palette follows printmaking, where two inks laid over each
                other make a third.
              </p>

              <div className="case-slides-grid">
                {GUIDELINE_SLIDES.map((slide) => (
                  <figure
                    key={slide.src}
                    className={`case-slide ${slide.wide ? "case-slide--wide" : ""}`}
                  >
                    <img src={slide.src} alt={slide.alt} loading="lazy" />
                    <figcaption className="case-slide-caption">{slide.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            {/* 03 · Logomarks & Modular Identity */}
            <section className="case-section" aria-labelledby="case-marks">
              <div className="case-section-head">
                <span className="mono-index">03</span>
                <div>
                  <h2 id="case-marks" className="gothic case-section-title">
                    Logomarks &amp; Modular Identity
                  </h2>
                  <p className="eyebrow">20 Variations Anchored by Denim Heavy</p>
                </div>
              </div>

              <p className="case-copy">
                The Fold&rsquo;s identity shifts form across print, signage, and digital ephemera while
                staying recognizable through a family of twenty custom wordmarks and tactile paper
                registers.
              </p>

              <figure className="case-overview-frame">
                <img
                  src="/work/the-fold/fold-logomark-overview.png"
                  alt="Overview sheet of The Fold modular logomarks"
                />
              </figure>

              <div className="case-marks-grid">
                {MARKS.map((mark) => (
                  <div
                    key={mark.src}
                    className="case-mark-tile"
                    style={{ backgroundColor: mark.bg }}
                  >
                    <img src={mark.src} alt={mark.label} />
                    <span className="case-mark-label">{mark.label}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 04 · Color & Typography Canon */}
            <section className="case-section" aria-labelledby="case-canon">
              <div className="case-section-head">
                <span className="mono-index">04</span>
                <div>
                  <h2 id="case-canon" className="gothic case-section-title">
                    Color &amp; Typography Canon
                  </h2>
                  <p className="eyebrow">Five Overprint Ramps &middot; Denim Heavy, Figtree &amp; Fira Code</p>
                </div>
              </div>

              <div className="case-palette-grid">
                {PALETTE.map((swatch) => (
                  <div
                    key={swatch.name}
                    className={`case-swatch ${swatch.lightText ? "case-swatch--light" : ""}`}
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span className="case-swatch-hex">{swatch.hex}</span>
                    <div>
                      <strong className="case-swatch-name">{swatch.name}</strong>
                      <span className="case-swatch-role">{swatch.role}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="case-type-spec">
                <div>
                  <p className="eyebrow">Logomark Display</p>
                  <p className="case-copy">
                    <strong>Denim Heavy</strong> (Displaay, dedicated Logo license) reserved
                    exclusively for the F O L D logomark letterforms.
                  </p>
                </div>
                <div>
                  <p className="eyebrow">Editorial &amp; Technical UI</p>
                  <p className="case-copy">
                    <strong>Figtree</strong> for headlines and readable community copy paired with{" "}
                    <strong>Fira Code</strong> for dates, indices, and poster metadata.
                  </p>
                </div>
              </div>
            </section>

            {/* 05 · Visual World */}
            <section className="case-section" aria-labelledby="case-world">
              <div className="case-section-head">
                <span className="mono-index">05</span>
                <div>
                  <h2 id="case-world" className="gothic case-section-title">
                    Visual World
                  </h2>
                  <p className="eyebrow">Community Photography, Gouache Grounds &amp; Ink Linework</p>
                </div>
              </div>

              <div className="case-media-grid">
                {COMMUNITY_IMAGES.map((item) => (
                  <div key={item.src} className="case-media-tile">
                    <img src={item.src} alt={item.alt} loading="lazy" />
                  </div>
                ))}
                {TEXTURE_AND_DRAWINGS.map((item) => (
                  <div
                    key={item.src}
                    className={`case-media-tile ${item.paper ? "case-media-tile--paper" : ""}`}
                  >
                    <img src={item.src} alt={item.alt} loading="lazy" />
                  </div>
                ))}
              </div>
            </section>

            {/* 06 · Cooperative Program Design */}
            <section className="case-section" aria-labelledby="case-ops">
              <div className="case-section-head">
                <span className="mono-index">06</span>
                <div>
                  <h2 id="case-ops" className="gothic case-section-title">
                    Cooperative Program &amp; Operations
                  </h2>
                  <p className="eyebrow">Event-Host Membership Prototype &middot; Mission District</p>
                </div>
              </div>

              <p className="case-copy">
                Alongside the visual identity, Eileen designed and ran an event-host cooperative
                membership program &mdash; structuring host onboarding, shared stewardship rhythms,
                and community programming so members could actively co-create the third space rather
                than passively rent desks.
              </p>
            </section>

            <footer className="colophon">
              <span>
                <Link href="/#work">&larr; Back to Selected Work</Link>
              </span>
              <span>
                <a href={PLAYGROUND_URL} target="_blank" rel="noreferrer">
                  fold-brand-playground.vercel.app &#8599;
                </a>
              </span>
            </footer>
          </article>
        </KelmBorder>
      </div>
    </div>
  );
}
