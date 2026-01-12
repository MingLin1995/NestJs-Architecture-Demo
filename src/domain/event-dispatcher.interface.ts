export interface IEventDispatcher {
    dispatch(event: any): Promise<void>;
}
