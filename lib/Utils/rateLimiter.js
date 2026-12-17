export class RateLimiter {
  constructor({ maxPerSecond = 10, maxPerMinute = 100, jitterMs = 50 } = {}) {
    this.maxPerSecond = maxPerSecond;
    this.maxPerMinute = maxPerMinute;
    this.jitterMs = jitterMs;
    this.timestamps = [];
  }

  async acquire() {
    const now = Date.now();
    const oneSecAgo = now - 1000;
    const oneMinAgo = now - 60000;

    this.timestamps = this.timestamps.filter(t => t > oneMinAgo);
    const perSec = this.timestamps.filter(t => t > oneSecAgo).length;
    const perMin = this.timestamps.length;

    if (perSec >= this.maxPerSecond) {
      await new Promise(r => setTimeout(r, 1000 - (now - oneSecAgo)));
    }
    if (perMin >= this.maxPerMinute) {
      await new Promise(r => setTimeout(r, 60000 - (now - oneMinAgo)));
    }

    if (this.jitterMs > 0) {
      await new Promise(r => setTimeout(r, Math.random() * this.jitterMs));
    }

    this.timestamps.push(Date.now());
  }
}
