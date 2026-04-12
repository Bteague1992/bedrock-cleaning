import type { Service, Location, FAQItem } from "@/types";

export const BUSINESS = {
  name: "Bedrock Commercial Cleaning",
  phone: "828-261-6906",
  phoneHref: "tel:8282616906",
  email: "bedrockcommercialcleaning@gmail.com",
  emailHref: "mailto:bedrockcommercialcleaning@gmail.com",
  website: "https://www.bedrockcommercialcleaning.com",
  hours: "Every day 6am–7pm",
  hoursSchema: "Mo-Su 06:00-19:00",
  serviceAreas: [
    "Hickory",
    "Morganton",
    "Lenoir",
    "Vale",
    "Granite Falls",
    "Newton",
    "Conover",
    "Lincolnton",
  ],
  priceRange: "$$",
} as const;

export const SERVICES: Service[] = [
  {
    slug: "office-cleaning",
    title: "Office Cleaning",
    description:
      "Professional cleaning for offices of all sizes. We handle everything from common areas to private offices, keeping your workspace spotless and productive.",
    icon: "Building2",
    href: "/services/office-cleaning",
  },
  {
    slug: "medical-office-cleaning",
    title: "Medical Office Cleaning",
    description:
      "HIPAA-compliant cleaning services for medical practices, clinics, and healthcare facilities with strict infection control protocols.",
    icon: "Stethoscope",
    href: "/services/medical-office-cleaning",
  },
  {
    slug: "dental-office-cleaning",
    title: "Dental Office Cleaning",
    description:
      "Specialized cleaning for dental offices and practices, meeting the highest infection control and sanitation standards required in dental care environments.",
    icon: "SmilePlus",
    href: "/services/dental-office-cleaning",
  },
  {
    slug: "commercial-cleaning",
    title: "Commercial Cleaning",
    description:
      "Comprehensive commercial cleaning for retail spaces, law firms, warehouses, restaurants, and all types of businesses across Western NC.",
    icon: "Store",
    href: "/services/commercial-cleaning",
  },
  // {
  //   slug: "floor-care",
  //   title: "Floor Care",
  //   description:
  //     "Professional floor care including stripping, waxing, buffing, and carpet cleaning to keep your floors looking their best year-round.",
  //   icon: "Layers",
  //   href: "/services/floor-care",
  // },
];

export const LOCATIONS: Location[] = [
  {
    slug: "hickory-nc",
    city: "Hickory",
    state: "NC",
    href: "/locations/hickory-nc",
    description:
      "Serving businesses and offices throughout the Hickory metro area and Catawba County.",
  },
  {
    slug: "morganton-nc",
    city: "Morganton",
    state: "NC",
    href: "/locations/morganton-nc",
    description:
      "Professional commercial cleaning for Burke County businesses and surrounding communities.",
  },
  {
    slug: "lenoir-nc",
    city: "Lenoir",
    state: "NC",
    href: "/locations/lenoir-nc",
    description:
      "Dependable cleaning services for Lenoir and Caldwell County businesses.",
  },
  {
    slug: "newton-nc",
    city: "Newton",
    state: "NC",
    href: "/locations/newton-nc",
    description:
      "Trusted commercial cleaning for Newton and the surrounding Catawba County area.",
  },
  {
    slug: "conover-nc",
    city: "Conover",
    state: "NC",
    href: "/locations/conover-nc",
    description:
      "Reliable janitorial and commercial cleaning services throughout Conover, NC.",
  },
  {
    slug: "lincolnton-nc",
    city: "Lincolnton",
    state: "NC",
    href: "/locations/lincolnton-nc",
    description:
      "Commercial cleaning solutions for Lincoln County businesses and medical offices.",
  },
  {
    slug: "granite-falls-nc",
    city: "Granite Falls",
    state: "NC",
    href: "/locations/granite-falls-nc",
    description:
      "Professional office and facility cleaning for Granite Falls area businesses.",
  },
  {
    slug: "vale-nc",
    city: "Vale",
    state: "NC",
    href: "/locations/vale-nc",
    description:
      "Quality commercial cleaning services serving Vale and Lincoln County.",
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "Are you licensed, bonded, and insured?",
    answer:
      "Yes. Bedrock Commercial Cleaning is fully licensed, bonded, and insured in North Carolina. We carry comprehensive liability insurance and are bonded for your peace of mind. Documentation is available upon request.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve businesses throughout Western North Carolina, including Hickory, Morganton, Lenoir, Vale, Granite Falls, Newton, Conover, Lincolnton, and surrounding communities in Catawba, Burke, Caldwell, and Lincoln counties.",
  },
  {
    question: "What types of businesses do you clean?",
    answer:
      "We clean a wide range of commercial properties including medical offices, dental practices, law firms, general offices, retail spaces, warehouses, and other commercial facilities. We tailor our services to meet the specific needs of your industry.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Getting a quote is easy. You can call us at 828-261-6906 during business hours (every day 7am–6pm), email us at bedrockcommercialcleaning@gmail.com, or fill out our online quote request form and we'll get back to you promptly.",
  },
  {
    question: "Do you offer after-hours cleaning?",
    answer:
      "Yes! We understand that most businesses prefer cleaning to happen outside of regular business hours. We offer flexible scheduling including early morning, evening, and weekend cleaning to minimize disruption to your operations.",
  },
  {
    question: "How much does commercial cleaning cost?",
    answer:
      "Pricing depends on your facility size, frequency of service, type of business, and specific cleaning requirements. We provide free, no-obligation quotes customized to your needs. Most clients find our rates competitive with other professional cleaning services in the area.",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const

export const SQUARE_FOOTAGE_OPTIONS = [
  { value: "under-1000", label: "Under 1,000 sq ft" },
  { value: "1000-2500", label: "1,000 – 2,500 sq ft" },
  { value: "2500-5000", label: "2,500 – 5,000 sq ft" },
  { value: "5000-10000", label: "5,000 – 10,000 sq ft" },
  { value: "over-10000", label: "Over 10,000 sq ft" },
] as const;

export const FREQUENCY_OPTIONS = [
  { value: "daily", label: "Daily" },
  { value: "3-5x-per-week", label: "3–5x per week" },
  { value: "1-2x-per-week", label: "1–2x per week" },
  { value: "monthly", label: "Monthly" },
  { value: "one-time", label: "One-time" },
] as const;
