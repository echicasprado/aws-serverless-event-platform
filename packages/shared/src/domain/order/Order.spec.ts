import { Order } from "./Order";
import { InvalidOrderAmountError } from "./errors/InvalidOrderAmountError";
import { OrderCreatedEvent } from "./events/OrderCreatedEvent";

describe("Order Domain",()=>{
    it("should raise OrderCreatedEvent when order is created", () => {
        const order = Order.create("order-1", 100);

        const events = order.pullDomainEvents();

        expect(events).toHaveLength(1);
        expect(events[0]).toBeInstanceOf(OrderCreatedEvent);
        expect(events[0].orderId).toBe("order-1");
    });

    it("should throw error for invalid order amount",() => {
        expect(() => Order.create("order-2", -1)).toThrow(InvalidOrderAmountError);
    });
});