import { IOrderRepository } from '../../domain/order/order.repository.interface';
import { DeleteOrderUseCase } from './delete-order.usecase';

describe('DeleteOrderUseCase (BDD)', () => {
    let useCase: DeleteOrderUseCase;
    let mockOrderRepository: IOrderRepository;

    beforeEach(() => {
        mockOrderRepository = {
            save: jest.fn(),
            findById: jest.fn(),
            findAll: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        };

        useCase = new DeleteOrderUseCase(mockOrderRepository);
    });

    it('Given 任意訂單 ID, When 請求刪除, Then Repository 應執行刪除動作', async () => {
        // Given
        const orderId = '123';

        // When
        await useCase.execute(orderId);

        // Then
        expect(mockOrderRepository.delete).toHaveBeenCalledWith(orderId);
    });
});
