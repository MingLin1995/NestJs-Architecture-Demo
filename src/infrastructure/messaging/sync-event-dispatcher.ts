import { Injectable } from '@nestjs/common';
import { IEventDispatcher } from '../../domain/event-dispatcher.interface';

@Injectable()
export class SyncEventDispatcher implements IEventDispatcher {
    async dispatch(event: any): Promise<void> {
        const eventName = event.constructor.name;
        console.log(`[EventDispatcher] Dispatching ${eventName}:`, JSON.stringify(event));
    }
}
