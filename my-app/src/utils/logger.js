export const logger = {
  log: (level, message, data = {}) => {
    const logEntry = { level, message, data, timestamp: new Date().toISOString() };
    let logs = JSON.parse(localStorage.getItem("logs") || "[]");
    logs.push(logEntry);
    localStorage.setItem("logs", JSON.stringify(logs));
  },
  info: (msg, data) => logger.log("INFO", msg, data),
  error: (msg, data) => logger.log("ERROR", msg, data)
};
