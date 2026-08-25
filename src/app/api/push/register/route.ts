import { NextRequest, NextResponse } from "next/server";

// Receives the APNs device token from the iOS app so inspection reminders
// and report-ready alerts can be sent to that device.
//
// Tokens are relayed to the internal notification webhook rather than stored
// here; this route holds no database of its own.

export async function POST(req: NextRequest) {
  let body: { token?: unknown; platform?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });
  }

  const token = typeof body.token === "string" ? body.token.trim() : "";

  // APNs tokens are hex; reject anything that isn't a plausible token so this
  // endpoint can't be used to relay arbitrary text to the internal webhook.
  if (!/^[a-fA-F0-9]{64,200}$/.test(token)) {
    return NextResponse.json({ error: "invalid device token" }, { status: 400 });
  }

  const webhook = process.env.PUSH_TOKEN_WEBHOOK_URL;
  if (!webhook) {
    // Nothing configured to receive it yet — accept and drop rather than
    // surfacing an error the customer can't act on.
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.INTERNAL_API_SECRET
          ? { Authorization: `Bearer ${process.env.INTERNAL_API_SECRET}` }
          : {}),
      },
      body: JSON.stringify({ token, platform: "ios" }),
    });
    if (!res.ok) {
      return NextResponse.json({ ok: true, stored: false });
    }
    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    console.error("Push token relay failed:", err);
    return NextResponse.json({ ok: true, stored: false });
  }
}
