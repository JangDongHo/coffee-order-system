import { Module } from '@nestjs/common';
import { MemberModule } from './member/member.module.js';
import { OrderModule } from './order/order.module.js';

@Module({
  imports: [MemberModule, OrderModule],
})
export class AppModule {}
