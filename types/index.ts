export interface Service {
  slug: string
  title: string
  description: string
  icon: string
  href: string
}

export interface Location {
  slug: string
  city: string
  state: string
  href: string
  description: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface ContactFormData {
  businessName: string
  contactName: string
  phone: string
  email: string
  serviceAddress: string
  city: string
  businessType: string
  squareFootage: string
  frequency: string
  message: string
}

export interface StructuredDataProps {
  data: Record<string, unknown>
}
