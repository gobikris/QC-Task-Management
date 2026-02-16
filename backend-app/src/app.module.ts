import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { QcTaskModule } from './qc-task/qc-task.module';
import { UsersModule } from './users/users.module';
import { QcChecklistModule } from './qc-checklist/qc-checklist.module';

@Module({
  imports: [QcTaskModule, UsersModule, QcChecklistModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
