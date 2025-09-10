//this keyword-reference to object

console.log(this);  //no object so refers to window obj//in the global scope



function getName(){
    console.log(this);
}
getName(); //here also no object. so prints window objects.
//inside an object method

const obj={
    name:"alice",
    greet: function(){
        console.log(this.name); // refers to current objects name
    }

};

obj.greet();

//immediately invoked fn

const obj1={
    name:"alice",
    greet1: function(){
        const arrowFunc=()=>console.log(this.name);     
        arrowFunc();
    }

};

obj1.greet1();

