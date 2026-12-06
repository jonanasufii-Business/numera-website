import { z } from "zod";

/**
 * Shared validation for every form on the site. Used in the browser for
 * instant feedback and again on the server before anything is forwarded.
 * Field names are the integration contract with the application backend —
 * adjust here if the final API contract differs.
 */

export const INDUSTRIES = [
  "Construction materials",
  "Ceramic tiles and sanitary",
  "Showroom",
  "Wholesale",
  "Distribution",
  "Retail",
  "Other product-based business",
] as const;

export const COMPANY_SIZES = ["1–5", "6–20", "21–50", "51–200", "200+"] as const;

export const CURRENT_SYSTEMS = [
  "Spreadsheets and paper",
  "Separate invoicing software",
  "Accounting software only",
  "Another business management system",
  "Nothing yet",
] as const;

export const FEATURES = [
  "Inventory",
  "Customers",
  "Suppliers",
  "Offers and pricing",
  "Reservations",
  "Deliveries",
  "Invoicing",
  "Payments",
  "Returns",
  "Expenses and staff",
  "Financial reports",
  "Smart Ordering",
] as const;

export const LOGO_MAX_BYTES = 2 * 1024 * 1024;
export const LOGO_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;

const text = (label: string, max = 120) =>
  z
    .string({ error: `Enter ${label}.` })
    .trim()
    .min(1, `Enter ${label}.`)
    .max(max, `Keep ${label} under ${max} characters.`);

const optionalText = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters.`).optional().or(z.literal(""));

const email = z
  .string({ error: "Enter your business email." })
  .trim()
  .min(1, "Enter your business email.")
  .max(160)
  .email("Enter an email address like name@company.com.");

const phone = z
  .string()
  .trim()
  .max(32, "Enter a shorter phone number.")
  .regex(/^[+()\d\s.-]*$/, "Use digits, spaces and + only.")
  .optional()
  .or(z.literal(""));

const consent = z.literal(true, { error: "Confirm that we may contact you about your request." });

/** Honeypot: real people leave it empty. */
const honeypot = z.string().max(0).optional().or(z.literal(""));

export const demoRequestSchema = z.object({
  contactName: text("your name", 100),
  email,
  companyName: text("your company name", 120),
  phone,
  country: text("your country", 60),
  message: optionalText(1500),
  consent,
  website: honeypot,
});

export const applicationSchema = z.object({
  companyName: text("your company name", 120),
  country: text("your country", 60),
  industry: z.enum(INDUSTRIES, { error: "Choose your industry." }),
  companySize: z.enum(COMPANY_SIZES, { error: "Choose your company size." }),
  contactName: text("the contact person's name", 100),
  role: optionalText(80),
  email,
  phone: z
    .string()
    .trim()
    .min(6, "Enter a phone number we can reach you on.")
    .max(32, "Enter a shorter phone number.")
    .regex(/^[+()\d\s.-]*$/, "Use digits, spaces and + only."),
  currentSystem: z.enum(CURRENT_SYSTEMS, { error: "Choose what you use today." }),
  features: z.array(z.enum(FEATURES)).min(1, "Choose at least one area you'd like help with."),
  additionalInfo: optionalText(2000),
  consent,
  website: honeypot,
});

export const contactSchema = z.object({
  contactName: text("your name", 100),
  email,
  companyName: optionalText(120),
  message: text("your message", 2000),
  consent,
  website: honeypot,
});

export type DemoRequest = z.infer<typeof demoRequestSchema>;
export type Application = z.infer<typeof applicationSchema>;
export type ContactMessage = z.infer<typeof contactSchema>;

export type SubmissionKind = "demo-request" | "application" | "contact";

/** What the site's own API routes return to the browser. */
export type SubmissionResult =
  | { status: "submitted"; reference?: string }
  | { status: "mock"; reference: string }
  | { status: "invalid"; fieldErrors: Record<string, string> }
  | { status: "unavailable" }
  | { status: "error" };

export function validateLogo(file: File | null | undefined): string | null {
  if (!file || file.size === 0) return null;
  if (!LOGO_TYPES.includes(file.type as (typeof LOGO_TYPES)[number])) return "Upload a PNG, JPG or WebP image.";
  if (file.size > LOGO_MAX_BYTES) return "Upload an image under 2 MB.";
  return null;
}

export function flattenErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
