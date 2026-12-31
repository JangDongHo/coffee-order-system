import {IOrderRepository} from "./interface/order-repository.interface.js";
import {Order} from "./entity/order.entity.js";
import {Injectable} from "@nestjs/common";

@Injectable()
export class InMemoryOrderRepository implements IOrderRepository {
    private readonly map: Map<string, Order> = new Map();

    findById(orderId: string): Order | null {
        return this.map.get(orderId) ?? null;
    }

    save(order: Order): Order {
        this.map.set(order.getId(), order);
        return order;
    }
}