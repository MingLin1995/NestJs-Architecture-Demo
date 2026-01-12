import { CreateOrderUseCase } from './create-order.usecase';
import { IOrderRepository } from '../../domain/order/order.repository.interface';
import { Order } from '../../domain/order/order.entity';

describe('CreateOrderUseCase (BDD)', () => {
    let useCase: CreateOrderUseCase;
    let mockOrderRepository: IOrderRepository; // 模擬資料庫存取

    beforeEach(() => {
        // 建立一個假的 Repository（不會真的連資料庫）
        mockOrderRepository = {
            save: jest.fn(), // 假的 save 方法，用 jest.fn() 監控它有沒有被呼叫
        };

        // 把假的 Repository 塞進 UseCase，讓 UseCase 以為它在跟真資料庫互動
        useCase = new CreateOrderUseCase(mockOrderRepository);
    });

    it('Given 訂單金額為正數, When 建立訂單, Then 應成功儲存並回傳訂單 ID', async () => {
        // Given（前提條件）：準備輸入資料
        const dto = { amount: 100 };   // 使用者只傳了金額 100

        // When（當...的時候）：執行我們要測試的動作
        const resultId = await useCase.execute(dto);   // 呼叫 UseCase 去建立訂單

        // Then（然後應該...）：檢查結果是否符合預期

        // 1. 應該有回傳一個訂單 ID（不能是 undefined）
        expect(resultId).toBeDefined();

        // 2. 儲存庫的 save 方法應該被呼叫過一次（代表有真的試圖存資料）
        expect(mockOrderRepository.save).toHaveBeenCalledTimes(1);

        // 3. 進一步檢查：傳進 save 的東西必須是一個真正的 Order 物件
        const savedOrder = (mockOrderRepository.save as jest.Mock).mock.calls[0][0];

        // 確認真的是 Order 這個類別的實例
        expect(savedOrder).toBeInstanceOf(Order);

        // 確認訂單的金額有正確被設定
        expect(savedOrder.amount).toBe(100);
    });
});
