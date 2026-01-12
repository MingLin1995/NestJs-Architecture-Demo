import { CreateOrderDto } from './create-order.dto';
import { IOrderRepository } from '../../domain/order/order.repository.interface';

export class CreateOrderUseCase {
    constructor(private readonly orderRepository: IOrderRepository) { }

    async execute(dto: CreateOrderDto): Promise<string> {
        // TDD RED: 尚未實作
        return '';
    }
}
