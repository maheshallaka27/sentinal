import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { loggingMiddleware } from "./middleware.js";
import metrics from "./metrics.js";
import registry from "./serverRegistry.js";
import { startHealthChecker } from "./healthChecker.js";

const app = express();

app.use(loggingMiddleware);

// Metrics endpoint
app.get("/api/metrics", (req, res) => {
  res.json(metrics.getMetrics());
});

// Create proxies dynamically
const userServiceProxies = new Map();

for (const server of registry.servers) {
  userServiceProxies.set(
    server.id,
    createProxyMiddleware({
      target: server.url,
      changeOrigin: true,
    }),
  );
}

// Round Robin Load Balancer
let currentIndex = 0;

app.use("/", (req, res, next) => {
  // Get only healthy servers
  const healthyServers = registry.getHealthyServers();

  // Check whether any healthy server exists
  if (healthyServers.length === 0) {
    return res.status(503).json({
      error: "No healthy backend servers available",
    });
  }

  // Select server
  const selectedServer = healthyServers[currentIndex];

  // Update index
  currentIndex = (currentIndex + 1) % healthyServers.length;

  console.log(`Routing request to ${selectedServer.id}`);

  // Get corresponding proxy
  const proxy = userServiceProxies.get(selectedServer.id);

  // Forward request
  proxy(req, res, next);
});

// Start health checker
startHealthChecker();

// Start gateway
app.listen(8080, () => {
  console.log("Sentinel Gateway running on port 8080");
});
