export class QueueManager {
  constructor({ concurrency = 5, retry = 3, retryDelayMs = 1000 } = {}) {
    this.concurrency = concurrency;
    this.retry = retry;
    this.retryDelayMs = retryDelayMs;
    this.queue = [];
    this.running = 0;
  }

  async add(task) {
    return new Promise((resolve, reject) => {
      this.queue.push({ task, resolve, reject });
      this._process();
    });
  }

  async _process() {
    if (this.running >= this.concurrency || this.queue.length === 0) return;
    this.running++;
    const { task, resolve, reject } = this.queue.shift();

    let attempt = 0;
    while (attempt < this.retry) {
      try {
        const result = await task();
        resolve(result);
        break;
      } catch (err) {
        attempt++;
        if (attempt >= this.retry) {
          reject(err);
        } else {
          await new Promise(r => setTimeout(r, this.retryDelayMs * attempt));
        }
      }
    }

    this.running--;
    this._process();
  }
}
