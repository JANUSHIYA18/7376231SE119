import { createLogger } from "@campus/logging-middleware";
import { ACCESS_TOKEN, API_BASE_URL } from "../config/env";

export const logger = createLogger({
  baseUrl: API_BASE_URL,
  tokenProvider: () => ACCESS_TOKEN
});

export function logInfo(packageName: Parameters<typeof logger.Log>[2], message: string) {
  void logger.Log("frontend", "info", packageName, message);
}

export function logError(packageName: Parameters<typeof logger.Log>[2], message: string) {
  void logger.Log("frontend", "error", packageName, message);
}

