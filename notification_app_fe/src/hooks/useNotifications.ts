import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchNotifications } from "../api/notifications";
import { logError, logInfo } from "../middleware/logger";
import { readViewedIds, writeViewedIds } from "../state/viewedStore";
import type { CampusNotification, NotificationQuery } from "../types/notification";
import { sortByPriority } from "../utils/priority";

export function useNotifications(query: NotificationQuery) {
  const [notifications, setNotifications] = useState<CampusNotification[]>([]);
  const [viewedIds, setViewedIds] = useState<Set<string>>(() => readViewedIds());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadNotifications = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const items = await fetchNotifications(query);
      setNotifications(items);
      logInfo("hook", `Loaded ${items.length} notifications`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unexpected notification error.");
      logError("hook", "Failed to load notifications in hook");
    } finally {
      setIsLoading(false);
    }
  }, [query.limit, query.notificationType, query.page]);

  useEffect(() => {
    void loadNotifications();
  }, [loadNotifications]);

  const markViewed = useCallback((id: string) => {
    setViewedIds((current) => {
      const next = new Set(current);
      next.add(id);
      writeViewedIds(next);
      logInfo("state", `Marked notification ${id} as viewed`);
      return next;
    });
  }, []);

  const markAllViewed = useCallback(() => {
    setViewedIds((current) => {
      const next = new Set(current);
      notifications.forEach((item) => next.add(item.id));
      writeViewedIds(next);
      logInfo("state", `Marked ${notifications.length} notifications as viewed`);
      return next;
    });
  }, [notifications]);

  const unreadNotifications = useMemo(
    () => notifications.filter((item) => !viewedIds.has(item.id)),
    [notifications, viewedIds]
  );

  const priorityNotifications = useMemo(
    () => sortByPriority(unreadNotifications),
    [unreadNotifications]
  );

  return {
    notifications,
    priorityNotifications,
    viewedIds,
    isLoading,
    error,
    refresh: loadNotifications,
    markViewed,
    markAllViewed
  };
}

