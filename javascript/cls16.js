//callback

function a(callback){
    console.log("inside fn a");
    callback();
}
function b(){   //callback
    console.log("inside fn a");
   
}
a(b);
//immediately invoked fn

an=(function(){
    console.log("assdr")
});
an();
//

 const post=[{
    id:1,
    title:"ab"
},
{
    id:2,
    title:"cd"
}];

//fn to get a post

const getPost=()=>{
    setTimeout(()=>{
        post.forEach(post=>{
            console.log(post.id,post.title);
        })
    },1000);
}

//getPost();


//fn to add post

const addPost=(posts,callback)=>{
    setTimeout(()=>{
        post.push(posts);
        callback();
    },2000)
}

addPost({id:4,title:"ef"},getPost);
//getPost();  

//promise

let p1=new Promise((resolve,reject)=>{
    resolve();
});

p1.then(()=>{
    console.log("success");
}).catch(()=>{
    console.log("rejected");
});

