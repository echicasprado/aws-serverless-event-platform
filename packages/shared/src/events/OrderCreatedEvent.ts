export interface OrderCreatedEvent{
    type:"OrderCreated";
    orderId:string;
    amount:number;
    occurredAt:string;
}