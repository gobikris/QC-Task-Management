import { Test, TestingModule } from '@nestjs/testing';
import { QcChecklistService } from './qc-checklist.service';

describe('QcChecklistService', () => {
  let service: QcChecklistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [QcChecklistService],
    }).compile();

    service = module.get<QcChecklistService>(QcChecklistService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
