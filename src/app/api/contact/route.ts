import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/config/portfolio";
import { validateContactPayload } from "@/lib/contactValidation";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 600px;">
      <h2 style="margin-bottom: 12px; color: #1d4ed8;">New Portfolio Inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
      <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
      <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  `;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const payload =
    typeof body === "object" && body !== null
      ? (body as Record<string, unknown>)
      : {};

  // Reject honeypot bot submissions cleanly without confirming delivery
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, message: "Submission rejected." },
      { status: 400 }
    );
  }

  const { valid, errors, data } = validateContactPayload(payload);
  if (!valid) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please fix the highlighted fields before submitting.",
        errors,
      },
      { status: 400 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  // Option 1: Direct Gmail SMTP via Nodemailer + App Password
  if (gmailUser && gmailAppPassword) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: gmailAppPassword,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
      });

      await transporter.sendMail({
        from: `"${data.name} via Portfolio" <${gmailUser}>`,
        to: toEmail,
        replyTo: `${data.name} <${data.email}>`,
        subject: `[Portfolio Inquiry] ${data.subject}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\nMessage:\n${data.message}`,
        html: buildEmailHtml(data),
      });

      return NextResponse.json({
        ok: true,
        configured: true,
        message:
          "Your message has been sent directly to Suhas C's inbox. Thank you for reaching out!",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message:
            "Gmail SMTP failed to send the message. Please check GMAIL_USER and GMAIL_APP_PASSWORD in .env.local.",
        },
        { status: 502 }
      );
    }
  }

  // Option 2: Resend Email API
  if (resendApiKey) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Portfolio Contact <${fromEmail}>`,
        to: [toEmail],
        reply_to: data.email,
        subject: `[Portfolio Inquiry] ${data.subject}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\nMessage:\n${data.message}`,
        html: buildEmailHtml(data),
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message:
            "Email provider rejected the request. Please verify RESEND_API_KEY and sender domain configuration.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      message:
        "Your message has been sent directly to Suhas C's inbox. Thank you for reaching out!",
    });
  }

  // Option 3: Generic Webhook (Zapier / n8n / Slack / Custom Backend)
  if (webhookUrl) {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
        source: "portfolio-contact-form",
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!webhookResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message:
            "Configured contact webhook failed to accept the message. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      message: "Your message has been delivered successfully.",
    });
  }

  // Option 4: No email credentials configured yet (avoid fake success)
  return NextResponse.json(
    {
      ok: false,
      configured: false,
      message:
        "Email delivery credentials are not configured yet (add GMAIL_APP_PASSWORD or RESEND_API_KEY in .env.local). Use the button below to send directly via your email app.",
    },
    { status: 503 }
  );
}
