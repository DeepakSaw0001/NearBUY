import { verifyUser }    from "@/services/user.service";
import { signToken, setAuthCookie } from "@/lib/auth";
import { successResponse, errorResponse } from "@/lib/utils";
import { z } from "zod";

const schema = z.object({
  email:    z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: Request) {
  try {
    const body   = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return errorResponse("Invalid input", 400);

    const user  = await verifyUser(parsed.data);
    const token = await signToken({ id: user.id, email: user.email, role: user.role });

    await setAuthCookie(token);
    return successResponse({ user });
  } catch (err: any) {
    return errorResponse(err.message, 401);
  }
}