export class Time {
  #secondsFromMidnight;
  constructor(hours, minutes, seconds) {
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;
    if (totalSeconds < 0 || totalSeconds >= 86400) {
      throw new Error("Invalid");
    }
    this.#secondsFromMidnight = totalSeconds;
  }
  getHours() {
    let resultHours = Math.floor(this.#secondsFromMidnight / 3600);
    return resultHours;
  }
  getMinutes() {
    let resultMinutes = Math.floor((this.#secondsFromMidnight % 3600) / 60);
    return resultMinutes;
  }
  getSeconds() {
    let resultSeconds = Math.floor(this.#secondsFromMidnight % 60);
    return resultSeconds;
  }
  addSeconds(seconds) {
    let currentTime = this.#secondsFromMidnight;
    let newTotalSeconds = currentTime + seconds;
    newTotalSeconds= newTotalSeconds % 86400;
    if (newTotalSeconds < 0) {
      newTotalSeconds += 86400;
    }
    this.#secondsFromMidnight= newTotalSeconds;
  }
  addMinutes(minutes) {
    let currentTime = this.#secondsFromMidnight;
    let newTotalMinutes = currentTime + (minutes * 60);
    newTotalMinutes = newTotalMinutes % 86400;
    if (newTotalMinutes < 0){
      newTotalMinutes += 86400;
    }
    this.#secondsFromMidnight = newTotalMinutes;
  }
  addHours(hours) {
    let currentTime = this.#secondsFromMidnight;
    let newTotalHours = currentTime + (hours * 3600);
    newTotalHours = newTotalHours % 86400;
    if(newTotalHours < 0){
      newTotalHours += 86400;
    }
    this.#secondsFromMidnight= newTotalHours;
  }
  toString() {
    let seconds = this.getSeconds()
    let minutes = this.getMinutes()
    let hours = this.getHours()
    seconds = String(seconds).padStart(2, '0');
    minutes = String(minutes).padStart(2, '0');
    hours = String(hours).padStart(2, '0');
    let combine = [hours, minutes, seconds].join(':');
    return combine;
  }
}

const myTime = new Time(12, 35, 0);
console.log(myTime.toString()); // 12:35:00
myTime.getHours(); // 12
myTime.getMinutes(); // 35
myTime.getSeconds(); // 0

myTime.addMinutes(25);
console.log(myTime.toString()); // 13:00:00

myTime.addHours(12);
console.log(myTime.toString()); // 01:00:00
