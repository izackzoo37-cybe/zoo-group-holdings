import { z } from "zod";

export const enquiryTypes = [
  "Business partnership",
  "Institutional collaboration",
  "Corporate client enquiry",
  "Investment discussion",
  "General proposal",
  "General enquiry",
  "Career application",
] as const;

export const enquirySchema = z.object({
  type: z.enum(enquiryTypes),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  position: z.string().trim().max(160).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(5000),
  consent: z.literal("on", { message: "Consent is required" }),
  website: z.string().max(0).optional(), // honeypot
  ts: z.coerce.number(), // render timestamp
});

export const CV_MAX_BYTES = 5 * 1024 * 1024;

/** Verify real file type from magic bytes, not the client-supplied MIME. */
export function sniffCv(buf: Buffer): "pdf" | "docx" | "doc" | null {
  if (buf.subarray(0, 5).toString("ascii") === "%PDF-") return "pdf";
  if (buf.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]))) return "docx";
  if (buf.subarray(0, 8).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]))) return "doc";
  return null;
}
