import { Order } from "./Order";
import { OrderId } from "./OrderId";
import { OrderAmout } from "./OrderAmount";
import { OrderStatus } from "./OrderStatus";

describe("Order Domain",()=>{
    it("should create and validate an order",()=>{
        const order = new Order(
            new OrderId("order-123"),
            new OrderAmout(150)
        );   

        order.validate();
        expect(order.getStatus()).toBe(OrderStatus.VALIDATED);
    });

    it("should throw error for invalid amount",() =>{
        expect(() => new OrderAmout(0)).toThrow();
    });
});