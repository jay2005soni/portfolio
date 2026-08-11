import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebaseAdmin";
import { sendMail, visitEmailTemplate } from "@/lib/mailer";

export const runtime = "nodejs";

function getClientIp(request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "Unknown"
  );
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const visit = {
      page: String(body.page || "/").slice(0, 300),
      referrer: String(body.referrer || "").slice(0, 500),
      userAgent: request.headers.get("user-agent") || "Unknown",
      ip: getClientIp(request),
    };

    const db = getAdminDb();
    await db.collection("siteVisits").add({
      ...visit,
      createdAt: FieldValue.serverTimestamp(),
    });

    await sendMail(visitEmailTemplate(visit));

    return Response.json({ message: "Visit recorded." });
  } catch (error) {
    console.error("Visit notification error:", error);

    const isDev = process.env.NODE_ENV !== "production";

    return Response.json(
      {
        message: "Unable to record visit.",
        ...(isDev ? { error: error.message } : {}),
      },
      { status: 500 },
    );
  }
}
