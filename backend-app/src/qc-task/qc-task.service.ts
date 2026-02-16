import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class QcTaskService {
    constructor(private prisma:PrismaService){}
    async findAll(){
        return this.prisma.qcTask.findMany({
            include:{
                assignedTo:true,
                checklistItems:true
            }
        })
    }

    async findOne(id: string) {
    return this.prisma.qcTask.findUnique({
        where: { id },
        include: {
        assignedTo: true,
        checklistItems: true,
        },
    });
    }


    async createTask(data:any){
        return this.prisma.qcTask.create({
            data,
        })
    }

    async assignTask(taskId: string, userId: string) {
    return this.prisma.qcTask.update({
        where: { id: taskId },
        data: {
        assignedToId: userId,
        status: 'ASSIGNED',
        },
    });
    }




async getTaskReport(taskId: string) {

  const task = await this.prisma.qcTask.findUnique({
    where: { id: taskId },
    include: {
      assignedTo: true,
      checklistItems: true,
    },
  });

  if (!task) throw new Error('Task not found');

  const total = task.checklistItems.length;
  const approved = task.checklistItems.filter(i => i.status === 'APPROVED').length;
  const rejected = task.checklistItems.filter(i => i.status === 'REJECTED').length;
  const pending = task.checklistItems.filter(i => i.status === 'PENDING').length;

  let finalResult = 'PASS';
  if (rejected > 0) finalResult = 'FAIL';
  else if (pending > 0) finalResult = 'INCOMPLETE';

  return {
    id: task.id,
    title: task.title,
    createdAt: task.createdAt,
    assignedTo: task.assignedTo?.name || null,

    finalResult,

    summary: {
      total,
      approved,
      rejected,
      pending,
    },

    checklistItems: task.checklistItems,
  };
}




}
