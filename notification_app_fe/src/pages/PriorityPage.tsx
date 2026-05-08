import { Alert, Box, Slider, Stack, Typography } from "@mui/material";
import { NotificationCard } from "../components/NotificationCard";
import type { CampusNotification } from "../types/notification";

interface PriorityPageProps {
  topCount: number;
  onTopCountChange: (count: number) => void;
  notifications: CampusNotification[];
  viewedIds: Set<string>;
  onViewed: (id: string) => void;
}

export function PriorityPage({ topCount, onTopCountChange, notifications, viewedIds, onViewed }: PriorityPageProps) {
  const visibleNotifications = notifications.slice(0, topCount);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" fontWeight={800}>
          Priority Inbox
        </Typography>
        <Typography color="text.secondary">
          Unread notifications ranked by Placement, Result, Event, then latest timestamp.
        </Typography>
      </Box>

      <Box sx={{ maxWidth: 420 }}>
        <Typography gutterBottom>Top notifications: {topCount}</Typography>
        <Slider
          value={topCount}
          min={1}
          max={20}
          step={1}
          marks={[
            { value: 5, label: "5" },
            { value: 10, label: "10" },
            { value: 20, label: "20" }
          ]}
          onChange={(_, value) => onTopCountChange(Array.isArray(value) ? value[0] : value)}
        />
      </Box>

      <Stack spacing={2}>
        {visibleNotifications.length === 0 && (
          <Alert severity="success">No unread priority notifications for the current filters.</Alert>
        )}
        {visibleNotifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            viewed={viewedIds.has(notification.id)}
            onViewed={onViewed}
          />
        ))}
      </Stack>
    </Stack>
  );
}

