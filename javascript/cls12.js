function reverse(){
    const arr=[1,2,3,4,5];
    arr2=arr.reverse();
    console.log(arr2);
}
reverse();

//2

let num=[5,3,8,1,0,45,59];
num.sort((a,b)=>a-b);
console.log(num);
//3

let array=[1,2,3,4,5];
array.push(9);
console.log(array)

//4

let array1=[3,4,5,6,7,9];
array1.shift();
console.log(array1);

//5

let nums=[1,2,3,4,5,7];
let a=nums.indexOf(2);
console.log(a);

//6

const ab=[4,6,8,0,3];
ab.forEach(a=>{
    console.log(a);
})

//7

const ac=[1,2,3,5,4,6,8];
var even=ac.filter(i=>{
    return i%2===0;
})
console.log(even);

//8

const ad=[1,2,3,4,5];
var ad1=ad.map(k=>{
    return k*2;
})
console.log(ad1);
//9

const arrr = [
    { name: "a", price: 30 },
    { name: "b", price: 40 },
    { name: "c", price: 50 }
];

const reduce = arrr.reduce((total, item) => total + item.price,0);
console.log(reduce);
//10

const arrr1 = [
    { name: "a", price: 30 },
    { name: "b", price: 40 },
    { name: "c", price: 50 }
];

// Check if at least one item has a price greater than 45
const hasExpensiveItem = arrr1.some(item => item.price > 45);

console.log(hasExpensiveItem); 

//exception

let m = 10, n = 0;
try {
    if (n === 0) {
        throw new Error("Division by zero is not allowed.");
    }
    console.log(m / n);
} catch (error) {
    console.log("Error caught: " + error);


}

//2

function ifnum(input){
    if(isNaN(input)){
        throw new Error("not a number");
    }
    return "valid number";
}

try{
    console.log(ifnum(10));
    console.log(ifnum("hi"));
}
catch(error){
    console.log("error caught"+error);
}