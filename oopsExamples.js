//class
/*
class Student {
    
     //method
    display(){
        console.log("Hello Javascript");

    }

}
// object creation
let student = new Student();
//object access
student.display();
let student1 = new Student();
student1.display();
*/
/*
class Employee{


    display(name, rollno){
        console.log(name);
        console.log(rollno);
        
    }
}
let employee = new Employee();
employee.display("anu", 34);
let employee1 = new Employee();
employee1.display("manu", 32);
*/

// constructor
/*
class Student{
    // constructor creation
    constructor(){
        console.log("object created");

    }
}
let student = new Student();
let student1 = new Student();
*/
/*
class Employee{

    // parameterized constructor
    constructor(name, salary){
        this.name = name;
        this.salary = salary;
        

    }
        // non parameterized method
    display(){
        console.log("name " + this.name);
        console.log("salary " + this.salary);

    }
}
let employee = new Employee("manu", 10000);
let employee1 = new Employee("anu", 30000);
let employee2 = new Employee("chinnu", 40000);
employee.display();
employee1.display();
employee2.display();
*/

// 
class Login{

    login(username, password){
        console.log("username  : " + username + " is " + "password  : " + password);

    }
}
let login1 = new Login();
//method calling
login1.login("lekshmi", "admin123");
let login2 = new Login();
login2.login("admin1", "adminpwd1");