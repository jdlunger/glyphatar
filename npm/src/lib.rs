//! Raw WebAssembly exports for the npm package (see `glyphatar.template.js`).
//!
//! JS calls `alloc(len)`, writes the input bytes (followed by the title's
//! UTF-8 bytes, if any) there, calls `render` (which frees the buffer) and
//! reads the returned number of UTF-8 bytes from `out_ptr()`.

use std::cell::RefCell;

thread_local! {
    static OUT: RefCell<String> = const { RefCell::new(String::new()) };
}

/// Reserve `len` bytes for the caller to fill; `render` frees them.
#[unsafe(no_mangle)]
pub extern "C" fn alloc(len: usize) -> *mut u8 {
    let mut buf = Vec::<u8>::with_capacity(len);
    let ptr = buf.as_mut_ptr();
    std::mem::forget(buf);
    ptr
}

/// Render the `len` bytes at `ptr` as an SVG `size` pixels square. If
/// `titled` is non-zero, the bytes after the first `input_len` are a UTF-8
/// title. Returns the SVG's length in bytes, readable at `out_ptr()`.
///
/// # Safety
/// `ptr` must come from `alloc(len)`, with all `len` bytes written, and
/// `input_len <= len`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn render(
    ptr: *mut u8,
    len: usize,
    input_len: usize,
    size: u32,
    titled: u32,
) -> usize {
    // SAFETY: per the contract above, `ptr` is a `Vec` of capacity `len`
    // that the caller has fully initialised.
    let buf = unsafe { Vec::from_raw_parts(ptr, len, len) };
    let (input, title) = buf.split_at(input_len);
    let glyph = glyphatar::Glyphatar::new(input);
    let svg = if titled != 0 {
        glyph.to_svg_with_title(size, &String::from_utf8_lossy(title))
    } else {
        glyph.to_svg(size)
    };
    OUT.with(|out| {
        let n = svg.len();
        *out.borrow_mut() = svg;
        n
    })
}

/// Where the last `render` result lives, valid until the next call.
#[unsafe(no_mangle)]
pub extern "C" fn out_ptr() -> *const u8 {
    OUT.with(|out| out.borrow().as_ptr())
}
