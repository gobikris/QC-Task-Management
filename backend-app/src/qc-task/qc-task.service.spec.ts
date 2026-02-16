import { Test, TestingModule } from '@nestjs/testing';
import { QcTaskService } from './qc-task.service';

describe('QcTaskService', () => {
  let service: QcTaskService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [QcTaskService],
    }).compile();

    service = module.get<QcTaskService>(QcTaskService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
