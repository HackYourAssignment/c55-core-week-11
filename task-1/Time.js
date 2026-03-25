export class Time {
  #secondsFromMidnight;

  constructor(hours, minutes, seconds) {
    if (
      !Number.isInteger(hours) ||
      !Number.isInteger(minutes) ||
      !Number.isInteger(seconds)
    ) {
      throw new Error("hours, minutes, and seconds must be integers");
    }
    // convert time to seconds, 24 * 3600 = 86400 seconds in a day
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;

    if (totalSeconds < 0 || totalSeconds >= 86400) {
      throw new Error("Invalid time");
    }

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

  addSeconds(seconds) {
    this.#secondsFromMidnight = (this.#secondsFromMidnight + seconds) % 86400;

    if (this.#secondsFromMidnight < 0) {
      this.#secondsFromMidnight += 86400;
    }

    return this;
  }

  addMinutes(minutes) {
    return this.addSeconds(minutes * 60);
  }

  addHours(hours) {
    return this.addSeconds(hours * 3600);
  }

  toString() {
    const hours = String(this.getHours()).padStart(2, "0");
    const minutes = String(this.getMinutes()).padStart(2, "0");
    const seconds = String(this.getSeconds()).padStart(2, "0");

    return `${hours}:${minutes}:${seconds}`;
  }
}
