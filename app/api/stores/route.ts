import { getNearbyStores, createStore } from "@/services/store.service";
import { getCurrentUser }               from "@/lib/auth";
import { successResponse, errorResponse } from "@/lib/utils";
import { z } from "zod";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const lat      = Number(searchParams.get("lat"));
    const lng      = Number(searchParams.get("lng"));
    const radiusKm = searchParams.get("radiusKm") ? Number(searchParams.get("radiusKm")) : undefined;

    if (!lat || !lng) return errorResponse("lat and lng are required", 400);

    const stores = await getNearbyStores(lat, lng, radiusKm);
    return successResponse(stores);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}

const createSchema = z.object({
  name:    z.string().min(2),
  lat:     z.number(),
  lng:     z.number(),
  address: z.string().optional(),
  phone:   z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "retailer") return errorResponse("Unauthorized", 401);

    const body   = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) return errorResponse("Invalid input", 400);

    const store = await createStore(user.id, parsed.data);
    return successResponse(store, 201);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}