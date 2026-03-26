/**
 * Price Alert Checker — Cron Job
 *
 * Run manually:
 *   npx ts-node scripts/priceAlertChecker.ts
 *
 * Or schedule via cron (every hour):
 *   0 * * * * cd /your/project && npx ts-node scripts/priceAlertChecker.ts
 *
 * Or use Vercel Cron Jobs (see below)
 */

import { checkAndTriggerAlerts } from "@/services/alert.service";

async function main() {
  console.log("🔔 Running price alert checker…", new Date().toISOString());

  try {
    const triggered = await checkAndTriggerAlerts();

    if (triggered.length === 0) {
      console.log("✅ No alerts triggered.");
      return;
    }

    console.log(`🎯 ${triggered.length} alert(s) triggered:`);

    for (const alert of triggered) {
      console.log(`
  → User:         ${alert.email}
    Product:      ${alert.productName}
    Target Price: ₹${alert.targetPrice}
    Lowest Now:   ₹${alert.lowestPrice}
      `);

      // 🔌 Plug in your email provider here
      // e.g. Resend, Nodemailer, SendGrid
      await sendAlertEmail(alert);
    }

    console.log("✅ Done.");
  } catch (err) {
    console.error("❌ Alert checker failed:", err);
    process.exit(1);
  }
}

// ── Email sender (plug in your provider) ──────────────

interface AlertPayload {
  email:       string;
  productName: string;
  targetPrice: number;
  lowestPrice: number;
}

async function sendAlertEmail(alert: AlertPayload) {
  /**
   * Replace this block with your email provider.
   *
   * Example using Resend:
   *
   * import { Resend } from "resend";
   * const resend = new Resend(process.env.RESEND_API_KEY);
   *
   * await resend.emails.send({
   *   from:    "alerts@nearbystores.in",
   *   to:      alert.email,
   *   subject: `💰 Price Drop: ${alert.productName}`,
   *   html:    buildEmailHtml(alert),
   * });
   */

  console.log(`📧 [MOCK] Email sent to ${alert.email} for "${alert.productName}"`);
}

// ── Email HTML template ────────────────────────────────

function buildEmailHtml(alert: AlertPayload): string {
  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: sans-serif; padding: 24px; color: #0f172a;">
        <h1 style="color: #2563eb;">💰 Price Drop Alert!</h1>

        <p>Good news! A product you're watching has dropped to your target price.</p>

        <table style="margin: 24px 0; border-collapse: collapse; width: 100%; max-width: 400px;">
          <tr>
            <td style="padding: 8px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: 600;">Product</td>
            <td style="padding: 8px; border: 1px solid #e2e8f0;">${alert.productName}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: 600;">Your Target</td>
            <td style="padding: 8px; border: 1px solid #e2e8f0;">₹${alert.targetPrice}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: 600;">Current Lowest</td>
            <td style="padding: 8px; border: 1px solid #e2e8f0; color: #16a34a; font-weight: 700;">₹${alert.lowestPrice}</td>
          </tr>
        </table>

        
          href="${process.env.NEXT_PUBLIC_APP_URL}/products"
          style="display:inline-block; background:#2563eb; color:#fff; padding:12px 24px; border-radius:8px; text-decoration:none; font-weight:600;"
        >
          View Nearby Stores →
        </a>

        <p style="margin-top: 32px; font-size: 12px; color: #94a3b8;">
          You received this because you set a price alert on NearbyStores.
        </p>
      </body>
    </html>
  `;
}

main();