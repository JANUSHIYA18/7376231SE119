import { ACCESS_TOKEN, API_BASE_URL } from "../config/env";
import { logError, logInfo } from "../middleware/logger";
import type { CampusNotification, NotificationQuery } from "../types/notification";

interface ApiNotification {
  ID: string;
  Type: CampusNotification["type"];
  Message: string;
  Timestamp: string;
}

interface NotificationResponse {
  notifications?: ApiNotification[];
}

export async function fetchNotifications(query: NotificationQuery = {}): Promise<CampusNotification[]> {
  const params = new URLSearchParams();

  if (query.limit) params.set("limit", String(query.limit));
  if (query.page) params.set("page", String(query.page));
  if (query.notificationType && query.notificationType !== "All") {
    params.set("notification_type", query.notificationType);
  }

  const url = `${API_BASE_URL}/notifications${params.toString() ? `?${params.toString()}` : ""}`;
  logInfo("api", `Fetching notifications with ${params.toString() || "default parameters"}`);

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`
    }
  });

  if (!response.ok) {
    logError("api", `Notifications request failed with status ${response.status}`);
    throw new Error("Unable to load notifications right now.");
  }

  const data = (await response.json()) as NotificationResponse;
  return (data.notifications ?? []).map((item) => ({
    id: item.ID,
    type: item.Type,
    message: item.Message,
    timestamp: item.Timestamp
  }));
}

