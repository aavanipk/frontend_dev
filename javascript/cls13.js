//set timeout-[settimeout(function,delay, parameter 1,2)]

function greet(name){
    console.log(`hello, ${name}`);

}

setTimeout(greet,3000,"Alice");

setTimeout(()=>{
    console.log("this message appears after 2 seconds");
},2000);