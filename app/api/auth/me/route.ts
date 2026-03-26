import { getCurrentUser } from "@/lib/auth";
import { getUserById }    from "@/services/user.service";
import { errorResponse, successResponse } from "@/lib/utils";

export async function GET() {
  const payload = await getCurrentUser();
  if (!payload) return errorResponse("Not authenticated", 401);

  const user = await getUserById(payload.id);
  if (!user) return errorResponse("User not found", 404);

  return successResponse(user);
}