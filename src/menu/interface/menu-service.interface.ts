import {GetMenuDto} from "../dto/get-menu.dto.js";
import {Menu} from "../entity/menu.entity.js";
import {CreateMenuDto} from "../dto/create-menu.dto.js";

export abstract class IMenuService {
    abstract getMenu(dto: GetMenuDto): Menu;
}