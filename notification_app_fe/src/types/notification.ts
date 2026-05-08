export type NotificationType = "Event" | "Result" | "Placement";

export interface CampusNotification {
  id: string;
  type: NotificationType;
  message: string;
  timestamp: string;
}

export interface NotificationQuery {
  limit?: number;
  page?: number;
  notificationType?: NotificationType | "All";
}

