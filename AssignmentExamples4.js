//array
let students = [{name : "John", marks : 85, grade : "A"}, {name : "David", marks : 72, grade : "B"}, {name : "Peter", marks : 90, grade : "A+"}, {name : "Sarah", marks : 65, grade : "C" }];

// student details
console.log("All Students ")
students.forEach(student => {
 console.log(student.name, student.marks, student.grade); 
});

//new array
let studentname = students.map(student => student.name);
console.log("Student Names");
console.log(studentname);

//80 or above
function checkmarks(student){
    return student.marks >= 80;
}
let passedstudents = students.filter(checkmarks);
console.log("Students who scored 80 or above");
console.log(passedstudents);
