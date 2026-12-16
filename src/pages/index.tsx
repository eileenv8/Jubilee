import { Fragment, useRef, useState } from "react";
import type { GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import KelmBorder from "../components/KelmBorder";
import type { KelmBorderHandle } from "../components/kelm-border";
import type { BlogPost } from "../types/blog";
import { getHomeContent, type HomeContent } from "../utils/home";
import { getAllPosts } from "../utils/posts";

interface HomeProps {
  home: HomeContent;
  posts: BlogPost[];
}

type BorderSpecies = "acanthus-large" | "grape-large" | "rose-large";

const SPECIES_OPTIONS: Array<{ id: BorderSpecies; label: string }> = [
  { id: "acanthus-large", label: "01 acanthus" },
  { id: "grape-large", label: "02 grapevine" },
  { id: "rose-large", label: "03 rose" },
];

const markdownComponents: Components = {
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-person-link"
    >
      {children}
    </a>
  ),
};

export default function Home({ home, posts }: HomeProps) {
  const [activeSpecies, setActiveSpecies] = useState<BorderSpecies>("acanthus-large");
  const outerBorderRef = useRef<KelmBorderHandle | null>(null);

  const mailtoHref = `mailto:${home.contactEmail}?subject=${encodeURIComponent(home.contactSubject)}`;

  return (
    <div className="folio-stage">
      <Head>
        <title>{home.title}</title>
      </Head>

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
              <p className="eyebrow">{home.eyebrow}</p>
              <h1 className="gothic masthead-title">{home.title}</h1>
              <nav className="masthead-nav" aria-label="Primary">
                <a href="#studio">Studio</a>
                <span className="nav-sep" aria-hidden="true">&middot;</span>
                <a href="#work">{home.workHeading}</a>
                <span className="nav-sep" aria-hidden="true">&middot;</span>
                <a href="#journal">Journal</a>
                <span className="nav-sep" aria-hidden="true">&middot;</span>
                <a href="#contact">Contact</a>
              </nav>
            </header>

            {/* 2. Studio Introduction */}
            <section id="studio" className="opening-spread" aria-label="Introduction">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
              >
                {home.introMarkdown}
              </ReactMarkdown>
            </section>

            {/* 3. Selected Work Ledger */}
            <section id="work" className="section-block" aria-labelledby="work-heading">
              <div className="section-header">
                <h2 id="work-heading" className="gothic section-title">
                  {home.workHeading}
                </h2>
              </div>

              <div className="work-ledger">
                {home.workItems.map((item, index) => {
                  const isInternal = Boolean(item.url && item.url.startsWith("/"));
                  const descComponents: Components = item.url
                    ? { a: ({ children }) => <span>{children}</span> }
                    : markdownComponents;

                  const rowContent = (
                    <>
                      <span className="mono-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="work-client">{item.client}</h3>
                        {item.role && (
                          <span className="work-role">{item.role}</span>
                        )}
                      </div>
                      <div className="work-desc">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={descComponents}
                        >
                          {item.description}
                        </ReactMarkdown>
                      </div>
                      <span className="work-arrow" aria-hidden="true">
                        {isInternal ? "\u2192" : "\u2197"}
                      </span>
                    </>
                  );

                  if (item.url && isInternal) {
                    return (
                      <Link
                        key={`${item.client}-${index}`}
                        href={item.url}
                        className="work-row work-row--link"
                      >
                        {rowContent}
                      </Link>
                    );
                  }

                  if (item.url) {
                    return (
                      <a
                        key={`${item.client}-${index}`}
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="work-row work-row--link"
                      >
                        {rowContent}
                      </a>
                    );
                  }

                  return (
                    <div key={`${item.client}-${index}`} className="work-row">
                      {rowContent}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 4. Contact */}
            <section id="contact" className="contact-section" aria-labelledby="contact-heading">
              <div className="contact-panel">
                <p className="eyebrow eyebrow--verm">{home.contactEyebrow}</p>
                <h2 id="contact-heading" className="gothic">
                  {home.contactHeading}
                </h2>
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={markdownComponents}
                >
                  {home.contactMarkdown}
                </ReactMarkdown>
                <a href={mailtoHref} className="folio-button">
                  {home.contactButton}
                </a>
              </div>
            </section>

            {/* 5. Family Journal & Newsletters */}
            <section id="journal" className="section-block" aria-labelledby="journal-heading">
              <div className="section-header">
                <h2 id="journal-heading" className="gothic section-title">
                  {home.journalTitle}
                </h2>
                <p className="eyebrow">{home.journalEyebrow}</p>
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
              <span>{home.colophonLocation}</span>
            </footer>
          </main>
        </KelmBorder>
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const home = getHomeContent();
  const posts = getAllPosts();

  return {
    props: {
      home,
      posts,
    },
  };
};
