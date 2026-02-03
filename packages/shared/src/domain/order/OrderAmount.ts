export class OrderAmout{
    constructor(public readonly value:number){
        if(value <=0) throw new Error("Amout must be greater than zero");
    }
}