import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";
import { sendEmail } from "@/lib/send-email";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, code: "INVALID_INPUT", message: "Please check the information and try again." }, { status: 400 });
  if (Date.now() - parsed.data.formStartedAt < 3000) return NextResponse.json({ ok: false, code: "TOO_FAST", message: "Please wait a moment before sending." }, { status: 400 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const result = await sendEmail({ ...parsed.data, ip, form: "Website contact" });
  return result.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ ok: false, code: result.code, message: result.message }, { status: result.status });
}
