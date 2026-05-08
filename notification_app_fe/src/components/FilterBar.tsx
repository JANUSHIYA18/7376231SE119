import { Button, FormControl, InputLabel, MenuItem, Select, Stack, TextField } from "@mui/material";
import type { NotificationType } from "../types/notification";

interface FilterBarProps {
  limit: number;
  page: number;
  notificationType: NotificationType | "All";
  onLimitChange: (limit: number) => void;
  onPageChange: (page: number) => void;
  onTypeChange: (type: NotificationType | "All") => void;
  onRefresh: () => void;
  onMarkAllViewed: () => void;
}

export function FilterBar({
  limit,
  page,
  notificationType,
  onLimitChange,
  onPageChange,
  onTypeChange,
  onRefresh,
  onMarkAllViewed
}: FilterBarProps) {
  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={1.5} alignItems={{ xs: "stretch", md: "center" }}>
      <TextField
        label="Limit"
        type="number"
        size="small"
        value={limit}
        inputProps={{ min: 1, max: 50 }}
        onChange={(event) => onLimitChange(Math.max(1, Number(event.target.value)))}
      />
      <TextField
        label="Page"
        type="number"
        size="small"
        value={page}
        inputProps={{ min: 1 }}
        onChange={(event) => onPageChange(Math.max(1, Number(event.target.value)))}
      />
      <FormControl size="small" sx={{ minWidth: 170 }}>
        <InputLabel>Type</InputLabel>
        <Select
          label="Type"
          value={notificationType}
          onChange={(event) => onTypeChange(event.target.value as NotificationType | "All")}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
        </Select>
      </FormControl>
      <Button variant="contained" onClick={onRefresh}>
        Refresh
      </Button>
      <Button variant="outlined" onClick={onMarkAllViewed}>
        Mark Page Viewed
      </Button>
    </Stack>
  );
}

