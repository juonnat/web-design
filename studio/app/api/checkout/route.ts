import { NextResponse } from "next/server";
import Stripe from "stripe";

/**
 * Creates a Stripe Checkout Session and hands the client its hosted URL —
 * card entry happens entirely on Stripe's own page, never on ours. No
 * <input> here ever sees a card number or CVV; that's the whole point of
 * routing through Checkout instead of building a card form by hand.
 *
 * Needs STRIPE_SECRET_KEY set (same gating pattern as CONTACT's
 * RESEND_API_KEY): create a Stripe account, grab the secret key from the
 * dashboard's API keys page, add it as an env var. Nothing here goes live
 * until that key exists.
 */
export async function POST(request: Request) {
  const data = await request.json();
  const { amount, description, name, email } = data as {
    amount?: number;
    description?: string;
    name?: string;
    email?: string;
  };

  if (!amount || amount < 1 || !Number.isFinite(amount)) {
    return NextResponse.json({ ok: false, error: "Enter a valid amount." }, { status: 400 });
  }
  if (!description) {
    return NextResponse.json({ ok: false, error: "Missing description." }, { status: 400 });
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    console.error("[checkout] STRIPE_SECRET_KEY is not set — no session created.", { amount, description });
    return NextResponse.json({ ok: false, error: "Payments aren't set up yet — call or email instead." }, { status: 500 });
  }

  const stripe = new Stripe(secretKey);
  const origin = request.headers.get("origin") || new URL(request.url).origin;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: email || undefined,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: description },
            // Stripe wants the smallest currency unit (cents).
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],
      metadata: { payerName: name || "", description },
      success_url: `${origin}/pay/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/pay/cancel`,
    });

    if (!session.url) throw new Error("Stripe did not return a checkout URL.");
    return NextResponse.json({ ok: true, url: session.url });
  } catch (err) {
    console.error("[checkout] Stripe session creation failed:", err);
    return NextResponse.json({ ok: false, error: "Could not start checkout — try again in a moment." }, { status: 502 });
  }
}
