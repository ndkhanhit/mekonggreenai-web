const rawApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const configuredApiBaseUrl =
  rawApiBaseUrl !== undefined ? rawApiBaseUrl.trim() : "http://localhost:8095";
const API_BASE_URL = configuredApiBaseUrl.replace(/\/+$/, "").replace(/\/api\/v1$/i, "");
export const FALLBACK_PROJECT_IMAGE = "/images/projects/agrisense.jpg";

/** Normalize legacy paths and ignore malformed image values so one record cannot break the portfolio. */
export function resolveProjectImageUrl(imageUrl: string | null | undefined) {
  const value = imageUrl?.trim();
  if (!value || value.startsWith("//")) return FALLBACK_PROJECT_IMAGE;

  if (value.startsWith("/uploads/")) {
    if (!API_BASE_URL) return value;
    try {
      return new URL(value, API_BASE_URL).toString();
    } catch {
      return FALLBACK_PROJECT_IMAGE;
    }
  }

  if (value.startsWith("/")) return value;

  try {
    const parsed = new URL(value);
    const apiOrigin = new URL(API_BASE_URL).origin;
    if ((parsed.protocol === "http:" || parsed.protocol === "https:") &&
        parsed.origin === apiOrigin && parsed.pathname.startsWith("/uploads/")) {
      return parsed.toString();
    }
  } catch {
    // Old manually entered paths, including local computer paths, are not public image URLs.
  }

  return FALLBACK_PROJECT_IMAGE;
}
