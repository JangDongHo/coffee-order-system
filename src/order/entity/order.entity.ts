import {Base} from "../../common/base.entity.js";
import {OrderStatus} from "../enum/order-status.enum.js";
import {OrderItem} from "./order-item.entity.js";

export class Order extends Base {
    private userId: string
    private status: OrderStatus
    private items: OrderItem[]

    constructor(userId: string) {
        super();
        this.userId = userId;
        this.status = OrderStatus.CONFIRMED;
        this.items = [];
    }

    addItem(item: OrderItem) {
        this.items.push(item);
    }
}