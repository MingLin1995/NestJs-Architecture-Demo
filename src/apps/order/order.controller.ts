import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { CreateOrderUseCase } from '../../application/order/create-order.usecase';
import { GetOrderUseCase } from '../../application/order/get-order.usecase';
import { ListOrdersUseCase } from '../../application/order/list-orders.usecase';
import { UpdateOrderUseCase } from '../../application/order/update-order.usecase';
import { DeleteOrderUseCase } from '../../application/order/delete-order.usecase';
import { CreateOrderDto } from '../../application/order/create-order.dto';

@Controller('orders')
export class OrderController {
    constructor(
        private readonly createOrderUseCase: CreateOrderUseCase,
        private readonly getOrderUseCase: GetOrderUseCase,
        private readonly listOrdersUseCase: ListOrdersUseCase,
        private readonly updateOrderUseCase: UpdateOrderUseCase,
        private readonly deleteOrderUseCase: DeleteOrderUseCase,
    ) { }

    @Post()
    async createOrder(@Body() dto: CreateOrderDto) {
        const orderId = await this.createOrderUseCase.execute(dto);
        return {
            message: 'Order created successfully',
            id: orderId,
        };
    }

    @Get()
    async listOrders() {
        return this.listOrdersUseCase.execute();
    }

    @Get(':id')
    async getOrder(@Param('id') id: string) {
        const order = await this.getOrderUseCase.execute(id);
        if (!order) {
            return { message: 'Order not found' };
        }
        return order;
    }

    @Patch(':id/status')
    async updateStatus(@Param('id') id: string) {
        await this.updateOrderUseCase.execute(id);
        return { message: 'Order status updated to PAID' };
    }

    @Delete(':id')
    async deleteOrder(@Param('id') id: string) {
        await this.deleteOrderUseCase.execute(id);
        return { message: 'Order deleted successfully' };
    }
}
