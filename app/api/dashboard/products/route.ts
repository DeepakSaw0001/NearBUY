import { getCurrentUser }  from "@/lib/auth";
import { getStoreByOwner } from "@/services/store.service";
import { db }              from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/utils";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "retailer") return errorResponse("Unauthorized", 401);

    const store = await getStoreByOwner(user.id);
    if (!store) return errorResponse("No store found", 404);

    const products = await db.storeProduct.findMany({
      where:   { storeId: store.id },
      include: { product: true },
      orderBy: { updatedAt: "desc" },
    });

    return successResponse(products);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}