class Metrics {
  constructor() {
    this.totalRequests = 0;
    this.successfulRequests = 0;
    this.clientErrors = 0;
    this.serverErrors = 0;

    this.totalLatency = 0;
  }

  recordRequest(statusCode, duration) {
    this.totalRequests++;

    this.totalLatency += duration;

    if (statusCode >= 200 && statusCode < 300) {
      this.successfulRequests++;
    } else if (statusCode >= 400 && statusCode < 500) {
      this.clientErrors++;
    } else if (statusCode >= 500) {
      this.serverErrors++;
    }
  }

  getMetrics() {
    const averageLatency =
      this.totalRequests === 0 ? 0 : this.totalLatency / this.totalRequests;

    return {
      totalRequests: this.totalRequests,
      successfulRequests: this.successfulRequests,
      clientErrors: this.clientErrors,
      serverErrors: this.serverErrors,
      averageLatency: Number(averageLatency.toFixed(2)),
    };
  }
}

export default new Metrics();
