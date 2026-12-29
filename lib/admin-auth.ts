import { createHmac, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"

const COOKIE_NAME = "qym_admin_session"
const SESSION_PAYLOAD = "qymafrique-admin-v1"

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD)
}

function sign(payload: string): string {
  const secret = process.env.ADMIN_PASSWORD || ""
  return createHmac("sha256", secret).update(payload).digest("hex")
}

export function createSessionToken(): string {
  const payload = `${SESSION_PAYLOAD}.${Date.now()}`
  return `${payload}.${sign(payload)}`
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false
  const secret = process.env.ADMIN_PASSWORD
  if (!secret) return false

  const parts = token.split(".")
  if (parts.length !== 3) return false
  const payload = `${parts[0]}.${parts[1]}`

  const expected = Buffer.from(sign(payload), "hex")
  const provided = Buffer.from(parts[2], "hex")
  if (expected.length !== provided.length) return false
  if (!timingSafeEqual(expected, provided)) return false

  const issuedAt = Number(parts[1])
  if (!Number.isFinite(issuedAt)) return false
  const maxAgeMs = 8 * 60 * 60 * 1000
  return Date.now() - issuedAt < maxAgeMs
}

export function checkPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected) return false
  const a = Buffer.from(candidate)
  const b = Buffer.from(expected)
  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies()
  return verifySessionToken(store.get(COOKIE_NAME)?.value)
}

export const ADMIN_COOKIE = COOKIE_NAME
