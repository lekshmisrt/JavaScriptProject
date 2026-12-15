/*class Student{

    display(){
        console.log("Hello student");
    }
}
const s1 = new Student();
s1.display();
*/

class Student{

    constructor(){
        this.name = "john";
        this.age = 23;
    }

    display(){
        console.log(this.name);
        console.log(this.age);
    }

}
const s1 = new Student();
s1.display();