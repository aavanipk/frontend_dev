var animal=["cat","tiger","dog","elephant"];
console.log(animal);
console.log(animal[0]);
//add elem to last of arry

animal.push("lion");
console.log(animal);
//add to beginning
animal.unshift("cheetah");
console.log(animal);
//change elem
animal[4]="hipo";
console.log(animal);

//remove an array element

animal.splice(4,2);
console.log(animal);

//join array
let array1=[3,6,9];
let array2=[2,4,8];
let arrayres=array1.concat(array2);
console.log(arrayres);
//foreach

const student=["john","sara","ann","joy"];
student.forEach(element =>{
    console.log(element);  //element is a parameter, foreach is a built in fn, a callback is passes here.
})

//find

const nums=[20,30,40,50,60];