import { Test, TestingModule } from '@nestjs/testing';
import { RecsService } from './recs.service';

describe('RecsService', () => {
  let service: RecsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RecsService],
    }).compile();

    service = module.get<RecsService>(RecsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
