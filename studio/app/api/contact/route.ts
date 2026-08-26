import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE } from "@/lib/site-config";

/**
 * Sends the contact form to CONTACT_TO_EMAIL (falls back to
 * SITE.contactEmail) via Resend. Needs RESEND_API_KEY set — `vercel
 * integration add resend/resend-email` provisions that automatically once
 * the marketplace terms are accepted; see the chat for the current status.
 *
 * Resend's sandbox sending domain (onboarding@resend.dev) can only deliver
 * to the email address on the Resend account itself. To receive mail at
 * any real inbox, verify a sending domain in the Resend dashboard and swap
 * RESEND_FROM_EMAIL below to an address on it.
 */
export async function POST(request: Request) {
  const data = await request.json();
  const { name, email, business, message } = data as Record<string, string>;

  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: "Missing required fields." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set — form submission not sent.", { name, email, business });
    return NextResponse.json(
      { ok: false, error: "Contact form isn't fully configured yet." },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);
  const to = process.env.CONTACT_TO_EMAIL || SITE.contactEmail;
  const from = process.env.RESEND_FROM_EMAIL || "Studio contact form <onboarding@resend.dev>";

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `New inquiry from ${name}${business ? ` (${business})` : ""}`,
    text: [`Name: ${name}`, `Email: ${email}`, business ? `Business: ${business}` : null, "", message]
      .filter(Boolean)
      .join("\n"),
  });

  if (error) {
    console.error("[contact] Resend send failed:", error);
    return NextResponse.json({ ok: false, error: "Could not send — try again in a moment." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
