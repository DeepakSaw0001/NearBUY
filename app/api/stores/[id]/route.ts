import { getStoreById, updateStore } from "@/services/store.service";
import { getCurrentUser }            from "@/lib/auth";
import { successResponse, errorResponse } from "@/lib/utils";
import { db } from "@/lib/db";
import { z } from "zod";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(req.url);
    const lat = searchParams.get("lat") ? Number(searchParams.get("lat")) : undefined;
    const lng = searchParams.get("lng") ? Number(searchParams.get("lng")) : undefined;

    const store = await getStoreById(params.id, lat, lng);
    if (!store) return errorResponse("Store not found", 404);

    return successResponse(store);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}

const updateSchema = z.object({
  name:    z.string().min(2).optional(),
  address: z.string().optional(),
  phone:   z.string().optional(),
});

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "retailer") return errorResponse("Unauthorized", 401);

    // Verify ownership
    const store = await db.store.findUnique({ where: { id: params.id } });
    if (!store)                  return errorResponse("Store not found", 404);
    if (store.ownerId !== user.id) return errorResponse("Forbidden", 403);

    const body   = await req.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) return errorResponse("Invalid input", 400);

    const updated = await updateStore(params.id, parsed.data);
    return successResponse(updated);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}