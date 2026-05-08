import { useEffect, useMemo, useState } from "react";
import {
  AppBar,
  Box,
  Container,
  CssBaseline,
  Tab,
  Tabs,
  ThemeProvider,
  Toolbar,
  Typography,
  createTheme
} from "@mui/material";
import { useNotifications } from "./hooks/useNotifications";
import { logInfo } from "./middleware/logger";
import { AllNotificationsPage } from "./pages/AllNotificationsPage";
import { PriorityPage } from "./pages/PriorityPage";
import type { NotificationType } from "./types/notification";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1f6f78"
    },
    secondary: {
      main: "#8a5a00"
    },
    background: {
      default: "#f7f8f5"
    }
  },
  shape: {
    borderRadius: 8
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
    button: {
      textTransform: "none",
      fontWeight: 700
    }
  }
});

export default function App() {
  const [activePage, setActivePage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [notificationType, setNotificationType] = useState<NotificationType | "All">("All");
  const [topCount, setTopCount] = useState(10);

  const query = useMemo(() => ({ limit, page, notificationType }), [limit, page, notificationType]);
  const data = useNotifications(query);

  useEffect(() => {
    logInfo("page", "Campus notifications frontend mounted");
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
        <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: "1px solid", borderColor: "divider" }}>
          <Toolbar sx={{ gap: 3, flexWrap: "wrap" }}>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h6" fontWeight={900}>
                Campus Notifications
              </Typography>
              <Typography variant="caption" color="text.secondary">
                7376231SE119
              </Typography>
            </Box>
            <Tabs value={activePage} onChange={(_, value) => setActivePage(value)} textColor="primary" indicatorColor="primary">
              <Tab label="All" />
              <Tab label="Priority" />
            </Tabs>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 4 } }}>
          {activePage === 0 ? (
            <AllNotificationsPage
              query={query}
              data={data}
              onQueryChange={(nextQuery) => {
                setLimit(nextQuery.limit);
                setPage(nextQuery.page);
                setNotificationType(nextQuery.notificationType);
                logInfo("page", "Notification filters changed");
              }}
            />
          ) : (
            <PriorityPage
              topCount={topCount}
              onTopCountChange={(count) => {
                setTopCount(count);
                logInfo("page", `Priority top count changed to ${count}`);
              }}
              notifications={data.priorityNotifications}
              viewedIds={data.viewedIds}
              onViewed={data.markViewed}
            />
          )}
        </Container>
      </Box>
    </ThemeProvider>
  );
}

