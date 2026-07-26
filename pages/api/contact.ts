import type { NextApiRequest, NextApiResponse } from "next"
import {
  getSenderApiKey,
  getSenderApiUrl,
  getSenderHeaders,
  normalizeSwedishPhone,
} from "../../utils/senderApi"

type ResponseData = {
  message: string
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>,
) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed",
      error: "Only POST requests are accepted",
    })
  }

  const { firstName, lastName, email, phone, message } = req.body

  // Validate required fields
  if (!firstName || !lastName || !email || !message) {
    return res.status(400).json({
      message: "Missing required fields",
      error: "firstName, lastName, email, and message are required",
    })
  }

  try {
    const senderApiKey = getSenderApiKey()

    if (!senderApiKey) {
      console.error(
        "SENDER_API_KEY / SEND_IN_BLUE_API_KEY is not set in environment variables",
      )
      return res.status(500).json({
        message: "Server configuration error",
        error: "Email service is not properly configured",
      })
    }

    const normalizedPhone = normalizeSwedishPhone(phone || "")

    const groupIds = process.env.SENDER_SUBSCRIBER_GROUP_ID
      ? [process.env.SENDER_SUBSCRIBER_GROUP_ID]
      : undefined

    const subscriberPayload: Record<string, unknown> = {
      email,
      firstname: firstName,
      lastname: lastName,
      phone: normalizedPhone,
      trigger_automation: false,
    }

    if (groupIds) {
      subscriberPayload.groups = groupIds
    }

    const customMessageFieldKey = process.env.SENDER_CUSTOM_MESSAGE_FIELD_KEY
    if (customMessageFieldKey) {
      subscriberPayload.fields = {
        [customMessageFieldKey]: message,
      }
    }

    const contactResponse = await fetch(getSenderApiUrl("/subscribers"), {
      method: "POST",
      headers: getSenderHeaders(),
      body: JSON.stringify(subscriberPayload),
    })

    const contactData = await contactResponse.json().catch(() => null)

    if (!contactResponse.ok) {
      if (
        contactResponse.status === 409 ||
        contactData?.message?.toLowerCase().includes("already") ||
        contactData?.errors?.some((err: any) =>
          String(err?.message || "")
            .toLowerCase()
            .includes("already"),
        )
      ) {
        return res.status(200).json({
          message: "Kontaktinformationen sparades tidigare",
        })
      }

      console.error("Sender subscriber creation error:", contactData)
      return res.status(500).json({
        message: "Failed to save contact",
        error: contactData?.message || "Something went wrong",
      })
    }

    return res.status(200).json({
      message: "Contact form submitted successfully",
    })
  } catch (error) {
    console.error("Contact form error:", error)
    return res.status(500).json({
      message: "Internal server error",
      error: String(error),
    })
  }
}
