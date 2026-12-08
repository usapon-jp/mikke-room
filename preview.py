"""Serve the prototype files for a local browser or a phone on the same Wi-Fi."""

import argparse
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
FILES = {
    "/",
    "/index.html",
    "/style.css",
    "/app.js",
    "/assets/room.jpg",
    "/assets/room-day.jpg",
    "/assets/room-night.jpg",
    "/assets/room-rug.png",
    "/assets/room-table.png",
    "/assets/mikke.png",
    "/assets/mikke-face.png",
    "/assets/mikke-body.png",
    "/assets/mikke-neutral.png",
    "/assets/mikke-blink.png",
    "/assets/mikke-happy.png",
    "/assets/mikke-sleepy.png",
    "/assets/mikke-side-eye.png",
    "/assets/shop-cushion.png",
    "/assets/shop-bow.png",
    "/assets/shop-plant.png",
    "/assets/shop-lamp.png",
    "/assets/shop-cafe-curtain.png",
    "/assets/shop-dresser.png",
    "/assets/shop-hat.png",
    "/assets/shop-scarf.png",
    "/assets/shop-garland.png",
    "/assets/shop-hanging-vine.png",
    "/assets/shop-wall-prints.png",
    "/assets/shop-shelf-books.png",
    "/assets/shop-dome-lamp.png",
    "/assets/shop-candle.png",
    "/assets/shop-diffuser.png",
    "/assets/shop-pillow-set.png",
    "/assets/shop-bow-pillow.png",
}


class PreviewHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        if urlsplit(self.path).path not in FILES:
            self.send_error(404)
            return None
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bind", default="127.0.0.1")
    parser.add_argument("--port", default=8768, type=int)
    args = parser.parse_args()
    os.chdir(ROOT)
    with ThreadingHTTPServer((args.bind, args.port), PreviewHandler) as server:
        print(f"http://{args.bind}:{args.port}/", flush=True)
        server.serve_forever()
