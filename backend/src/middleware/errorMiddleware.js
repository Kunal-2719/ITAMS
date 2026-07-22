import { env } from "../config/env.js";

export function errorMiddleware(error, req, res, next) {
  const statusCode = error.statusCode || 500;

  if (statusCode >= 500 && env.nodeEnv === "development") {
    console.error(error);
  }

  const message =
    statusCode >= 500 ? "Internal server error" : error.message;

  res.status(statusCode).json({
    success: false,
    message,
  });
}
