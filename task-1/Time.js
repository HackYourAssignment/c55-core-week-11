export class Time {
  #secondsFromMidnight = 0;

  constructor(hours, minutes, seconds) {
    this.addSeconds(hours * 3600 + minutes * 60 + seconds);
  }

  getHours() {
    return Math.floor(this.#secondsFromMidnight / 3600);
  }

  getMinutes() {
    return Math.floor((this.#secondsFromMidnight % 3600) / 60);
  }

  getSeconds() {
    return this.#secondsFromMidnight % 60;
  }

  addSeconds(seconds) {
    const DAY = 86400;
    this.#secondsFromMidnight = (this.#secondsFromMidnight + seconds) % DAY;
    if (this.#secondsFromMidnight < 0) {
      this.#secondsFromMidnight += DAY;
    }
  }

  addMinutes(minutes) {
    this.addSeconds(minutes * 60);
  }

  addHours(hours) {
    this.addSeconds(hours * 3600);
  }

  toString() {
    const h = String(this.getHours()).padStart(2, "0");
    const m = String(this.getMinutes()).padStart(2, "0");
    const s = String(this.getSeconds()).padStart(2, "0");
    return `${h}:${m}:${s}`;
  }
}
