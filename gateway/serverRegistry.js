class ServerRegistry {
  constructor() {
    this.servers = [
      {
        id: "user-1",
        url: "http://localhost:3001",
        healthy: true,
        failures: 0,
        successes: 0,
      },
      {
        id: "user-2",
        url: "http://localhost:3002",
        healthy: true,
        failures: 0,
        successes: 0,
      },
    ];
  }

  getHealthyServers() {
    return this.servers.filter((server) => server.healthy);
  }
}

export default new ServerRegistry();
