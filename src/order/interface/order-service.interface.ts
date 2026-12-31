import {Order} from "../entity/order.entity.js";
import {CreateOrderDto} from "../dto/create-order.dto.js";
import {GetOrderDto} from "../dto/get-order.dto.js";
import {CancelOrderDto} from "../dto/cancel-order.dto.js";

export abstract class IOrderService {

    abstract getOrder(dto: GetOrderDto): Order;
    abstract createOrder(dto: CreateOrderDto): Order;
    abstract cancelOrder(dto: CancelOrderDto): Order;
}