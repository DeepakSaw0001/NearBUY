import { getCurrentUser }     from "@/lib/auth";
import { getStoreByOwner }    from "@/services/store.service";
import { getStorRatingSummary } from "@/services/review.service";
import { db }                 from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/utils";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "retailer") return errorResponse("Unauthorized", 401);

    const store = await getStoreByOwner(user.id);
    if (!store) return errorResponse("No store found", 404);

    const rating  = await getStorRatingSummary(store.id);
    const products = await db.storeProduct.count({ where: { storeId: store.id } });

    return successResponse({
      products,
      reviews: rating.count,
      rating:  rating.average,
    });
  } catch (err: any) {
    return errorResponse(err.message);
  }
}