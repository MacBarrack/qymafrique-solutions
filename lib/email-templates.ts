const BRAND = {
  ink: "#15141C",
  body: "#3F3F46",
  muted: "#71717A",
  indigo: "#4B3BC4",
  indigoSoft: "#EEECFB",
  orange: "#E2680C",
  surface: "#FFFFFF",
  page: "#F3F3F7",
  border: "#E4E4EC",
  success: "#15803D",
  successSoft: "#ECFDF3",
}

const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"

export const COMPANY = {
  name: "Qymafrique Solutions",
  email: "hello@qymafrique.com",
  phone: "+254 717 687202",
  phoneHref: "tel:+254717687202",
  whatsapp: "https://wa.me/254717687202",
  location: "Nairobi, Kenya",
  hours: "Mon–Fri, 9AM–6PM EAT",
  site: "https://qymafrique.com",
}

export interface QuoteRequest {
  name: string
  email: string
  phone?: string
  company?: string
  projectType?: string
  description: string
  budget?: string
  timeline?: string
  references?: string
  sourcePage?: string
  reference?: string
  kind?: "quote" | "contact"
}

export function escapeHtml(value: string | undefined | null): string {
  if (!value) return ""
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function multiline(value: string | undefined | null): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br />")
}

const LABELS: Record<string, string> = {
  static: "Website",
  webapp: "Web Application",
  ecommerce: "E-Commerce Store",
  pos: "POS & Payments System",
  ai: "AI Automation",
  branding: "Branding & Identity",
  mobile: "Mobile App",
  other: "Something Else",
  "25k-50k": "KES 25K – 50K",
  "50k-100k": "KES 50K – 100K",
  "100k-200k": "KES 100K – 200K",
  "200k-500k": "KES 200K – 500K",
  "500k+": "KES 500K+",
  urgent: "ASAP (1–2 weeks)",
  normal: "3–4 weeks",
  flexible: "1–2 months",
  planning: "Still planning",
}

export function friendlyLabel(value: string | undefined | null): string {
  if (!value) return ""
  return LABELS[value] ?? value
}

function layout(options: {
  preheader: string
  eyebrow?: string
  heading: string
  intro: string
  body: string
  footerNote?: string
}) {
  const { preheader, eyebrow, heading, intro, body, footerNote } = options

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <meta name="supported-color-schemes" content="light" />
    <title>${escapeHtml(heading)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:${BRAND.page};">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;font-size:1px;line-height:1px;">
      ${escapeHtml(preheader)}
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${BRAND.page};">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:${BRAND.surface};border:1px solid ${BRAND.border};border-radius:14px;overflow:hidden;font-family:${FONT};">
            <tr>
              <td style="height:4px;background-color:${BRAND.indigo};font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:26px 32px 0 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="font-family:${FONT};font-size:14px;font-weight:800;letter-spacing:0.16em;text-transform:uppercase;color:${BRAND.ink};">
                      Qymafrique<span style="color:${BRAND.indigo};">.</span>
                    </td>
                    <td align="right" style="font-family:${FONT};font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${BRAND.muted};">
                      Solutions
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 32px 8px 32px;">
                ${
                  eyebrow
                    ? `<p style="margin:0 0 10px 0;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:${BRAND.indigo};">${escapeHtml(eyebrow)}</p>`
                    : ""
                }
                <h1 style="margin:0;font-family:${FONT};font-size:24px;line-height:1.25;font-weight:800;letter-spacing:-0.02em;color:${BRAND.ink};">
                  ${escapeHtml(heading)}
                </h1>
                <p style="margin:14px 0 0 0;font-family:${FONT};font-size:15px;line-height:1.6;color:${BRAND.body};">
                  ${intro}
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px 28px 32px;">
                ${body}
              </td>
            </tr>
            <tr>
              <td style="padding:22px 32px 26px 32px;background-color:#FAFAFC;border-top:1px solid ${BRAND.border};">
                ${
                  footerNote
                    ? `<p style="margin:0 0 14px 0;font-family:${FONT};font-size:13px;line-height:1.6;color:${BRAND.muted};">${footerNote}</p>`
                    : ""
                }
                <p style="margin:0;font-family:${FONT};font-size:12px;line-height:1.7;color:${BRAND.muted};">
                  ${COMPANY.name} &middot; ${COMPANY.location}<br />
                  <a href="mailto:${COMPANY.email}" style="color:${BRAND.indigo};text-decoration:none;">${COMPANY.email}</a>
                  &nbsp;&middot;&nbsp; ${COMPANY.phone}
                </p>
                <p style="margin:10px 0 0 0;font-family:${FONT};font-size:11px;line-height:1.6;color:#9B9BA6;">
                  You received this email because you contacted ${COMPANY.name}. Reply directly to this message and it reaches our team.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

function rows(items: Array<{ label: string; value: string; multiline?: boolean }>): string {
  const filtered = items.filter((item) => item.value && item.value.trim().length > 0)
  if (filtered.length === 0) return ""

  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px 0;border:1px solid ${BRAND.border};border-radius:10px;border-collapse:separate;overflow:hidden;">
    ${filtered
      .map(
        (item, index) => `<tr>
      <td style="padding:12px 16px;border-top:${index === 0 ? "0" : `1px solid ${BRAND.border}`};background-color:#FAFAFC;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${BRAND.muted};white-space:nowrap;vertical-align:top;width:120px;">
        ${escapeHtml(item.label)}
      </td>
      <td style="padding:12px 16px;border-top:${index === 0 ? "0" : `1px solid ${BRAND.border}`};font-family:${FONT};font-size:15px;line-height:1.55;color:${BRAND.ink};vertical-align:top;">
        ${item.multiline ? multiline(item.value) : escapeHtml(item.value)}
      </td>
    </tr>`,
      )
      .join("")}
  </table>`
}

function button(href: string, text: string, variant: "solid" | "outline" = "solid"): string {
  const style =
    variant === "solid"
      ? `background-color:${BRAND.indigo};border:1px solid ${BRAND.indigo};color:#FFFFFF;`
      : `background-color:${BRAND.surface};border:1px solid ${BRAND.border};color:${BRAND.ink};`

  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 10px 0;">
    <tr>
      <td style="border-radius:10px;${style}">
        <a href="${href}" style="display:inline-block;padding:13px 22px;font-family:${FONT};font-size:14px;font-weight:700;text-decoration:none;${style}border-radius:10px;">
          ${escapeHtml(text)}
        </a>
      </td>
    </tr>
  </table>`
}

function noteBox(html: string, tone: "default" | "success" = "default"): string {
  const bg = tone === "success" ? BRAND.successSoft : BRAND.indigoSoft
  const color = tone === "success" ? BRAND.success : BRAND.indigo
  return `<div style="margin:0 0 22px 0;padding:14px 16px;background-color:${bg};border-radius:10px;font-family:${FONT};font-size:14px;line-height:1.6;color:${color};">
    ${html}
  </div>`
}

function summaryRows(data: QuoteRequest) {
  return [
    { label: "Project", value: friendlyLabel(data.projectType) },
    { label: "Budget", value: friendlyLabel(data.budget) },
    { label: "Timeline", value: friendlyLabel(data.timeline) },
    { label: "Company", value: data.company ?? "" },
    { label: "Phone", value: data.phone ?? "" },
  ]
}

function plaintext(lines: string[]): string {
  return lines.filter(Boolean).join("\n")
}

export const emailTemplates = {
  // Auto-reply to a visitor who submitted the quote form
  clientConfirmation: (data: QuoteRequest) => ({
    subject: `We received your request${data.reference ? ` (${data.reference})` : ""} — ${COMPANY.name}`,
    html: layout({
      preheader: `Thanks ${data.name}, your project request is in. We reply within 24 hours on business days.`,
      eyebrow: data.reference ? `Reference ${data.reference}` : "Quote request",
      heading: "Your request is with our team",
      intro: `Hi <strong style="color:${BRAND.ink};">${escapeHtml(data.name)}</strong>, thanks for reaching out. We have your details and someone from our team will review them and reply within one business day.`,
      body: `
        ${rows([...summaryRows(data), { label: "Message", value: data.description, multiline: true }])}
        ${noteBox("Need an answer sooner? Message us on WhatsApp and mention your reference number so we can pull up your request.")}
        ${button(`${COMPANY.whatsapp}?text=${encodeURIComponent(`Hi ${COMPANY.name}, I just sent a request (${data.reference ?? "website"}).`)}`, "Continue on WhatsApp")}
        ${button(`mailto:${COMPANY.email}`, "Email our team", "outline")}
      `,
      footerNote: `Our office hours are ${COMPANY.hours}. If you did not send this request, you can safely ignore this email.`,
    }),
    text: plaintext([
      `Hi ${data.name},`,
      "",
      "Thanks for reaching out to Qymafrique Solutions. We have your request and will reply within one business day.",
      "",
      data.reference ? `Reference: ${data.reference}` : "",
      data.projectType ? `Project: ${friendlyLabel(data.projectType)}` : "",
      data.budget ? `Budget: ${friendlyLabel(data.budget)}` : "",
      data.timeline ? `Timeline: ${friendlyLabel(data.timeline)}` : "",
      "",
      "Your message:",
      data.description,
      "",
      `WhatsApp: ${COMPANY.whatsapp}`,
      `Email: ${COMPANY.email}`,
      `Hours: ${COMPANY.hours}`,
    ]),
  }),

  // Internal notification to the Qymafrique team
  teamNotification: (data: QuoteRequest) => ({
    subject: `New ${data.kind === "contact" ? "message" : "quote request"} from ${data.name}${data.reference ? ` — ${data.reference}` : ""}`,
    html: layout({
      preheader: `${data.name} · ${friendlyLabel(data.projectType) || "General inquiry"} · ${data.email}`,
      eyebrow: data.kind === "contact" ? "New message" : "New quote request",
      heading: `${data.name} wants to talk`,
      intro: `Submitted ${new Date().toLocaleString("en-GB", { timeZone: "Africa/Nairobi", dateStyle: "medium", timeStyle: "short" })} EAT${
        data.sourcePage ? ` from <span style="color:${BRAND.ink};">${escapeHtml(data.sourcePage)}</span>` : ""
      }.`,
      body: `
        ${rows([
          { label: "Name", value: data.name },
          { label: "Email", value: data.email },
          { label: "Phone", value: data.phone ?? "" },
          { label: "Company", value: data.company ?? "" },
          { label: "Project", value: friendlyLabel(data.projectType) },
          { label: "Budget", value: friendlyLabel(data.budget) },
          { label: "Timeline", value: friendlyLabel(data.timeline) },
          { label: "Message", value: data.description, multiline: true },
          { label: "References", value: data.references ?? "", multiline: true },
          { label: "Reference", value: data.reference ?? "" },
        ])}
        ${noteBox("<strong>Reply within 24 hours.</strong> First response wins the conversation — reply directly to this email to reach the sender.")}
        ${button(`mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(`Re: your inquiry with ${COMPANY.name}${data.reference ? ` (${data.reference})` : ""}`)}`, `Reply to ${data.name}`)}
        ${button(`${COMPANY.whatsapp}?text=${encodeURIComponent(`Hi ${data.name}, this is Qymafrique Solutions following up on your inquiry.`)}`, "Open WhatsApp chat", "outline")}
      `,
      footerNote: "This notification was sent to your team inbox from the website contact system.",
    }),
    text: plaintext([
      `New ${data.kind === "contact" ? "message" : "quote request"} from ${data.name}`,
      data.reference ? `Reference: ${data.reference}` : "",
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : "",
      data.company ? `Company: ${data.company}` : "",
      data.projectType ? `Project: ${friendlyLabel(data.projectType)}` : "",
      data.budget ? `Budget: ${friendlyLabel(data.budget)}` : "",
      data.timeline ? `Timeline: ${friendlyLabel(data.timeline)}` : "",
      "",
      "Message:",
      data.description,
      data.references ? `\nReferences:\n${data.references}` : "",
      data.sourcePage ? `\nSent from: ${data.sourcePage}` : "",
    ]),
  }),

  // Follow-up email after no response
  followUp: (data: QuoteRequest) => ({
    subject: `Still thinking about your ${friendlyLabel(data.projectType) || "project"}? — ${COMPANY.name}`,
    html: layout({
      preheader: "A quick check-in on your project inquiry. Happy to answer any questions.",
      eyebrow: "Following up",
      heading: "Ready when you are",
      intro: `Hi ${escapeHtml(data.name)}, we wanted to check in on the ${escapeHtml(friendlyLabel(data.projectType) || "project")} you asked about. No pressure — if the timing is right, we would love to help.`,
      body: `
        ${noteBox("If budget, scope or timeline changed, tell us. We can usually shape an approach that fits.")}
        ${button(`${COMPANY.whatsapp}?text=${encodeURIComponent("Hi Qymafrique Solutions, I have a question about my project.")}`, "Chat on WhatsApp")}
        ${button(`mailto:${COMPANY.email}?subject=${encodeURIComponent("Question about my project inquiry")}`, "Email our team", "outline")}
      `,
      footerNote: `We are available ${COMPANY.hours}.`,
    }),
    text: plaintext([
      `Hi ${data.name},`,
      "",
      `We wanted to check in on your ${friendlyLabel(data.projectType) || "project"} inquiry. If the timing is right, we would love to help.`,
      "",
      `WhatsApp: ${COMPANY.whatsapp}`,
      `Email: ${COMPANY.email}`,
      `Hours: ${COMPANY.hours}`,
    ]),
  }),

  // Project started confirmation
  projectStarted: (clientName: string) => ({
    subject: `Your project has started — ${COMPANY.name}`,
    html: layout({
      preheader: "Here is what happens next, stage by stage.",
      eyebrow: "Kickoff",
      heading: `Let's build this, ${escapeHtml(clientName)}`,
      intro: "Your project is officially underway. Here is how the work moves from kickoff to launch.",
      body: `
        ${rows([
          { label: "01", value: "Discovery & planning — we align on requirements and agree a roadmap." },
          { label: "02", value: "Build — the team works in weekly increments and shares progress with you." },
          { label: "03", value: "Testing & refinement — QA plus your feedback shape the final product." },
          { label: "04", value: "Launch & support — we deploy, monitor and stay available after go-live." },
        ])}
        ${noteBox("Your project lead will introduce themselves by email shortly. They are your single point of contact for the rest of the project.")}
      `,
      footerNote: `Questions at any stage? Reply to this email or write to ${COMPANY.email}.`,
    }),
    text: plaintext([
      `Hi ${clientName},`,
      "",
      "Your project has officially started. Here is what happens next:",
      "1. Discovery & planning",
      "2. Build (weekly updates)",
      "3. Testing & refinement",
      "4. Launch & support",
      "",
      "Your project lead will introduce themselves by email shortly.",
      `Email: ${COMPANY.email}`,
    ]),
  }),
}
