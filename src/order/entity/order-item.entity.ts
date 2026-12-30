import {Base} from "../../common/base.entity.js";

export class OrderItem extends Base {
    private orderId: string
    private menuId: string
    private price: number
    private quantity: number
}