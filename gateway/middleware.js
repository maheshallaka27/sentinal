import express from "express";
import metrics from "./metrics.js";
export function loggingMiddleware(req, res, next) {
  const startTime = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - startTime;
    metrics.recordRequest(res.statusCode, duration);
    console.log(
      `Method: ${req.method} | ` +
        `url: ${req.originalUrl} | ` +
        `status: ${res.statusCode} | ` +
        `Duration: ${duration}ms`,
    );
  });
  next();
}
