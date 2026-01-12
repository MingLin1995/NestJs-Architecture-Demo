import { Order } from '../../domain/order/order.entity';
import { IOrderRepository } from '../../domain/order/order.repository.interface';
import { ListOrdersUseCase } from './list-orders.usecase';

describe('ListOrdersUseCase (BDD)', () => {
    let useCase: ListOrdersUseCase;
    let mockOrderRepository: IOrderRepository;

    beforeEach(() => {
        mockOrderRepository = {
            save: jest.fn(),
            findById: jest.fn(),
            findAll: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        };

        useCase = new ListOrdersUseCase(mockOrderRepository);
    });

    it('Given 資料庫有多筆訂單, When 查詢訂單列表, Then 應回傳所有訂單', async () => {
        // Given
        const orders = [
            new Order({ id: '1', amount: 100 }),
            new Order({ id: '2', amount: 200 }),
        ];
        (mockOrderRepository.findAll as jest.Mock).mockResolvedValue(orders);

        // When
        const result = await useCase.execute();

        // Then
        expect(mockOrderRepository.findAll).toHaveBeenCalled();
        expect(result).toEqual(orders);
    });
});
