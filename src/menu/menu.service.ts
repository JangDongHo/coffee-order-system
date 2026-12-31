import {Injectable, NotFoundException} from '@nestjs/common';
import {IMenuService} from "./interface/menu-service.interface.js";
import {CreateMenuDto} from "./dto/create-menu.dto.js";
import {Menu} from "./entity/menu.entity.js";
import {GetMenuDto} from "./dto/get-menu.dto.js";
import {IMenuRepository} from "./interface/menu-repository.interface.js";

@Injectable()
export class MenuService implements IMenuService {
    constructor(private readonly menuRepository: IMenuRepository) {}

    getMenu(dto: GetMenuDto): Menu {
        const menu: Menu | null = this.menuRepository.findById(dto.menuId);

        if (menu === null) {
            throw new NotFoundException();
        }

        return menu
    }

    createMenu(dto: CreateMenuDto): Menu {
        const menu: Menu = new Menu(dto.name, dto.price, dto.quantity);
        return this.menuRepository.save(menu);
    }
}
