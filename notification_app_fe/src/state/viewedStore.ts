const STORAGE_KEY = "campus_notification_viewed_ids";

export function readViewedIds() {
  const rawValue = localStorage.getItem(STORAGE_KEY);
  if (!rawValue) return new Set<string>();

  try {
    const ids = JSON.parse(rawValue) as string[];
    return new Set(ids);
  } catch {
    return new Set<string>();
  }
}

export function writeViewedIds(ids: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
}

