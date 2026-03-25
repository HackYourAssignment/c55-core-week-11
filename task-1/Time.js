export class Time {
  #secondsFromMidnight;

  constructor(hours, minutes, seconds) {
    if (
      hours < 0 ||
      hours > 23 ||
      minutes < 0 ||
      minutes > 59 ||
      seconds < 0 ||
      seconds > 59
    ) {
      throw new Error("Invalid time: hours 0-23, minutes 0-59, seconds 0-59");
    }

    const totalSeconds = hours * 3600 + minutes * 60 + seconds;

    if (totalSeconds < 0 || totalSeconds > 86399) {
      throw new Error(
        "Min value is 0 and max value is 86399 for seconds passed from midnight",
      );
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

  #normalize() {
    const SECONDS_IN_DAY = 86400;
    this.#secondsFromMidnight =
      ((this.#secondsFromMidnight % SECONDS_IN_DAY) + SECONDS_IN_DAY) %
      SECONDS_IN_DAY;
  }

  addSeconds(seconds) {
    this.#secondsFromMidnight += seconds;
    this.#normalize();
  }

  addMinutes(minutes) {
    this.addSeconds(minutes * 60);
  }

  addHours(hours) {
    this.addSeconds(hours * 3600);
  }

  toString() {
    const hours = String(this.getHours()).padStart(2, "0");
    const minutes = String(this.getMinutes()).padStart(2, "0");
    const seconds = String(this.getSeconds()).padStart(2, "0");

    return `${hours}:${minutes}:${seconds}`;
  }
}
