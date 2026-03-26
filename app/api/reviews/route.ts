import { createReview, getStoreReviews } from "@/services/review.service";
import { getCurrentUser }                from "@/lib/auth";
import { successResponse, errorResponse } from "@/lib/utils";
import { z } from "zod";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const storeId = searchParams.get("storeId");
    if (!storeId) return errorResponse("storeId is required", 400);

    const reviews = await getStoreReviews(storeId);
    return successResponse(reviews);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}

const schema = z.object({
  storeId: z.string(),
  rating:  z.number().int().min(1).max(5),
  comment: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return errorResponse("Unauthorized", 401);

    const body   = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return errorResponse("Invalid input", 400);

    const review = await createReview(user.id, parsed.data);
    return successResponse(review, 201);
  } catch (err: any) {
    return errorResponse(err.message, 400);
  }
}