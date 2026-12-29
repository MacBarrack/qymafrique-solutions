import { NextRequest, NextResponse } from "next/server"
import { inquirySchema, registerInquiry } from "@/lib/inquiries"

export async function POST(request: NextRequest) {
  try {
    const raw = (await request.json()) as Record<string, unknown>

    if (typeof raw.website === "string" && raw.website.trim().length > 0) {
      return NextResponse.json({ success: true, reference: "QYM-RECEIVED" }, { status: 200 })
    }

    const parsed = inquirySchema.safeParse({
      ...raw,
      sourcePage: raw.sourcePage ?? "/quote",
    })

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]
      return NextResponse.json({ error: firstIssue?.message ?? "Invalid request" }, { status: 400 })
    }

    const result = await registerInquiry(parsed.data, "quote")

    if (!result.stored && !result.delivered) {
      return NextResponse.json({ error: "Failed to process quote request" }, { status: 500 })
    }

    return NextResponse.json(
      {
        success: true,
        message: "Quote request submitted successfully",
        reference: result.reference,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Quote submission error:", error instanceof Error ? error.message : error)
    return NextResponse.json({ error: "Failed to process quote request" }, { status: 500 })
  }
}
