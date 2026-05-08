import { Alert, Box, CircularProgress, Stack, Typography } from "@mui/material";
import { FilterBar } from "../components/FilterBar";
import { NotificationCard } from "../components/NotificationCard";
import type { NotificationQuery, NotificationType } from "../types/notification";

interface AllNotificationsPageProps {
  query: Required<Pick<NotificationQuery, "limit" | "page">> & { notificationType: NotificationType | "All" };
  data: ReturnType<typeof import("../hooks/useNotifications").useNotifications>;
  onQueryChange: (query: AllNotificationsPageProps["query"]) => void;
}

export function AllNotificationsPage({ query, data, onQueryChange }: AllNotificationsPageProps) {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" fontWeight={800}>
          All Notifications
        </Typography>
        <Typography color="text.secondary">
          Live campus updates with clear new and viewed states.
        </Typography>
      </Box>

      <FilterBar
        limit={query.limit}
        page={query.page}
        notificationType={query.notificationType}
        onLimitChange={(limit) => onQueryChange({ ...query, limit })}
        onPageChange={(page) => onQueryChange({ ...query, page })}
        onTypeChange={(notificationType) => onQueryChange({ ...query, notificationType })}
        onRefresh={data.refresh}
        onMarkAllViewed={data.markAllViewed}
      />

      {data.error && <Alert severity="error">{data.error}</Alert>}
      {data.isLoading && <CircularProgress />}

      <Stack spacing={2}>
        {!data.isLoading && data.notifications.length === 0 && (
          <Alert severity="info">No notifications found for the selected filters.</Alert>
        )}
        {data.notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            viewed={data.viewedIds.has(notification.id)}
            onViewed={data.markViewed}
          />
        ))}
      </Stack>
    </Stack>
  );
}

