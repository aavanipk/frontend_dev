//hw-1

class Vehicle{
    constructor(color,maxSpeed){
        this.color=color;
        this.maxSpeed=maxSpeed;
    }
}

class Car extends Vehicle{
    
    constructor(numDoors,color,maxSpeed){
        super(color,maxSpeed);
        this.numDoors=numDoors;
    }
}

const alto=new Car('blue',450,4);
console.log(alto);

//2
class Shape{
    area(){
        console.log("area is this");
    }
}

class Circle extends Shape{
    
   constructor(radius){
    super();
    this.radius=radius;
   }

   area(){
    return 3.14*this.radius*this.radius;
   }

}

const mycircle=new Circle(5);
console.log("area is",mycircle.area());

//3
class Person{
    constructor(name,age,occupation){
        this.name=name;
        this.age=age;
        this.occupation=occupation;
    }
}

class Student extends Person{
    constructor(name,age,occupation,grade){
        super(name,age,occupation);
        this.grade=grade;
    }
}

const anu=new Student('anu',17,'student',"a");
console.log(anu);