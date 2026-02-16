import { Test, TestingModule } from '@nestjs/testing';
import { QcChecklistController } from './qc-checklist.controller';

describe('QcChecklistController', () => {
  let controller: QcChecklistController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [QcChecklistController],
    }).compile();

    controller = module.get<QcChecklistController>(QcChecklistController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
