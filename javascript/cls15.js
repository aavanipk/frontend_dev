//rest parameter-to pass infinite parameters

/* function sum(num1,num2){
    console.log(num1+num2);
}
sum(5,6); */

function sum(num1,num2,...num){
    console.log(num);
    let sum=0;
    for(let x of num){
        sum+=x;
    }
    console.log(num1+num2+sum);
}
sum(1,2,3,4,5,6); //num1=1,num2=2,num=[3,4,5,6]


