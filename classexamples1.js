class Calculator{

    constructor(a, b)
{
    this.a = a;
    this.b = b;
}
add(){
    return this.a + this.b;
}
subtract(){
    return this.a -  this.b;
}
multi(){
    return this.a *this.b
}
sub(){
    return this.a / this.b
}

}
const calc = new Calculator(19, 6);
console.log(calc.subtract());
console.log(calc.subtract());
console.log(calc.multi());
console.log(calc.add());

