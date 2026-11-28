//! Serve a page of random identicons; refresh for new ones.
//! `cargo run -p glyphatar --example serve` then open http://localhost:3001
use std::hash::{BuildHasher, RandomState};
use std::io::{Read, Write};

fn main() -> std::io::Result<()> {
    let listener = std::net::TcpListener::bind("127.0.0.1:3001")?;
    println!("http://localhost:3001");
    for stream in listener.incoming() {
        let mut stream = stream?;
        let _ = stream.read(&mut [0; 4096]);
        let mut body = String::from(
            "<!doctype html><body style=\"display:flex;flex-wrap:wrap;gap:12px;padding:12px;background:#f4f4f4\">",
        );
        let seed = RandomState::new();
        for i in 0u64..120 {
            body += &glyphatar::svg(&seed.hash_one(i).to_le_bytes(), 64);
        }
        let _ = write!(
            stream,
            "HTTP/1.1 200 OK\r\nContent-Type: text/html\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
            body.len()
        );
    }
    Ok(())
}
