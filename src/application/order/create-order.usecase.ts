import { CreateOrderDto } from './create-order.dto';
import { IOrderRepository } from '../../domain/order/order.repository.interface';
import { IEventDispatcher } from '../../domain/event-dispatcher.interface';
import { OrderCreatedEvent } from '../../domain/order/events/order-created.event';
import { Order } from '../../domain/order/order.entity';

export class CreateOrderUseCase {
    constructor(
        private readonly orderRepository: IOrderRepository,
        private readonly eventDispatcher: IEventDispatcher,
    ) { }

    async execute(dto: CreateOrderDto): Promise<string> {
        // 1. 建立 Order 實體
        // 這裡通常會用 UUID，為了簡化，暫時用簡易亂數 ID
        const order = new Order({
            id: 'order-' + Math.floor(Math.random() * 10000),
            amount: dto.amount,
        });

        // 2. 透過介面儲存
        await this.orderRepository.save(order);

        // 3. 發送 Domain Event (EDA)
        await this.eventDispatcher.dispatch(new OrderCreatedEvent(order.id, order.amount));

        // 4. 回傳 ID
        return order.id;
    }
}
