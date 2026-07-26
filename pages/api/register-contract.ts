import { NextApiRequest, NextApiResponse } from "next"
import { validateRequest, contractSchema } from "../../utils/apiValidation"
import {
  getSenderApiKey,
  getSenderApiUrl,
  getSenderHeaders,
} from "../../utils/senderApi"

export default validateRequest(
  contractSchema,
  async (req: NextApiRequest, res: NextApiResponse, validatedData) => {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method not allowed" })
    }

    const { name, email } = validatedData

    const senderApiKey = getSenderApiKey()

    if (!senderApiKey) {
      console.error("SENDER_API_KEY / SEND_IN_BLUE_API_KEY is not defined")
      return res.status(500).json({ error: "Server configuration error" })
    }

    try {
      const response = await fetch(getSenderApiUrl("/subscribers"), {
        method: "POST",
        headers: getSenderHeaders(),
        body: JSON.stringify({
          email,
          firstname: name,
          trigger_automation: false,
        }),
      })

      const responseData = await response.json().catch(() => null)

      if (!response.ok) {
        if (
          response.status === 409 ||
          responseData?.message?.toLowerCase().includes("already") ||
          responseData?.errors?.some((err: any) =>
            String(err?.message || "")
              .toLowerCase()
              .includes("already"),
          )
        ) {
          return res.status(200).json({
            success: true,
            data: responseData,
          })
        }

        console.error("Sender subscriber error:", responseData)
        return res.status(response.status || 500).json({
          success: false,
          error: responseData || "Failed to save contact",
        })
      }

      return res.status(200).json({ success: true, data: responseData })
    } catch (error: any) {
      console.error("Error saving contact:", error)
      return res.status(500).json({
        success: false,
        error: error.message || String(error),
      })
    }
  },
)
