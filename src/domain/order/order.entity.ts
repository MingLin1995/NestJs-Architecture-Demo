export type OrderStatus = 'CREATED' | 'PAID' | 'CANCELLED';

export type OrderProps = {
    id: string;
    amount: number;
    status?: OrderStatus;
    createdAt?: Date;
};

export class Order {
    public readonly id: string;
    public readonly amount: number;
    private _status: OrderStatus;
    private _createdAt: Date;

    constructor(props: OrderProps) {
        this.id = props.id;
        this.amount = props.amount;
        this._status = props.status || 'CREATED';
        this._createdAt = props.createdAt || new Date();
        this.validate();
    }

    get status(): OrderStatus {
        return this._status;
    }

    get createdAt(): Date {
        return this._createdAt;
    }

    // [DDD] Domain Method: 封裝狀態變更邏輯
    markAsPaid(): void {
        if (this._status === 'PAID') {
            throw new Error('訂單已經付款');
        }
        this._status = 'PAID';
    }

    private validate() {
        if (this.amount <= 0) {
            throw new Error('訂單金額必須為正數');
        }
    }
}
