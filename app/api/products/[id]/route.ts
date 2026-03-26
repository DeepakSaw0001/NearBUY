import { getProductById }  from "@/services/product.service";
import { getCurrentUser }  from "@/lib/auth";
import { successResponse, errorResponse } from "@/lib/utils";
import { db } from "@/lib/db";
import { z } from "zod";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(req.url);
    const lat = searchParams.get("lat") ? Number(searchParams.get("lat")) : undefined;
    const lng = searchParams.get("lng") ? Number(searchParams.get("lng")) : undefined;

    const product = await getProductById(params.id, lat, lng);
    if (!product) return errorResponse("Product not found", 404);

    return successResponse(product);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}

// Retailer updates price/stock of their product
const updateSchema = z.object({
  price:   z.number().positive().optional(),
  inStock: z.boolean().optional(),
});

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "retailer") return errorResponse("Unauthorized", 401);

    // Find retailer's store
    const store = await db.store.findFirst({ where: { ownerId: user.id } });
    if (!store) return errorResponse("Store not found", 404);

    const body   = await req.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) return errorResponse("Invalid input", 400);

    const updated = await db.storeProduct.update({
      where: { storeId_productId: { storeId: store.id, productId: params.id } },
      data:  parsed.data,
    });

    return successResponse(updated);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}