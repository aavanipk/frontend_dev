//an object have data properties and access(method) properties

//getter setter method
//accessor properties- methods that get or set the value of an object properties

//1.getter- read object property vlue--get
//2.setter-set an object property value--set

/* let john={
    name:"john",
    age:8,
    salary:23000,

    get getName(){
        return this.name;
    },

    set setName(val){
        this.name=val;
    }
}

console.log(john.getName);

john.setName="ann";
console.log(john.getName);  */

//encapsulation-hide data from the outside world
//eg
let john={
    name:"john",
    age:8,
    salary:23000,

    get getName(){
        return 'Mr.'+this.name;  //to apply modifications we use set
    },

    set setName(val){
        if(val.length<4){
            console.log("name should have atleast 4 chararcters")
        }
        else{
        this.name=val;
        }
    }
}

console.log(john.getName);  //if we give console.log(john.name); like normal case vwithout set, we wont get the mr.

john.setName="john doe";
console.log(john.getName);

//in case of class

class User{
    constructor(name,pswrd,role){
        this.name=name;
        this.password=pswrd;
        this.role=role;
    }

    get getdetails(){
        return `name: ${this.name}, password:${this.password}, role:${this.role}`
    }

    set setPass(val){
        if(val.length<4){
            console.log("passwrd should be atleast 4 char");
        }
        else{
            this.password=val;
            console.log(obj1.getdetails);
        }
    }
}

let obj1=new User('mark','pass133','admin');
console.log(obj1);

let obj2=new User('ann','pass456','tester');
console.log(obj2);

obj1.setPass='abcr';