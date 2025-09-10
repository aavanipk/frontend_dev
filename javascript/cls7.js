const arr=[
    {
        name:"ann",
        mark:30,
        place:'calicut'
    },
    {
        name:"raju",
        mark:40,
        place:'wayanad'
    },
    {
        name:"john",
        mark:20,
        place:'kochi'
    },

];

console.log(arr);
//to iterate along each element

arr.forEach(num =>{   // print each element one by one
    console.log(num);
});

//to print one element

arr.forEach(num =>{   
    console.log(num.name);
});

//another eg

arr1=[1,2,3,4,5];
arr1.forEach(num=>{
    console.log(num);
})

//sum of marks

let sum=0;
arr.forEach(item=>{
    sum=sum+item.mark;
});

console.log(sum);

//printing index

arr.forEach((item,index)=>{
    console.log(index,item.name);
});

//find method- check if there is an element that satisfy the condition in the array, if codition not satisfied-result is undefined

 var found= arr.find(item=>{
    return item.name==="ann";
});
console.log(found); 

//

var found1= arr.find(item=>{
    return item.mark<30;
});
console.log(found1);

//filter method- return elements to a array

var found2= arr.filter(item=>{
    return item.mark<40;
});
console.log(found2);

//empty array returns if no value found

var found3= arr.filter(item =>{
    return item.name==="hasna";
});
console.log(found3);

// create a new array using index- to pick only few elements from existing array

var array2= arr.filter((item,index)=>{
    return index<2;  //first 2 elements
});
console.log(array2);

//map method-create a new array with conditions-foreach doesnt create a new array but map returns new array itself

var newarr= arr.map(item=>{
    return item.mark;
});
console.log(newarr);
//spread operator

var mult=newarr.map(item=>{
    return item*2;
});
console.log(mult);


var arr1= arr.map(item=>{
    return{
    ...item, //copy the complete content within [] to this array
    country:"india"
    }
});
console.log(arr1);

//reduce method- reduce the array to a single value
arrayy=[1,2,3,4,5,6];
reduce=arrayy.reduce((total,item)=>total+item);   // the first parameter will be zero initially. it is called initial value.
console.log(reduce);