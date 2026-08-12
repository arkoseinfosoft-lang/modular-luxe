import Stripe from 'stripe'

// Vercel automatically deploys any file inside /api as a serverless function.
// Set STRIPE_SECRET_KEY in your Vercel project's Environment Variables
// (Project Settings -> Environment Variables) to activate real payments.
// Until it's set, this endpoint responds with a clear "not configured" error
// instead of crashing the build or the app.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const stripeSecret = process.env.STRIPE_SECRET_KEY

  if (!stripeSecret) {
    return res.status(200).json({
      notConfigured: true,
      error:
        'Payments are not configured yet. Add STRIPE_SECRET_KEY in your Vercel project settings to enable checkout.',
    })
  }

  try {
    const stripe = new Stripe(stripeSecret)
    const { packageName, amount, currency = 'inr', customerEmail, customerName } = req.body || {}

    const safeAmount = Number(amount)
    if (!safeAmount || safeAmount < 100) {
      return res.status(400).json({ error: 'Invalid amount supplied.' })
    }

    const origin = req.headers.origin || `https://${req.headers.host}`

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency,
            product_data: {
              name: packageName || 'LUMIÈRE Design Deposit',
              description: 'Bespoke modular kitchen & furniture consultation deposit',
            },
            unit_amount: Math.round(safeAmount),
          },
          quantity: 1,
        },
      ],
      customer_email: customerEmail || undefined,
      metadata: {
        customerName: customerName || 'N/A',
      },
      success_url: `${origin}/?payment=success`,
      cancel_url: `${origin}/?payment=cancelled`,
    })

    return res.status(200).json({ url: session.url })
  } catch (err) {
    console.error('Stripe session error:', err)
    return res.status(500).json({ error: err.message || 'Unable to start checkout right now.' })
  }
}
