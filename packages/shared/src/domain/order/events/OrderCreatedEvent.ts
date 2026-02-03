export class OrderCreatedEvent {
    readonly eventName = "OrderCreated";
    readonly occurredOn: Date;
    
    constructor(
        public readonly orderId: string,
        public readonly amount: number,
    ){
        this.occurredOn = new Date();
    }
}