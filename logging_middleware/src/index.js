const STACKS = new Set(["backend", "frontend"]);
const LEVELS = new Set(["debug", "info", "warn", "error", "fatal"]);
const PACKAGES = new Set([
  "api",
  "auth",
  "cache",
  "component",
  "config",
  "controller",
  "cron_job",
  "db",
  "domain",
  "handler",
  "hook",
  "middleware",
  "page",
  "repository",
  "route",
  "service",
  "state",
  "style",
  "utils"
]);

export function createLogger({ baseUrl, tokenProvider, fetcher = fetch }) {
  if (!baseUrl) {
    throw new Error("Logger requires a baseUrl");
  }

  async function Log(stack, level, packageName, message) {
    const normalizedStack = String(stack).toLowerCase();
    const normalizedLevel = String(level).toLowerCase();
    const normalizedPackage = String(packageName).toLowerCase();

    if (!STACKS.has(normalizedStack)) {
      throw new Error(`Invalid stack: ${stack}`);
    }

    if (!LEVELS.has(normalizedLevel)) {
      throw new Error(`Invalid level: ${level}`);
    }

    if (!PACKAGES.has(normalizedPackage)) {
      throw new Error(`Invalid package: ${packageName}`);
    }

    const token = typeof tokenProvider === "function" ? tokenProvider() : tokenProvider;
    if (!token) {
      return null;
    }

    try {
      const response = await fetcher(`${baseUrl}/logs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          stack: normalizedStack,
          level: normalizedLevel,
          package: normalizedPackage,
          message: String(message).slice(0, 512)
        })
      });

      if (!response.ok) {
        return null;
      }

      return response.json();
    } catch {
      return null;
    }
  }

  return { Log };
}

