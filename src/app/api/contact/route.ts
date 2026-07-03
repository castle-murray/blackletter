import { buildThankYouEmail } from "@/lib/emails/thank-you";
import { escapeHtml } from "@/lib/emails/escape-html";
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  details?: string;
};

function getTransport() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: false,
    auth: { user, pass },
  });
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  const details = body.details?.trim();

  if (!name || !email || !details) {
    return NextResponse.json(
      { error: "Name, email, and project details are required." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email." }, { status: 400 });
  }

  const transport = getTransport();
  if (!transport) {
    return NextResponse.json(
      { error: "Email is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const from = process.env.CONTACT_FROM ?? process.env.SMTP_USER;
  const to = process.env.CONTACT_TO ?? process.env.SMTP_USER;

  if (!from || !to) {
    return NextResponse.json(
      { error: "Email is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeDetailsHtml = escapeHtml(details).replace(/\n/g, "<br>");
  const thankYou = buildThankYouEmail(name, details, from);

  try {
    await Promise.all([
      transport.sendMail({
        from: `Blackletter Print <${from}>`,
        to,
        replyTo: email,
        subject: `Quote request from ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          "",
          "Project details:",
          details,
        ].join("\n"),
        html: `
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${safeEmail}</a></p>
          <p><strong>Project details:</strong></p>
          <p>${safeDetailsHtml}</p>
        `,
      }),
      transport.sendMail({
        from: `Blackletter Print Co. <${from}>`,
        to: email,
        replyTo: from,
        subject: thankYou.subject,
        text: thankYou.text,
        html: thankYou.html,
      }),
    ]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form email failed:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again." },
      { status: 500 },
    );
  }
}