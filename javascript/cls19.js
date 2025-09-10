//oops

//object

let empl={
    name:"anu",
    position:"dev",
    salary:"23000",
    getsalary:function(){
        console.log("salary of",this.name+"is"+this.salary);
    }
};

//using the gobj

empl.getsalary();

//class

class Employee{
    //constructor method
    constructor(id,name,position,salary){
        this.id=id;
        this.name=name;
        this.position=position;
        this.salary=salary;

    }

    //prototype method-work only when we call it using obj name
    getsalary(){
        console.log("salary of",this.name+'is'+this.salary);
    }

    getemployee(){
        console.log(`Nme is ${this.name},position is ${this.position}`);
    }

    //static method

    static message(){
        console.log("static msg");
    }
}

//creating objects

let obj1= new Employee(9,"amal","dev",56000);
console.log(obj1);
console.log(obj1.name)

let obj2= new Employee(5,"anu","sales",6700);
console.log(obj2);

obj1.getsalary();
obj1.getemployee();//calling prototype method
Employee.message(); //calling static method

//inheritance

class Parent{
    constructor(){
        this.type='parent';
        
    }
}

//derived class

class ChildOne extends Parent{
    constructor(){
        //call the parent constructor
        super(); //for accessing parent constructor
        this.type='child';
    }
}

//create an obj of derived class

let obj=new ChildOne;
console.log(obj.type); //child cls will be executed due to overriding

//eg

class Animal{
    constructor(name){
        this.name=name;
    }
    eat(){
        console.log(`${this.name} is eating`);
    }
}

//child class
class Dog extends Animal{
    constructor(name,breed){
        super(name); //calling parent constructor
        this.breed=breed;
    }

    bark(){
        console.log(`${this.name} is barking`)
    }
}

const myDog=new Dog('buddy','lab');

//access properites and methods

console.log(myDog.name);
console.log(myDog.breed);

myDog.eat();
myDog.bark();
