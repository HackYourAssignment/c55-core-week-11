import { Time } from './Time.js';

const time = new Time(13, 37, 0);

console.log(time.toString()); // 13:37:00
time.getHours(); //13
time.getMinutes(); //37
time.getSeconds(); //0

time.addHours(10);
console.log('After +10 hrs:', time.toString()); // Output: "06:17:00"

time.addMinutes(40);
console.log('After +40 mins:', time.toString()); // output 14:17:00

time.addSeconds(2000);
console.log('After +2000 sec:', time.toString()); //output 00:50:20
