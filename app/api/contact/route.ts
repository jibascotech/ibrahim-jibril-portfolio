import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  companyWebsite?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Silently accept honeypot submissions without processing
  if (
    typeof body.companyWebsite === "string" &&
    body.companyWebsite.trim().length > 0
  ) {
    return NextResponse.json({
      ok: true,
      message: "Inquiry received.",
    });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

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

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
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
            message:
              "Validation succeeded, but the configured delivery endpoint returned an error.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thank you! Your inquiry has been delivered.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Validation succeeded, but the configured delivery endpoint could not be reached.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({
    ok: true,
    message:
      "Thank you! Your inquiry passed validation. (Note: no email/webhook provider is configured yet — set CONTACT_WEBHOOK_URL in environment variables to enable live dispatch.)",
  });
}
