export class Time {
  #secondsFromMidnight;

  constructor(hours, minutes, seconds) {
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;

    if (totalSeconds < 0 || totalSeconds >= 86400) {
      throw new RangeError('Time must be between 00:00:00 and 23:59:59');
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
    this.#secondsFromMidnight =
      ((this.#secondsFromMidnight + seconds) % 86400 + 86400) % 86400;
  }

  addMinutes(minutes) {
    this.addSeconds(minutes * 60);
  }

  addHours(hours) {
    this.addSeconds(hours * 3600);
  }

  toString() {
    return `${String(this.getHours()).padStart(2, '0')}:${String(
      this.getMinutes(),
    ).padStart(2, '0')}:${String(this.getSeconds()).padStart(2, '0')}`;
  }
}