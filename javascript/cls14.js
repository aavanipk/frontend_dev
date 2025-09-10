//template literals

const a= 5;
const b=9;
console.log(`the sum of ${a} and ${b} is ${a+b}`);

//destructuring-allows to unpack values from array or obj properties from a variable
// normal way

 let product1=["apple","3kg",300];
/* let prod=product1[0];
let wt=product1[1];
let price=product1[2];

console.log(prod);
console.log(wt);
console.log(price); */

//destructured way

let[prod,wt,price]=product1;
console.log(prod);
console.log(wt);
console.log(price);

//nested array

let narray=["a","b","c",["d","e","f"]];
let[name1,name2,name3,[name4,name5,name6]]=narray;
console.log(name1);
console.log(name4);

//object destructuring-normal way

 let product={
    pr:"apple",
    wegt:"9kg",
    prc:800
};
/* let p=product.pr;
let w=product.wegt;
let pr=product.prc;
console.log(p);
console.log(w);
console.log(pr); */

//destructured

let {pr,wegt,prc}=product;
console.log(pr);
console.log(wegt);
console.log(prc);


//nested obj

const person={
    name:"alice",
    address:{
        city:"clt",
        zip:1234
    }
};

const {name, address:{city,zip}}=person;
console.log(name);
console.log(city);
console.log(zip);

//spread operator-unpack array values

let arr1=[4,5,6,7];
console.log(arr1);
console.log(...arr1); //unpack

//concat

let arr2=[2,8,9,0];
let arr3=arr1.concat(arr2); //npormal way
console.log(arr3);
//using spread oprtr concat

let arr4=[...arr1,...arr2];
console.log(arr4);

//obj

let ob1={
    state:"kerala"
}
let ob2={
    city:"kochi"
}
let ob3={
    num:900
}

let obj4={...ob1,...ob2,...ob3};
console.log(obj4);