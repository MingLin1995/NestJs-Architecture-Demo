
import { Injectable } from '@nestjs/common';
import { IOrderRepository } from '../../domain/order/order.repository.interface';
import { Order } from '../../domain/order/order.entity';

@Injectable()
export class InMemoryOrderRepository implements IOrderRepository {
    private readonly orders = new Map<string, Order>();

    async save(order: Order): Promise<void> {
        this.orders.set(order.id, order);
        console.log(`[InMemoryDB] Order saved: ${order.id}, Amount: ${order.amount}`);
    }

    async findById(id: string): Promise<Order | null> {
        return this.orders.get(id) || null;
    }

    async findAll(): Promise<Order[]> {
        return Array.from(this.orders.values());
    }

    async update(order: Order): Promise<void> {
        this.orders.set(order.id, order);
        console.log(`[InMemoryDB] Order updated: ${order.id}, Status: ${order.status}`);
    }

    async delete(id: string): Promise<void> {
        this.orders.delete(id);
        console.log(`[InMemoryDB] Order deleted: ${id}`);
    }
}
