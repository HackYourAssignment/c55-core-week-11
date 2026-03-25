import { Time } from "./Time.js";
// Example usage
const time = new Time(13, 37, 0);
console.log(time.toString()); // Output: "13:37:00"

time.getHours(); // 13
time.getMinutes(); // 37
time.getSeconds(); // 0

time.addMinutes(25);
console.log(time.toString()); // 14:02:00

time.addHours(12);
console.log(time.toString()); // 02:02:00
