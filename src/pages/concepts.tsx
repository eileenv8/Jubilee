import { Fragment, useEffect, useState } from "react";
import type { GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import ArchitecturalConcept from "../components/concepts/ArchitecturalConcept";
import SpecimenConcept from "../components/concepts/SpecimenConcept";
import VermilionConcept from "../components/concepts/VermilionConcept";
import type { BlogPost } from "../types/blog";
import { getAllPosts } from "../utils/posts";

interface ConceptsPageProps {
  posts: BlogPost[];
}

type ConceptKey = "architectural" | "vermilion" | "specimen";

const CONCEPTS: Array<{ key: ConceptKey; param: string; label: string }> = [
  { key: "architectural", param: "1", label: "01 Architectural Grid" },
  { key: "vermilion", param: "2", label: "02 Vermilion Darkroom" },
  { key: "specimen", param: "3", label: "03 Interactive Specimen" },
];

export default function ConceptsPage({ posts }: ConceptsPageProps) {
  const router = useRouter();
  const [active, setActive] = useState<ConceptKey>("architectural");

  useEffect(() => {
    const raw =
      typeof router.query.v === "string"
        ? router.query.v
        : typeof window !== "undefined"
          ? window.location.hash.replace("#", "")
          : "";

    const matched = CONCEPTS.find((c) => c.param === raw || c.key === raw);
    if (matched) setActive(matched.key);
  }, [router.query.v]);

  const selectConcept = (c: (typeof CONCEPTS)[number]) => {
    setActive(c.key);
    void router.replace({ pathname: "/concepts", query: { v: c.param } }, undefined, {
      shallow: true,
    });
  };

  return (
    <>
      <Head>
        <title>Design Concepts &mdash; Jubilee Studio</title>
      </Head>

      {active === "architectural" && <ArchitecturalConcept posts={posts} />}
      {active === "vermilion" && <VermilionConcept posts={posts} />}
      {active === "specimen" && <SpecimenConcept posts={posts} />}

      <nav className="concept-switcher" aria-label="Prototype concepts">
        {CONCEPTS.map((c, idx) => (
          <Fragment key={c.key}>
            {idx > 0 && <span className="concept-switcher-sep" aria-hidden="true">/</span>}
            <button
              type="button"
              aria-pressed={active === c.key}
              onClick={() => selectConcept(c)}
              className={`concept-switcher-btn ${
                active === c.key ? "concept-switcher-btn--active" : ""
              }`}
            >
              {c.label}
            </button>
          </Fragment>
        ))}
        <span className="concept-switcher-sep" aria-hidden="true">|</span>
        <Link href="/" className="concept-switcher-home">
          &larr; Home
        </Link>
      </nav>
    </>
  );
}

export const getStaticProps: GetStaticProps<ConceptsPageProps> = async () => {
  const posts = getAllPosts();
  return {
    props: {
      posts,
    },
  };
};
