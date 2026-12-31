import { Module } from '@nestjs/common';
import { OrderController } from './order.controller.js';
import { OrderService } from './order.service.js';
import {IOrderService} from "./interface/order-service.interface.js";
import {IOrderRepository} from "./interface/order-repository.interface.js";
import {InMemoryOrderRepository} from "./in-memory-order.repository.js";
import {MenuModule} from "../menu/menu.module.js";

@Module({
  imports: [MenuModule],
  controllers: [OrderController],
  providers: [
    { provide: IOrderService, useClass: OrderService },
    { provide: IOrderRepository, useClass: InMemoryOrderRepository }
  ]
})
export class OrderModule {}
