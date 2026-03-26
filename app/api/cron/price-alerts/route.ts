import { checkAndTriggerAlerts } from "@/services/alert.service";
import { successResponse, errorResponse } from "@/lib/utils";

// Protect cron route with a secret header
export async function GET(req: Request) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return errorResponse("Unauthorized", 401);
  }

  try {
    const triggered = await checkAndTriggerAlerts();
    return successResponse({ triggered: triggered.length });
  } catch (err: any) {
    return errorResponse(err.message);
  }
}