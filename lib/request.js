import { createHash } from "node:crypto";

export function getRequestIp(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") || "unknown";
}

export function hashValue(value) {
  return createHash("sha256").update(value).digest("hex");
}
