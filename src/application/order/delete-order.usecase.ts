import { IOrderRepository } from '../../domain/order/order.repository.interface';

export class DeleteOrderUseCase {
    constructor(private readonly orderRepository: IOrderRepository) { }

    async execute(id: string): Promise<void> {
        await this.orderRepository.delete(id);
    }
}
