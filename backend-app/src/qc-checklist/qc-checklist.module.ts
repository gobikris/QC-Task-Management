import { Module } from '@nestjs/common';
import { QcChecklistService } from './qc-checklist.service';
import { QcChecklistController } from './qc-checklist.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports:[PrismaModule],
  providers: [QcChecklistService],
  controllers: [QcChecklistController]
})
export class QcChecklistModule {}
