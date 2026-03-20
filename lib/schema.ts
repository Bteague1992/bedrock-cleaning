import { z } from "zod"

export const contactFormSchema = z.object({
  businessName: z
    .string()
    .min(2, "Business name must be at least 2 characters")
    .max(100, "Business name is too long"),
  contactName: z
    .string()
    .min(2, "Contact name must be at least 2 characters")
    .max(100, "Contact name is too long"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .max(20, "Phone number is too long")
    .regex(/^[\d\s\-\(\)\+\.]+$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  serviceAddress: z
    .string()
    .min(5, "Please enter your service address")
    .max(200, "Address is too long"),
  city: z
    .string()
    .min(2, "Please enter your city")
    .max(100, "City name is too long"),
  businessType: z
    .string()
    .min(2, "Please describe your type of business")
    .max(100, "Business type description is too long"),
  squareFootage: z.string().min(1, "Please select your approximate square footage"),
  frequency: z.string().min(1, "Please select your desired cleaning frequency"),
  message: z.string().max(2000, "Message is too long"),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>
