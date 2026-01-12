import { CreateOrderDto } from './create-order.dto';
import { IOrderRepository } from '../../domain/order/order.repository.interface';
import { IEventDispatcher } from '../../domain/event-dispatcher.interface';
import { Order } from '../../domain/order/order.entity';

export class CreateOrderUseCase {
    constructor(
        private readonly orderRepository: IOrderRepository,
        private readonly eventDispatcher: IEventDispatcher,
    ) { }

    async execute(dto: CreateOrderDto): Promise<string> {
        // 這裡通常會用 UUID，為了簡化，暫時用簡易亂數 ID
        const order = new Order({
            id: 'order-' + Math.floor(Math.random() * 10000),
            amount: dto.amount,
        });

        await this.orderRepository.save(order);

        return order.id;
    }
}
