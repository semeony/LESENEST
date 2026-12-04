import hashlib
import hmac
import http.cookiejar
import json
import os
import tempfile
import threading
import unittest
from http.server import ThreadingHTTPServer
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.request import HTTPCookieProcessor, Request, build_opener

import server


class SecurityFlowTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp_dir = tempfile.TemporaryDirectory()
        server.DATA_DIR = Path(cls.temp_dir.name) / ".data"
        server.DATABASE = server.DATA_DIR / "payments.sqlite3"
        server.init_db()
        os.environ["PAYSTACK_SECRET_KEY"] = "sk_test_security_suite"
        cls.initialized = {}

        def fake_paystack(path, secret, payload=None):
            if path == "/transaction/initialize":
                cls.initialized[payload["reference"]] = payload
                return {"status": True, "data": {"authorization_url": "https://checkout.test/" + payload["reference"]}}
            reference = path.rsplit("/", 1)[-1]
            transaction = cls.initialized[reference]
            return {"status": True, "data": {"status": "success", "amount": transaction["amount"], "currency": "NGN"}}

        cls.paystack_patch = patch.object(server, "paystack_request", side_effect=fake_paystack)
        cls.paystack_patch.start()
        cls.httpd = ThreadingHTTPServer(("127.0.0.1", 0), server.Handler)
        cls.thread = threading.Thread(target=cls.httpd.serve_forever, daemon=True)
        cls.thread.start()
        cls.base = f"http://127.0.0.1:{cls.httpd.server_port}"

    @classmethod
    def tearDownClass(cls):
        cls.httpd.shutdown()
        cls.httpd.server_close()
        cls.thread.join()
        cls.paystack_patch.stop()
        os.environ.pop("PAYSTACK_SECRET_KEY", None)
        cls.temp_dir.cleanup()

    def setUp(self):
        self.jar = http.cookiejar.CookieJar()
        self.client = build_opener(HTTPCookieProcessor(self.jar))

    def request(self, path, body=None, headers=None, client=None):
        client = client or self.client
        data = json.dumps(body).encode() if body is not None else None
        request_headers = {"Origin": self.base}
        if body is not None:
            request_headers["Content-Type"] = "application/json"
        request_headers.update(headers or {})
        request = Request(self.base + path, data=data, headers=request_headers)
        try:
            with client.open(request) as response:
                return response.status, response.headers, json.loads(response.read())
        except HTTPError as error:
            try:
                return error.code, error.headers, json.loads(error.read())
            finally:
                error.close()

    def signup(self, email):
        status, headers, result = self.request("/api/auth/signup", {
            "first": "Test", "last": "Customer", "email": email,
            "phone": "+2348000000000", "password": "correct horse battery staple",
            "confirm": "correct horse battery staple", "terms": "on",
        })
        self.assertEqual(status, 200, result)
        return result, headers

    def test_authentication_csrf_roles_and_payment_ownership(self):
        unauthenticated, _, _ = self.request("/api/payments")
        self.assertEqual(unauthenticated, 401)

        signup_result, headers = self.signup("customer-a@example.test")
        self.assertIn("HttpOnly", headers.get("Set-Cookie", ""))
        self.assertIn("SameSite=Strict", headers.get("Set-Cookie", ""))
        self.assertNotIn("password", json.dumps(signup_result).lower())
        with server.connect_db() as connection:
            account = connection.execute("SELECT password_hash FROM users WHERE email = ?", ("customer-a@example.test",)).fetchone()
        self.assertNotEqual(account["password_hash"], b"correct horse battery staple")

        csrf = signup_result["csrfToken"]
        denied_status, _, _ = self.request("/api/payments/initialize", {
            "propertyId": "aurelia", "purpose": "reservation", "name": "Spoofed Name",
            "email": "spoof@example.test", "phone": "+2348000000000",
        })
        self.assertEqual(denied_status, 403)

        admin_status, _, _ = self.request("/api/admin/overview")
        self.assertEqual(admin_status, 403)

        status, _, init_result = self.request("/api/payments/initialize", {
            "propertyId": "aurelia", "purpose": "reservation", "name": "Spoofed Name",
            "email": "spoof@example.test", "phone": "+2348000000000",
        }, {"X-CSRF-Token": csrf})
        self.assertEqual(status, 200, init_result)
        reference = init_result["reference"]
        transaction = self.initialized[reference]
        self.assertEqual(transaction["amount"], 500_000_000)
        self.assertEqual(transaction["email"], "customer-a@example.test")
        self.assertEqual(transaction["metadata"]["customer_name"], "Test Customer")

        second_customer = build_opener(HTTPCookieProcessor(http.cookiejar.CookieJar()))
        second_status, _, second_result = self.request("/api/auth/signup", {
            "first": "Other", "last": "Customer", "email": "customer-b@example.test",
            "phone": "+2348000000001", "password": "another strong password 123",
            "confirm": "another strong password 123", "terms": "on",
        }, client=second_customer)
        self.assertEqual(second_status, 200)
        locked_status, _, _ = self.request("/api/payments/initialize", {
            "propertyId": "aurelia", "purpose": "reservation", "name": "Other",
            "email": "customer-b@example.test", "phone": "+2348000000001",
        }, {"X-CSRF-Token": second_result["csrfToken"]}, second_customer)
        self.assertEqual(locked_status, 409)
        foreign_status, _, _ = self.request(
            f"/api/payments/verify?reference={reference}", client=second_customer
        )
        self.assertEqual(foreign_status, 404)

        verify_status, _, verified = self.request(f"/api/payments/verify?reference={reference}")
        self.assertEqual(verify_status, 200)
        self.assertEqual(verified["status"], "success")

    def test_signed_webhook_and_origin_guard(self):
        status, _, initialized = self.request("/api/payments/initialize", {
            "propertyId": "aurelia", "purpose": "reservation", "name": "Guest",
            "email": "guest@example.test", "phone": "+2348000000000",
        })
        self.assertEqual(status, 401)

        cross_origin = build_opener(HTTPCookieProcessor(http.cookiejar.CookieJar()))
        status, _, _ = self.request("/api/auth/signup", {
            "first": "Cross", "last": "Origin", "email": "cross@example.test",
            "phone": "+2348000000000", "password": "correct horse battery staple",
            "confirm": "correct horse battery staple", "terms": "on",
        }, {"Origin": "https://attacker.example"}, client=cross_origin)
        self.assertEqual(status, 403)

        body = json.dumps({"event": "charge.success", "data": {"reference": "unknown", "amount": 500000000, "currency": "NGN"}}).encode()
        bad_request = Request(self.base + "/api/payments/webhook", data=body, headers={"Content-Type": "application/json", "x-paystack-signature": "wrong"})
        try:
            self.client.open(bad_request)
            self.fail("Invalid webhook signature was accepted")
        except HTTPError as error:
            try:
                self.assertEqual(error.code, 401)
            finally:
                error.close()

    def test_admin_role_and_server_status_change(self):
        email = "admin@example.test"
        password = "a dedicated admin passphrase"
        salt = os.urandom(16)
        with server.connect_db() as connection:
            connection.execute(
                """INSERT INTO users (first_name, last_name, email, phone, password_salt, password_hash, role, created_at)
                   VALUES ('Site', 'Admin', ?, '', ?, ?, 'admin', '2026-09-29T00:00:00+00:00')""",
                (email, salt, server.password_hash(password, salt)),
            )
        admin_client = build_opener(HTTPCookieProcessor(http.cookiejar.CookieJar()))
        login_status, _, login = self.request("/api/auth/login", {"email": email, "password": password}, client=admin_client)
        self.assertEqual(login_status, 200)
        denied, _, _ = self.request("/api/admin/overview")
        self.assertEqual(denied, 401)
        status, _, _ = self.request("/api/admin/property-status", {
            "propertyId": "haven", "status": "Sold",
        }, {"X-CSRF-Token": login["csrfToken"]}, admin_client)
        self.assertEqual(status, 200)
        overview_status, _, overview = self.request("/api/admin/overview", client=admin_client)
        self.assertEqual(overview_status, 200)
        self.assertEqual(next(item["status"] for item in overview["properties"] if item["id"] == "haven"), "Sold")


if __name__ == "__main__":
    unittest.main()