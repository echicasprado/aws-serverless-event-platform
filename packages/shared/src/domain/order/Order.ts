import { OrderCreatedEvent } from "./events/OrderCreatedEvent";
import { OrderStatus } from "./OrderStatus";
import { InvalidOrderAmountError } from "./errors/InvalidOrderAmountError";

export class Order {
    private domainEvents: any[] = [];
    
    private constructor(
        public readonly id: string,
        public readonly amount: number,
        public status: OrderStatus
    ){}

    static create(id:string, amount:number): Order {
        if(amount <= 0){
            throw new InvalidOrderAmountError(amount);
        } 

        const order = new Order(id, amount, OrderStatus.CREATED);

        order.addDomainEvent(new OrderCreatedEvent(order.id, order.amount));

        return order;
    }

    private addDomainEvent(event: any) {
        this.domainEvents.push(event);
    }

    pullDomainEvents(): any[]{
        const events = [...this.domainEvents];
        this.domainEvents = [];
        return events;
    }
}