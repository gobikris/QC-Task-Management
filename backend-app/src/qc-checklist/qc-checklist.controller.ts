
import { Body, Controller, Param, Patch, Post } from '@nestjs/common';
import { QcChecklistService } from './qc-checklist.service';
import { ApproveChecklistDto } from './dto/approve-checklist.dto';

@Controller('qc-checklist')
export class QcChecklistController {
  constructor(private readonly qcChecklistService: QcChecklistService) {}

  @Post()
  create(@Body() body: any) {
    return this.qcChecklistService.createChecklistItem(body);
  }

  // ⭐ YOU MISSED THIS LINE
  @Patch(':id/approve')
  approve(
    @Param('id') id: string,
    @Body() body: ApproveChecklistDto,
  ) {
    return this.qcChecklistService.approveChecklist(id, body);
  }

  @Patch(':id/reject')
  reject(
    @Param('id') id: string,
    @Body() body: any,
  ) {
    return this.qcChecklistService.rejectChecklist(id, body);
  }
}
