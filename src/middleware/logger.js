const LOG_API = "http://20.244.56.144/evaluation-service/logs";

export const logEvent = async ({ stack, level, pkg, message }) => {
  try {
    const res = await fetch(LOG_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });

    return await res.json();
  } catch (error) {
    console.error("Logging failed", error);
  }
};
