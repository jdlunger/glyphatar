# glyphatar

Deterministic SVG identicons ("glyph avatars") built from simple shapes. I didn't like any similar existing libraries.

This is a first version created with Claude. If it sees any kind of usage I will revisit with a human eye. No dependencies (except for the test, to confirm the SHA256 implementation.)

![Eight sample glyphatars](https://raw.githubusercontent.com/jdlunger/glyphatar/main/sample.svg)

**[Live demo](https://jdlunger.github.io/glyphatar/)**: try it with your own text or bytes.

### Rust

```rust
// Any bytes: a public key, a user id, an email hash…
let svg: String = glyphatar::svg(b"some public key bytes", 64);

// With a <title> for screen readers and hover tooltips:
let svg = glyphatar::Glyphatar::new(b"alice").to_svg_with_title(64, "alice");
```

### JavaScript

On npm as [`glyphatar`](https://www.npmjs.com/package/glyphatar): the Rust
crate compiled to WebAssembly and inlined into one ES module (~26 kB gzipped),
with the same output. Works in Node, Deno, Bun, browsers and bundlers with no
setup and no dependencies.

```js
import { svg } from "glyphatar";

// Any bytes: a string (UTF-8 encoded), Uint8Array, ArrayBuffer…
const markup = svg("some public key", 64);

// With a <title> for screen readers and hover tooltips:
svg("alice", 64, { title: "alice" });
```

### Details

- The input is hashed with SHA-256, so it can be any length.
- The output is a small SVG with one `<path>` per colour, a transparent
  background and hex colours, so it renders anywhere.
- **Stable output:** the same input renders the same glyph within a major
  version. Any visual change is a breaking release.
   - Note: pre-1.0, I'll probably make some breaking changes - contact me if you want to use this seriously before that :)

To browse random glyphs, run `cargo run --example serve` and open
<http://localhost:3001>. Refresh for new ones.

## License

MIT

## Development

### Publish

Each version tag publishes to both crates.io and npm.

1. Bump the version in Cargo.toml and npm/package.json (CI checks they match)
1. ```sh
   cargo check
   ```
1. Commit
1. ```sh
   VERSION=$(sed -n 's/^version = "\(.*\)"/\1/p' "$(git rev-parse --show-toplevel)/Cargo.toml")
   git tag "v$VERSION"
   git push origin main "v$VERSION"
   ```

To publish an already-released version to npm only (no version bump), run
the Release workflow by hand from main: Actions → Release → Run workflow.

### npm package

Needs Node and the `wasm32-unknown-unknown` Rust target.

```sh
cd npm
npm run build   # builds the wasm and inlines it into glyphatar.js
npm test
```

### Live Demo 

The demo page uses the npm package's `glyphatar.js`, built locally (not
fetched from npm).

```sh
(cd npm && npm run build) && cp npm/glyphatar.js demo/
cd demo
python3 -m http.server
```
