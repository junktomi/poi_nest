import { Test, TestingModule } from '@nestjs/testing';
import { PoitypesController } from './poitypes.controller.js';
import { PoitypesService } from './poitypes.service.js';

describe('PoitypesController', () => {
  let controller: PoitypesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PoitypesController],
      providers: [PoitypesService],
    }).compile();

    controller = module.get<PoitypesController>(PoitypesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
