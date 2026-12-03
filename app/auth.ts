import { createHash } from "crypto";

export const COOKIE_NAME = "site-auth";

// 비밀번호를 그대로 쿠키에 넣지 않고, 해시값을 넣어요
export function expectedToken() {
  const pw = process.env.SITE_PASSWORD;
  if (!pw) return null;
  return createHash("sha256").update("soul-society:" + pw).digest("hex");
}