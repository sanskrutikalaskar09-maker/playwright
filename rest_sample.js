const arr = [1,2,3];
console.log("original array:" +arr);

const newArr = [5,6,arr[0], arr[1]];
console.log("new array(before spread operator)," , newArr); 


const Array1 =[5,6,...arr];
console.log("new array(after spread operator): ", Array1);

const arr1 = [1,2,3];
const arr2 = [1,2,0,7,8,6,5];
console.log("combined array : " +arr1 + "  " +arr2);
const combo = [...arr1, ...arr2];
console.log(combo);

function sum(a,b,c) {
    return a+b+c;
}

const nums = [1,2,3];
const result = sum(...nums);
console.log("result of sum " ,result);

function sum(...numbers){
    let total = 0;
    for(let n of numbers){
        total +=n;
    }
    return total;
}

console.log (sum(2,5));
console.log(sum(3,4,5));
