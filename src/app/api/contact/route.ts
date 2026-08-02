import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { Filter } from "bad-words";

const resend = new Resend(process.env.RESEND_API_KEY);

const TO_ADDRESS = process.env.CONTACT_TO_ADDRESS ?? "you@example.com";
const FROM_ADDRESS = process.env.CONTACT_FROM_ADDRESS ?? "portfolio@yourdomain.com";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Real humans can't read the form and type a message in under this window.
const MIN_SUBMIT_TIME_MS = 2000;

const profanityFilter = new Filter();

/**
 * Lightweight spam heuristic — no single signal is reliable on its own,
 * so we combine a few cheap checks. Anything that trips this gets flagged
 * in the email subject, not silently dropped, since a real inquiry could
 * still trigger a false positive (e.g. a message that includes a link).
 */
function looksLikeSpam(text: string): boolean {
  const urlCount = (text.match(/https?:\/\/|www\./gi) || []).length;
  const lettersOnly = text.replace(/[^a-zA-Z]/g, "");
  const upperCount = (lettersOnly.match(/[A-Z]/g) || []).length;
  const capsRatio = lettersOnly.length > 20 ? upperCount / lettersOnly.length : 0;
  const hasLongRepeat = /(.)\1{4,}/.test(text); // e.g. "aaaaa" or "!!!!!"

  return urlCount >= 3 || capsRatio > 0.7 || hasLongRepeat;
}

export async function POST(req: NextRequest) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
  }

  let body: { email?: string; message?: string; honeypot?: string; startTime?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const email = body.email?.trim();
  const message = body.message?.trim();

  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }
  if (!message) {
    return NextResponse.json({ error: "A message is required." }, { status: 400 });
  }

  // --- Bot checks: fail silently with a fake "success" so bots don't learn
  // they were caught and adapt. A real user never sees or triggers these. ---
  const honeypotTripped = Boolean(body.honeypot);
  const tooFast =
    typeof body.startTime !== "number" || Date.now() - body.startTime < MIN_SUBMIT_TIME_MS;

  if (honeypotTripped || tooFast) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // --- Content filtering: flag, don't block ---
  const isFlagged = profanityFilter.isProfane(message) || looksLikeSpam(message);
  const subject = isFlagged ? "[FLAGGED] Message from Portfolio" : "Message from Portfolio";

  try {
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: TO_ADDRESS,
      replyTo: email,
      subject,
      text: `New collaboration inquiry from ${email}\n\nMessage:\n${message}`,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send email." }, { status: 502 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json({ error: "Unexpected server error." }, { status: 500 });
  }
}