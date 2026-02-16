import { Test, TestingModule } from '@nestjs/testing';
import { QcTaskController } from './qc-task.controller';

describe('QcTaskController', () => {
  let controller: QcTaskController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [QcTaskController],
    }).compile();

    controller = module.get<QcTaskController>(QcTaskController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
