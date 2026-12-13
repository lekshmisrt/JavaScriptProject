let mypromise = new Promise((resolve, reject) =>{
    let success = true;
    
    if (success){
        resolve("Task completed");
    }
    else{
        reject("Task Failed");
    }
});
mypromise.then(result => {
    console.log(result);
}).catch(error => {
    console.log(error);
});
