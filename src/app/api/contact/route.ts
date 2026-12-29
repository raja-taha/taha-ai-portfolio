import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  projectType?: string;
  budget?: string;
  details?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const details = body.details?.trim() ?? "";

  if (!name || !email || !details) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and project details are required." },
      { status: 400 },
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  // Integration point: wire to Resend, Formspree, or your backend.
  // Set CONTACT_WEBHOOK_URL to forward submissions when available.
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...body,
          name,
          email,
          details,
          receivedAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Delivery failed. Please email rajataha062@gmail.com directly.",
          },
          { status: 502 },
        );
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Delivery failed. Please email rajataha062@gmail.com directly.",
        },
        { status: 502 },
      );
    }
  } else if (process.env.NODE_ENV === "development") {
    console.info("[contact]", {
      name,
      email,
      company: body.company,
      projectType: body.projectType,
      budget: body.budget,
      details,
    });
  }

  return NextResponse.json({
    ok: true,
    mode: webhook ? "webhook" : "accepted",
    note: webhook
      ? undefined
      : "No CONTACT_WEBHOOK_URL configured — submission accepted locally. Configure the env var for production delivery.",
  });
}
