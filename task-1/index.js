import { Time } from './Time.js';

const time1 = new Time(13, 37, 0);
console.log(time1.toString()); // Output: "13:37:00"

const time2 = new Time(10, 20, 0);
console.log(time2.toString());

const myTime = new Time(12, 35, 0);
console.log(myTime.toString()); // 12:35:00
myTime.getHours(); // 12
myTime.getMinutes(); // 35
myTime.getSeconds(); // 0

myTime.addMinutes(25);
console.log(myTime.toString());  // 13:00:00

myTime.addHours(12);
console.log(myTime.toString());  // 01:00:00