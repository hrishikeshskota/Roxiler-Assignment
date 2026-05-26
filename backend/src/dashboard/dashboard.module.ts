import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { StoresModule } from '../stores/stores.module';
import { RatingsModule } from '../ratings/ratings.module';
import { DashboardController } from './dashboard.controller';

@Module({
  imports: [UsersModule, StoresModule, RatingsModule],
  controllers: [DashboardController],
})
export class DashboardModule {}
