import { Module } from '@nestjs/common';
import { CreateOrderUseCase } from '../../application/order/create-order.usecase';
import { GetOrderUseCase } from '../../application/order/get-order.usecase';
import { ListOrdersUseCase } from '../../application/order/list-orders.usecase';
import { UpdateOrderUseCase } from '../../application/order/update-order.usecase';
import { DeleteOrderUseCase } from '../../application/order/delete-order.usecase';
import { InMemoryOrderRepository } from '../../infrastructure/persistence/in-memory-order.repository';
import { SyncEventDispatcher } from '../../infrastructure/messaging/sync-event-dispatcher';
import { OrderController } from './order.controller';

@Module({
    controllers: [OrderController],
    providers: [
        {
            provide: 'IOrderRepository',
            useClass: InMemoryOrderRepository,
        },
        {
            provide: 'IEventDispatcher',
            useClass: SyncEventDispatcher,
        },
        {
            provide: CreateOrderUseCase,
            useFactory: (repo, dispatcher) => new CreateOrderUseCase(repo, dispatcher),
            inject: ['IOrderRepository', 'IEventDispatcher'],
        },
        {
            provide: GetOrderUseCase,
            useFactory: (repo) => new GetOrderUseCase(repo),
            inject: ['IOrderRepository'],
        },
        {
            provide: ListOrdersUseCase,
            useFactory: (repo) => new ListOrdersUseCase(repo),
            inject: ['IOrderRepository'],
        },
        {
            provide: UpdateOrderUseCase,
            useFactory: (repo) => new UpdateOrderUseCase(repo),
            inject: ['IOrderRepository'],
        },
        {
            provide: DeleteOrderUseCase,
            useFactory: (repo) => new DeleteOrderUseCase(repo),
            inject: ['IOrderRepository'],
        },
    ],
    exports: [CreateOrderUseCase, GetOrderUseCase, ListOrdersUseCase, UpdateOrderUseCase, DeleteOrderUseCase],
})
export class OrderModule { }
