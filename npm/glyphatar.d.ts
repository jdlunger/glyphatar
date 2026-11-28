/**
 * Generate an SVG glyph for `input`, `size` pixels square.
 *
 * @param input Any bytes; strings are UTF-8 encoded. The input is hashed with
 *   SHA-256, so it can be any length.
 * @param size Width and height in pixels.
 * @param options.title Adds a `<title>` (XML-escaped) for screen readers and
 *   hover tooltips.
 */
export declare function svg(
  input: string | Uint8Array | ArrayBuffer | ArrayBufferView,
  size: number,
  options?: { title?: string },
): string;

export default svg;
