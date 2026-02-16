import { Module } from '@nestjs/common';
import { QcTaskService } from './qc-task.service';
import { QcTaskController } from './qc-task.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports:[PrismaModule],
  providers: [QcTaskService],
  controllers: [QcTaskController]
})
export class QcTaskModule {}
