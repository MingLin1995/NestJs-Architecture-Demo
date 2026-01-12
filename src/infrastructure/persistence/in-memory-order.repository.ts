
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
}
