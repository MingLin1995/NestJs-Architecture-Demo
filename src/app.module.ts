import { Module } from '@nestjs/common';
import { OrderModule } from './apps/order/order.module';

@Module({
  imports: [OrderModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
