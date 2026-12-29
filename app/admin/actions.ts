"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import {
  ADMIN_COOKIE,
  checkPassword,
  createSessionToken,
  isAdminConfigured,
} from "@/lib/admin-auth"

export type LoginState = { error?: string }

export async function loginAdmin(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAdminConfigured()) {
    return { error: "Admin access is not configured. Add ADMIN_PASSWORD to the project first." }
  }

  const password = String(formData.get("password") ?? "").trim()
  if (!password || !checkPassword(password)) {
    return { error: "Incorrect password. Use the eye icon to check what you typed — it is case-sensitive." }
  }

  const store = await cookies()
  store.set(ADMIN_COOKIE, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  })

  redirect("/admin")
}

export async function logoutAdmin() {
  const store = await cookies()
  store.delete(ADMIN_COOKIE)
  redirect("/admin/login")
}
