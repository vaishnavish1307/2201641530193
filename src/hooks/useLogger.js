import { logEvent } from "../middleware/logger";

export const useLogger = () => {
  const log = (level, pkg, message) => {
    logEvent({
      stack: "frontend",
      level,
      pkg,
      message,
    });
  };

  return { log };
};
