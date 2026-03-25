export class Time {

 #secondsFromMidnight;

  constructor(hours, minutes, seconds) {
    const total = hours * 3600 + minutes * 60 + seconds;

    if (total < 0 || total >= 86400) {
      throw new Error("Invalid");
    }

    this.#secondsFromMidnight = total;
  }

  getHours() {
    const hours = Math.floor(this.#secondsFromMidnight / 3600);
    return hours;
  }

  getMinutes(){
    const minutes = Math.floor((this.#secondsFromMidnight  % 3600) / 60)
    return minutes
  }
  
  getSeconds(){
    const seconds = Math.floor(this.#secondsFromMidnight % 60)
    return seconds
  }

  addSeconds(seconds) {
  const total = this.#secondsFromMidnight + seconds;

  if (total >= 86400) {
    this.#secondsFromMidnight = total % 86400;
  } else if (total < 0) {
    this.#secondsFromMidnight = total + 86400;
  } else {
    this.#secondsFromMidnight = total;
  }
}
addMinutes(minutes) {
  this.addSeconds(minutes * 60)
}

addHours(hours) {
  this.addSeconds(hours * 3600)
}

toString() {
  const h = String(this.getHours()).padStart(2, "0")
  const m = String(this.getMinutes()).padStart(2, "0")
  const s = String(this.getSeconds()).padStart(2, "0")

  return `${h}:${m}:${s}`
}
}

