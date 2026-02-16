import { Injectable } from '@nestjs/common';
import { TaskStatus } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class QcChecklistService {
  constructor(private prisma: PrismaService) {}

  async createChecklistItem(data: any) {
  const item = await this.prisma.qcChecklistItem.create({
    data,
  });

  await this.recalcTaskStatus(item.taskId);

  return item;
}


  async approveChecklist(id: string, data: any) {
    const item = await this.prisma.qcChecklistItem.update({
      where: { id },
      data: {
        status: 'APPROVED',
        comment: data.comment,
        imageUrl: data.imageUrl,
      },
    });

    await this.recalcTaskStatus(item.taskId);

    return item;
  }

  async rejectChecklist(id: string, data: any) {
    const item = await this.prisma.qcChecklistItem.update({
      where: { id },
      data: {
        status: 'REJECTED',
        comment: data.comment,
        imageUrl: data.imageUrl,
      },
    });

    await this.recalcTaskStatus(item.taskId);

    return item;
  }

  async recalcTaskStatus(taskId: string) {
  const items = await this.prisma.qcChecklistItem.findMany({
    where: { taskId },
  });

  const hasPending = items.some(i => i.status === 'PENDING');

  const newStatus = hasPending
    ? TaskStatus.PENDING
    : TaskStatus.COMPLETED;

  await this.prisma.qcTask.update({
    where: { id: taskId },
    data: { status: newStatus },
  });
}

}
