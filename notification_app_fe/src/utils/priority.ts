import type { CampusNotification } from "../types/notification";

const TYPE_WEIGHT: Record<CampusNotification["type"], number> = {
  Placement: 3,
  Result: 2,
  Event: 1
};

export function sortByPriority(notifications: CampusNotification[]) {
  return [...notifications].sort((left, right) => {
    const weightDifference = TYPE_WEIGHT[right.type] - TYPE_WEIGHT[left.type];
    if (weightDifference !== 0) return weightDifference;

    return new Date(right.timestamp).getTime() - new Date(left.timestamp).getTime();
  });
}

export function formatNotificationTime(timestamp: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(timestamp.replace(" ", "T")));
}

