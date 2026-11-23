const STORAGE_PREFIX = "mekonggreen-admin-notifications-read-v1";
export const NOTIFICATION_READ_STATE_CHANGED = "admin-notification-read-state-changed";

function storageKey(username: string) {
  return `${STORAGE_PREFIX}:${encodeURIComponent(username.trim().toLowerCase())}`;
}

export function getReadNotificationIds(username: string | null) {
  if (!username || typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(storageKey(username)) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function saveReadNotificationIds(username: string, ids: string[]) {
  const uniqueIds = [...new Set(ids)].slice(-500);
  try {
    window.localStorage.setItem(storageKey(username), JSON.stringify(uniqueIds));
  } catch {
    // The in-memory state still reflects the action if browser storage is unavailable.
  }
  window.dispatchEvent(new CustomEvent(NOTIFICATION_READ_STATE_CHANGED));
  return uniqueIds;
}

export function markNotificationRead(username: string, id: string) {
  return saveReadNotificationIds(username, [...getReadNotificationIds(username), id]);
}

export function markNotificationsRead(username: string, ids: string[]) {
  return saveReadNotificationIds(username, [...getReadNotificationIds(username), ...ids]);
}
