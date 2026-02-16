import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { QcTaskService } from './qc-task.service';
import { AssignTaskDto } from './dto/assign-task.dto';
import { CreateTaskDto } from './dto/create-task.dto';

@Controller('qc-task')
export class QcTaskController {
    constructor(private readonly QcTaskService:QcTaskService){}
    @Get()
    findAll(){
        return this.QcTaskService.findAll();
    }
    
    @Get(':id')
    findOne(@Param('id') id: string) {
    return this.QcTaskService.findOne(id);
    }

    @Get(':id/report')
    getReport(@Param('id') id: string) {
    return this.QcTaskService.getTaskReport(id);
    }

    @Post()
    create(@Body() body:CreateTaskDto){
        return this.QcTaskService.createTask(body)
    }

    
    @Patch(':id/assign')
    assignTask(
    @Param('id') id: string,
    @Body() body: AssignTaskDto,
    ) {
    return this.QcTaskService.assignTask(id, body.userId);
    }


    
}
