import { Test, TestingModule } from '@nestjs/testing';
import { PoitypesService } from './poitypes.service.js';

describe('PoitypesService', () => {
  let service: PoitypesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PoitypesService],
    }).compile();

    service = module.get<PoitypesService>(PoitypesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
