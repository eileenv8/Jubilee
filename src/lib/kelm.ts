import { registerKelmBorder } from "../components/kelm-border";

export interface KelmModule {
  generate_svg: (specJson: string) => string;
  generate_panel_svg: (specJson: string) => string;
  species_json: (name: string) => string;
}

interface RawKelmWasmModule extends KelmModule {
  default: (moduleOrPath?: RequestInfo | URL | Response | BufferSource | WebAssembly.Module) => Promise<unknown>;
}

let cachedPromise: Promise<KelmModule | null> | null = null;

/**
 * Load and initialize /wasm/kelm_wasm.js once on the client,
 * then register the <kelm-border> custom element.
 */
export function ensureKelmLoaded(): Promise<KelmModule | null> {
  if (typeof window === "undefined") {
    return Promise.resolve(null);
  }

  if (!cachedPromise) {
    cachedPromise = (async () => {
      try {
        const wasmUrl = "/wasm/kelm_wasm.js";
        const mod = (await import(/* webpackIgnore: true */ wasmUrl)) as RawKelmWasmModule;
        await mod.default();
        registerKelmBorder(mod.generate_svg, mod.species_json);
        return {
          generate_svg: mod.generate_svg,
          generate_panel_svg: mod.generate_panel_svg,
          species_json: mod.species_json,
        };
      } catch (error) {
        console.warn("kelm_wasm could not be loaded; falling back to static framing:", error);
        return null;
      }
    })();
  }

  return cachedPromise;
}
