import {Base} from "../../common/base.entity.js";

export class OrderItem extends Base {
    private orderId: string
    private menuId: string
    private price: number
    private quantity: number

    constructor(orderId: string, menuId: string, price: number, quantity: number) {
        super();
        this.orderId = orderId;
        this.menuId = menuId;
        this.price = price;
        this.quantity = quantity;
    }
}