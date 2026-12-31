import {Injectable, NotFoundException} from '@nestjs/common';
import {IOrderService} from "./interface/order-service.interface.js";
import {CreateOrderDto} from "./dto/create-order.dto.js";
import {Order} from "./entity/order.entity.js";
import {GetOrderDto} from "./dto/get-order.dto.js";
import {IOrderRepository} from "./interface/order-repository.interface.js";
import {Menu} from "../menu/entity/menu.entity.js";
import {CancelOrderDto} from "./dto/cancel-order.dto.js";
import {OrderItem} from "./entity/order-item.entity.js";
import {IMenuService} from "../menu/interface/menu-service.interface.js";

@Injectable()
export class OrderService implements IOrderService {
    constructor(
        private readonly orderRepository: IOrderRepository,
        private readonly menuService: IMenuService
    ) {}

    getOrder(dto: GetOrderDto): Order {
        const order: Order | null = this.orderRepository.findById(dto.orderId);

        if (order === null) {
            throw new NotFoundException();
        }

        return order;
    }

    createOrder(dto: CreateOrderDto): Order {
        const menu: Menu = this.menuService.getMenu({
            menuId: dto.menuId
        });

        const order: Order = new Order(dto.userId);
        const orderItem: OrderItem = new OrderItem(order.getId(), dto.menuId, menu.getPrice(), dto.quantity);
        order.addItem(orderItem);
        this.orderRepository.save(order);

        menu.decreaseStock(dto.quantity);

        return order;
    }

    cancelOrder(dto: CancelOrderDto): Order {
        return new Order(dto.orderId);
    }
}
