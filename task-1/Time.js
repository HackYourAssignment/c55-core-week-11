let result = 0;

export class Time {
  #secondsFromMidnight;
  constructor(hours, minutes, seconds) {
    this.#secondsFromMidnight = hours * 3600 + minutes * 60 + seconds;
    this.hours = hours;
    this.minutes = minutes;
    this.seconds = seconds;
  }

  getHours() {
    return this.hours;
  }

  getMinutes() {
    return this.minutes;
  }

  getSeconds() {
    return this.seconds;
  }

  addSeconds(sec) {
    this.#secondsFromMidnight = this.#secondsFromMidnight + sec;
    if (this.#secondsFromMidnight < 0) {
      this.#secondsFromMidnight =
        86400 - Math.abs(this.#secondsFromMidnight % 86400);
    }
    if (this.#secondsFromMidnight >= 86400) {
      this.#secondsFromMidnight = this.#secondsFromMidnight % 86400;
    } else {
      this.#secondsFromMidnight;
    }
    this.hours = Math.floor(this.#secondsFromMidnight / 3600);
    this.minutes = Math.floor((this.#secondsFromMidnight % 3600) / 60);
    this.seconds =
      this.#secondsFromMidnight - this.hours * 3600 - this.minutes * 60;
    return this.#secondsFromMidnight;
  }

  addMinutes(min) {
    this.#secondsFromMidnight = this.#secondsFromMidnight + min * 60;
    if (this.#secondsFromMidnight < 0) {
      this.#secondsFromMidnight =
        86400 - Math.abs(this.#secondsFromMidnight % 86400);
    }
    if (this.#secondsFromMidnight >= 86400) {
      this.#secondsFromMidnight = this.#secondsFromMidnight % 86400;
    }
    this.hours = Math.floor(this.#secondsFromMidnight / 3600);
    this.minutes = Math.floor((this.#secondsFromMidnight % 3600) / 60);
    this.seconds =
      this.#secondsFromMidnight - this.hours * 3600 - this.minutes * 60;
    return this.#secondsFromMidnight;
  }

  addHours(hrs) {
    this.#secondsFromMidnight = this.#secondsFromMidnight + hrs * 3600;
    if (this.#secondsFromMidnight < 0) {
      this.#secondsFromMidnight =
        86400 - Math.abs(this.#secondsFromMidnight % 86400);
    }
    if (this.#secondsFromMidnight >= 86400) {
      this.#secondsFromMidnight = this.#secondsFromMidnight % 86400;
    }
    this.hours = Math.floor(this.#secondsFromMidnight / 3600);
    this.minutes = Math.floor((this.#secondsFromMidnight % 3600) / 60);
    this.seconds =
      this.#secondsFromMidnight - this.hours * 3600 - this.minutes * 60;
    return this.#secondsFromMidnight;
  }

  toString() {
    return `${String(this.hours).padStart(2, "0")}:${String(this.minutes).padStart(2, "0")}:${String(this.seconds).padStart(2, "0")}`;
    // return `${("0" + this.hours).slice(-2)}:${("0" + this.minutes).slice(-2)}:${("0" + this.seconds).slice(-2)}
  }
}
