import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  companyWebsite?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function sanitizeText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local-client";
}

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (requestLog.get(clientKey) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(clientKey, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(clientKey, recent);
  return false;
}

export async function POST(request: Request) {
  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many submissions in a short period. Please wait a few minutes before retrying.",
      },
      { status: 429 }
    );
  }

  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Silently ignore honeypot bot submissions without processing
  if (
    typeof body.companyWebsite === "string" &&
    body.companyWebsite.trim().length > 0
  ) {
    return NextResponse.json({
      ok: true,
      message: "Inquiry received.",
    });
  }

  const name = sanitizeText(body.name);
  const email = sanitizeText(body.email);
  const subject = sanitizeText(body.subject);
  const message = sanitizeText(body.message);

  const errors: Record<string, string> = {};

  if (name.length < 2 || name.length > 100) {
    errors.name = "Name must be between 2 and 100 characters.";
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = "Please provide a valid email address.";
  }
  if (subject.length < 3 || subject.length > 160) {
    errors.subject = "Subject must be between 3 and 160 characters.";
  }
  if (message.length < 10 || message.length > 4000) {
    errors.message = "Message must be between 10 and 4000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please correct the validation errors.",
        errors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (resendApiKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "jibascotech@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

    try {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            deliveryConfigured: true,
            message:
              "Your message was validated, but the email provider rejected the delivery request. Please contact jibascotech@gmail.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        deliveryConfigured: true,
        message: "Thank you! Your message has been delivered to Ibrahim Jibril.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          deliveryConfigured: true,
          message:
            "Your message was validated, but the email provider could not be reached. Please contact jibascotech@gmail.com directly.",
        },
        { status: 502 }
      );
    }
  }

  if (webhookUrl) {
    try {
      const forwardResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!forwardResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            deliveryConfigured: true,
            message:
              "Validation succeeded, but the configured delivery endpoint returned an error.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        deliveryConfigured: true,
        message: "Thank you! Your inquiry has been delivered.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          deliveryConfigured: true,
          message:
            "Validation succeeded, but the configured delivery endpoint could not be reached.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      deliveryConfigured: false,
      missingConfig: ["RESEND_API_KEY", "CONTACT_WEBHOOK_URL"],
      message:
        "Your message passed validation, but automated email delivery is not configured on this server (missing RESEND_API_KEY or CONTACT_WEBHOOK_URL). No email was sent — please use Email or WhatsApp directly.",
    },
    { status: 503 }
  );
}
