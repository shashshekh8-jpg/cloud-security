export const generateLog = (level, message) => {
  return {
    id: Date.now() + Math.random(),
    timestamp: new Date().toLocaleTimeString(),
    level: level,
    message: message
  };
};

export const LOG_COLORS = {
  INFO: "text-blue-400",
  WARN: "text-yellow-400",
  ALERT: "text-orange-400",
  CRITICAL: "text-red-500"
};