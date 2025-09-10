//username should start with only charcter, include a-z, 0-9, include underscore-this is our regex

function user(arg){
    const name=document.getElementById("user_name");
    const error=validate(arg.value);
    
}

function validate(value){
    const regex=/^[a-z][a-z0-9_]*$/i;
    const result=regex.test(value);
    if(result){
        return  ``;
    }
    else{
        return 'invalid string';
    }
}