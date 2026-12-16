import { useEffect, useRef, useState } from "react";
import { ensureKelmLoaded } from "../lib/kelm";

interface KelmPanelRailProps {
  species?: string;
  seed?: number;
  ink?: string;
  paper?: string;
  animate?: boolean;
  animateSeconds?: number;
  unit?: number;
  maxScrolls?: number;
  density?: number;
  replayKey?: number;
  className?: string;
}

/**
 * Architectural procedural botanical panel rendered via kelm-wasm generate_panel_svg.
 */
export default function KelmPanelRail({
  species = "acanthus-large",
  seed = 11,
  ink = "#090909",
  paper = "#f5f5f3",
  animate = true,
  animateSeconds = 3.2,
  unit = 52,
  maxScrolls = 22,
  density = 0.9,
  replayKey = 0,
  className = "",
}: KelmPanelRailProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [svgMarkup, setSvgMarkup] = useState<string>("");

  useEffect(() => {
    const node = hostRef.current;
    if (!node || typeof window === "undefined") return;

    let active = true;
    let timer = 0;
    let lastKey = "";

    const renderPanel = async (rawW: number, rawH: number) => {
      const width = Math.max(80, Math.round(rawW));
      const height = Math.max(80, Math.min(Math.round(rawH), 920));
      const key = `${width}x${height}:${species}:${seed}:${ink}:${paper}:${animate}:${replayKey}`;
      if (key === lastKey) return;
      lastKey = key;

      const mod = await ensureKelmLoaded();
      if (!active || !mod) return;

      try {
        const speciesData = JSON.parse(mod.species_json(species));
        const svg = mod.generate_panel_svg(
          JSON.stringify({
            width,
            height,
            unit,
            seed,
            max_scrolls: maxScrolls,
            density,
            style: {
              ink,
              paper,
              animate,
              animate_seconds: animateSeconds,
            },
            species: speciesData,
          }),
        );
        if (active) setSvgMarkup(svg);
      } catch (error) {
        console.warn("Failed to generate KelmPanelRail:", error);
      }
    };

    const schedule = (w: number, h: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        void renderPanel(w, h);
      }, 120);
    };

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        schedule(entry.contentRect.width, entry.contentRect.height);
      }
    });
    observer.observe(node);

    const rect = node.getBoundingClientRect();
    schedule(rect.width, rect.height);

    return () => {
      active = false;
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [species, seed, ink, paper, animate, animateSeconds, unit, maxScrolls, density, replayKey]);

  return (
    <div ref={hostRef} className={`kelm-panel-rail ${className}`.trim()} aria-hidden="true">
      {svgMarkup ? (
        <div
          className="kelm-panel-rail-svg"
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      ) : (
        <div className="kelm-panel-rail-fallback" />
      )}
    </div>
  );
}
