import { OrderCreatedEvent } from "./OrderCreatedEvent";

describe("OrderCreatedEvent", () =>{
    it("should create a domain event with correct data", () =>{
        const event = new OrderCreatedEvent("order-123", 150);
        
        expect(event.orderId).toBe("order-123");
        expect(event.amount).toBe(150);
        expect(event.eventName).toBe("OrderCreated");
        expect(event.occurredOn).toBeInstanceOf(Date);
    });

});