import { ImapFlow } from "imapflow"
import { simpleParser } from "mailparser"

const IMAP_HOST = process.env.IMAP_HOST || "imap.hmailplus.com"
const IMAP_PORT = Number(process.env.IMAP_PORT || 993)
const MAIL_USER = process.env.MAIL_USER || "hello@qymafrique.com"

export interface InboxMessage {
  uid: number
  fromName: string
  fromAddress: string
  subject: string
  preview: string
  date: string
  seen: boolean
}

export function isInboxConfigured(): boolean {
  return Boolean(process.env.MAIL_PASSWORD)
}

export async function fetchRecentMailboxMessages(limit = 20): Promise<InboxMessage[]> {
  if (!isInboxConfigured()) return []

  const client = new ImapFlow({
    host: IMAP_HOST,
    port: IMAP_PORT,
    secure: true,
    auth: { user: MAIL_USER, pass: process.env.MAIL_PASSWORD as string },
    logger: false,
    tls: { minVersion: "TLSv1.2" },
  })

  const messages: InboxMessage[] = []

  await client.connect()
  const lock = await client.getMailboxLock("INBOX")
  try {
    const mailbox = client.mailbox
    const total = typeof mailbox === "object" && mailbox ? mailbox.exists : 0
    if (!total) return messages

    const start = Math.max(1, total - limit + 1)

    for await (const message of client.fetch(`${start}:*`, {
      uid: true,
      envelope: true,
      flags: true,
      source: true,
    })) {
      if (!message.source) continue
      const parsed = await simpleParser(message.source)
      const from = parsed.from?.value?.[0]
      const preview = (parsed.text ?? "").replace(/\s+/g, " ").trim().slice(0, 400)

      messages.push({
        uid: message.uid,
        fromName: from?.name || from?.address || "Unknown sender",
        fromAddress: from?.address ?? "",
        subject: parsed.subject || "(no subject)",
        preview,
        date: (parsed.date ?? new Date()).toISOString(),
        seen: message.flags?.has("\\Seen") ?? false,
      })
    }
  } finally {
    lock.release()
    await client.logout().catch(() => {})
  }

  return messages.sort((a, b) => (a.date < b.date ? 1 : -1))
}
