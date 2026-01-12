import { Order } from './order.entity';

export interface IOrderRepository {
    save(order: Order): Promise<void>;
    findById(id: string): Promise<Order | null>;
    findAll(): Promise<Order[]>;
    update(order: Order): Promise<void>;
    delete(id: string): Promise<void>;
}
