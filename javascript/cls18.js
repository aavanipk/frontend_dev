//async await
const post=[{
    id:1,
    title:"ab"
},
{
    id:2,
    title:"cd"
}];

const getPost=()=>{
    setTimeout(()=>{
        post.forEach(post=>{
            console.log(post.id,post.title);
        })
    },1000);
}

const addPost=(posts)=>{

    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        post.push(posts);
        let err=false;  
        if(err){ //if there is error
            reject();
        }
        else{
            resolve();
        }
    },2000)
})
};

/*addPost({id:7,title:"676"}).then(getPost).catch(()=>{
    console.log("error occurred");
}); */

async function trigger(){
    await addPost({id:'9',title:"yu"});
    getPost(); //getpost waits till addpost executes
};

trigger();