import type { IncomingMessage, ServerResponse } from "node:http";
import nodemailer from "nodemailer";

interface ApiRequest extends IncomingMessage {
  body?: unknown;
}

interface BookDemoPayload {
  name: string;
  email: string;
  phone: string;
  description: string;
}

const readString = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

const isEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const sendJson = (
  res: ServerResponse,
  status: number,
  payload: Record<string, unknown>
): void => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
};

const parseBody = (body: unknown): Record<string, unknown> => {
  if (!body) return {};
  if (typeof body === "string") {
    try {
      return JSON.parse(body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  if (typeof body === "object") return body as Record<string, unknown>;
  return {};
};

const validate = (
  body: Record<string, unknown>
): { data?: BookDemoPayload; error?: string } => {
  if (readString(body.company)) {
    return { error: "Invalid submission." };
  }

  const data: BookDemoPayload = {
    name: readString(body.name),
    email: readString(body.email),
    phone: readString(body.phone),
    description: readString(body.description),
  };

  if (!data.name) return { error: "Please enter your name." };
  if (!isEmail(data.email)) return { error: "Please enter a valid email." };
  if (!data.phone) return { error: "Please enter your phone number." };
  if (!data.description) return { error: "Please add a short description." };

  return { data };
};

export default async function handler(
  req: ApiRequest,
  res: ServerResponse
): Promise<void> {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    sendJson(res, 405, { ok: false, error: "Method not allowed." });
    return;
  }

  const { data, error } = validate(parseBody(req.body));
  if (!data) {
    sendJson(res, 400, { ok: false, error: error ?? "Invalid submission." });
    return;
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const to = process.env.MAIL_TO ?? user;
  const from = process.env.MAIL_FROM ?? user;

  if (!host || !user || !pass || !to) {
    console.error("[api/send] Missing SMTP configuration env vars.");
    sendJson(res, 500, {
      ok: false,
      error: "Email service is not configured.",
    });
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: `"SmartBeings Website" <${from}>`,
      to,
      replyTo: data.email,
      subject: `Book a Demo request from ${data.name}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        "",
        "Description:",
        data.description,
      ].join("\n"),
      html: `
        <h2>Book a Demo request</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
        <p><strong>Description:</strong></p>
        <p>${escapeHtml(data.description).replace(/\n/g, "<br />")}</p>
      `,
    });

    sendJson(res, 200, { ok: true });
  } catch (err) {
    console.error("[api/send] Failed to send email:", err);
    sendJson(res, 502, {
      ok: false,
      error: "Unable to send your request right now. Please try again.",
    });
  }
}
