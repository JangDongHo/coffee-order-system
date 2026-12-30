import {Base} from "../common/base.entity.js";
import {OrderStatus} from "./order-status.enum.js";

export class Order extends Base {
    private userId: number
    private status: OrderStatus
}