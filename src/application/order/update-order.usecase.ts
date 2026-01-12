import { IOrderRepository } from '../../domain/order/order.repository.interface';

export class UpdateOrderUseCase {
    constructor(private readonly orderRepository: IOrderRepository) { }

    async execute(id: string): Promise<void> {
        const order = await this.orderRepository.findById(id);
        if (!order) {
            throw new Error('Order not found');
        }

        // [DDD] 呼叫 Domain Method 變更狀態
        order.markAsPaid();

        await this.orderRepository.update(order);
    }
}
