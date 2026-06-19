"use server";

import { createClient } from "@supabase/supabase-js";

export type ContactResult = { ok: boolean; error?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Best-effort email notification via Resend. No-ops if RESEND_API_KEY is unset,
 * so the contact form always works (saved to Supabase) with or without email.
 * Uses Resend's onboarding sender, which delivers to the Resend account owner's
 * address with no domain setup — perfect for self-notifications.
 */
async function notifyByEmail(name: string, email: string, message: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_NOTIFY_EMAIL ?? "savitashepur@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
  if (!apiKey) return;

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: email,
      subject: `New portfolio message from ${name}`,
      html: `<h2>New message from your portfolio</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    }),
  });
}

export async function submitContact(
  _prev: ContactResult | null,
  formData: FormData,
): Promise<ContactResult> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  // Honeypot — bots fill hidden fields; humans never see it.
  const honeypot = String(formData.get("company") ?? "").trim();

  if (honeypot) return { ok: true }; // silently drop bots

  if (name.length < 2 || name.length > 80)
    return { ok: false, error: "Please enter your name." };
  if (!EMAIL_RE.test(email) || email.length > 160)
    return { ok: false, error: "Please enter a valid email address." };
  if (message.length < 10 || message.length > 2000)
    return {
      ok: false,
      error: "Message should be between 10 and 2000 characters.",
    };

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return { ok: false, error: "Contact is not configured. Email me directly." };
  }

  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await supabase
      .from("contact_messages")
      .insert({ name, email, message });
    if (error) {
      return { ok: false, error: "Something went wrong. Please try again." };
    }

    // Email notification is best-effort — never fail the form if email fails.
    try {
      await notifyByEmail(name, email, message);
    } catch {
      /* swallow — message is already saved and visible in /admin */
    }

    return { ok: true };
  } catch {
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}
