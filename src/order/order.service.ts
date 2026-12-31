import {Injectable, NotFoundException} from '@nestjs/common';
import {IOrderService} from "./interface/order-service.interface.js";
import {CreateOrderDto} from "./dto/create-order.dto.js";
import {Order} from "./entity/order.entity.js";
import {GetOrderDto} from "./dto/get-order.dto.js";
import {IOrderRepository} from "./interface/order-repository.interface.js";
import {Menu} from "../menu/entity/menu.entity.js";

@Injectable()
export class OrderService implements IOrderService {
    constructor(private readonly orderRepository: IOrderRepository) {}

    getOrder(dto: GetOrderDto): Order {
        const order: Order | null = this.orderRepository.findById(dto.orderId);

        if (order === null) {
            throw new NotFoundException();
        }

        return order;
    }

    createOrder(dto: CreateOrderDto): Order {
        // TODO: 메뉴 조회
        // TODO: 주문 생성
        const order: Order = new Order(dto.userId);
        // TODO: 재고 감소
    }
}
