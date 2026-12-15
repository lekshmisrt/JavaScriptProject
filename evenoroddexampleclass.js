class NumberCheck{

    constructor(num){

        this.num = num;
    }
    check(){
        if(this.num % 2 ==0){
            console.log("even");
        }
        else{
            console.log("odd");
        }
    }
}
const s1 = new NumberCheck(12);
s1.check();