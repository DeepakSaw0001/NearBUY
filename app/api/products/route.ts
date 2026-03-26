import { searchProducts }  from "@/services/product.service";
import { successResponse, errorResponse } from "@/lib/utils";
import type { ProductSearchParams } from "@/types/product";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const params: ProductSearchParams = {
      query:    searchParams.get("query")    ?? undefined,
      category: searchParams.get("category") as any ?? undefined,
      sortBy:   searchParams.get("sortBy")   as any ?? "distance_asc",
      lat:      searchParams.get("lat")      ? Number(searchParams.get("lat"))      : undefined,
      lng:      searchParams.get("lng")      ? Number(searchParams.get("lng"))      : undefined,
      radiusKm: searchParams.get("radiusKm") ? Number(searchParams.get("radiusKm")) : undefined,
      page:     searchParams.get("page")     ? Number(searchParams.get("page"))     : 1,
    };

    const products = await searchProducts(params);
    return successResponse(products);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}