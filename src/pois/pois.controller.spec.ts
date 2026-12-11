import { Test, TestingModule } from '@nestjs/testing';
import { PoisController } from './pois.controller.js';
import { PoisService } from './pois.service.js';

describe('PoisController', () => {
  let controller: PoisController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PoisController],
      providers: [PoisService],
    }).compile();

    controller = module.get<PoisController>(PoisController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
