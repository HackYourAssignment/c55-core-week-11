export class Time {
  // Your code here

  #secondsFromMidnight;

  constructor(hours, minutes, seconds) {
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;

    this.#secondsFromMidnight = totalSeconds;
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

  addSeconds(s) {
    const totalSeconds = this.#secondsFromMidnight + s;
    this.#secondsFromMidnight = ((totalSeconds % 86400) + 86400) % 86400;
  }

  addMinutes(m) {
    this.addSeconds(m * 60);
  }

  addHours(h) {
    this.addSeconds(h * 3600);
  }

  toString() {
    const h = String(this.getHours()).padStart(2, '0');
    const m = String(this.getMinutes()).padStart(2, '0');
    const s = String(this.getSeconds()).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }
}
