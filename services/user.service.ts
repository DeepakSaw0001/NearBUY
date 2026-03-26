import { db } from "@/lib/db";
import { hashPassword, comparePassword } from "@/lib/auth";
import type { SignupInput, LoginInput } from "@/types/user";

export async function createUser(input: SignupInput) {
  const existing = await db.user.findUnique({
    where: { email: input.email },
  });

  if (existing) throw new Error("Email already in use.");

  const hashed = await hashPassword(input.password);

  return db.user.create({
    data: {
      name:     input.name,
      email:    input.email,
      password: hashed,
      role:     input.role ?? "customer",
    },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });
}

export async function verifyUser(input: LoginInput) {
  const user = await db.user.findUnique({
    where: { email: input.email },
  });

  if (!user) throw new Error("Invalid email or password.");

  const valid = await comparePassword(input.password, user.password);
  if (!valid) throw new Error("Invalid email or password.");

  const { password: _, ...safeUser } = user;
  return safeUser;
}

export async function getUserById(id: string) {
  return db.user.findUnique({
    where: { id },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });
}

export async function updateUser(id: string, data: { name?: string; email?: string }) {
  return db.user.update({
    where: { id },
    data,
    select: { id: true, name: true, email: true, role: true },
  });
}