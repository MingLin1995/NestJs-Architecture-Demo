import { Order } from '../../domain/order/order.entity';
import { IOrderRepository } from '../../domain/order/order.repository.interface';
import { UpdateOrderUseCase } from './update-order.usecase';

describe('UpdateOrderUseCase (BDD)', () => {
    let useCase: UpdateOrderUseCase;
    let mockOrderRepository: IOrderRepository;

    beforeEach(() => {
        mockOrderRepository = {
            save: jest.fn(),
            findById: jest.fn(),
            findAll: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        };

        useCase = new UpdateOrderUseCase(mockOrderRepository);
    });

    it('Given 訂單已存在且狀態為 CREATED, When 嘗試付款, Then 狀態應變為 PAID 並儲存', async () => {
        // Given
        const orderId = '123';
        const order = new Order({ id: orderId, amount: 100 });
        const markAsPaidSpy = jest.spyOn(order, 'markAsPaid');

        (mockOrderRepository.findById as jest.Mock).mockResolvedValue(order);

        // When
        await useCase.execute(orderId);

        // Then
        expect(mockOrderRepository.findById).toHaveBeenCalledWith(orderId);
        expect(markAsPaidSpy).toHaveBeenCalled();
        expect(order.status).toBe('PAID');
        expect(mockOrderRepository.update).toHaveBeenCalledWith(order);
    });

    it('Given 訂單不存在, When 嘗試付款, Then 應拋出 Order not found 錯誤', async () => {
        // Given
        const orderId = 'not-exist';
        (mockOrderRepository.findById as jest.Mock).mockResolvedValue(null);

        // When & Then
        await expect(useCase.execute(orderId)).rejects.toThrow('Order not found');

        expect(mockOrderRepository.findById).toHaveBeenCalledWith(orderId);
        expect(mockOrderRepository.update).not.toHaveBeenCalled();
    });
});
