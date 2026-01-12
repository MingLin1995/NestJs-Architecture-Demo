import { Order } from './order.entity';

export interface IOrderRepository {
    save(order: Order): Promise<void>;
}
