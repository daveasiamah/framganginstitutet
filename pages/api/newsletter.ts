import type { NextApiRequest, NextApiResponse } from "next"
import { validateRequest, newsletterSchema } from "../../utils/apiValidation"
import {
  getSenderApiKey,
  getSenderApiUrl,
  getSenderHeaders,
} from "../../utils/senderApi"

type ResponseData = {
  message: string
  error?: string
}

export default validateRequest(
  newsletterSchema,
  async (
    req: NextApiRequest,
    res: NextApiResponse<ResponseData>,
    validatedData,
  ) => {
    if (req.method !== "POST") {
      return res.status(405).json({
        message: "Method not allowed",
        error: "Only POST requests are accepted",
      })
    }

    const { email, firstName, lastName } = validatedData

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

      const groups = process.env.SENDER_NEWSLETTER_GROUP
        ? [process.env.SENDER_NEWSLETTER_GROUP]
        : process.env.SENDER_SUBSCRIBER_GROUP_ID
          ? [process.env.SENDER_SUBSCRIBER_GROUP_ID]
          : undefined

      const contactResponse = await fetch(getSenderApiUrl("/subscribers"), {
        method: "POST",
        headers: getSenderHeaders(),
        body: JSON.stringify({
          email,
          firstname: firstName || undefined,
          lastname: lastName || undefined,
          groups,
          trigger_automation: false,
        }),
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
            message: "Du är redan registrerad för vårt nyhetsbrev!",
          })
        }

        console.error("Sender subscriber creation error:", contactData)
        return res.status(500).json({
          message: "Failed to subscribe",
          error: contactData?.message || "Something went wrong",
        })
      }

      return res.status(200).json({
        message: "Successfully subscribed to newsletter",
      })
    } catch (error) {
      console.error("Newsletter subscription error:", error)
      return res.status(500).json({
        message: "Server error",
        error: "Failed to process your request",
      })
    }
  },
)
