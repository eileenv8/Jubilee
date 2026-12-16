import { createElement, forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { ensureKelmLoaded } from "../lib/kelm";
import type { KelmBorderCustomElement, KelmBorderHandle } from "./kelm-border";

export interface KelmBorderProps {
  /** Uniform margin in CSS px; bottom is scaled by `bottomRatio`. */
  margin?: number;
  /** Narrower margin used below 640px so borders reflow cleanly on mobile. */
  mobileMargin?: number;
  bottomRatio?: number;
  /** Explicit margins override `margin`/`bottomRatio`. */
  margins?: { top: number; right: number; bottom: number; left: number };
  /** Omit for a stable per-page seed derived from pathname. */
  seed?: number;
  /** Built-in species name, e.g. "acanthus-large", "grape-large", "rose-small". */
  species?: string;
  ink?: string;
  paper?: string;
  /** Rule set: "auto" picks from the band width; "wave" is the narrow-frame form. */
  tier?: "auto" | "rules" | "wave" | "scroll";
  debug?: boolean;
  /** Grow the border in on load (`true` or "load"), or also after every resize ("always"). */
  animate?: "load" | "always" | boolean;
  /** Length of the growth animation, seconds. */
  animateSeconds?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onRender?: (detail: {
    width: number;
    height: number;
    seed: number;
    generateMs: number;
    bytes: number;
  }) => void;
}

export const KelmBorder = forwardRef<KelmBorderHandle | null, KelmBorderProps>(function KelmBorder(
  {
    margin = 70,
    mobileMargin,
    bottomRatio = 1.35,
    margins,
    seed,
    species,
    ink = "#120f0c",
    paper = "#f4edd9",
    tier,
    debug,
    animate,
    animateSeconds,
    className,
    style,
    children,
    onRender,
  },
  ref,
) {
  const el = useRef<KelmBorderCustomElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useImperativeHandle(
    ref,
    () => ({
      replay: () => el.current?.replay(),
      toSVG: () => el.current?.toSVG() ?? "",
    }),
    [],
  );

  useEffect(() => {
    void ensureKelmLoaded();
  }, []);

  useEffect(() => {
    if (mobileMargin === undefined || typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [mobileMargin]);

  useEffect(() => {
    const node = el.current;
    if (!node || !onRender) return;
    const handler = (e: Event) => onRender((e as CustomEvent).detail);
    node.addEventListener("kelm-render", handler);
    return () => node.removeEventListener("kelm-render", handler);
  }, [onRender]);

  const effectiveMargin = isMobile && mobileMargin !== undefined ? mobileMargin : margin;
  const padTop = margins ? margins.top : effectiveMargin;
  const padRight = margins ? margins.right : effectiveMargin;
  const padBottom = margins ? margins.bottom : effectiveMargin * bottomRatio;
  const padLeft = margins ? margins.left : effectiveMargin;

  const hostStyle: CSSProperties & Record<string, string | number | undefined> = {
    ...style,
    "--kelm-pt": `${padTop}px`,
    "--kelm-pr": `${padRight}px`,
    "--kelm-pb": `${padBottom}px`,
    "--kelm-pl": `${padLeft}px`,
  };

  const attrs: Record<string, unknown> = {
    ref: el,
    style: hostStyle,
    margin: margins ? undefined : String(effectiveMargin),
    "bottom-ratio": margins ? undefined : String(bottomRatio),
    margins: margins ? `${margins.top} ${margins.right} ${margins.bottom} ${margins.left}` : undefined,
    seed: seed === undefined ? undefined : String(seed),
    species,
    ink,
    paper,
    tier,
    debug: debug ? "" : undefined,
    animate: animate === true ? "load" : animate || undefined,
    "animate-seconds": animateSeconds === undefined ? undefined : String(animateSeconds),
    class: className ? `kelm-host ${className}` : "kelm-host",
  };

  for (const k of Object.keys(attrs)) {
    if (attrs[k] === undefined) delete attrs[k];
  }

  return createElement("kelm-border", attrs, children);
});

export default KelmBorder;

