//spread operator-used to copy 

var obj={
    a:1,
    b:2,
    c:"hello"
};
console.log(obj);

 var obj1={
    ...obj
};
console.log(obj1); 

console.log(obj===obj1);  // we only copied the values, they are diff objects. so not equal if we assign var obj1= obj, result is true. but here we assigned using spread oprtr, so it became false.

//array

var a=[1,2,3,4,5];
console.log(a);
var b=[...a];
console.log(b);

//shallow cloning=usin spread oprtr, take a shallow copy

var objA={
    a:1,
    b:2,
    c:'hello'
};

var objB={
    a1:10,
    b1:20,
    c:'hello'
};

var obj2={
    ...objA,
    ...objB,
    z:32
};

console.log(obj2);
//array

var a=[1,2,3,4];
var b=[6,7,8,9];
var c=[...a,...b];
console.log(c);

var d=[...a];
console.log(d);
console.log(a===d);

//deep cloning-

var objj={
  a:1,
  b:2,
  c:{
    name:"john",
    age:45
  }
};
var objj1=objj;
objj1.d=78; //this will be in 2 objects- bcz both of their ref is same- this wont happen if we do shallow cloming
console.log(objj===objj1);  //here we assign it, so both are same
objj.c.name="jose";
console.log(objj,objj1);