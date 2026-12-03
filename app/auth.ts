import { createHash } from "crypto";

export const COOKIE_NAME = "site-auth";

export function expectedToken() {
  const pw = process.env.SITE_PASSWORD;
  if (!pw) return null;
  return createHash("sha256").update("soul-society:" + pw).digest("hex");
}