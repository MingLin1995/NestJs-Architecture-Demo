import { Module } from '@nestjs/common';
import { CreateOrderUseCase } from '../../application/order/create-order.usecase';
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
    ],
    exports: [CreateOrderUseCase],
})
export class OrderModule { }
