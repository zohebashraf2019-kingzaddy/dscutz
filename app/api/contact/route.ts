import { NextResponse } from "next/server";
import { site } from "@/lib/site";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = (await req.json()) ?? {}; } catch { return NextResponse.json({ error: "That message couldn’t be read. Try again." }, { status: 400 }); }

  // Hidden field: people never see it, bots fill it in.
  if (text(b.website, 200)) return NextResponse.json({ message: "Message sent. We’ll get back to you." });

  const oneLine = (v: unknown, max: number) => text(v, max).replace(/[\r\n]+/g, " ");
  const name = oneLine(b.name, 100), email = oneLine(b.email, 200), phone = oneLine(b.phone, 40), topic = oneLine(b.topic, 60);
  const message = text(b.message, 4000);
  const fields: Record<string, string> = {};
  if (name.length < 2) fields.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = "Enter an email like name@example.com.";
  if (message.length < 5) fields.message = "Write a short message.";
  if (Object.keys(fields).length) return NextResponse.json({ error: "Fix the marked fields and send again.", fields }, { status: 422 });

  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = process.env;
  if (!key || !to || !from)
    return NextResponse.json({ message: `Demo form: your message was checked but not sent. Call ${site.phone} to reach the shop.` });

  const failed = NextResponse.json({ error: `Your message didn’t send. Try again, or call ${site.phone}.` }, { status: 502 });
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Website message: ${topic || "General"}, ${name}`, text: `From: ${name}\nEmail: ${email}\nPhone: ${phone || "not given"}\nAbout: ${topic}\n\n${message}` }),
    });
    if (!res.ok) { console.error("Contact email failed:", res.status); return failed; }
    return NextResponse.json({ message: "Message sent. We’ll get back to you." });
  } catch (e) { console.error("Contact email failed:", e); return failed; }
}
