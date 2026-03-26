import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL:                   z.string().url(),
  DIRECT_URL:                     z.string().url(),
  JWT_SECRET:                     z.string().min(16),
  JWT_EXPIRES_IN:                 z.string().default("7d"),
  NEXT_PUBLIC_APP_URL:            z.string().url(),
  NODE_ENV:                       z.enum(["development", "production", "test"]).default("development"),

  // ── Geoapify ──────────────────────────────────────
  NEXT_PUBLIC_GEOAPIFY_API_KEY:   z.string().min(1),

  // ── Email (optional) ──────────────────────────────
  RESEND_API_KEY:                 z.string().optional(),
  RESEND_FROM_EMAIL:              z.string().email().optional(),

  // ── Cloudinary (optional) ─────────────────────────
  NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY:             z.string().optional(),
  CLOUDINARY_API_SECRET:          z.string().optional(),

  // ── Cron ──────────────────────────────────────────
  CRON_SECRET:                    z.string().min(1),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid environment variables:");
  console.error(parsed.error.flatten().fieldErrors);
  throw new Error("Invalid environment variables. Check your .env file.");
}

export const env = parsed.data;