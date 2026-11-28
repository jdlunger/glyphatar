# glyphatar

Deterministic SVG identicons ("glyph avatars") built from simple shapes.

**[Live demo](https://jdlunger.github.io/glyphatar/)**

This is the [glyphatar Rust crate](https://crates.io/crates/glyphatar)
compiled to WebAssembly and inlined into one ES module (~26 kB gzipped), so it
works in Node, Deno, Bun, browsers and bundlers with no setup and no
dependencies. Output is the same as the Rust crate's.

```sh
npm install glyphatar
```

```js
import { svg } from "glyphatar";

// Any bytes: a public key, a user id, an email hash… Strings are UTF-8 encoded.
const markup = svg("alice", 64);
svg(new Uint8Array([1, 2, 3]), 64);

// With a <title> for screen readers and hover tooltips:
svg("alice", 64, { title: "alice" });
```

- The input is hashed with SHA-256, so it can be any length.
- The output is a small SVG with one `<path>` per colour, a transparent
  background and hex colours, so it renders anywhere.
- **Stable output:** the same input renders the same glyph within a major
  version. Any visual change is a breaking release (pre-1.0, a minor one).

## License

MIT
