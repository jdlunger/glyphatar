//! Raw WebAssembly exports for the demo page.
//!
//! JS calls `alloc(len)`, writes the input bytes there, calls
//! `render(ptr, len, size)` (which frees the input) and reads the returned
//! number of UTF-8 bytes from `out_ptr()`.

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

/// Render the `len` bytes at `ptr` (from `alloc(len)`) as an SVG `size`
/// pixels square. Returns the SVG's length in bytes, readable at `out_ptr()`.
///
/// # Safety
/// `ptr` must come from `alloc(len)`, with all `len` bytes written.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn render(ptr: *mut u8, len: usize, size: u32) -> usize {
    // SAFETY: per the contract above, `ptr` is a `Vec` of capacity `len`
    // that the caller has fully initialised.
    let input = unsafe { Vec::from_raw_parts(ptr, len, len) };
    let svg = glyphatar::svg(&input, size);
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
