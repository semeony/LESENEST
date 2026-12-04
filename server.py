import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import sys
import time
import uuid
from contextlib import contextmanager
from datetime import datetime, timezone
from getpass import getpass
from http.cookies import SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qs, unquote, urlparse
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / ".data"
DATABASE = DATA_DIR / "payments.sqlite3"
PAYSTACK_API = "https://api.paystack.co"
PROPERTY_CATALOG = {
    "aurelia": {"name": "The Aurelia Residence", "price": 450_000_000, "status": "For Sale"},
    "haven": {"name": "The Haven Apartments", "price": 280_000_000, "status": "For Sale"},
    "grand-oak": {"name": "The Grand Oak Villa", "price": 750_000_000, "status": "Reserved"},
    "palmwood": {"name": "The Palmwood Manor", "price": 620_000_000, "status": "For Sale"},
    "alara-penthouse": {"name": "The Alara Penthouse", "price": 385_000_000, "status": "For Sale"},
    "pearl-courtyard": {"name": "The Pearl Courtyard", "price": 295_000_000, "status": "For Sale"},
    "oniru-harbour": {"name": "Oniru Harbour Suites", "price": 245_000_000, "status": "For Sale"},
    "orchard-land": {"name": "The Orchard Estate Plot", "price": 65_000_000, "status": "For Sale"},
    "vi-office": {"name": "Victoria Island Office Loft", "price": 520_000_000, "status": "For Sale"},
    "laurel-house": {"name": "The Laurel House", "price": 895_000_000, "status": "For Sale"},
    "courtyard-ikoyi": {"name": "The Courtyard at Ikoyi", "price": 340_000_000, "status": "For Sale"},
    "crest-villas": {"name": "The Crest Villas, Phase One", "price": 410_000_000, "status": "For Sale"},
    "shoreline-residences": {"name": "Shoreline Residences", "price": 225_000_000, "status": "For Sale"},
    "osborne-plot": {"name": "Osborne Garden Plot", "price": 180_000_000, "status": "For Sale"},
    "marina-house": {"name": "Marina House Offices", "price": 680_000_000, "status": "For Sale"},
}
RESERVATION_AMOUNT = 5_000_000
SESSION_SECONDS = 12 * 60 * 60


def load_environment():
    env_file = ROOT / ".env"
    if not env_file.exists():
        return
    for line in env_file.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip("\"'"))


def get_secret():
    value = os.environ.get("PAYSTACK_SECRET_KEY", "").strip()
    if value.startswith("sk_test_") or value.startswith("sk_live_"):
        return value
    return ""


@contextmanager
def connect_db():
    DATA_DIR.mkdir(exist_ok=True)
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    try:
        with connection:
            yield connection
    finally:
        connection.close()


def init_db():
    with connect_db() as connection:
        connection.execute("PRAGMA journal_mode=WAL")
        connection.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                first_name TEXT NOT NULL,
                last_name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE COLLATE NOCASE,
                phone TEXT NOT NULL,
                password_salt BLOB NOT NULL,
                password_hash BLOB NOT NULL,
                role TEXT NOT NULL DEFAULT 'customer',
                created_at TEXT NOT NULL
            )
        """)
        connection.execute("""
            CREATE TABLE IF NOT EXISTS sessions (
                token_hash TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                csrf_token TEXT NOT NULL,
                expires_at REAL NOT NULL
            )
        """)
        connection.execute("""
            CREATE TABLE IF NOT EXISTS rate_limits (
                bucket TEXT PRIMARY KEY,
                window_started REAL NOT NULL,
                attempts INTEGER NOT NULL
            )
        """)
        connection.execute("""
            CREATE TABLE IF NOT EXISTS payment_locks (
                property_id TEXT PRIMARY KEY,
                reference TEXT NOT NULL UNIQUE,
                expires_at REAL NOT NULL
            )
        """)
        connection.execute("""
            CREATE TABLE IF NOT EXISTS property_state (
                property_id TEXT PRIMARY KEY,
                status TEXT NOT NULL
            )
        """)
        connection.execute("""
            CREATE TABLE IF NOT EXISTS audit_log (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                action TEXT NOT NULL,
                details TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)
        connection.execute("""
            CREATE TABLE IF NOT EXISTS payments (
                reference TEXT PRIMARY KEY,
                property_id TEXT NOT NULL,
                property_name TEXT NOT NULL,
                purpose TEXT NOT NULL,
                amount_kobo INTEGER NOT NULL,
                user_id INTEGER REFERENCES users(id),
                customer_name TEXT NOT NULL,
                customer_email TEXT NOT NULL,
                customer_phone TEXT NOT NULL,
                status TEXT NOT NULL,
                created_at TEXT NOT NULL,
                paid_at TEXT
            )
        """)
        payment_columns = {row["name"] for row in connection.execute("PRAGMA table_info(payments)")}
        if "user_id" not in payment_columns:
            connection.execute("ALTER TABLE payments ADD COLUMN user_id INTEGER REFERENCES users(id)")


def public_user(row):
    return {
        "id": row["id"],
        "first": row["first_name"],
        "last": row["last_name"],
        "email": row["email"],
        "phone": row["phone"],
        "role": row["role"],
    }


def password_hash(password, salt):
    return hashlib.scrypt(password.encode("utf-8"), salt=salt, n=2**14, r=8, p=1, dklen=64)


def add_audit(connection, action, details, user_id=None):
    connection.execute(
        "INSERT INTO audit_log (user_id, action, details, created_at) VALUES (?, ?, ?, ?)",
        (user_id, action, details[:300], datetime.now(timezone.utc).isoformat()),
    )


def bootstrap_admin():
    email = input("Admin email: ").strip().lower()
    password = getpass("Admin password (12+ characters): ")
    confirmation = getpass("Confirm password: ")
    if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email):
        raise SystemExit("A valid email address is required.")
    if len(password) < 12 or len(password) > 1024 or password != confirmation:
        raise SystemExit("Passwords must match and be between 12 and 1024 characters.")
    salt = secrets.token_bytes(16)
    with connect_db() as connection:
        connection.execute(
            """INSERT INTO users (first_name, last_name, email, phone, password_salt, password_hash, role, created_at)
               VALUES ('LE', 'SENEST Admin', ?, '', ?, ?, 'admin', ?)
               ON CONFLICT(email) DO UPDATE SET role = 'admin', password_salt = excluded.password_salt,
                 password_hash = excluded.password_hash""",
            (email, salt, password_hash(password, salt), datetime.now(timezone.utc).isoformat()),
        )
        add_audit(connection, "admin.bootstrapped", "Admin account created or rotated")
    print("Admin account created. Sign in through the website.")


def paystack_request(path, secret, payload=None):
    body = json.dumps(payload).encode("utf-8") if payload is not None else None
    request = Request(
        f"{PAYSTACK_API}{path}",
        data=body,
        headers={
            "Authorization": f"Bearer {secret}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        method="POST" if body is not None else "GET",
    )
    try:
        with urlopen(request, timeout=20) as response:
            return json.loads(response.read())
    except HTTPError as error:
        try:
            return json.loads(error.read())
        except (json.JSONDecodeError, OSError):
            return {"status": False, "message": "Payment provider request failed"}
    except (URLError, TimeoutError, OSError):
        return {"status": False, "message": "Payment provider is temporarily unavailable"}


class Handler(SimpleHTTPRequestHandler):
    server_version = "LeSenest/1.0"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        self.send_header("Content-Security-Policy", "default-src 'self'; img-src 'self' https://images.unsplash.com data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-src https://www.openstreetmap.org; object-src 'none'; base-uri 'self'; form-action 'self'")
        if os.environ.get("SITE_URL", "").startswith("https://"):
            self.send_header("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
        super().end_headers()

    def send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        if self.headers.get_content_type() != "application/json":
            raise ValueError("Expected JSON")
        length = int(self.headers.get("Content-Length", "0"))
        if length < 1 or length > 32_768:
            raise ValueError("Invalid request size")
        return json.loads(self.rfile.read(length))

    def get_session(self):
        cookie = SimpleCookie()
        try:
            cookie.load(self.headers.get("Cookie", ""))
            token = cookie["le_senest_session"].value
        except (KeyError, Exception):
            return None
        token_hash = hashlib.sha256(token.encode()).hexdigest()
        with connect_db() as connection:
            session = connection.execute(
                """SELECT users.*, sessions.csrf_token, sessions.expires_at
                   FROM sessions JOIN users ON users.id = sessions.user_id
                   WHERE sessions.token_hash = ?""", (token_hash,),
            ).fetchone()
            if session and session["expires_at"] <= time.time():
                connection.execute("DELETE FROM sessions WHERE token_hash = ?", (token_hash,))
                return None
        return dict(session) if session else None

    def rate_allowed(self, name, limit, window_seconds):
        bucket = f"{name}:{self.client_address[0]}"
        now = time.time()
        with connect_db() as connection:
            connection.execute("BEGIN IMMEDIATE")
            row = connection.execute("SELECT * FROM rate_limits WHERE bucket = ?", (bucket,)).fetchone()
            if not row or now - row["window_started"] >= window_seconds:
                connection.execute(
                    "INSERT INTO rate_limits (bucket, window_started, attempts) VALUES (?, ?, 1) "
                    "ON CONFLICT(bucket) DO UPDATE SET window_started = excluded.window_started, attempts = 1",
                    (bucket, now),
                )
                return True
            if row["attempts"] >= limit:
                return False
            connection.execute("UPDATE rate_limits SET attempts = attempts + 1 WHERE bucket = ?", (bucket,))
            return True

    def same_origin(self):
        origin = self.headers.get("Origin")
        if not origin:
            return not self.headers.get("Cookie")
        parsed = urlparse(origin)
        host = self.headers.get("Host", "").lower()
        return parsed.scheme in {"http", "https"} and parsed.netloc.lower() == host

    def require_csrf(self, session):
        if not self.same_origin() or not hmac.compare_digest(
            session["csrf_token"], self.headers.get("X-CSRF-Token", "")
        ):
            self.send_json(403, {"error": "Request security check failed. Refresh and try again."})
            return False
        return True

    def set_session_cookie(self, token):
        cookie = f"le_senest_session={token}; Path=/; Max-Age={SESSION_SECONDS}; HttpOnly; SameSite=Strict"
        if os.environ.get("SITE_URL", "").startswith("https://"):
            cookie += "; Secure"
        self.send_header("Set-Cookie", cookie)

    def create_session(self, user_id):
        token = secrets.token_urlsafe(32)
        csrf_token = secrets.token_urlsafe(32)
        with connect_db() as connection:
            connection.execute(
                "INSERT INTO sessions (token_hash, user_id, csrf_token, expires_at) VALUES (?, ?, ?, ?)",
                (hashlib.sha256(token.encode()).hexdigest(), user_id, csrf_token, time.time() + SESSION_SECONDS),
            )
            user_row = connection.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
            add_audit(connection, "session.created", "Customer signed in", user_id)
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.set_session_cookie(token)
        body = json.dumps({"user": public_user(user_row), "csrfToken": csrf_token}).encode()
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def authorized_session(self, admin=False):
        session = self.get_session()
        if not session:
            self.send_json(401, {"error": "Sign in to continue"})
            return None
        if admin and session["role"] != "admin":
            self.send_json(403, {"error": "Admin access required"})
            return None
        return session

    def current_property_status(self, connection, property_id):
        row = connection.execute("SELECT status FROM property_state WHERE property_id = ?", (property_id,)).fetchone()
        return row["status"] if row else PROPERTY_CATALOG.get(property_id, {}).get("status")

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/payment-config":
            secret = get_secret()
            self.send_json(200, {
                "configured": bool(secret),
                "testMode": secret.startswith("sk_test_"),
                "currency": "NGN",
                "reservationAmount": RESERVATION_AMOUNT,
            })
            return
        if parsed.path == "/api/auth/session":
            session = self.get_session()
            self.send_json(200, {
                "user": public_user(session) if session else None,
                "csrfToken": session["csrf_token"] if session else None,
            })
            return
        if parsed.path == "/api/payments":
            session = self.authorized_session()
            if not session:
                return
            with connect_db() as connection:
                rows = connection.execute(
                    "SELECT reference, property_id, property_name, purpose, amount_kobo, status, created_at FROM payments WHERE user_id = ? ORDER BY created_at DESC",
                    (session["id"],),
                ).fetchall()
            self.send_json(200, {"payments": [
                {"reference": row["reference"], "propertyId": row["property_id"], "name": row["property_name"],
                 "purpose": row["purpose"], "amount": row["amount_kobo"] // 100,
                 "status": row["status"], "date": row["created_at"]} for row in rows
            ]})
            return
        if parsed.path == "/api/admin/overview":
            session = self.authorized_session(admin=True)
            if not session:
                return
            with connect_db() as connection:
                payment_count = connection.execute("SELECT COUNT(*) FROM payments").fetchone()[0]
                user_count = connection.execute("SELECT COUNT(*) FROM users WHERE role = 'customer'").fetchone()[0]
                successful_amount = connection.execute("SELECT COALESCE(SUM(amount_kobo), 0) FROM payments WHERE status = 'success'").fetchone()[0] // 100
                paid_count = connection.execute("SELECT COUNT(*) FROM payments WHERE status = 'success'").fetchone()[0]
                states = {row["property_id"]: row["status"] for row in connection.execute("SELECT * FROM property_state")}
            listing = [{"id": key, **value, "status": states.get(key, value["status"])} for key, value in PROPERTY_CATALOG.items()]
            self.send_json(200, {"propertyCount": len(listing), "userCount": user_count, "paymentCount": payment_count, "successfulPayments": paid_count, "revenue": successful_amount, "properties": listing})
            return
        if parsed.path == "/api/payments/verify":
            session = self.authorized_session()
            if not session:
                return
            self.verify_payment(parse_qs(parsed.query).get("reference", [""])[0], session)
            return
        requested_path = Path(unquote(parsed.path).lstrip("/"))
        if any(part.startswith(".") for part in requested_path.parts) or requested_path.suffix in {".py", ".db", ".sqlite3"}:
            self.send_error(404)
            return
        resolved_path = (ROOT / requested_path).resolve()
        if resolved_path != ROOT and ROOT not in resolved_path.parents:
            self.send_error(404)
            return
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/payments/webhook" and not self.same_origin():
            self.send_json(403, {"error": "Cross-origin requests are not allowed"})
            return
        if parsed.path == "/api/auth/signup":
            if not self.rate_allowed("signup", 5, 3600):
                self.send_json(429, {"error": "Too many sign-up attempts. Try again later."})
                return
            self.signup()
        elif parsed.path == "/api/auth/login":
            if not self.rate_allowed("login", 10, 900):
                self.send_json(429, {"error": "Too many sign-in attempts. Try again later."})
                return
            self.login()
        elif parsed.path == "/api/auth/logout":
            session = self.authorized_session()
            if not session or not self.require_csrf(session):
                return
            token = SimpleCookie(self.headers.get("Cookie", ""))["le_senest_session"].value
            with connect_db() as connection:
                connection.execute("DELETE FROM sessions WHERE token_hash = ?", (hashlib.sha256(token.encode()).hexdigest(),))
            body = b'{"loggedOut":true}'
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Set-Cookie", "le_senest_session=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        elif parsed.path == "/api/admin/property-status":
            session = self.authorized_session(admin=True)
            if not session or not self.require_csrf(session):
                return
            self.update_property_status(session)
        elif parsed.path == "/api/payments/webhook":
            self.handle_webhook()
        elif parsed.path == "/api/payments/initialize":
            session = self.authorized_session()
            if not session or not self.require_csrf(session):
                return
            if not self.rate_allowed("payment-init", 8, 3600):
                self.send_json(429, {"error": "Too many payment attempts. Try again later."})
                return
            self.initialize_payment(session)
        else:
            self.send_json(404, {"error": "Endpoint not found"})

    def signup(self):
        try:
            payload = self.read_json()
        except (ValueError, json.JSONDecodeError, UnicodeDecodeError):
            self.send_json(400, {"error": "Invalid account details"})
            return
        first = str(payload.get("first", "")).strip()[:80]
        last = str(payload.get("last", "")).strip()[:80]
        email = str(payload.get("email", "")).strip().lower()[:254]
        phone = str(payload.get("phone", "")).strip()[:32]
        password = payload.get("password", "")
        if (not first or not last or not phone or not isinstance(password, str) or len(password) < 12
            or len(password) > 1024 or payload.get("terms") != "on"
            or not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email)):
            self.send_json(400, {"error": "Use a valid name, email, phone, and password with at least 12 characters"})
            return
        salt = secrets.token_bytes(16)
        try:
            with connect_db() as connection:
                cursor = connection.execute(
                    """INSERT INTO users (first_name, last_name, email, phone, password_salt, password_hash, created_at)
                       VALUES (?, ?, ?, ?, ?, ?, ?)""",
                    (first, last, email, phone, salt, password_hash(password, salt), datetime.now(timezone.utc).isoformat()),
                )
                user_id = cursor.lastrowid
                add_audit(connection, "account.created", "Customer account created", user_id)
        except sqlite3.IntegrityError:
            self.send_json(409, {"error": "An account with this email already exists"})
            return
        self.create_session(user_id)

    def login(self):
        try:
            payload = self.read_json()
        except (ValueError, json.JSONDecodeError, UnicodeDecodeError):
            self.send_json(400, {"error": "Invalid sign-in details"})
            return
        email = str(payload.get("email", "")).strip().lower()[:254]
        password = payload.get("password", "")
        with connect_db() as connection:
            row = connection.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
        if not row or not isinstance(password, str) or len(password) > 1024:
            hashlib.scrypt(b"invalid-password", salt=b"0" * 16, n=2**14, r=8, p=1, dklen=64)
            self.send_json(401, {"error": "Email or password is incorrect"})
            return
        candidate = password_hash(password, row["password_salt"])
        if not hmac.compare_digest(candidate, row["password_hash"]):
            self.send_json(401, {"error": "Email or password is incorrect"})
            return
        self.create_session(row["id"])

    def update_property_status(self, session):
        try:
            payload = self.read_json()
        except (ValueError, json.JSONDecodeError, UnicodeDecodeError):
            self.send_json(400, {"error": "Invalid property status"})
            return
        property_id = str(payload.get("propertyId", ""))
        status = str(payload.get("status", ""))
        if property_id not in PROPERTY_CATALOG or status not in {"For Sale", "Reserved", "Sold"}:
            self.send_json(400, {"error": "Unknown property or invalid status"})
            return
        with connect_db() as connection:
            connection.execute(
                "INSERT INTO property_state (property_id, status) VALUES (?, ?) "
                "ON CONFLICT(property_id) DO UPDATE SET status = excluded.status",
                (property_id, status),
            )
            add_audit(connection, "property.status_changed", f"{property_id}: {status}", session["id"])
        self.send_json(200, {"propertyId": property_id, "status": status})

    def initialize_payment(self, session):
        try:
            payload = self.read_json()
        except (ValueError, json.JSONDecodeError, UnicodeDecodeError):
            self.send_json(400, {"error": "Invalid checkout details"})
            return

        property_id = str(payload.get("propertyId", ""))
        purpose = str(payload.get("purpose", ""))
        property_info = PROPERTY_CATALOG.get(property_id)
        if not property_info or property_info["status"] != "For Sale":
            self.send_json(404, {"error": "This property is not available for payment"})
            return
        if purpose not in {"reservation", "purchase"}:
            self.send_json(400, {"error": "Invalid payment purpose"})
            return

        name = str(payload.get("name", "")).strip()[:120]
        email = str(payload.get("email", "")).strip().lower()[:254]
        phone = str(payload.get("phone", "")).strip()[:32]
        if not name or not phone or not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email):
            self.send_json(400, {"error": "Enter a valid name, email, and phone number"})
            return

        secret = get_secret()
        if not secret:
            self.send_json(503, {"error": "Paystack is not configured. Add your secret key to the server .env file."})
            return

        amount_naira = RESERVATION_AMOUNT if purpose == "reservation" else property_info["price"]
        amount_kobo = amount_naira * 100
        reference = f"LS-{uuid.uuid4().hex.upper()}"
        created_at = datetime.now(timezone.utc).isoformat()
        name = f"{session['first_name']} {session['last_name']}"
        email = session["email"]
        phone = session["phone"]
        with connect_db() as connection:
            actual_status = self.current_property_status(connection, property_id)
            if actual_status != "For Sale":
                self.send_json(409, {"error": "This property is no longer available"})
                return
            lock = connection.execute(
                """INSERT INTO payment_locks (property_id, reference, expires_at) VALUES (?, ?, ?)
                   ON CONFLICT(property_id) DO UPDATE SET reference = excluded.reference, expires_at = excluded.expires_at
                   WHERE payment_locks.expires_at <= ?""",
                (property_id, reference, time.time() + 15 * 60, time.time()),
            )
            if lock.rowcount == 0:
                self.send_json(409, {"error": "This property already has an active reservation"})
                return
            connection.execute(
                """INSERT INTO payments
                   (reference, property_id, property_name, purpose, amount_kobo, user_id,
                    customer_name, customer_email, customer_phone, status, created_at)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)""",
                (reference, property_id, property_info["name"], purpose, amount_kobo, session["id"],
                 name, email, phone, created_at),
            )

        site_url = os.environ.get("SITE_URL", "http://localhost:8000").rstrip("/")
        result = paystack_request("/transaction/initialize", secret, {
            "email": email,
            "amount": amount_kobo,
            "currency": "NGN",
            "reference": reference,
            "callback_url": f"{site_url}/?payment=return",
            "channels": ["card", "bank", "bank_transfer", "ussd"],
            "metadata": {
                "property_id": property_id,
                "property_name": property_info["name"],
                "purpose": purpose,
                "customer_name": name,
                "customer_phone": phone,
            },
        })
        authorization_url = result.get("data", {}).get("authorization_url") if result.get("status") else None
        if not authorization_url:
            with connect_db() as connection:
                connection.execute("UPDATE payments SET status = 'failed' WHERE reference = ?", (reference,))
                connection.execute("DELETE FROM payment_locks WHERE reference = ?", (reference,))
            self.send_json(502, {"error": result.get("message", "Could not start payment. Please try again.")})
            return

        self.send_json(200, {"authorizationUrl": authorization_url, "reference": reference})

    def verify_payment(self, reference, session):
        if not re.fullmatch(r"LS-[A-F0-9]{32}", reference):
            self.send_json(400, {"error": "Invalid payment reference"})
            return
        secret = get_secret()
        if not secret:
            self.send_json(503, {"error": "Paystack is not configured on the server"})
            return
        with connect_db() as connection:
            payment = connection.execute("SELECT * FROM payments WHERE reference = ?", (reference,)).fetchone()
        if not payment or payment["user_id"] != session["id"]:
            self.send_json(404, {"error": "Payment reference not found"})
            return
        result = paystack_request(f"/transaction/verify/{reference}", secret)
        data = result.get("data", {}) if result.get("status") else {}
        status = data.get("status")
        if status == "success":
            if data.get("amount") != payment["amount_kobo"] or data.get("currency") != "NGN":
                self.send_json(409, {"error": "Payment amount or currency does not match this order"})
                return
            paid_at = datetime.now(timezone.utc).isoformat()
            property_status = "Sold" if payment["purpose"] == "purchase" else "Reserved"
            with connect_db() as connection:
                connection.execute(
                    "UPDATE payments SET status = 'success', paid_at = ? WHERE reference = ?",
                    (paid_at, reference),
                )
                connection.execute(
                    "INSERT INTO property_state (property_id, status) VALUES (?, ?) "
                    "ON CONFLICT(property_id) DO UPDATE SET status = excluded.status",
                    (payment["property_id"], property_status),
                )
                connection.execute("DELETE FROM payment_locks WHERE property_id = ?", (payment["property_id"],))
            status = "success"
        elif status in {"failed", "abandoned"}:
            with connect_db() as connection:
                connection.execute("UPDATE payments SET status = 'failed' WHERE reference = ? AND status != 'success'", (reference,))
                connection.execute("DELETE FROM payment_locks WHERE reference = ?", (reference,))
            status = "failed"
        else:
            status = "pending"
        self.send_json(200, {
            "reference": reference,
            "status": status,
            "propertyId": payment["property_id"],
            "propertyName": payment["property_name"],
            "purpose": payment["purpose"],
            "amount": payment["amount_kobo"] // 100,
            "date": payment["created_at"],
        })

    def handle_webhook(self):
        secret = get_secret()
        if not secret:
            self.send_json(503, {"error": "Payment provider is not configured"})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length < 1 or length > 1_000_000:
                raise ValueError("Invalid request size")
            body = self.rfile.read(length)
            signature = self.headers.get("x-paystack-signature", "")
            expected = hmac.new(secret.encode(), body, hashlib.sha512).hexdigest()
            if not hmac.compare_digest(expected, signature):
                self.send_json(401, {"error": "Invalid webhook signature"})
                return
            event = json.loads(body)
        except (ValueError, json.JSONDecodeError, UnicodeDecodeError):
            self.send_json(400, {"error": "Invalid webhook payload"})
            return

        data = event.get("data", {})
        reference = data.get("reference", "")
        if event.get("event") == "charge.success":
            with connect_db() as connection:
                payment = connection.execute("SELECT * FROM payments WHERE reference = ?", (reference,)).fetchone()
                if payment and data.get("amount") == payment["amount_kobo"] and data.get("currency") == "NGN":
                    property_status = "Sold" if payment["purpose"] == "purchase" else "Reserved"
                    connection.execute(
                        "UPDATE payments SET status = 'success', paid_at = ? WHERE reference = ?",
                        (datetime.now(timezone.utc).isoformat(), reference),
                    )
                    connection.execute(
                        "INSERT INTO property_state (property_id, status) VALUES (?, ?) "
                        "ON CONFLICT(property_id) DO UPDATE SET status = excluded.status",
                        (payment["property_id"], property_status),
                    )
                    connection.execute("DELETE FROM payment_locks WHERE property_id = ?", (payment["property_id"],))
        elif event.get("event") == "charge.failed":
            with connect_db() as connection:
                connection.execute("UPDATE payments SET status = 'failed' WHERE reference = ? AND status != 'success'", (reference,))
                connection.execute("DELETE FROM payment_locks WHERE reference = ?", (reference,))
        self.send_json(200, {"received": True})


def main():
    load_environment()
    init_db()
    if len(sys.argv) == 2 and sys.argv[1] == "create-admin":
        bootstrap_admin()
        return
    port = int(os.environ.get("PORT", "8000"))
    site_url = os.environ.get("SITE_URL", "http://localhost:8000")
    if get_secret().startswith("sk_live_") and not site_url.startswith("https://"):
        raise SystemExit("Refusing to start with a live Paystack key unless SITE_URL uses HTTPS.")
    host = os.environ.get("HOST", "127.0.0.1")
    server = ThreadingHTTPServer((host, port), Handler)
    print(f"LE SENEST is available at http://localhost:{port}")
    print("Paystack is configured." if get_secret() else "Payments disabled until PAYSTACK_SECRET_KEY is set in .env.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()