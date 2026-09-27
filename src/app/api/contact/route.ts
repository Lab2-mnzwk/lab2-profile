import { NextResponse } from "next/server";

const ENV_KEYS = ["RESEND_API_KEY", "CONTACT_TO", "CONTACT_FROM"] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const { name, email, message, website, startedAt } = body;

  if (typeof website === "string" && website !== "") {
    return NextResponse.json({ ok: true });
  }

  if (typeof startedAt === "number" && Number.isFinite(startedAt) && Date.now() - startedAt < 3000) {
    return NextResponse.json({ ok: true });
  }

  const trimmedName = typeof name === "string" ? name.trim() : "";
  const trimmedEmail = typeof email === "string" ? email.trim() : "";
  const trimmedMessage = typeof message === "string" ? message.trim() : "";

  const nameOk = trimmedName.length >= 1 && trimmedName.length <= 100;
  const emailOk =
    trimmedEmail.length >= 3 &&
    trimmedEmail.length <= 254 &&
    trimmedEmail.includes("@") &&
    !/\s/.test(trimmedEmail);
  const messageOk = trimmedMessage.length >= 1 && trimmedMessage.length <= 4000;

  if (!nameOk || !emailOk || !messageOk) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const missing = ENV_KEYS.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    console.error(`Contact form: environment variable not set: ${missing.join(", ")}`);
    return NextResponse.json({ ok: false, error: "config" }, { status: 500 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM,
      to: process.env.CONTACT_TO,
      reply_to: trimmedEmail,
      subject: `【Lab_2】お問い合わせ：${trimmedName}`,
      text: `お名前：${trimmedName}\nメール：${trimmedEmail}\n\n${trimmedMessage}`,
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ ok: false, error: "send" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
