import {Order} from "../entity/order.entity.js";

export abstract class IOrderRepository {
    abstract findById(orderId: string): Order | null;
    abstract save(order: Order): Order;
}