import { OrderId} from "./OrderId";
import { OrderAmout } from "./OrderAmount";
import { OrderStatus } from "./OrderStatus";

export class Order {
    private status: OrderStatus;

    constructor(
        public readonly id: OrderId,
        public readonly amount: OrderAmout,
    ){
        this.status = OrderStatus.CREATED;
    }

    validate(){
        this.status = OrderStatus.VALIDATED;
    }

    getStatus(){
        return this.status;
    }
    
}