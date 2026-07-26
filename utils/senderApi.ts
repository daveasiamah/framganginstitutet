export const SENDER_API_BASE_URL =
  process.env.SENDER_API_BASE_URL || "https://api.sender.net/v2"

export const getSenderApiKey = (): string | undefined =>
  process.env.SENDER_API_KEY || process.env.SEND_IN_BLUE_API_KEY

export const getSenderFromEmail = (): string => {
  if (process.env.SENDER_FROM_EMAIL) {
    return process.env.SENDER_FROM_EMAIL
  }

  if (process.env.SENDER_FROM_DOMAIN) {
    return `support@${process.env.SENDER_FROM_DOMAIN}`
  }

  return "support@checkified.se"
}

export const getSenderApiUrl = (path: string): string => {
  const base = SENDER_API_BASE_URL.replace(/\/+$/, "")
  const normalizedPath = path.replace(/^\/+/, "")
  return `${base}/${normalizedPath}`
}

export const getSenderHeaders = (): Record<string, string> => ({
  Authorization: `Bearer ${getSenderApiKey()}`,
  "Content-Type": "application/json",
  Accept: "application/json",
})

export const normalizeSwedishPhone = (phone: string): string | undefined => {
  if (!phone) {
    return undefined
  }

  const cleaned = phone.replace(/\s+/g, "").replace(/[^0-9+]/g, "")

  if (!cleaned) {
    return undefined
  }

  if (cleaned.startsWith("+")) {
    return cleaned
  }

  if (cleaned.startsWith("0046")) {
    return `+${cleaned.slice(2)}`
  }

  if (cleaned.startsWith("46") && cleaned.length > 2) {
    return `+${cleaned}`
  }

  if (cleaned.startsWith("0")) {
    const rest = cleaned.slice(1)
    return `+46${rest}`
  }

  if (cleaned.length === 9 && cleaned[0] === "7") {
    return `+46${cleaned}`
  }

  return undefined
}
