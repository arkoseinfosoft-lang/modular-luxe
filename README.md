# LUMIÈRE — Modular Kitchen & Luxury Furniture Website

A single-page, highly animated, white-luxury themed website for a modular kitchen / furniture
brand. Built with **React + Vite + Tailwind CSS + Framer Motion**, with a working **Stripe
Checkout** payment integration via a Vercel serverless function. All five navbar links
(`Home`, `Collections`, `Craftsmanship`, `Gallery`, `Contact`) scroll smoothly within this one page.

---

## 1. Run it locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## 2. Project structure

```
├── api/
│   └── create-checkout-session.js   # Vercel serverless function (Stripe Checkout)
├── src/
│   ├── components/                  # All UI sections (Hero, Collections, Gallery, etc.)
│   ├── data/products.js             # Collections, gallery images, pricing packages
│   ├── App.jsx                      # Single-page layout + scroll-spy navigation
│   └── index.css                    # Tailwind + global styles
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## 3. Enabling real payments (Stripe)

The site ships with a working "Book Consultation & Pay Deposit" flow. Without any setup it will
show a friendly "payments not configured" message instead of erroring.

To accept real payments:

1. Create a free [Stripe](https://dashboard.stripe.com/register) account.
2. Copy your **Secret key** from the Stripe Dashboard (`Developers -> API keys`). Use the
   `sk_test_...` key first to test.
3. In your **Vercel project** → Settings → Environment Variables, add:
   - `STRIPE_SECRET_KEY` = `sk_test_...` (or `sk_live_...` for production)
4. Redeploy. The `Pay & Reserve` button in the booking modal will now create a real Stripe
   Checkout Session and redirect the customer to Stripe's secure payment page.
5. After payment, Stripe redirects back to `/?payment=success` or `/?payment=cancelled`, and the
   site shows a confirmation banner automatically.

No other setup is required — `/api/create-checkout-session.js` is automatically deployed by
Vercel as a serverless function because it lives in the `/api` folder.

> Want Razorpay, PayPal, or a different provider instead? Swap the logic inside
> `api/create-checkout-session.js` and the `fetch` call in `src/components/PaymentModal.jsx` —
> everything else (UI, packages, form) stays the same.

## 4. Editing content

- **Pricing packages / collections / gallery images** → `src/data/products.js`
- **Images** → all images are hotlinked from Unsplash for zero-setup deployment. To use your own
  product photography, replace the URLs in `src/data/products.js` with paths like
  `/images/kitchen-1.jpg` and drop the files into the `public/` folder.
- **Colors / theme** → `tailwind.config.js` (`ivory`, `charcoal`, `gold` tokens).
- **Studio contact details** → `src/components/Contact.jsx` and `src/components/Footer.jsx`.

## 5. Deploying to Vercel (GitHub → Vercel)

1. Push this project to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit — LUMIÈRE website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import that GitHub repository.
3. Vercel auto-detects **Vite** — leave the default settings:
   - Build Command: `vite build` (auto)
   - Output Directory: `dist` (auto)
4. Add the `STRIPE_SECRET_KEY` environment variable (see section 3) if you want live payments.
5. Click **Deploy**. That's it — no further configuration needed.

### Why this won't break on deploy
- Pure static Vite build (`dist/`) + one self-contained serverless function — both are natively
  supported by Vercel with zero config.
- No missing/relative-path imports, no server required to run the frontend.
- The payment endpoint fails **gracefully** (returns a JSON message) if `STRIPE_SECRET_KEY` isn't
  set yet, instead of throwing a 500 that could look like a bug.
- All dependencies are pinned to stable, widely-used versions.

## 6. Tech stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** — utility-first styling, white/gold luxury theme
- **Framer Motion** — page-load animations, scroll reveals, parallax hero, hover
  micro-interactions, animated counters, marquee, lightbox, testimonial carousel
- **Lucide React** — icon set
- **Stripe** (`stripe` npm package) — server-side Checkout Session creation

Enjoy! 🤍
