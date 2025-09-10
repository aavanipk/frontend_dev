class Person{
    consructor(name,age){
        this._name=name;
        this.age=age;
    }

    //getter for name

    get name(){
        return this._name;
    }

    //setter for name
    set name(newName){
        if(newName.length>0){
            this._name=newName;
        }
        else{
            console.log("name cannt be empty");
        }
    }
}

const person1= new Person("alice", 23);
console.log(person1.name);

person1.name="bob";
console.log(person1.name);

person1.name="";