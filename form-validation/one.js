const regex=/cat/;
const result=regex.test("my cat");
console.log(result);  

//2nd example
//const regex1=/Cat/i;  //case sensitive using i
//const regex1=/[cr]at/i; //either cat or rat should present
//const regex1=/[a-d]/i; //check if string contains any letter from a-d
//const regex1=/[0-9]/;
//const regex1=/^rat/i; //starting should be cat
//const regex1=/meat$/im; //ending text, m for multiline
//const regex1=/meat?s/;// meats ,meatss,meatsss
const regex1=/meats*/i; //ending letter can repeat 0 or more times

const str1="the cat is white meats";
const str2="rat eats meat";
const str3="Is it ok .9";

var result1=regex1.test(str1);
console.log(result1);

var result1=regex1.test(str2);
console.log(result1);

var result1=regex1.test(str3);
console.log(result1);