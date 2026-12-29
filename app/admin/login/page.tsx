"use client"

import { useActionState, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole } from "lucide-react"
import { loginAdmin, type LoginState } from "@/app/admin/actions"

const initialState: LoginState = {}

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(loginAdmin, initialState)
  const [showPassword, setShowPassword] = useState(false)
  const [capsLock, setCapsLock] = useState(false)

  const trackCapsLock = (event: React.KeyboardEvent<HTMLInputElement>) => {
    setCapsLock(event.getModifierState?.("CapsLock") ?? false)
  }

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

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                autoFocus
                onKeyUp={trackCapsLock}
                onKeyDown={trackCapsLock}
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 pl-4 pr-11 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
                placeholder="Team password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {capsLock && (
              <p className="text-xs font-medium text-amber-600">Caps Lock is on.</p>
            )}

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

          <p className="mt-5 text-[11px] leading-relaxed text-gray-400">
            Forgot it? Ask v0 in chat to reset the admin password.
          </p>
        </div>
      </div>
    </main>
  )
}
