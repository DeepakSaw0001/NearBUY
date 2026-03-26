import { getCurrentUser } from "@/lib/auth";
import { db }             from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/utils";
import { z } from "zod";

// Get all favorites for current user
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return errorResponse("Unauthorized", 401);

    const favorites = await db.favorite.findMany({
      where:   { userId: user.id },
      include: { product: true },
      orderBy: { createdAt: "desc" },
    });

    return successResponse(favorites);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}

const schema = z.object({ productId: z.string() });

// Toggle favorite
export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return errorResponse("Unauthorized", 401);

    const body   = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return errorResponse("Invalid input", 400);

    const { productId } = parsed.data;

    const existing = await db.favorite.findUnique({
      where: { userId_productId: { userId: user.id, productId } },
    });

    if (existing) {
      await db.favorite.delete({ where: { id: existing.id } });
      return successResponse({ favorited: false });
    }

    await db.favorite.create({ data: { userId: user.id, productId } });
    return successResponse({ favorited: true }, 201);
  } catch (err: any) {
    return errorResponse(err.message);
  }
}