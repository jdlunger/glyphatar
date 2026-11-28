// Run after `npm run build`. Expected SVGs come from the Rust crate itself.
import assert from "node:assert/strict";
import test from "node:test";
import svg, { svg as named } from "./glyphatar.js";

const ALICE = '<svg xmlns="http://www.w3.org/2000/svg" role="img" width="64" height="64" viewBox="-0.5 -0.5 6 6"><path fill="#eb6552" d="M2.5 0L3 0.5L2.5 1L2 0.5zM0 1h1v1h-1zM4 1h1v1h-1zM0 2h1v1h-1zM2 2V3H1zM2.5 2L3 2.5L2.5 3L2 2.5zM3 2L4 3H3zM4 2h1v1h-1zM1 3h1v1h-1zM3 3h1v1h-1zM1 4H2V5zM3 4H4L3 5z"/><path fill="#ffc074" d="M0 1V0A1 1 0 0 1 1 1zM5 1H4A1 1 0 0 1 5 0zM0 3H1A1 1 0 0 1 0 4zM5 3V4A1 1 0 0 1 4 3z"/></svg>';
const BYTES = '<svg xmlns="http://www.w3.org/2000/svg" role="img" width="32" height="32" viewBox="-0.5 -0.5 6 6"><path fill="#00a5cd" d="M0.1 0.5a.4 .4 0 1 0 .8 0a.4 .4 0 1 0-.8 0zM2 0h1v1h-1zM4.1 0.5a.4 .4 0 1 0 .8 0a.4 .4 0 1 0-.8 0zM0 1H1L0 2zM4 1H5V2zM1 2V3A1 1 0 0 1 0 2zM4 2H5A1 1 0 0 1 4 3zM0 3H1A1 1 0 0 1 0 4zM2 3h1v1h-1zM5 3V4A1 1 0 0 1 4 3zM1 4H2V5zM3 4H4L3 5z"/><path fill="#b4ceff" d="M2 2V3H1zM3 2L4 3H3z"/></svg>';
const TITLED = '<svg xmlns="http://www.w3.org/2000/svg" role="img" width="48" height="48" viewBox="-0.5 -0.5 6 6"><title>&lt;zoë &amp; &quot;co&quot;&gt;</title><path fill="#de7064" d="M2 0V1H1zM3 0L4 1H3zM2.5 1L3 1.5L2.5 2L2 1.5zM2.5 2L3 2.5L2.5 3L2 2.5zM0 4V3A1 1 0 0 1 1 4zM5 4H4A1 1 0 0 1 5 3zM1 4H2V5zM2 4h1v1h-1zM3 4H4L3 5z"/><path fill="#ffc07b" d="M0 1H1L0 2zM4 1H5V2zM1 2H2L1 3zM3 2H4V3zM2 3V4H1zM2.1 3.5a.4 .4 0 1 0 .8 0a.4 .4 0 1 0-.8 0zM3 3L4 4H3zM0 4H1V5zM4 4H5L4 5z"/></svg>';

test("matches the Rust crate", () => {
  assert.equal(svg("alice", 64), ALICE);
  assert.equal(svg(new Uint8Array([0, 1, 2, 255]), 32), BYTES);
  assert.equal(svg("zoë", 48, { title: '<zoë & "co">' }), TITLED);
});

test("accepts any byte container", () => {
  const u8 = new TextEncoder().encode("alice");
  assert.equal(svg(u8, 64), ALICE);
  assert.equal(svg(u8.buffer, 64), ALICE);
  assert.equal(svg(Buffer.from("alice"), 64), ALICE);
  assert.equal(svg(new DataView(new Uint8Array([9, 0, 1, 2, 255, 9]).buffer, 1, 4), 32), BYTES);
  assert.equal(named, svg);
});

test("handles large and empty inputs", () => {
  assert.match(svg(new Uint8Array(1 << 20), 16), /^<svg .*<\/svg>$/);
  assert.match(svg("", 16), /^<svg .*<\/svg>$/);
});

test("rejects bad arguments", () => {
  assert.throws(() => svg("a", -1), RangeError);
  assert.throws(() => svg("a", 1.5), RangeError);
  assert.throws(() => svg("a"), RangeError);
  assert.throws(() => svg(42, 64), TypeError);
});
