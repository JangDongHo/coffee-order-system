import { Module } from '@nestjs/common';
import { MenuService } from './menu.service.js';
import {IMenuService} from "./interface/menu-service.interface.js";
import {IMenuRepository} from "./interface/menu-repository.interface.js";
import {InMemoryMenuRepository} from "./in-memory-menu.repository.js";

@Module({
  providers: [
    { provide: IMenuService, useClass: MenuService },
    { provide: IMenuRepository, useClass: InMemoryMenuRepository }
  ],
  exports: [IMenuService]
})
export class MenuModule {}
