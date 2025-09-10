 console.log("hello world");

 var num= 30;
 console.log(num);
 var num= 45;
 console.log(num);
 var num= 39;
 console.log(num);

 let name="anu";
 console.log(name);
 name="ann";
 console.log(name);
 let name="sam"; //redeclaring not possible, reassigning possible
 console.log(name);

 const z=10;
 console.log(z);
 z=23;
 console.log(z); // not possible to redeclare, reassign

 // var
  var a=50;
  if(true){
    var a =80;
    console.log(a);
  }
  console.log(a);  // it affect outside and inside block

  //let
  let k=40;
  if(true){
    let k =80;
    console.log(k);
  }
  console.log(k); // dont affect the value inside block

  //const
 const pi=8.78;
  if(true){
    const pi=3.14;
    console.log(pi);
  }
  console.log(pi); // not accessible outside block

  //datatypes

  var d=2.56; //number
  var str="string"; //string
  var isTrue=true; //boolean

  console.log(typeof(d));

  var u;
  console.log(typeof(u)); //undefined

  let n=null;
  console.log(typeof(n)); // null object

  console.log(typeof symbol("id")); //symbol
  console.log(typeof{}); // object
  console.log(typeof function(){}); //function

 

