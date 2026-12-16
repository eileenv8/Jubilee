import { useEffect, useRef, useState } from "react";
import { ensureKelmLoaded } from "../lib/kelm";

interface KelmDividerProps {
  species?: string;
  height?: number;
  seed?: number;
  ink?: string;
  paper?: string;
}

/**
 * Full-width horizontal botanical woodcut frieze divider rendered via generate_panel_svg.
 */
export default function KelmDivider({
  species = "grape-small",
  height = 42,
  seed = 17,
  ink = "#120f0c",
  paper = "#f4edd9",
}: KelmDividerProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [svgMarkup, setSvgMarkup] = useState<string>("");

  useEffect(() => {
    const node = hostRef.current;
    if (!node || typeof window === "undefined") return;

    let active = true;
    let timer = 0;
    let lastWidth = 0;

    const renderDivider = async (width: number) => {
      if (width < 40) return;
      const rounded = Math.round(width);
      if (rounded === lastWidth) return;
      lastWidth = rounded;

      const mod = await ensureKelmLoaded();
      if (!active || !mod) return;

      try {
        const speciesData = JSON.parse(mod.species_json(species));
        const svg = mod.generate_panel_svg(
          JSON.stringify({
            width: rounded,
            height,
            unit: 34,
            seed,
            max_scrolls: 24,
            density: 0.78,
            style: { ink, paper, animate: false },
            species: speciesData,
          }),
        );
        if (active) setSvgMarkup(svg);
      } catch (error) {
        console.warn("Failed to generate KelmDivider panel:", error);
      }
    };

    const schedule = (width: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        void renderDivider(width);
      }, 100);
    };

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) schedule(entry.contentRect.width);
    });
    observer.observe(node);
    schedule(node.getBoundingClientRect().width);

    return () => {
      active = false;
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [species, height, seed, ink, paper]);

  return (
    <div
      ref={hostRef}
      className="kelm-divider"
      style={{ height: `${height}px` }}
      aria-hidden="true"
    >
      {svgMarkup ? (
        <div
          className="kelm-divider-svg"
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      ) : (
        <div className="kelm-divider-fallback">
          <span>&#8212; &#10087; &#8212;</span>
        </div>
      )}
    </div>
  );
}
