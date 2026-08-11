import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebaseAdmin";
import { contactEmailTemplate, sendMail } from "@/lib/mailer";

export const runtime = "nodejs";

function clean(value) {
  return String(value || "").trim();
}

function validateContact(body) {
  const data = {
    name: clean(body.name),
    email: clean(body.email),
    subject: clean(body.subject),
    message: clean(body.message),
  };

  if (!data.name) {
    return { error: "Name is required." };
  }

  if (!data.email) {
    return { error: "Email is required." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { error: "Please enter a valid email." };
  }

  if (!data.subject) {
    return { error: "Subject is required." };
  }

  if (!data.message) {
    return { error: "Message is required." };
  }

  return { data };
}

export async function POST(request) {
  try {
    const body = await request.json();

    const { data, error } = validateContact(body);

    if (error) {
      return Response.json(
        {
          success: false,
          error,
        },
        { status: 400 }
      );
    }

    // -----------------------------------------
    // SAVE CONTACT QUERY TO FIRESTORE
    // -----------------------------------------

    const db = getAdminDb();

    await db.collection("contact_messages").add({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      createdAt: FieldValue.serverTimestamp(),
    });

    // -----------------------------------------
    // SEND EMAIL
    // -----------------------------------------

    const emailTemplate = contactEmailTemplate(data);

    await sendMail({
      to: process.env.MAIL_TO,
      from: process.env.MAIL_FROM,
      subject: emailTemplate.subject,
      text: emailTemplate.text,
      html: emailTemplate.html,
      replyTo: data.email,
    });

    return Response.json({
      success: true,
      message: "Message sent successfully.",
    });
  } catch (error) {
    console.error("CONTACT API ERROR:", error);

    return Response.json(
      {
        success: false,
        error: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}