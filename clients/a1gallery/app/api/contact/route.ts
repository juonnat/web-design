import { NextResponse } from "next/server";

// STUB — not wired to real email delivery. Logs the submission server-side
// and returns success so the form UI works end to end, but nothing actually
// reaches titotat2brooklyn@gmail.com yet. To make this real, wire in an
// email provider (e.g. Resend) with an API key set as an env var and send
// the message to business.contactEmail from config/a1gallery.ts.
export async function POST(request: Request) {
  const data = await request.json();

  if (!data.name || !data.email) {
    return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
  }

  console.log("[a1gallery contact form submission]", data);

  return NextResponse.json({ ok: true });
}
