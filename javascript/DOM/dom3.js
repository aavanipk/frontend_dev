//queryselector=to access using css selectors

//id=
let a=document.querySelector('#username');
console.log(a);
a.style.color='blue';

//class=
let b=document.querySelector(".A");
console.log(b);

//tagname

//let c=document.querySelector('input'); //get only the first elem withtagname
let c=document.querySelectorAll('input')[1]; //WE GET password here
console.log(c);

//queryselecterall
//class
let d=document.querySelectorAll('.A');
console.log(d);
//tagname

let e=document.querySelectorAll('input');
console.log(e);