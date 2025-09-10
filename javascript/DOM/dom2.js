//getelementby id

var a=document.getElementById('id1');
console.log(a);

a.innerHTML="javascript";
a.style.color='green';

//getelementbyclassname

var b=document.getElementsByClassName("class1");
console.log(b);

b[0].style.color="red"; //to apply to only for the first tag with same classname

//getelementgbytagname

var c=document.getElementsByTagName("p");
    console.log(c);

    c[1].style.color='blue';

    //getElementbyname

    var d=document.getElementsByName("text")[0];
    console.log(a)
    d.style.color='blue';



