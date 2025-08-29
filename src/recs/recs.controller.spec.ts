import { Test, TestingModule } from '@nestjs/testing';
import { RecsController } from './recs.controller';
import { RecsService } from './recs.service';

describe('RecsController', () => {
  let controller: RecsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RecsController],
      providers: [RecsService],
    }).compile();

    controller = module.get<RecsController>(RecsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
