import { z } from "zod"
import { emailTemplates, type QuoteRequest } from "@/lib/email-templates"
import { sendEmail, teamInboxAddress } from "@/lib/mail"
import { createAdminClient } from "@/lib/supabase/admin"

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => value ?? "")

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(120),
  email: z.string().trim().email("Enter a valid email address").max(200),
  phone: optionalText(40),
  company: optionalText(150),
  projectType: optionalText(80),
  budget: optionalText(60),
  timeline: optionalText(60),
  description: z.string().trim().min(10, "Tell us a little more").max(5000),
  references: optionalText(2000),
  sourcePage: optionalText(200),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(0).optional(),
})

export type InquiryInput = z.infer<typeof inquirySchema>

function makeReference(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5)
  const suffix = Math.floor(Math.random() * 1296)
    .toString(36)
    .toUpperCase()
    .padStart(2, "0")
  return `QYM-${stamp}${suffix}`
}

export interface InquiryResult {
  stored: boolean
  delivered: boolean
  reference: string
}

export async function registerInquiry(
  input: InquiryInput,
  kind: "quote" | "contact",
): Promise<InquiryResult> {
  const reference = makeReference()
  const payload: QuoteRequest = {
    name: input.name,
    email: input.email,
    phone: input.phone,
    company: input.company,
    projectType: input.projectType,
    budget: input.budget,
    timeline: input.timeline,
    description: input.description,
    references: input.references,
    sourcePage: input.sourcePage,
    reference,
    kind,
  }

  let stored = false
  try {
    const supabase = createAdminClient()
    const { error } = await supabase.from("inquiries").insert({
      reference,
      kind,
      name: input.name,
      email: input.email,
      phone: input.phone || null,
      company: input.company || null,
      project_type: input.projectType || null,
      budget: input.budget || null,
      timeline: input.timeline || null,
      description: input.description,
      reference_links: input.references || null,
      source_page: input.sourcePage || null,
    })
    if (error) {
      console.error("[v0] Failed to store inquiry:", error.message)
    } else {
      stored = true
    }
  } catch (error) {
    console.error("[v0] Supabase is unavailable:", error instanceof Error ? error.message : error)
  }

  const clientEmail = emailTemplates.clientConfirmation(payload)
  const teamEmail = emailTemplates.teamNotification(payload)

  const [teamSent, clientSent] = await Promise.all([
    sendEmail({
      to: teamInboxAddress(),
      subject: teamEmail.subject,
      html: teamEmail.html,
      text: teamEmail.text,
      replyTo: input.email,
    }),
    sendEmail({
      to: input.email,
      subject: clientEmail.subject,
      html: clientEmail.html,
      text: clientEmail.text,
    }),
  ])

  if (stored && clientSent) {
    try {
      const supabase = createAdminClient()
      const { error } = await supabase
        .from("inquiries")
        .update({ email_delivered: true })
        .eq("reference", reference)
      if (error) console.error("[v0] Failed to flag delivery:", error.message)
    } catch {
      // Delivery flag is informational only; the inquiry is already stored.
    }
  }

  return { stored, delivered: teamSent || clientSent, reference }
}
