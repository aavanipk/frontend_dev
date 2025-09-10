function greet(){
    console.log("hi");
}
greet();

//param
function greet1(name){
    console.log("hi ",name);
}
greet1("anu");
greet1("ann");

//add nums

function add(num1,num2){
    let sum=num1+num2;
    console.log("sum is", sum);
}
add(3,4);

//return

function square(num){
    return num*num;
}
let res= square(4);
console.log("square is ", res);

// function block ends with return statement, nothing after that will be printed

function display(){
    console.log("hi");
    return "returning";
    console.log("bye");
}
let msg=display();
console.log(msg);
//display();

//anonymous fn-dont have a name

let sqr=function(numb){
    return numb*numb;
}
console.log(sqr(3));

//default parrameter

function greet1(name="john"){
    console.log("hello", name);
}
greet1();

function summ(x=4, y=9){
    return x+y;
}
var resultt=summ(x,y);
console.log(resultt);

//arrow function

const addnum=(f,g)=> f+g;
const results= addnum(2,3);
console.log(results);
//arrow fn with no argument
const hello=()=> "hi all";
console.log(hello());

//passing a fn inside another fn is called callback fn

function greet2(name, callback){
    console.log("hi", name);
    callback();
}
function callme(){
    console.log("I am a callback fn");
}
greet2("peter", callme);