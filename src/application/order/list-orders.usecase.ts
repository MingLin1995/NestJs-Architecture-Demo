import { Order } from '../../domain/order/order.entity';
import { IOrderRepository } from '../../domain/order/order.repository.interface';

export class ListOrdersUseCase {
    constructor(private readonly orderRepository: IOrderRepository) { }

    async execute(): Promise<Order[]> {
        return this.orderRepository.findAll();
    }
}
