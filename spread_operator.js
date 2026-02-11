const arr = [0,9,8,7,6];

const first1 = arr[0];
const rest1 = arr.slice(1);

console.log("first element", first1);
console.log("rest of the element ", rest1);

const[first, ...rest] = [0,9,8,7,6];
console.log("first element", first1);
console.log("rest of the element", rest1);
