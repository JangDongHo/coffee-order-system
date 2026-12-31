import { Module } from '@nestjs/common';
import { MemberModule } from './member/member.module.js';
import { OrderModule } from './order/order.module.js';
import { MenuModule } from './menu/menu.module.js';

@Module({
  imports: [MemberModule, OrderModule, MenuModule],
})
export class AppModule {}
