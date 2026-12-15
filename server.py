import json
import os
import sqlite3
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "store.db")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            subtitle TEXT DEFAULT '',
            category TEXT DEFAULT 'Face',
            price REAL NOT NULL DEFAULT 0,
            compareAt REAL DEFAULT 0,
            stock INTEGER NOT NULL DEFAULT 20,
            badge TEXT DEFAULT '',
            img TEXT DEFAULT '',
            desc TEXT DEFAULT ''
        )
        """
    )
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS orders (
            id TEXT PRIMARY KEY,
            customer TEXT NOT NULL,
            email TEXT DEFAULT '',
            total REAL NOT NULL DEFAULT 0,
            status TEXT DEFAULT 'Pending',
            items_json TEXT DEFAULT '[]',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
        """
    )
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        )
        """
    )
    conn.commit()
    conn.close()


class BeautyStoreHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def _send_json(self, data, status=200):
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            return self._send_json({"ok": True, "db": os.path.basename(DB_PATH)})

        if path == "/api/products":
            conn = get_db()
            rows = conn.execute("SELECT * FROM products ORDER BY id ASC").fetchall()
            conn.close()
            return self._send_json([dict(r) for r in rows])

        if path == "/api/orders":
            conn = get_db()
            rows = conn.execute("SELECT * FROM orders ORDER BY created_at DESC").fetchall()
            conn.close()
            result = []
            for r in rows:
                d = dict(r)
                try:
                    d["items"] = json.loads(d.pop("items_json", "[]"))
                except Exception:
                    d["items"] = []
                result.append(d)
            return self._send_json(result)

        if path == "/api/settings":
            conn = get_db()
            rows = conn.execute("SELECT key, value FROM settings").fetchall()
            conn.close()
            out = {}
            for r in rows:
                try:
                    out[r["key"]] = json.loads(r["value"])
                except Exception:
                    out[r["key"]] = r["value"]
            return self._send_json(out)

        if not path.startswith("/api/"):
            rel = path.lstrip("/") or "index.html"
            target = os.path.normpath(os.path.join(BASE_DIR, rel))
            if not target.startswith(BASE_DIR) or not os.path.exists(target):
                err_page = os.path.join(BASE_DIR, "404.html")
                if os.path.exists(err_page):
                    with open(err_page, "rb") as f:
                        content = f.read()
                    self.send_response(404)
                    self.send_header("Content-Type", "text/html; charset=utf-8")
                    self.send_header("Content-Length", str(len(content)))
                    self.end_headers()
                    self.wfile.write(content)
                    return

        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path
        data = self._read_json()

        if path == "/api/products":
            conn = get_db()
            cur = conn.cursor()
            cur.execute(
                """
                INSERT INTO products (title, subtitle, category, price, compareAt, stock, badge, img, desc)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    data.get("title", "Untitled Product"),
                    data.get("subtitle", ""),
                    data.get("category", "Face"),
                    float(data.get("price", 0)),
                    float(data.get("compareAt", 0)),
                    int(data.get("stock", 20)),
                    data.get("badge", ""),
                    data.get("img", ""),
                    data.get("desc", ""),
                ),
            )
            conn.commit()
            new_id = cur.lastrowid
            row = conn.execute("SELECT * FROM products WHERE id = ?", (new_id,)).fetchone()
            conn.close()
            return self._send_json(dict(row), status=201)

        if path == "/api/orders":
            order_id = str(data.get("id") or f"ORD-{os.urandom(3).hex().upper()}")
            conn = get_db()
            conn.execute(
                """
                INSERT OR REPLACE INTO orders (id, customer, email, total, status, items_json)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (
                    order_id,
                    data.get("customer", "Guest"),
                    data.get("email", ""),
                    float(data.get("total", 0)),
                    data.get("status", "Pending"),
                    json.dumps(data.get("items", [])),
                ),
            )
            conn.commit()
            conn.close()
            return self._send_json({"ok": True, "id": order_id}, status=201)

        return self._send_json({"error": "Not found"}, status=404)

    def do_PUT(self):
        parsed = urlparse(self.path)
        path = parsed.path
        data = self._read_json()

        if path.startswith("/api/products/"):
            prod_id = int(path.rsplit("/", 1)[-1])
            conn = get_db()
            conn.execute(
                """
                UPDATE products
                SET title = COALESCE(?, title),
                    subtitle = COALESCE(?, subtitle),
                    category = COALESCE(?, category),
                    price = COALESCE(?, price),
                    compareAt = COALESCE(?, compareAt),
                    stock = COALESCE(?, stock),
                    badge = COALESCE(?, badge),
                    img = COALESCE(?, img),
                    desc = COALESCE(?, desc)
                WHERE id = ?
                """,
                (
                    data.get("title"),
                    data.get("subtitle"),
                    data.get("category"),
                    data.get("price"),
                    data.get("compareAt"),
                    data.get("stock"),
                    data.get("badge"),
                    data.get("img"),
                    data.get("desc"),
                    prod_id,
                ),
            )
            conn.commit()
            row = conn.execute("SELECT * FROM products WHERE id = ?", (prod_id,)).fetchone()
            conn.close()
            if not row:
                return self._send_json({"error": "Product not found"}, status=404)
            return self._send_json(dict(row))

        if path.startswith("/api/orders/"):
            order_id = path.rsplit("/", 1)[-1]
            conn = get_db()
            conn.execute(
                "UPDATE orders SET status = COALESCE(?, status) WHERE id = ?",
                (data.get("status"), order_id),
            )
            conn.commit()
            conn.close()
            return self._send_json({"ok": True, "id": order_id})

        if path == "/api/settings":
            conn = get_db()
            for k, v in data.items():
                conn.execute(
                    "INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)",
                    (str(k), json.dumps(v)),
                )
            conn.commit()
            conn.close()
            return self._send_json({"ok": True})

        return self._send_json({"error": "Not found"}, status=404)

    def do_DELETE(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path.startswith("/api/products/"):
            prod_id = int(path.rsplit("/", 1)[-1])
            conn = get_db()
            conn.execute("DELETE FROM products WHERE id = ?", (prod_id,))
            conn.commit()
            conn.close()
            return self._send_json({"ok": True})

        if path == "/api/orders":
            conn = get_db()
            conn.execute("DELETE FROM orders")
            conn.commit()
            conn.close()
            return self._send_json({"ok": True})

        return self._send_json({"error": "Not found"}, status=404)


if __name__ == "__main__":
    init_db()
    port = int(os.environ.get("PORT", "8080"))
    server = ThreadingHTTPServer(("0.0.0.0", port), BeautyStoreHandler)
    print(f"PINKGLASS backend + static server running at http://localhost:{port}")
    server.serve_forever()
