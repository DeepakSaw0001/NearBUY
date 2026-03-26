import { createAlert, getUserAlerts, deleteAlert } from "@/services/alert.service";
import { getCurrentUser } from "@/lib/auth";
import { successResponse, errorResponse } from "@/lib/utils";
import { z } from "zod";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return errorResponse("Unauthorized", 401);

    const alerts = await getUserAlerts(user.id);
    return successResponse(alerts);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}

const createSchema = z.object({
  productId:   z.string(),
  targetPrice: z.number().positive(),
});

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return errorResponse("Unauthorized", 401);

    const body   = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) return errorResponse("Invalid input", 400);

    const alert = await createAlert(user.id, parsed.data.productId, parsed.data.targetPrice);
    return successResponse(alert, 201);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}

const deleteSchema = z.object({ alertId: z.string() });

export async function DELETE(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return errorResponse("Unauthorized", 401);

    const body   = await req.json();
    const parsed = deleteSchema.safeParse(body);
    if (!parsed.success) return errorResponse("Invalid input", 400);

    await deleteAlert(parsed.data.alertId, user.id);
    return successResponse({ deleted: true });
  } catch (err: any) {
    return errorResponse(err.message, 400);
  }
}