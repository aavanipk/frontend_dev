const age=[1,2,3,4,5]
console.log(age);
console.log(age[2]);

let array1=new Array(7,6,0,8,9);
console.log(array1);
console.log(array1.length);

//empty array

let arr=[];
console.log(arr);

arr[0]="apple";
arr[1]="orange";
console.log(arr);

arr.push("mango"); // to add element at last
arr.unshift("grape");// to add element at first
console.log(arr);

arr.splice(1,2); //index, number of elements
console.log(arr);

const num=[12,2,3,57,89,90];
console.log(num);
let newNum=num.slice(2,4); // removes num other than within given index
console.log(newNum);