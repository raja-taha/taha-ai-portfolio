import { NextResponse } from "next/server";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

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

  // Persist to CMS when Supabase is configured
  const { configured } = getSupabaseEnv();
  if (configured) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.from("contact_inquiries").insert({
        name,
        email,
        company: body.company?.trim() || null,
        project_type: body.projectType?.trim() || null,
        budget: body.budget?.trim() || null,
        message: details,
        status: "new",
      });
      if (error) {
        console.error("[contact] supabase insert", error.message);
      }
    } catch (err) {
      console.error("[contact] supabase", err);
    }
  }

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
  } else if (process.env.NODE_ENV === "development" && !configured) {
    console.info("[contact]", { name, email, details });
  }

  return NextResponse.json({
    ok: true,
    mode: configured ? "database" : webhook ? "webhook" : "accepted",
  });
}
