import {randomUUIDv7} from "node:crypto";

export class Base {
    private readonly id: string
    private readonly createdAt: Date
    private updatedAt: Date

    constructor() {
        this.id = randomUUIDv7();
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    getId(): string {
        return this.id;
    }
}