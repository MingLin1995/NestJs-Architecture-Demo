import { Order } from './order.entity';

describe('Order Entity', () => {

    it('應該能建立一個狀態為 "CREATED" 的訂單', () => {
        const order = new Order({ id: '123', amount: 100 });

        expect(order.status).toBe('CREATED');
    });

    it('當訂單金額為負數時，應該拋出錯誤', () => {
        expect(() => {
            new Order({ id: '123', amount: -10 });
        }).toThrow('訂單金額必須為正數');
    });

    it('當訂單金額為零時，應該拋出錯誤', () => {
        expect(() => {
            new Order({ id: '123', amount: 0 });
        }).toThrow('訂單金額必須為正數');
    });

    describe('markAsPaid', () => {
        it('應該能將訂單狀態標記為 PAID', () => {
            const order = new Order({ id: '123', amount: 100 });
            order.markAsPaid();
            expect(order.status).toBe('PAID');
        });

        it('當訂單已付款時，再次付款應該拋出錯誤', () => {
            const order = new Order({ id: '123', amount: 100 });
            order.markAsPaid();
            expect(() => {
                order.markAsPaid();
            }).toThrow('訂單已經付款');
        });
    });
});