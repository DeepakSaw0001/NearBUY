type NodeEnv = "development" | "test" | "production";

function getNodeEnv(value: string | undefined): NodeEnv {
  if (value === "development" || value === "test" || value === "production") {
    return value;
  }
  return "development";
}

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  throw new Error("Missing required environment variable: DATABASE_URL");
}

export const env = {
  DATABASE_URL,
  NODE_ENV: getNodeEnv(process.env.NODE_ENV),
} as const;
