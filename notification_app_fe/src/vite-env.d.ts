/// <reference types="vite/client" />

declare module "@campus/logging-middleware" {
  export function createLogger(config: {
    baseUrl: string;
    tokenProvider: () => string | undefined;
    fetcher?: typeof fetch;
  }): {
    Log: (
      stack: "frontend",
      level: "debug" | "info" | "warn" | "error" | "fatal",
      packageName:
        | "api"
        | "auth"
        | "component"
        | "config"
        | "hook"
        | "middleware"
        | "page"
        | "state"
        | "style"
        | "utils",
      message: string
    ) => Promise<unknown>;
  };
}

