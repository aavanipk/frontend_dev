//exception handling-exceptions are syntax error and runtime errors
//try catch

const numerator=100, denominator="a";

try{
    console.log(numerator/denominator); // a number cant be divided by a string

    console.log(b); //a is not defined
}

catch(error){
    console.log("an error caught");
    console.log("error message"+ error);
};

//try catch fimnally

const numerator1=100, denominator1=10;
var b=9;

try{
    console.log(numerator1/denominator1); // a number cant be divided by a string

    console.log(b); //a is not defined
}

catch(error){
    console.log("an error caught");
    console.log("error message"+ error);
}
finally{
    console.log("finally will be there every time");
}
