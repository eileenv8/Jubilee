/* tslint:disable */
/* eslint-disable */

/**
 * The default spec as JSON, so the playground can build its controls from it.
 */
export function default_spec_json(): string;

/**
 * Generate SVG markup for a filled panel (a rectangle covered in foliage,
 * where a woodcut would sit). `spec_json` is a `panel::PanelSpec`.
 */
export function generate_panel_svg(spec_json: string): string;

/**
 * Generate SVG markup for a border. `spec_json` is a `BorderSpec`; any
 * omitted field takes its default.
 */
export function generate_svg(spec_json: string): string;

/**
 * Leaves traced from the Kelmscott Chaucer for a species, as a JSON array
 * of authored glyphs ("[]" when there are none). Put them in
 * `leaf_glyphs` with `glyph_mix` 1 for reproduction mode.
 */
export function reproduction_glyphs_json(name: string): string;

/**
 * A built-in species as JSON, for building controls or as a template.
 */
export function species_json(name: string): string;

/**
 * Names of the built-in species, comma separated.
 */
export function species_names(): string;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly default_spec_json: () => [number, number];
    readonly generate_panel_svg: (a: number, b: number) => [number, number, number, number];
    readonly generate_svg: (a: number, b: number) => [number, number, number, number];
    readonly reproduction_glyphs_json: (a: number, b: number) => [number, number];
    readonly species_json: (a: number, b: number) => [number, number, number, number];
    readonly species_names: () => [number, number];
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
