export type Generate = (specJson: string) => string;

export interface Margins {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface KelmSpec {
  width: number;
  height: number;
  margins: Margins;
  seed: number;
  style?: Record<string, number | string | boolean>;
  species?: Record<string, unknown>;
  /** Rule set: "auto" (from the band width), "rules", "wave" or "scroll". */
  tier?: "auto" | "rules" | "wave" | "scroll";
  debug?: boolean;
}

export type SpeciesLookup = (name: string) => string;

export interface KelmBorderHandle {
  replay(): void;
  toSVG(): string;
}

export interface KelmBorderCustomElement extends HTMLElement, KelmBorderHandle {
  style_overrides: Record<string, number | string>;
  species_overrides: Record<string, unknown>;
  scheduleRender(): void;
}

let generator: Generate | null = null;
let speciesLookup: SpeciesLookup | null = null;
const pending = new Set<KelmBorderCustomElement>();

/** FNV-1a so every page gets its own stable border. */
export function seedFromString(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h % 100000;
}

const TEMPLATE = `
<style>
  :host { display: block; position: relative; box-sizing: border-box; }
  .svg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; contain: layout style paint; }
  .svg svg { display: block; width: 100%; height: 100%; }
  .content { position: relative; box-sizing: border-box; min-height: 100%; }
</style>
<div class="svg" part="border"></div>
<div class="content" part="content"><slot></slot></div>
`;

/**
 * Define and register <kelm-border> in the browser once the wasm module is initialised.
 * Guarded against SSR so importing this module during Next.js server rendering is safe.
 */
export function registerKelmBorder(
  generate: Generate,
  species?: SpeciesLookup,
  tagName = "kelm-border",
): void {
  generator = generate;
  speciesLookup = species ?? null;

  if (typeof window === "undefined" || typeof HTMLElement === "undefined") {
    return;
  }

  if (!customElements.get(tagName)) {
    class KelmBorderElement extends HTMLElement implements KelmBorderCustomElement {
      static observedAttributes = [
        "margin",
        "margins",
        "bottom-ratio",
        "seed",
        "ink",
        "paper",
        "debug",
        "species",
        "tier",
        "animate",
        "animate-seconds",
      ];

      private svgHost!: HTMLDivElement;
      private content!: HTMLDivElement;
      private observer?: ResizeObserver;
      private timer = 0;
      private settleTimer = 0;
      private lastKey = "";
      private lastWidth = 0;
      private lastHeight = 0;
      private grown = false;
      private initialized = false;
      private animatingUntil = 0;
      private initCancelled = false;
      style_overrides: Record<string, number | string> = {};
      species_overrides: Record<string, unknown> = {};

      connectedCallback(): void {
        this.initCancelled = false;
        if (!this.shadowRoot) {
          const root = this.attachShadow({ mode: "open" });
          root.innerHTML = TEMPLATE;
          this.svgHost = root.querySelector(".svg")!;
          this.content = root.querySelector(".content")!;
        }
        this.applyMargins();
        this.observer = new ResizeObserver(() => this.onResize());
        this.observer.observe(this);

        const fontsReady =
          typeof document !== "undefined" && document.fonts?.ready
            ? Promise.race([
                document.fonts.ready,
                new Promise<void>((resolve) => window.setTimeout(resolve, 400)),
              ])
            : Promise.resolve();

        void fontsReady.then(() => {
          if (this.initCancelled || !this.isConnected) return;
          window.requestAnimationFrame(() => {
            if (this.initCancelled || !this.isConnected) return;
            this.initialized = true;
            const r = this.getBoundingClientRect();
            this.lastWidth = Math.round(r.width);
            this.lastHeight = Math.round(r.height);
            this.render(!this.grown && this.animateMode !== "none");
          });
        });
      }

      disconnectedCallback(): void {
        this.initCancelled = true;
        this.observer?.disconnect();
        window.clearTimeout(this.timer);
        window.clearTimeout(this.settleTimer);
      }

      get animateMode(): "none" | "load" | "always" {
        const a = this.getAttribute("animate");
        if (a === null || a === "false" || a === "none") return "none";
        return a === "always" ? "always" : "load";
      }

      private onResize(): void {
        if (!this.initialized) return;
        const r = this.getBoundingClientRect();
        const w = Math.round(r.width);
        const h = Math.round(r.height);
        const dw = Math.abs(w - this.lastWidth);
        const dh = Math.abs(h - this.lastHeight);
        if (dw < 4 && dh < 6) return;

        const remaining = this.animatingUntil - performance.now();
        if (remaining > 0 && dw < 16) {
          window.clearTimeout(this.timer);
          this.timer = window.setTimeout(
            () => this.render(false),
            Math.ceil(remaining + 120),
          );
          return;
        }

        this.scheduleRender(240);
        if (this.grown && this.animateMode === "always") {
          window.clearTimeout(this.settleTimer);
          this.settleTimer = window.setTimeout(() => this.render(true), 400);
        }
      }

      replay(): void {
        this.render(true);
      }

      attributeChangedCallback(name: string): void {
        if (!this.isConnected) return;
        this.applyMargins();
        if (!this.initialized) return;
        this.lastKey = "";
        window.clearTimeout(this.timer);
        if (name === "species" && this.animateMode !== "none") {
          this.timer = window.setTimeout(() => this.render(true), 40);
        } else {
          this.scheduleRender(80);
        }
      }

      get margins(): Margins {
        const explicit = this.getAttribute("margins");
        if (explicit) {
          const v = explicit.split(/[\s,]+/).map(Number);
          if (v.length === 4 && v.every((n) => Number.isFinite(n))) {
            return { top: v[0], right: v[1], bottom: v[2], left: v[3] };
          }
        }
        const m = Number(this.getAttribute("margin") ?? 72);
        const ratio = Number(this.getAttribute("bottom-ratio") ?? 1.4);
        return { top: m, right: m, bottom: m * ratio, left: m };
      }

      get seed(): number {
        const s = this.getAttribute("seed");
        if (s !== null && s !== "") return Number(s) >>> 0;
        return seedFromString(window.location.pathname);
      }

      private applyMargins(): void {
        if (!this.content) return;
        const m = this.margins;
        this.content.style.padding = `${m.top}px ${m.right}px ${m.bottom}px ${m.left}px`;
      }

      scheduleRender(delayMs = 80): void {
        window.clearTimeout(this.timer);
        this.timer = window.setTimeout(
          () => this.render(!this.grown && this.animateMode !== "none"),
          delayMs,
        );
      }

      spec(animated = false): KelmSpec {
        const r = this.getBoundingClientRect();
        const style: Record<string, number | string | boolean> = { ...this.style_overrides };
        style.animate = animated;
        const secs = Number(this.getAttribute("animate-seconds"));
        if (secs > 0) style.animate_seconds = secs;
        const ink = this.getAttribute("ink");
        const paper = this.getAttribute("paper");
        if (ink) style.ink = ink;
        if (paper) style.paper = paper;

        let species: Record<string, unknown> = { ...this.species_overrides };
        const name = this.getAttribute("species");
        if (name && speciesLookup) {
          try {
            species = { ...JSON.parse(speciesLookup(name)), ...this.species_overrides };
          } catch (e) {
            console.warn(`kelm-border: unknown species "${name}"`, e);
          }
        }

        return {
          width: Math.round(r.width),
          height: Math.round(r.height),
          margins: this.margins,
          seed: this.seed,
          style,
          species,
          tier: (this.getAttribute("tier") as KelmSpec["tier"]) ?? "auto",
          debug: this.hasAttribute("debug"),
        };
      }

      render(animated = false): void {
        if (!generator) {
          pending.add(this);
          return;
        }
        const spec = this.spec(animated);
        if (spec.width < 2 || spec.height < 2) return;
        const key = JSON.stringify(spec);
        if (key === this.lastKey && !animated) return;
        this.lastWidth = spec.width;
        this.lastHeight = spec.height;
        if (animated) {
          this.grown = true;
          const durSec = Number(spec.style?.animate_seconds) || 4.5;
          this.animatingUntil = performance.now() + durSec * 1000;
        } else {
          this.animatingUntil = 0;
        }
        this.lastKey = key;
        const t0 = performance.now();
        const svg = generator(key);
        const t1 = performance.now();
        this.svgHost.innerHTML = svg;
        this.dispatchEvent(
          new CustomEvent("kelm-render", {
            detail: {
              width: spec.width,
              height: spec.height,
              seed: spec.seed,
              generateMs: t1 - t0,
              bytes: svg.length,
              animated,
            },
          }),
        );
      }

      toSVG(): string {
        return this.svgHost?.innerHTML ?? "";
      }
    }

    customElements.define(tagName, KelmBorderElement);
  }

  for (const el of pending) el.scheduleRender();
  pending.clear();
}
