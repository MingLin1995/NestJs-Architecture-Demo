import { Module } from '@nestjs/common';
import { CreateOrderUseCase } from '../../application/order/create-order.usecase';
import { InMemoryOrderRepository } from '../../infrastructure/persistence/in-memory-order.repository';

@Module({
    providers: [
        {
            provide: 'IOrderRepository',
            useClass: InMemoryOrderRepository,
        },
        {
            provide: CreateOrderUseCase,
            useFactory: (repo) => new CreateOrderUseCase(repo),
            inject: ['IOrderRepository'],
        },
    ],
    exports: [CreateOrderUseCase],
})
export class OrderModule { }
