"""Serve the prototype files for a local browser or a phone on the same Wi-Fi."""

import argparse
import os
import re
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
FILES = {
    "/",
    "/index.html",
    "/manifest.webmanifest",
    "/assets/mikke-share.jpg",
    "/assets/mikke-icon-180.png",
    "/assets/mikke-icon-192.png",
    "/assets/mikke-icon-512.png",
    "/assets/mikke-face-icon2-180.png",
    "/assets/mikke-face-icon2-192.png",
    "/assets/mikke-face-icon2-512.png",
    "/assets/stamp-habit.png",
    "/assets/stamp-todo.png",
    "/assets/stamp-wish.png",
    "/style.css",
    "/app.js",
    "/shop-colors.js",
    "/timer-bgm.js",
    "/routine-video.js",
    "/routine-notifications.js",
    "/kinako.html",
    "/kinako/kinako-mode.js",
    "/kinako/kinako-mode.css",
    "/assets/costume-angel.png",
    "/assets/costume-bear.png",
    "/assets/costume-beret.png",
    "/assets/costume-bunny.png",
    "/assets/costume-cat.png",
    "/assets/costume-crown.png",
    "/assets/costume-reindeer.png",
    "/assets/costume-santa.png",
    "/assets/costume-strawberry.png",
    "/assets/costume-tophat.png",
    "/assets/costume-witch.png",
    "/assets/mochi-fuji-body.png",
    "/assets/mochi-kiiro-body.png",
    "/assets/mochi-sakura-body.png",
    "/assets/mochi-sora-body.png",
    "/assets/mochi-yomogi-body.png",
    "/assets/ohagi-body.png",
    "/assets/sq-mochi-face-blink.png",
    "/assets/sq-mochi-face-neutral.png",
    "/assets/sq-mochi-face-sleepy.png",
    "/assets/sq-mochi-fuji.png",
    "/assets/sq-mochi-kiiro.png",
    "/assets/sq-mochi-sakura.png",
    "/assets/sq-mochi-sora.png",
    "/assets/sq-mochi-white.png",
    "/assets/sq-mochi-yomogi.png",
    "/assets/sq-ohagi.png",
    "/assets/kinako-body.png",
    "/assets/kinako-neutral.png",
    "/assets/kinako-blink.png",
    "/assets/kinako-sleepy.png",
    "/assets/kinako-talk.png",
    "/assets/audio/study-bgm-1.mp3",
    "/assets/audio/study-bgm-2.mp3",
    "/assets/audio/study-bgm-3.mp3",
    "/assets/audio/study-bgm-4.mp3",
    "/assets/room.jpg",
    "/assets/room-day.jpg",
    "/assets/room-night.jpg",
    "/assets/room-rug.png",
    "/assets/room-table.png",
    "/assets/room-beige-day.jpg",
    "/assets/room-beige-night.jpg",
    "/assets/room-blue-day.jpg",
    "/assets/room-blue-night.jpg",
    "/assets/room-green-day.jpg",
    "/assets/room-green-night.jpg",
    "/assets/room-table-beige.png",
    "/assets/room-table-blue.png",
    "/assets/room-table-green.png",
    "/assets/mikke.png",
    "/assets/mikke-face.png",
    "/assets/mikke-body.png",
    "/assets/mikke-neutral.png",
    "/assets/mikke-blink.png",
    "/assets/mikke-happy.png",
    "/assets/mikke-sleepy.png",
    "/assets/mikke-side-eye.png",
    "/assets/bunny-body.png",
    "/assets/daikon-body.png",
    "/assets/daikon-hand.png",
    "/assets/daikon-neutral.png",
    "/assets/daikon-blink.png",
    "/assets/daikon-happy.png",
    "/assets/girl-standing.png",
    "/assets/girl-seated.png",
    "/assets/deer-body.png",
    "/assets/deer-hand.png",
    "/assets/deer-neutral.png",
    "/assets/deer-blink.png",
    "/assets/deer-happy.png",
    "/assets/deer-resting.png",
    "/assets/deer-lying-body.png",
    "/assets/deer-lying-neutral.png",
    "/assets/deer-lying-blink.png",
    "/assets/deer-gif-lying.png",
    "/assets/deer-gif-standing.png",
    "/assets/deer-gif-resting.png",
    "/assets/deer-gif-stand.png",
    "/assets/deer-gif-stand-blink.png",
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
        path = urlsplit(self.path).path
        self.audio_bytes = None
        if path not in FILES:
            self.send_error(404)
            return None
        if path.startswith("/assets/audio/") and self.headers.get("Range"):
            return self.send_audio_range(path)
        return super().send_head()

    def send_audio_range(self, path):
        media = (ROOT / path.lstrip("/")).open("rb")
        size = os.fstat(media.fileno()).st_size
        match = re.fullmatch(r"bytes=(\d{0,18})-(\d{0,18})", self.headers["Range"].strip())
        if match and any(match.groups()):
            start_text, end_text = match.groups()
            start = int(start_text) if start_text else max(0, size - int(end_text))
            end = min(int(end_text), size - 1) if start_text and end_text else size - 1
            if 0 <= start <= end:
                media.seek(start)
                self.audio_bytes = end - start + 1
                self.send_response(206)
                self.send_header("Content-Type", self.guess_type(path))
                self.send_header("Accept-Ranges", "bytes")
                self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
                self.send_header("Content-Length", str(self.audio_bytes))
                self.end_headers()
                return media
        media.close()
        self.send_response(416)
        self.send_header("Content-Range", f"bytes */{size}")
        self.send_header("Content-Length", "0")
        self.end_headers()
        return None

    def copyfile(self, source, output):
        if self.audio_bytes is None:
            return super().copyfile(source, output)
        remaining = self.audio_bytes
        while remaining:
            data = source.read(min(65536, remaining))
            if not data:
                break
            output.write(data)
            remaining -= len(data)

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
