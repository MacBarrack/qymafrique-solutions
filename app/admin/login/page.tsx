"use client"

import { useActionState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react"
import { loginAdmin, type LoginState } from "@/app/admin/actions"

const initialState: LoginState = {}

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(loginAdmin, initialState)

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-16">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-gray-500 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to site
        </Link>

        <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-900">
            <LockKeyhole className="h-5 w-5 text-white" />
          </div>

          <h1 className="text-2xl font-black tracking-tight text-black">Team inbox</h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Enter the team password to view website inquiries and recent mail sent to hello@qymafrique.com.
          </p>

          <form action={formAction} className="mt-7 flex flex-col gap-3">
            <label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              autoFocus
              className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
              placeholder="Team password"
            />

            {state.error && (
              <p role="alert" className="text-xs leading-relaxed text-red-600">
                {state.error}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="mt-1 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-black px-5 text-sm font-bold text-white transition-colors hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Checking…" : "Open inbox"}
              {!pending && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
