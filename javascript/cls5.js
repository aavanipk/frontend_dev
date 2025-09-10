let obj1={
    name:"john",
    age:20,
    dept:"developer",
    salary:34567

}
console.log(obj1);
//access elremnt

console.log(obj1.name);
//console.log(obj1["name"]);
//change value

obj1.salary=20000;
console.log(obj1.salary);
console.log(obj1);

//add new key value pair

obj1.place="calicut";
console.log(obj1);

//delete key value
delete obj1.salary;
console.log(obj1);

const lang={
    lang1:"mlylm",
    lang2:"english",
    fun:function(){
        console.log("i am a fn");  //anonymous fn
    }
}

console.log(lang); //we stored the anonymous fn to a key. so we call the fn by that keyname
lang.fun();

