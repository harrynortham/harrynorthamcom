"use server";

import { headers } from "next/headers";
import sgMail from "@sendgrid/mail";
import { contactSchema, type ContactValues } from "./contact-schema";

const TO = "hello@harrynortham.com";   // where messages arrive
const FROM = "hello@harrynortham.com"; // verified sender in SendGrid

// ---------- Spam protection ----------
// 1. Honeypot: a hidden "website" field people never see. Bots that fill every field get caught.
// 2. Speed check: real people take more than a few seconds to write a message.
// 3. Rate limit: at most 5 messages per visitor (IP address) every 10 minutes.
//    This is kept in memory, so it's per server instance: good against floods, not a hard guarantee.
const MIN_FILL_MS = 3000;
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const recent = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= LIMIT) {
    recent.set(ip, hits);
    return true;
  }
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear(); // keep memory bounded
  return false;
}

// Make visitor text safe to drop into the HTML email.
function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type Submission = ContactValues & { website?: string; elapsedMs?: number };
type Result = { success: true } | { success: false; error: string };

export async function submitContactForm(data: Submission): Promise<Result> {
  // Bots: pretend it worked so they don't retry, but send nothing.
  if (data.website && data.website.trim() !== "") return { success: true };
  if (typeof data.elapsedMs !== "number" || data.elapsedMs < MIN_FILL_MS) return { success: true };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { success: false, error: "That's a lot of messages! Please wait a few minutes and try again." };
  }

  const parsed = contactSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: "Please check the form and try again." };
  }
  const { name, email, message } = parsed.data;

  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) {
    console.error("Contact form: SENDGRID_API_KEY is not set");
    return { success: false, error: "Failed to send email" };
  }
  sgMail.setApiKey(apiKey);

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

  try {
    await sgMail.send({
      to: TO,
      from: FROM,
      replyTo: { email, name },                                 // hit Reply to answer the visitor directly
      subject: `New message from ${name.replace(/[\r\n]+/g, " ")} via harrynortham.com`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`,
      html: `
        <strong>New message from harrynortham.com</strong>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
    });
    return { success: true };
  } catch (error) {
    console.error("Contact form: send failed", error);
    return { success: false, error: "Failed to send email" };
  }
}
