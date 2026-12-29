import Link from "next/link"
import { redirect } from "next/navigation"
import {
  AlertTriangle,
  CircleDot,
  LogOut,
  Mail,
  MailOpen,
  Phone,
  Reply,
  Send,
} from "lucide-react"
import { isAdminAuthenticated } from "@/lib/admin-auth"
import { createAdminClient, type InquiryRecord } from "@/lib/supabase/admin"
import { fetchRecentMailboxMessages, isInboxConfigured, type InboxMessage } from "@/lib/inbox"
import { isMailConfigured, teamInboxAddress } from "@/lib/mail"
import { COMPANY, friendlyLabel } from "@/lib/email-templates"
import { logoutAdmin } from "./actions"

export const dynamic = "force-dynamic"

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Nairobi",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
})

function formatDate(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : dateFormat.format(date)
}

async function loadInquiries(): Promise<InquiryRecord[]> {
  try {
    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from("inquiries")
      .select(
        "id, reference, kind, name, email, phone, company, project_type, budget, timeline, description, reference_links, source_page, status, email_delivered, created_at",
      )
      .order("created_at", { ascending: false })
      .limit(40)

    if (error) {
      console.error("[v0] Could not load inquiries:", error.message)
      return []
    }
    return (data ?? []) as InquiryRecord[]
  } catch (error) {
    console.error("[v0] Could not load inquiries:", error instanceof Error ? error.message : error)
    return []
  }
}

const statusStyles: Record<InquiryRecord["status"], string> = {
  new: "bg-blue-50 text-blue-700",
  contacted: "bg-amber-50 text-amber-700",
  won: "bg-emerald-50 text-emerald-700",
  lost: "bg-gray-100 text-gray-500",
}

function InquiryCard({ inquiry }: { inquiry: InquiryRecord }) {
  const chips = [
    friendlyLabel(inquiry.project_type),
    friendlyLabel(inquiry.budget),
    friendlyLabel(inquiry.timeline),
  ].filter(Boolean)

  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-black tracking-tight text-black">{inquiry.name}</h3>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${statusStyles[inquiry.status]}`}
            >
              {inquiry.status}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              {inquiry.kind === "contact" ? "Message" : "Quote"}
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            <a
              href={`mailto:${inquiry.email}`}
              className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700"
            >
              <Mail className="h-3.5 w-3.5" />
              {inquiry.email}
            </a>
            {inquiry.phone && (
              <a
                href={`tel:${inquiry.phone}`}
                className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gray-800"
              >
                <Phone className="h-3.5 w-3.5" />
                {inquiry.phone}
              </a>
            )}
            {inquiry.company && <span className="text-gray-500">{inquiry.company}</span>}
          </div>
        </div>
        <time className="text-[11px] font-medium text-gray-400" dateTime={inquiry.created_at}>
          {formatDate(inquiry.created_at)}
        </time>
      </div>

      <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-gray-600">
        {inquiry.description}
      </p>

      {chips.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <span
              key={chip}
              className="rounded-lg bg-gray-50 px-2.5 py-1 text-[11px] font-semibold text-gray-600"
            >
              {chip}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
        <span className="font-mono text-[11px] text-gray-400">{inquiry.reference}</span>
        <div className="flex items-center gap-3">
          {!inquiry.email_delivered && (
            <span className="text-[11px] font-medium text-amber-600">Confirmation not delivered</span>
          )}
          <a
            href={`mailto:${inquiry.email}?subject=${encodeURIComponent(`Re: your inquiry with ${COMPANY.name} (${inquiry.reference})`)}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-black px-3 text-xs font-bold text-white transition-colors hover:bg-gray-900"
          >
            <Reply className="h-3.5 w-3.5" />
            Reply
          </a>
        </div>
      </div>
    </article>
  )
}

function MailboxRow({ message }: { message: InboxMessage }) {
  return (
    <article className="border-b border-gray-100 px-5 py-4 last:border-b-0">
      <div className="flex items-start gap-3">
        <span className="mt-1.5 shrink-0" aria-hidden="true">
          {message.seen ? (
            <MailOpen className="h-4 w-4 text-gray-300" />
          ) : (
            <CircleDot className="h-4 w-4 text-blue-600" />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <p className="truncate text-sm font-bold text-black">{message.fromName}</p>
            <time className="shrink-0 text-[11px] text-gray-400" dateTime={message.date}>
              {formatDate(message.date)}
            </time>
          </div>
          <p className="mt-0.5 truncate text-xs font-semibold text-gray-700">
            {message.subject}
            {!message.seen && <span className="sr-only"> (unread)</span>}
          </p>
          {message.preview && (
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-500">
              {message.preview}
            </p>
          )}
          {message.fromAddress && (
            <a
              href={`mailto:${message.fromAddress}`}
              className="mt-2 inline-block text-[11px] font-semibold text-blue-600 hover:text-blue-700"
            >
              Reply to {message.fromAddress}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default async function AdminInboxPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login")
  }

  const mailboxAddress = teamInboxAddress()
  const [inquiries, mailbox] = await Promise.all([
    loadInquiries(),
    fetchRecentMailboxMessages(20).then(
      (messages) => ({ messages, error: null as string | null }),
      (error: unknown) => ({
        messages: [] as InboxMessage[],
        error: error instanceof Error ? error.message : "Could not reach the mailbox",
      }),
    ),
  ])

  const newCount = inquiries.filter((inquiry) => inquiry.status === "new").length
  const unreadCount = mailbox.messages.filter((message) => !message.seen).length
  const warnings = [
    !isMailConfigured() && "Outbound email is paused — add MAIL_PASSWORD to send replies and confirmations.",
    !isInboxConfigured() && "Mailbox access needs MAIL_PASSWORD.",
  ].filter(Boolean) as string[]

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm font-extrabold tracking-[0.16em] text-black">
              QYMAFRIQUE<span className="text-blue-600">.</span>
            </Link>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-gray-500">
              Team inbox
            </span>
          </div>
          <form action={logoutAdmin}>
            <button
              type="submit"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-gray-200 px-3 text-xs font-bold text-gray-600 transition-colors hover:bg-gray-50 hover:text-black"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-black">Team inbox</h1>
            <p className="mt-1.5 text-sm text-gray-500">
              Everything sent through the website plus the latest mail in {mailboxAddress}.
            </p>
          </div>
          <p className="text-xs font-semibold text-gray-500">
            {newCount} new {newCount === 1 ? "inquiry" : "inquiries"} · {unreadCount} unread{" "}
            {unreadCount === 1 ? "email" : "emails"}
          </p>
        </div>

        {warnings.length > 0 && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="space-y-1">
              {warnings.map((warning) => (
                <p key={warning}>{warning}</p>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <section className="lg:col-span-3" aria-labelledby="inquiries-heading">
            <div className="mb-4 flex items-center gap-2">
              <Send className="h-4 w-4 text-gray-400" />
              <h2 id="inquiries-heading" className="text-sm font-black uppercase tracking-widest text-gray-700">
                Website inquiries
              </h2>
            </div>

            {inquiries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
                <p className="text-sm font-semibold text-gray-700">No inquiries yet</p>
                <p className="mx-auto mt-1.5 max-w-xs text-xs leading-relaxed text-gray-500">
                  Quote requests and contact messages will appear here the moment they are submitted.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {inquiries.map((inquiry) => (
                  <InquiryCard key={inquiry.id} inquiry={inquiry} />
                ))}
              </div>
            )}
          </section>

          <section className="lg:col-span-2" aria-labelledby="mailbox-heading">
            <div className="mb-4 flex items-center gap-2">
              <Mail className="h-4 w-4 text-gray-400" />
              <h2 id="mailbox-heading" className="text-sm font-black uppercase tracking-widest text-gray-700">
                Live mailbox
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="border-b border-gray-100 bg-gray-50/60 px-5 py-3">
                <p className="font-mono text-[11px] text-gray-500">{mailboxAddress}</p>
              </div>

              {mailbox.error ? (
                <div className="px-5 py-8 text-center">
                  <p className="text-sm font-semibold text-gray-700">Mailbox unavailable</p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">
                    We could not connect to the mail server. Check MAIL_PASSWORD and try again.
                  </p>
                </div>
              ) : mailbox.messages.length === 0 ? (
                <div className="px-5 py-8 text-center">
                  <p className="text-sm font-semibold text-gray-700">Inbox is empty</p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">
                    New email sent to {mailboxAddress} shows up here.
                  </p>
                </div>
              ) : (
                <div>
                  {mailbox.messages.map((message) => (
                    <MailboxRow key={`${message.uid}-${message.date}`} message={message} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
