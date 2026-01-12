import { Order } from '../../domain/order/order.entity';
import { IOrderRepository } from '../../domain/order/order.repository.interface';

export class GetOrderUseCase {
    constructor(private readonly orderRepository: IOrderRepository) { }

    async execute(id: string): Promise<Order | null> {
        return this.orderRepository.findById(id);
    }
}
