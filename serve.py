#!/usr/bin/env python3
"""Local preview server with caching disabled.

Run from this folder:
    python3 serve.py
Then open http://localhost:4173
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial


class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


if __name__ == "__main__":
    handler = partial(NoCacheHandler, directory=".")
    server = ThreadingHTTPServer(("127.0.0.1", 4173), handler)
    print("Serving http://localhost:4173 with cache disabled. Press Ctrl+C to stop.")
    server.serve_forever()
