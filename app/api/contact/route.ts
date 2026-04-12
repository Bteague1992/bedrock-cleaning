import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { contactFormSchema } from "@/lib/schema"
import { BUSINESS } from "@/lib/constants"

// Simple in-memory rate limiter (resets on server restart; sufficient for a low-traffic contact form)
const ipRequests = new Map<string, { count: number; windowStart: number }>()
const RATE_LIMIT_WINDOW = 60_000 // 1 minute
const RATE_LIMIT_MAX = 5 // 5 submissions per minute per IP

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const record = ipRequests.get(ip)
  if (!record || now - record.windowStart > RATE_LIMIT_WINDOW) {
    ipRequests.set(ip, { count: 1, windowStart: now })
    return false
  }
  if (record.count >= RATE_LIMIT_MAX) return true
  record.count++
  return false
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown"

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment and try again." },
        { status: 429 }
      )
    }

    const body = await request.json()

    // Honeypot: bots fill in hidden fields, humans don't
    if (body._honey) {
      return NextResponse.json({ success: true }, { status: 200 })
    }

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
