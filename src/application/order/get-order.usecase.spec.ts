import { Order } from '../../domain/order/order.entity';
import { IOrderRepository } from '../../domain/order/order.repository.interface';
import { GetOrderUseCase } from './get-order.usecase';

describe('GetOrderUseCase (BDD)', () => {
    let useCase: GetOrderUseCase;
    let mockOrderRepository: IOrderRepository;

    beforeEach(() => {
        mockOrderRepository = {
            save: jest.fn(),
            findById: jest.fn(),
            findAll: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        };

        useCase = new GetOrderUseCase(mockOrderRepository);
    });

    it('Given 訂單已存在, When 查詢該訂單, Then 應回傳訂單資料', async () => {
        // Given
        const orderId = '123';
        const expectedOrder = new Order({ id: orderId, amount: 100 });
        (mockOrderRepository.findById as jest.Mock).mockResolvedValue(expectedOrder);

        // When
        const result = await useCase.execute(orderId);

        // Then
        expect(mockOrderRepository.findById).toHaveBeenCalledWith(orderId);
        expect(result).toBe(expectedOrder);
    });

    it('Given 訂單不存在, When 查詢該訂單, Then 應回傳 null', async () => {
        // Given
        const orderId = 'not-exist';
        (mockOrderRepository.findById as jest.Mock).mockResolvedValue(null);

        // When
        const result = await useCase.execute(orderId);

        // Then
        expect(mockOrderRepository.findById).toHaveBeenCalledWith(orderId);
        expect(result).toBeNull();
    });
});

