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
        this.validate(props);
        this.id = props.id;
        this.amount = props.amount;
        this.status = 'CREATED';
        this.createdAt = new Date();
    }

    private validate(props: OrderProps) {
        if (props.amount <= 0) {
            throw new Error('訂單金額必須為正數');
        }
    }
}
