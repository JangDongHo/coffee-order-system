import {Body, Controller, Get, Param, ParseIntPipe, Post} from '@nestjs/common';
import type {CreateOrderDto} from "./dto/create-order.dto.js";
import {IOrderService} from "./interface/order-service.interface.js";
import {Order} from "./entity/order.entity.js";
import type {GetOrderDto} from "./dto/get-order.dto.js";

@Controller('order')
export class OrderController {

    constructor(private readonly orderService: IOrderService) {}

    @Get(':id')
    getOrder(@Param() dto: GetOrderDto): Order {
        return this.orderService.getOrder(dto);
    }

    @Post()
    createOrder(@Body() dto: CreateOrderDto): Order {
        return this.orderService.createOrder(dto);
    }
}
