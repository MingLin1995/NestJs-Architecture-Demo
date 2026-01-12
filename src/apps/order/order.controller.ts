
import { Body, Controller, Post } from '@nestjs/common';
import { CreateOrderUseCase } from '../../application/order/create-order.usecase';
import { CreateOrderDto } from '../../application/order/create-order.dto';

@Controller('orders')
export class OrderController {
    constructor(private readonly createOrderUseCase: CreateOrderUseCase) { }

    @Post()
    async createOrder(@Body() dto: CreateOrderDto) {
        const orderId = await this.createOrderUseCase.execute(dto);
        return {
            message: 'Order created successfully',
            id: orderId,
        };
    }
}
