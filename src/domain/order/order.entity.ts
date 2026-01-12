export type OrderStatus = 'CREATED' | 'PAID' | 'CANCELLED';

export interface OrderProps {
    id: string;
    amount: number;
}

export class Order {
    public readonly id: string;
    public readonly amount: number;
    public readonly status: OrderStatus;
    public readonly createdAt: Date;

    constructor(props: OrderProps) {
        // TDD RED Phase: 尚未實作邏輯
    }
}
