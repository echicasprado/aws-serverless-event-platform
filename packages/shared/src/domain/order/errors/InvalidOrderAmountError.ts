import { DomainError } from "../../../errors/DomainError";

export class InvalidOrderAmountError extends DomainError {
    readonly code = "INVALID_ORDER_AMOUNT";

    constructor(amount:number){
        super(`Invalid order amount: ${amount}`);
    }
}