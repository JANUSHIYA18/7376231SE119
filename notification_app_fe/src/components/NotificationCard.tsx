import { Box, Button, Chip, Paper, Stack, Typography } from "@mui/material";
import { logInfo } from "../middleware/logger";
import type { CampusNotification } from "../types/notification";
import { formatNotificationTime } from "../utils/priority";

const TYPE_COLORS: Record<CampusNotification["type"], "success" | "info" | "warning"> = {
  Placement: "success",
  Result: "info",
  Event: "warning"
};

interface NotificationCardProps {
  notification: CampusNotification;
  viewed: boolean;
  onViewed: (id: string) => void;
}

export function NotificationCard({ notification, viewed, onViewed }: NotificationCardProps) {
  const handleViewed = () => {
    onViewed(notification.id);
    logInfo("component", `Viewed button clicked for ${notification.id}`);
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: 2,
        borderColor: viewed ? "divider" : "primary.main",
        bgcolor: viewed ? "background.paper" : "rgba(25, 118, 210, 0.06)"
      }}
    >
      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip label={notification.type} color={TYPE_COLORS[notification.type]} size="small" />
            <Chip label={viewed ? "Viewed" : "New"} variant={viewed ? "outlined" : "filled"} size="small" />
          </Stack>
          <Typography variant="caption" color="text.secondary">
            {formatNotificationTime(notification.timestamp)}
          </Typography>
        </Stack>

        <Typography variant="h6" sx={{ fontSize: { xs: "1rem", sm: "1.1rem" }, lineHeight: 1.3 }}>
          {notification.message}
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1, alignItems: "center" }}>
          <Typography variant="caption" color="text.secondary" sx={{ wordBreak: "break-all" }}>
            {notification.id}
          </Typography>
          <Button size="small" variant={viewed ? "outlined" : "contained"} onClick={handleViewed}>
            Mark Viewed
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
}

