import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface EnquiryPayload {
  fullname?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  serviceType?: unknown;
  message?: unknown;
  acceptTerms?: unknown;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    const fullname = typeof body.fullname === "string" ? body.fullname.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const acceptTerms = Boolean(body.acceptTerms);

    const errors: Record<string, string> = {};
    if (!fullname) errors.fullname = "Please enter your full name.";
    if (!email) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!acceptTerms) {
      errors.acceptTerms = "Please accept the terms and privacy notice.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you for contacting PARCO Engineers. Our sales and engineering team will respond shortly.",
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid enquiry payload." },
      { status: 400 },
    );
  }
}
