import { useEffect, useState } from "react";
import { ensureKelmLoaded } from "../lib/kelm";

interface KelmInitialProps {
  letter: string;
  size?: number;
  species?: string;
  seed?: number;
  ink?: string;
  paper?: string;
}

/**
 * Illuminated Kelmscott woodcut drop-cap block rendered using generate_panel_svg.
 */
export default function KelmInitial({
  letter,
  size = 92,
  species = "acanthus-small",
  seed = 42,
  ink = "#120f0c",
  paper = "#f4edd9",
}: KelmInitialProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>("");

  useEffect(() => {
    let active = true;
    void (async () => {
      const mod = await ensureKelmLoaded();
      if (!active || !mod) return;
      try {
        const speciesData = JSON.parse(mod.species_json(species));
        const svg = mod.generate_panel_svg(
          JSON.stringify({
            width: size,
            height: size,
            unit: 38,
            seed,
            max_scrolls: 16,
            density: 0.9,
            style: { ink, paper, animate: false },
            species: speciesData,
          }),
        );
        if (active) setSvgMarkup(svg);
      } catch (error) {
        console.warn("Failed to generate KelmInitial panel:", error);
      }
    })();

    return () => {
      active = false;
    };
  }, [size, species, seed, ink, paper]);

  return (
    <span
      className="kelm-initial"
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
    >
      {svgMarkup ? (
        <span
          className="kelm-initial-bg"
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      ) : (
        <span className="kelm-initial-fallback" />
      )}
      <span className="kelm-initial-letter">{letter}</span>
    </span>
  );
}
