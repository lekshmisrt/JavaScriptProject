/*let studentname ="lekshmi";
let age = 23;
const coursename = "Artifical intelligence";
let isenrolled = true;
const subjects = ["maths", "english", "cs", "malayalam", "javascript"];

console.log(" -----student information-----  ");
console.log("student name :" + studentname);
console.log("student age : " + age);
console.log("student coursename :" + coursename);
console.log("student isenrolled :" + isenrolled);
console.log("student subjects :" + subjects);
*/

/*

let subjects = ["JavaScript", "Testing", "Automation"];
let JavaScript = 75;
let Testing = 80;
let Automation = 70;

//Arithmetic and assignment
let total = JavaScript + Testing + Automation;
let averagemarks = total / 3;

//Comparison
let ispass = JavaScript >=40;

//Logical 
let result = (JavaScript >=40) && (Testing >=40);

//Ternary
let status = ispass ? "pass" : "fail";

console.log("--- student total marks ---- ");
console.log("Javascript marks : " + JavaScript);
console.log("Total marks : " + total);
console.log("Average marks : " + averagemarks);
console.log("Has the student passed the javascript exam : " + ispass);
console.log("Status : " + status);
*/

/*
let employeename = "Chinnu";
const attendance = 85;
if(attendance >= 75)
{
    console.log(employeename + "\n" +  "Employee is eligible for the examination based on the attendance percenatge");
}
else{
    console.log(employeename  + "\n" + "Employee is not eligible for the examination based on the attendance percenatge ");
}
*/
/*
let browser = "Chrome";
switch(browser){
    case "Chrome" : console.log("Running tests on Chrome");
    break;
    case "Firefox" : console.log("Running tests on Firefox");
    break;
    case "Edge" : console.log("Running tests on Edge");
    break;
    case "Safari" : console.log("Running tests on Safari");
    break;

    default : console.log("Unsupported browser");
}
*/
/*
let number1 = 5;
for(let i=1; i<=10; i++){
        console.log(number1 + " X " + i + " = " + (number1 * i));
        
    }
*/
let number1 = 5;
for(let i=1; i<=10; i++){
    if(i===3){
        continue;
    }
    if(i===7){
        break;
    }
        console.log(number1 + " X " + i + " = " + (number1 * i));
        
    }