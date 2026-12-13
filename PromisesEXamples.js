//Promise
/*
let promise = new Promise((resolve, reject) => {
    let success = true;
    if(success){
        resolve("Task Completed");
    }
    else{
        reject("Task Failed");
    }

});
*/
//.then .catch, .finally

let promise = new Promise((resolve, reject) => {
    resolve("Login Successfull")
});
promise.then((result) => {
    console.log(result);

})
.catch((error) => {
    console.log(error);
})
.finally(() =>{
    console.log("Process Completed");
 
})
