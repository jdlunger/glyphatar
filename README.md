# glyphatar

Deterministic SVG identicons ("glyph avatars") built from simple shapes.

![Eight sample glyphatars](sample.svg)

Like [jdenticon](https://jdenticon.com), each cell of a 5×5 grid holds a shape:
a square, triangle, quarter circle, circle or diamond. Unlike jdenticon, the
grid is mirrored left to right instead of rotated four ways, so glyphs look like
faces or creatures and are easier to tell apart and remember.

```rust
// Any bytes: a public key, a user id, an email hash…
let svg: String = glyphatar::svg(b"some public key bytes", 64);

// With a <title> for screen readers and hover tooltips:
let svg = glyphatar::Glyphatar::new(b"alice").to_svg_with_title(64, "alice");
```

- The input is hashed with SHA-256, so it can be any length.
- The output is a small SVG with one `<path>` per colour, a transparent
  background and hex colours, so it renders anywhere.
- **Stable output:** the same input renders the same glyph within a major
  version. Any visual change is a breaking release.

To browse random glyphs, run `cargo run --example serve` and open
<http://localhost:3001>. Refresh for new ones.

## License

MIT
