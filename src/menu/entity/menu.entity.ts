import {Base} from "../../common/base.entity.js";

export class Menu extends Base {
    private name: string
    private price: number
    private quantity: number

    constructor(name: string, price: number, quantity: number) {
        super();
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    getPrice(): number {
        return this.price;
    }

    decreaseStock(quantity: number): void {
        this.quantity -= quantity;
    }
}