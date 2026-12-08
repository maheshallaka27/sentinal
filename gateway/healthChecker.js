import registry from "./serverRegistry.js";

const CHECK_INTERVAL = 5000; // 5 seconds
const REQUEST_TIMEOUT = 2000; // 2 seconds

const FAILURE_THRESHOLD = 3;
const RECOVERY_THRESHOLD = 2;

async function checkServer(server) {
  try {
    const response = await fetch(`${server.url}/health`, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT),
    });

    if (!response.ok) {
      throw new Error("Health check failed");
    }

    server.failures = 0;
    server.successes++;

    if (!server.healthy && server.successes >= RECOVERY_THRESHOLD) {
      server.healthy = true;

      console.log(`${server.id} is healthy again!`);
    }
  } catch (error) {
    server.successes = 0;
    server.failures++;

    console.log(`${server.id} health check failed (${server.failures})`);

    if (server.healthy && server.failures >= FAILURE_THRESHOLD) {
      server.healthy = false;

      console.log(`${server.id} marked as UNHEALTHY`);
    }
  }
}

async function checkAllServers() {
  const checks = registry.servers.map((server) => checkServer(server));

  await Promise.all(checks);
}

export function startHealthChecker() {
  console.log("Health checker started");

  checkAllServers();

  setInterval(checkAllServers, CHECK_INTERVAL);
}
