import {Menu} from "../entity/menu.entity.js";

export abstract class IMenuRepository {
    abstract findById(menuId: string): Menu | null;
    abstract save(menu: Menu): Menu;
}