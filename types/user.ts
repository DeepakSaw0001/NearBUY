export type Role = "customer" | "retailer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: Date;
}

// What's stored in JWT payload
export interface AuthPayload {
  id: string;
  email: string;
  role: Role;
}

// For signup form
export interface SignupInput {
  name: string;
  email: string;
  password: string;
  role?: Role;
}

// For login form
export interface LoginInput {
  email: string;
  password: string;
}

// API response after login/signup
export interface AuthResponse {
  user: Omit<User, "createdAt">;
  token: string;
}