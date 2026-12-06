import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { loggingMiddleware } from "./middleware.js";
import metrics from "./metrics.js";

const app = express();

app.use(loggingMiddleware);

app.get("/api/metrics", (req, res) => {
  res.json(metrics.getMetrics());
});

const userServiceProxies = [
  createProxyMiddleware({
    target: "http://localhost:3001",
    changeOrigin: true,
  }),

  createProxyMiddleware({
    target: "http://localhost:3002",
    changeOrigin: true,
  }),
];

let currentIndex = 0;

app.use("/", (req, res, next) => {
  const selectedProxy = userServiceProxies[currentIndex];

  currentIndex = (currentIndex + 1) % userServiceProxies.length;

  selectedProxy(req, res, next);
});

app.listen(8080, () => {
  console.log("Sentinel Gateway running on port 8080");
});
