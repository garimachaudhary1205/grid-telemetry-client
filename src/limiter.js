class TimeLimiter {
  constructor(intervalMs) {
    this.intervalMs = intervalMs;
    this.lastRequest = 0;
  }

  async wait() {
    const now = Date.now();
    const delay = Math.max(0, this.intervalMs - (now - this.lastRequest));
    if (delay > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    this.lastRequest = Date.now();
  }
}

module.exports = TimeLimiter;


