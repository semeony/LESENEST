# Paystack setup

The site uses Paystack-hosted checkout. Card and bank details are entered on Paystack, not on LE SENEST. The server keeps the Paystack secret key and only records a payment as successful after checking the transaction with Paystack. SQLite stores accounts, sessions, audit events, and orders locally in `.data/payments.sqlite3`.

Accounts use per-user salted scrypt password hashes and opaque HttpOnly, SameSite=Strict session cookies. Payment initialization requires a signed-in account and CSRF token, takes customer details from that account, checks the server-side amount, and locks a property during checkout. Payment history is scoped to the signed-in customer. Sign-up and payment initialization are rate-limited; admin data and status changes require an administrator role.

## Run locally

1. Create a Paystack account and use a test secret key from the Paystack dashboard.
2. Copy `.env.example` to `.env` and replace `PAYSTACK_SECRET_KEY` with your test secret key. Never put the secret key in `js/main.js` or commit `.env`.
3. Run `python server.py` from the project folder and open `http://localhost:8000`.
4. Create an administrator in a separate terminal with `python server.py create-admin`. Stop the site server first so the admin bootstrap does not contend for SQLite writes.
5. Test sign-up, sign-in, a reservation, or purchase with Paystack's test payment details. The callback returns to the site, which verifies the reference server-to-server.

Paystack dashboard webhook URL for a deployed site: `https://your-domain.example/api/payments/webhook`. Use HTTPS and a live secret key only after the business account and live transactions are approved. Set `SITE_URL` to the deployed HTTPS origin; the server refuses to start with a live key and a non-HTTPS site URL. The `Secure` cookie flag and HSTS header are enabled when `SITE_URL` uses HTTPS.

## Deployment limits

This is still a single-process prototype server, not a production deployment. Put it behind a maintained HTTPS reverse proxy and production-grade Python application server; configure backups and restore testing for `.data`, centralized rate limiting for multi-worker deployments, monitoring, and secret rotation. Admin property management currently supports changing the three demo listings' availability; it is not a full listing or document-management system. Reservation holds expire after 15 minutes, so payment reconciliation and refund procedures are required before live operations. Secure customer authentication and server-side payment records are implemented here, but legal conveyancing and regulatory/compliance review remain separate requirements.