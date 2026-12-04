# LE SENEST

LE SENEST is a property discovery prototype. The Python server provides account, admin, and Paystack-backed payment APIs for local development; see [PAYMENTS.md](PAYMENTS.md) for setup and security details.

## GitHub Pages preview

The GitHub Pages deployment is a static preview. It supports property browsing, filters, and a shortlist stored in the visitor's browser. The contact form opens the visitor's email app.

GitHub Pages does not run `server.py`, so account creation, sign-in, admin tools, reservations, and payments are unavailable in the preview. Do not treat demo listings as verified or submit payments through the preview.

To deploy:

1. Push the project to the `main` branch of a GitHub repository.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
3. Run the **Deploy static preview to GitHub Pages** workflow, or push a change to `main`.
4. Open the deployment URL shown in the workflow run.

The workflow publishes only `index.html`, `css/`, and `js/`. It does not publish the Python backend, database, or environment files.

## Local backend

For account and payment flows, configure a Paystack test key and run the Python server as described in [PAYMENTS.md](PAYMENTS.md). Never commit `.env` or a live secret key.
