import nodemailer from "nodemailer"

const SMTP_HOST = process.env.SMTP_HOST || "smtp.hmailplus.com"
const SMTP_PORT = Number(process.env.SMTP_PORT || 587)
const SMTP_USER = process.env.MAIL_USER || "hello@qymafrique.com"
const MAIL_TO = process.env.MAIL_TO || "hello@qymafrique.com"
const FROM_NAME = process.env.MAIL_FROM_NAME || "Qymafrique Solutions"

export interface OutgoingEmail {
  to: string
  subject: string
  html: string
  text?: string
  replyTo?: string
}

export function isMailConfigured(): boolean {
  return Boolean(process.env.MAIL_PASSWORD)
}

function getTransport() {
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    requireTLS: SMTP_PORT !== 465,
    auth: {
      user: SMTP_USER,
      pass: process.env.MAIL_PASSWORD,
    },
    tls: { minVersion: "TLSv1.2" },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })
}

export async function sendEmail(message: OutgoingEmail): Promise<boolean> {
  if (!isMailConfigured()) {
    console.warn("[v0] MAIL_PASSWORD is not set; skipping outbound email")
    return false
  }

  try {
    await getTransport().sendMail({
      from: `${FROM_NAME} <${SMTP_USER}>`,
      to: message.to,
      replyTo: message.replyTo ?? MAIL_TO,
      subject: message.subject,
      html: message.html,
      text: message.text,
    })
    return true
  } catch (error) {
    console.error("[v0] Email send failed:", error instanceof Error ? error.message : error)
    return false
  }
}

export function teamInboxAddress(): string {
  return MAIL_TO
}
