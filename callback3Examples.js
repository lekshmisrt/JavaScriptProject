function greet(name, callback){
    console.log("hello", name);
    callback();
}
function message(){
    console.log("Welcome");
}
greet("John", message);