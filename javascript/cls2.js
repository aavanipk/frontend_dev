//arithmetic oprtr
console.log(2+3);
console.log(4-2);
console.log(3*5);
console.log(8/2);
console.log(8%2);
//increment oprtr

let a= 20;
a++;
console.log(a);
//decrement
let b=7;
b--;
console.log(b);

//comparison or relational oprtrs-output is boolean

console.log(5<2);
console.log(5>2);
console.log(3<=2);
console.log(8>=9);
console.log(5==5);
console.log(5=="5"); //check only if two values are equal
console.log(5!=2);
console.log(5===5);// value and datatype should be same
console.log(5==="5");
console.log(5!=="5");

//logical oprtrs
console.log(5<10 && 10>20);
console.log(10>9 || 23>78);

//assignment oprtrs


//conditional statements
let x=10;
if(x<30){
    console.log("x is less than 30");
}

let age=24;
if(age>=18){
    console.log("adult");

}
else{
    console.log("minor");
}

let mark=75;
if(mark>=90){
    console.log("A");
}
else if(mark>=80){
    console.log("B");
}
else if(mark>=70){
    console.log("C");
}
else{
    console.log("fail");
}

//switch statement

let number=4;
switch(number){
    case 1:
        console.log("monday");
        break;
    case 2:
        console.log("tuesday");
        break;
    case 3:
        console.log("wednesday");
        break;
    default:
        console.log("sunday");
        break;
}

//ternary oprtrs
let y =67
let result=y<30 ? "y lessthan 30": "y greater than 30";
console.log(result);

// for loop

for(let i=0;i<=5;i++){
    console.log(i);
}
// while loop
let k=1;
while(k<=10){
    console.log(k);
    k++;
}

//do while

let z=5;
do{
    console.log(z);
    z++;
}
while(z<=12);
