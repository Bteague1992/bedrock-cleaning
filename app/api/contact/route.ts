import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { contactFormSchema } from "@/lib/schema"
import { BUSINESS } from "@/lib/constants"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = contactFormSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data. Please check your submission." },
        { status: 400 }
      )
    }

    const data = parsed.data

    // Build transporter from environment variables
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER ?? BUSINESS.email,
        pass: process.env.SMTP_PASS,
      },
    })

    const squareFootageLabel: Record<string, string> = {
      "under-1000": "Under 1,000 sq ft",
      "1000-2500": "1,000 – 2,500 sq ft",
      "2500-5000": "2,500 – 5,000 sq ft",
      "5000-10000": "5,000 – 10,000 sq ft",
      "over-10000": "Over 10,000 sq ft",
    }
    const frequencyLabel: Record<string, string> = {
      daily: "Daily",
      "3-5x-per-week": "3–5x per week",
      "1-2x-per-week": "1–2x per week",
      monthly: "Monthly",
      "one-time": "One-time",
    }

    const emailBody = `
New Commercial Cleaning Quote Request
======================================

Business Name:     ${data.businessName}
Contact Name:      ${data.contactName}
Phone:             ${data.phone}
Email:             ${data.email}

Service Address:   ${data.serviceAddress}
City:              ${data.city}
Business Type:     ${data.businessType}
Square Footage:    ${squareFootageLabel[data.squareFootage] ?? data.squareFootage}
Cleaning Frequency: ${frequencyLabel[data.frequency] ?? data.frequency}

Additional Notes:
${data.message || "(none provided)"}

======================================
Submitted via: ${BUSINESS.website}
    `.trim()

    await transporter.sendMail({
      from: `"${BUSINESS.name} Website" <${process.env.SMTP_USER ?? BUSINESS.email}>`,
      to: BUSINESS.email,
      replyTo: data.email,
      subject: `New Quote Request: ${data.businessName} (${data.city})`,
      text: emailBody,
      html: `<pre style="font-family: monospace; white-space: pre-wrap;">${emailBody}</pre>`,
    })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      { error: "Failed to send message. Please call us directly." },
      { status: 500 }
    )
  }
}
