import nodemailer from "nodemailer";

const requiredMailEnv = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "MAIL_TO",
  "MAIL_FROM",
];

function assertMailConfig() {
  const missing = requiredMailEnv.filter(
    (key) => !process.env[key]
  );

  if (missing.length > 0) {
    throw new Error(
      `Mail environment variables missing: ${missing.join(", ")}`
    );
  }
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function createTransporter() {
  assertMailConfig();

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",

    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

// -----------------------------------------
// SEND EMAIL
// -----------------------------------------

export async function sendMail({
  to,
  from,
  subject,
  text,
  html,
  replyTo,
}) {
  if (!to) {
    throw new Error("Email recipient is required.");
  }

  const transporter = createTransporter();

  console.log("-----------------------------------------");
  console.log("EMAIL SENDING");
  console.log("TO:", to);
  console.log("FROM:", from || process.env.MAIL_FROM);
  console.log("REPLY-TO:", replyTo || "None");
  console.log("SUBJECT:", subject);
  console.log("-----------------------------------------");

  return transporter.sendMail({
    from: from || process.env.MAIL_FROM,
    to,
    subject,
    text,
    html,
    ...(replyTo ? { replyTo } : {}),
  });
}

// -----------------------------------------
// ADMIN CONTACT EMAIL TEMPLATE
// -----------------------------------------

export function contactEmailTemplate(data) {
  return {
    subject: `New Portfolio Query: ${data.subject}`,

    text: [
      "New Contact Form Query",
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Project Type: ${data.subject}`,
      "",
      "Message:",
      data.message,
      "",
      "Reply directly to this email to respond to the client.",
    ].join("\n"),

    html: `
      <div
        style="
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.6;
          color: #111827;
          max-width: 650px;
          margin: 0 auto;
        "
      >

        <h2 style="color: #2563eb;">
          📩 New Portfolio Query
        </h2>

        <p>
          <strong>Name:</strong>
          ${escapeHtml(data.name)}
        </p>

        <p>
          <strong>Email:</strong>
          ${escapeHtml(data.email)}
        </p>

        <p>
          <strong>Project Type:</strong>
          ${escapeHtml(data.subject)}
        </p>

        <p>
          <strong>Message:</strong>
        </p>

        <div
          style="
            padding: 18px;
            background: #f8fafc;
            border: 1px solid #e5e7eb;
            border-radius: 10px;
          "
        >
          ${escapeHtml(data.message).replaceAll("\n", "<br />")}
        </div>

        <hr
          style="
            margin: 25px 0;
            border: none;
            border-top: 1px solid #e5e7eb;
          "
        />

        <p
          style="
            color: #6b7280;
            font-size: 14px;
          "
        >
          Reply directly to this email to respond to the client.
        </p>

      </div>
    `,
  };
}

// -----------------------------------------
// WEBSITE VISIT EMAIL TEMPLATE
// -----------------------------------------

export function visitEmailTemplate(data) {
  return {
    subject: "Portfolio Website Visited",

    text: [
      "Someone visited your portfolio website.",
      "",
      `Page: ${data.page}`,
      `Referrer: ${data.referrer || "Direct"}`,
      `User Agent: ${data.userAgent || "Unknown"}`,
      `IP: ${data.ip || "Unknown"}`,
    ].join("\n"),

    html: `
      <div
        style="
          font-family: Arial, Helvetica, sans-serif;
          line-height: 1.6;
          color: #111827;
        "
      >

        <h2 style="color: #2563eb;">
          🌐 Portfolio Website Visited
        </h2>

        <p>
          <strong>Page:</strong>
          ${escapeHtml(data.page)}
        </p>

        <p>
          <strong>Referrer:</strong>
          ${escapeHtml(data.referrer || "Direct")}
        </p>

        <p>
          <strong>User Agent:</strong>
          ${escapeHtml(data.userAgent || "Unknown")}
        </p>

        <p>
          <strong>IP:</strong>
          ${escapeHtml(data.ip || "Unknown")}
        </p>

      </div>
    `,
  };
}