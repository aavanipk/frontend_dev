const num=40;
try{
    if(num>50){
        console.log("success");
    }
    else{
        //user defined throw statement
        throw new Error("the num is low");
    }

    //if throw executes, the below code does not execute
    console.log("hello");
}
catch(error){
    console.log("an error caught");
    console.log("error message"+ error);
}