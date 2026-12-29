"use client"

import { useState } from "react"
import { Send, CheckCircle, AlertCircle } from "lucide-react"

type Status = "idle" | "sending" | "success" | "error"

const inputCls =
  "w-full h-11 px-4 text-sm text-gray-900 bg-gray-50 border border-gray-200 rounded-xl outline-none transition-all placeholder:text-gray-400 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState("")
  const [reference, setReference] = useState("")
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    website: "",
  })

  const update =
    (field: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((current) => ({ ...current, [field]: event.target.value }))

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setStatus("sending")
    setError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          description: form.message,
          website: form.website,
          sourcePage: "/contact",
        }),
      })

      const data = (await response.json()) as { reference?: string; error?: string }

      if (!response.ok) {
        setError(data.error ?? "Something went wrong. Please try again.")
        setStatus("error")
        return
      }

      setReference(data.reference ?? "")
      setForm({ name: "", email: "", phone: "", message: "", website: "" })
      setStatus("success")
    } catch {
      setError("Network error. Please try again or email us directly.")
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50">
          <CheckCircle className="h-6 w-6 text-emerald-600" />
        </div>
        <h4 className="text-lg font-black text-black">Message sent</h4>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-gray-500">
          Thanks for getting in touch. We reply to every message within one business day
          {reference ? (
            <>
              {" "}
              — your reference is <span className="font-semibold text-gray-700">{reference}</span>.
            </>
          ) : (
            "."
          )}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
            placeholder="Your full name"
            className={inputCls}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@company.com"
            className={inputCls}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-phone" className="text-xs font-bold uppercase tracking-wider text-gray-500">
          Phone <span className="font-medium normal-case tracking-normal text-gray-400">(optional)</span>
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          maxLength={40}
          autoComplete="tel"
          value={form.phone}
          onChange={update("phone")}
          placeholder="+254 …"
          className={inputCls}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-gray-500">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us what you need help with…"
          className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
        />
      </div>

      <div aria-hidden="true" className="hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={update("website")}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="flex items-start gap-2 text-xs leading-relaxed text-red-600">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-black px-5 text-sm font-bold text-white transition-colors hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
        {status !== "sending" && <Send className="h-4 w-4" />}
      </button>
    </form>
  )
}
