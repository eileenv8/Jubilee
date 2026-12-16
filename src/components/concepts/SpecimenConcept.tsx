import { Fragment, useRef, useState } from "react";
import Link from "next/link";
import KelmBorder from "../KelmBorder";
import type { KelmBorderHandle } from "../kelm-border";
import type { BlogPost } from "../../types/blog";

interface ConceptProps {
  posts: BlogPost[];
}

type BorderSpecies = "acanthus-large" | "grape-large" | "rose-large";

interface SpecimenPlate {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  defaultSpecies: BorderSpecies;
  defaultSeed: number;
  eyebrow: string;
  headline: string;
  body: string[];
  meta: Array<{ label: string; value: string }>;
  cta?: { label: string; href: string };
}

const PLATES: SpecimenPlate[] = [
  {
    id: "studio",
    num: "01",
    title: "The Studio",
    subtitle: "Practice & ethos",
    defaultSpecies: "acanthus-large",
    defaultSeed: 108,
    eyebrow: "PLATE 01 · PRACTICE",
    headline: "Jubilee Studio",
    body: [
      "A family creative practice by Eileen and Calvin Jubilee in San Francisco. We work with independent founders and community spaces to build brands that carry weight.",
      "Calvin leads visual identity, custom typography, and generative systems; Eileen leads brand positioning, marketing strategy, and coaching sprints.",
    ],
    meta: [
      { label: "Design & Systems", value: "Calvin Jubilee" },
      { label: "Strategy & Growth", value: "Eileen Jubilee" },
      { label: "Medium", value: "Rust + WebAssembly" },
    ],
  },
  {
    id: "fold",
    num: "02",
    title: "The Fold",
    subtitle: "Brand & playground",
    defaultSpecies: "grape-large",
    defaultSeed: 214,
    eyebrow: "PLATE 02 · CLIENT WORK",
    headline: "The Fold",
    body: [
      "Full brand identity sprint for a San Francisco collective, event space, and cafe — built around a living visual language where the grid meets analog imperfection.",
      "Delivered a 34-page guidelines deck, 20 organic logomarks, procedural pattern engines, and a browser-based brand playground.",
    ],
    meta: [
      { label: "Scope", value: "Identity + Web Tool" },
      { label: "Deliverables", value: "20 Marks · 5 Ramps · Playground" },
    ],
  },
  {
    id: "cuties",
    num: "03",
    title: "Cuties",
    subtitle: "Positioning sprint",
    defaultSpecies: "rose-large",
    defaultSeed: 319,
    eyebrow: "PLATE 03 · CLIENT WORK",
    headline: "Cuties",
    body: [
      "Focused positioning, go-to-market narrative, and marketing strategy sprint designed to align the founder's audience and offering.",
      "Following the sprint, the founder grew to earn her full-time income directly from her platform.",
    ],
    meta: [
      { label: "Scope", value: "Marketing Strategy Sprint" },
      { label: "Outcome", value: "Full-Time Platform Income" },
    ],
  },
  {
    id: "listlist",
    num: "04",
    title: "ListList",
    subtitle: "Studio product",
    defaultSpecies: "acanthus-large",
    defaultSeed: 427,
    eyebrow: "PLATE 04 · IN-HOUSE PRODUCT",
    headline: "ListList",
    body: [
      "A joyful, social wishlist and gifting app built inside Jubilee Studio — starting with moms and families curating links without algorithmic clutter.",
      "Built with browser link-import, gift-list sharing, and tactile editorial brand direction.",
    ],
    meta: [
      { label: "Role", value: "Studio Product" },
      { label: "Focus", value: "Family & Social Gifting" },
    ],
  },
  {
    id: "journal",
    num: "05",
    title: "Journal & Commissions",
    subtitle: "Letters & inquiries",
    defaultSpecies: "grape-large",
    defaultSeed: 505,
    eyebrow: "PLATE 05 · LETTERS & CONTACT",
    headline: "Dispatches & Work",
    body: [
      "We publish our family's seasonal letters and annual year-end notes alongside our studio work, and take on select consulting sprints each quarter.",
    ],
    meta: [
      { label: "Direct Email", value: "eileen@jubil.ee" },
      { label: "Location", value: "San Francisco, CA" },
    ],
    cta: {
      label: "Write to eileen@jubil.ee",
      href: "mailto:eileen@jubil.ee?subject=Working%20with%20Jubilee%20Studio",
    },
  },
];

const SPECIES_OPTIONS: Array<{ id: BorderSpecies; label: string }> = [
  { id: "acanthus-large", label: "01 acanthus" },
  { id: "grape-large", label: "02 grapevine" },
  { id: "rose-large", label: "03 rose" },
];

export default function SpecimenConcept({ posts }: ConceptProps) {
  const [activePlateId, setActivePlateId] = useState<string>("studio");
  const [species, setSpecies] = useState<BorderSpecies>("acanthus-large");
  const [seed, setSeed] = useState<number>(108);
  const [telemetry, setTelemetry] = useState<{
    width: number;
    height: number;
    seed: number;
    generateMs: number;
    bytes: number;
  } | null>(null);

  const borderRef = useRef<KelmBorderHandle | null>(null);
  const activePlate = PLATES.find((p) => p.id === activePlateId) ?? PLATES[0];

  const selectPlate = (plate: SpecimenPlate) => {
    setActivePlateId(plate.id);
    setSpecies(plate.defaultSpecies);
    setSeed(plate.defaultSeed);
    window.setTimeout(() => borderRef.current?.replay(), 90);
  };

  const shuffleSeed = () => {
    const next = Math.floor(Math.random() * 9000) + 100;
    setSeed(next);
    window.setTimeout(() => borderRef.current?.replay(), 90);
  };

  const exportSvg = () => {
    if (typeof window === "undefined") return;
    const svg = borderRef.current?.toSVG();
    if (!svg) return;
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jubilee-specimen-${species}-${seed}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="concept-shell spec-stage">
      <div className="spec-layout">
        {/* Left Clean Index Pane */}
        <aside className="spec-sidebar">
          <div className="spec-brand">
            <h1 className="gothic spec-brand-title">Jubilee Studio</h1>
            <p className="spec-brand-sub">
              Interactive botanical specimen interface. Select any plate to regrow its living frame.
            </p>
          </div>

          <p className="spec-index-label">SPECIMEN INDEX</p>
          <nav className="spec-plate-list" aria-label="Specimen plates">
            {PLATES.map((plate) => {
              const active = plate.id === activePlate.id;
              return (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => selectPlate(plate)}
                  className={`spec-plate-btn ${active ? "spec-plate-btn--active" : ""}`}
                >
                  <span className="spec-plate-num">{plate.num}</span>
                  <span className="spec-plate-meta">
                    <span className="spec-plate-name">{plate.title}</span>
                    <span className="spec-plate-sub">{plate.subtitle}</span>
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Living Botanical Specimen Stage */}
        <section className="spec-canvas" aria-live="polite">
          <div className="spec-plate-wrap">
            <div
              className="border-toggle-dock spec-toggle-dock"
              role="toolbar"
              aria-label="Specimen border controls"
            >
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
                onClick={shuffleSeed}
                className="species-btn species-btn--regrow"
              >
                &#123; shuffle &#125;
              </button>
              <button
                type="button"
                onClick={() => borderRef.current?.replay()}
                className="species-btn species-btn--regrow"
              >
                &#123; regrow &#8635; &#125;
              </button>
              <span className="toggle-bracket" aria-hidden="true">]</span>
            </div>

            <KelmBorder
              ref={borderRef}
              className="spec-border"
              species={species}
              seed={seed}
              margin={52}
              mobileMargin={20}
              bottomRatio={1.15}
              animate
              animateSeconds={3.0}
              ink="#090909"
              paper="#f5f3ee"
              onRender={setTelemetry}
            >
              <div className="spec-plate-card">
                <p className="spec-plate-eyebrow">{activePlate.eyebrow}</p>
                <h2 className="gothic spec-plate-headline">{activePlate.headline}</h2>

                <div className="spec-plate-body">
                  {activePlate.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                {activePlate.id === "journal" && posts.length > 0 && (
                  <ul className="spec-journal-list">
                    {posts.map((post) => (
                      <li key={post.slug}>
                        <Link href={`/posts/${post.slug}`} className="spec-journal-link">
                          <span>{post.title}</span>
                          <span className="spec-journal-date">
                            {new Date(post.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                            })}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                <dl className="spec-meta-grid">
                  {activePlate.meta.map((item) => (
                    <div key={item.label} className="spec-meta-item">
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>

                {activePlate.cta && (
                  <div className="spec-cta-wrap">
                    <a href={activePlate.cta.href} className="folio-button">
                      {activePlate.cta.label}
                    </a>
                  </div>
                )}
              </div>
            </KelmBorder>
          </div>

          {/* Live WASM Telemetry & SVG Export Strip */}
          <div className="spec-telemetry-bar">
            <span className="spec-telemetry-readout">
              {telemetry
                ? `${telemetry.width}\u00d7${telemetry.height}px \u00b7 seed ${telemetry.seed} \u00b7 ${telemetry.generateMs.toFixed(1)} ms \u00b7 ${(telemetry.bytes / 1024).toFixed(0)} KB`
                : `seed ${seed} \u00b7 initializing kelm_wasm...`}
            </span>
            <button type="button" onClick={exportSvg} className="spec-export-btn">
              [ &darr; export svg ]
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
