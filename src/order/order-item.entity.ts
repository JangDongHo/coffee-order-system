import {Base} from "../common/base.entity.js";

export class OrderItem extends Base {
    private orderId: number
    private menuId: number
    private price: number
    private quantity: number
}