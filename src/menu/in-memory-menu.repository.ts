import {Injectable} from "@nestjs/common";
import {IMenuRepository} from "./interface/menu-repository.interface.js";
import {Menu} from "./entity/menu.entity.js";

@Injectable()
export class InMemoryMenuRepository implements IMenuRepository {
    private readonly map: Map<string, Menu> = new Map();

    findById(menuId: string): Menu | null {
        return this.map.get(menuId) ?? null;
    }

    save(order: Menu): Menu {
        this.map.set(order.getId(), order);
        return order;
    }
}