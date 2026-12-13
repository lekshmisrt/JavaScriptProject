// array
const learnerdata = [{name : "Anu", marks : 75}, {name : "Rahul", marks : 42}, {name : "Meena", marks : 68}, {name : "Arun", marks : 35 }];

//named function
function calculateResult(marks){
    if(marks >= 50){
        return "Pass";
    }
    else{
        return "Fail";
    }
}
//arrow function
const displayResult  = (name, result) => {
 console.log(name, result); 


};
// for of loop
for (const learnerdatadetails of learnerdata){
const result = calculateResult(learnerdatadetails.marks);
displayResult(learnerdatadetails.name, result);
}