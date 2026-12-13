//arrow function
/*

let greet = () => {
    console.log("Hello javascript");
}
greet();

let addition = () => {
    let a = 10;
    if(a % 2 == 0){
        console.log("Even");

    }
    else{
        console.log("Odd");
    }
}
addition();
*/


// call back function
/*
function greet (name){
    console.log("chinnu");
}

function display(callback){
    callback("manu");
}
display(greet);
*/
// parameters

/*
function add(a, b){
    console.log(a + b);
}
add(2, 3);
*/

// default parameter
/*
function sub (name = "trainer"){
    console.log(name);
}
sub("Lekshmi");
sub();
*/

// multiple parameters

function studentdetails(name , age, course){
    console.log(name);
    console.log(age);
    console.log(course);

}
studentdetails("manu", 32, "Python");