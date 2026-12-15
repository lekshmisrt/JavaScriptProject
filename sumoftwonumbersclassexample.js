class Calculator{

    constructor(a, b){

        this.a = a;
        this.b = b;
    }
    sum(){
        return this.a + this.b;
    }
}
const s1 = new Calculator(12, 67);
console.log(s1.sum());