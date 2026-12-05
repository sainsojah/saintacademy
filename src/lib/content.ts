import { WA } from "./messages";
import { wa } from "./site";

export const steps = [
  { title: "Consult", body: "Goal, customer and launch date agreed in one call." },
  { title: "Design", body: "You approve the visual direction before production." },
  { title: "Build", body: "Mobile-first build with the integrations you need." },
  { title: "Launch", body: "Domain, hosting, SSL, testing and a staff walkthrough." },
] as const;

export const plans = [
  {
    name: "Website",
    about: "A responsive site designed to turn a visit into an enquiry.",
    price: "$80",
    was: "$200",
    per: "",
    features: [
      "Custom design for the brand",
      "Mobile and tablet layouts",
      "Free .com domain, year one",
      "Hosting and SSL",
      "Branded business email",
      "SEO basics and link previews",
      "30-day warranty after launch",
    ],
    cta: "Request this",
    featured: false,
    variant: "tonal" as const,
    message: WA.website,
    href: wa(WA.website),
  },
  {
    name: "Chatbot",
    about: "A 24-hour assistant for sales, booking and support.",
    price: "$150",
    was: "$200",
    per: "",
    features: [
      "WhatsApp Business Cloud API",
      "A chat widget on the website",
      "FAQs, orders and lead capture",
      "Booking and reminder flows",
      "Handover to a person",
      "Sheets, CRM or email sync",
      "A handover session for staff",
    ],
    cta: "Request this",
    featured: true,
    variant: "default" as const,
    message: WA.chatbot,
    href: wa(WA.chatbot),
  },
  {
    name: "Care",
    about: "Hosting, small updates and someone watching the bot.",
    price: "$35",
    was: "",
    per: "/month",
    features: [
      "Hosting and SSL renewal",
      "Up to 2 hours of updates a month",
      "Bot uptime monitoring",
      "Daily backups",
      "Priority WhatsApp support",
      "Meta API changes kept current",
      "Pause or cancel any month",
    ],
    cta: "Add care",
    featured: false,
    variant: "tonal" as const,
    message: WA.care,
    href: wa(WA.care),
  },
] as const;
export type Plan = (typeof plans)[number];

export const faqBank = {
  com: {
    q: "Does the .com stay free after the first year?",
    a: "The first year of .com registration is included in the $80 website. After that, renewal is the registrar’s price, about $14 a year, with no agency markup.",
  },
  meta: {
    q: "Does Meta charge for WhatsApp messages?",
    a: "Meta includes 1,000 free customer-service conversations a month. Marketing broadcasts, and anything past that allowance, are billed by Meta to your own business account. We set the account up so you pay Meta directly, at their price.",
  },
  own: {
    q: "What do we own after launch?",
    a: "The source, the domain, the hosting and the WhatsApp accounts are yours. There is a 30-day warranty for faults, plus a walkthrough your team can keep. The $35 care plan is optional, for updates, backups and monitoring.",
  },
  excluded: {
    q: "What is not included?",
    a: "Third-party model fees past the testing credit, licensed stock photography, ongoing blog writing, and a payment processor’s own onboarding charges sit outside the base fee. We say so before the work starts.",
  },
  live: {
    q: "How soon can it be live?",
    a: "A standard website or a lead-capture bot is typically live in three to five business days once the content and the brief are approved.",
  },
} as const;

export const faqs = [faqBank.com, faqBank.meta, faqBank.own, faqBank.excluded, faqBank.live];

export interface Project {
  key: string;
  href: string;
  eyebrow: string;
  eyebrowTone?: "primary" | "secondary";
  title: string;
  body: string;
  meta: string;
  cta: string;
  image?: boolean;
  result?: string;
  stack?: string;
}

export const projects: Record<string, Project> = {
  fbk: {
    key: "fbk",
    href: "https://fbktraders.com/",
    eyebrow: "Trading · Web platform",
    title: "FBK Forex Broker Killers",
    body: "Live market tickers, a bull and bear gauge, light and dark themes, and a VIP signals path with payment built in.",
    meta: "fbktraders.com",
    cta: "Visit site",
    image: true,
    result: "Signals platform with paid VIP path",
    stack: "React · Live data · Payments",
  },
  truckana: {
    key: "truckana",
    href: "https://truckana.com/",
    eyebrow: "Logistics · Fleet platform",
    title: "Truckana",
    body: "Cross-border trips, driver logs, maintenance alerts, fuel, payroll and a one-click PDF report.",
    meta: "truckana.com",
    cta: "Visit site",
    image: true,
    result: "Fleet desk for cross-border ops",
    stack: "React · Dashboards · PDF reports",
  },
  tobacco: {
    key: "tobacco",
    href: wa(WA.tobacco),
    eyebrow: "Agriculture · Vision on WhatsApp",
    title: "Tobacco AI",
    body: "A farmer sends a leaf photo. Computer vision returns a diagnosis and a treatment, and asks for a clearer photo when it is unsure.",
    meta: "WhatsApp",
    cta: "Try on WhatsApp",
    image: true,
    result: "Leaf diagnosis in under a minute",
    stack: "WhatsApp · Vision AI",
  },
  zimsec: {
    key: "zimsec",
    href: wa(WA.zimsec),
    eyebrow: "Education · Revision assistant",
    eyebrowTone: "secondary",
    title: "ZIMSEC Maths",
    body: "O-Level problems on WhatsApp, with a three-step hint ladder that teaches the method before it shows the full solution.",
    meta: "WhatsApp",
    cta: "Enquire",
    image: true,
    result: "Hints before answers, on WhatsApp",
    stack: "WhatsApp · Tutoring flows",
  },
};

export const SERVICE_OPTIONS = [
  "Website, from $80",
  "WhatsApp and web chatbot, from $150",
  "Website and chatbot together",
  "Care plan, $35 a month",
  "Custom operational software",
] as const;

export const testimonials = [
  {
    quote: "They shipped our site in four days and the WhatsApp button started bringing enquiries the same week.",
    name: "Client name",
    role: "Clinic owner, Harare",
  },
  {
    quote: "The chatbot handles booking questions after hours. We wake up to leads instead of missed calls.",
    name: "Client name",
    role: "Salon manager",
  },
  {
    quote: "Truckana replaced our spreadsheets. Drivers and the office finally work from one place.",
    name: "Client name",
    role: "Logistics director",
  },
] as const;

export const marqueeItems = [
  "FBK Traders",
  "Truckana",
  "Tobacco AI",
  "ZIMSEC Maths",
  "WhatsApp Cloud API",
  "React",
  "Cloudflare",
  "Custom software",
  "Harare · Zimbabwe",
] as const;

export const stats = [
  { value: 35, suffix: "", label: "Live systems built" },
  { value: 5, suffix: " days", label: "Typical delivery" },
  { value: 100, suffix: "%", label: "You own the code" },
] as const;
