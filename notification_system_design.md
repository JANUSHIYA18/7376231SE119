# Stage 1

The priority inbox ranks unread campus notifications by importance and recency without storing notifications in a database. Each notification type receives a deterministic weight: Placement is highest priority, followed by Result, then Event. Incoming API data is normalized into a common shape, sorted by weight first, and then by the latest timestamp.

To keep the top `n` notifications efficient as new notifications arrive, the frontend keeps the viewed notification IDs in localStorage and recomputes priority order from the current API page in memory. For larger streams, the same approach can be upgraded to a fixed-size min heap of `n` items so each incoming notification costs `O(log n)` instead of sorting the full list each time.

# Stage 2

The React frontend runs on `http://localhost:3000` and uses Material UI for layout and styling. It provides an all-notifications page and a priority inbox page. The all-notifications page focuses on scanning and status, while the priority page supports a configurable top `n` limit and notification type filtering.

New versus viewed status is managed entirely in the browser using localStorage. Opening or marking a notification as viewed stores its ID locally, which lets the UI distinguish fresh items from items the user has already seen without requiring authentication or a backend database. The app uses the required logging middleware for API, page, hook, component, state, and error events.

