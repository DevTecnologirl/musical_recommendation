import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecsService } from './recs.service';
import { RecsController } from './recs.controller';
import { Track } from '../tracks/entities/track.entity';
import { Rating } from '../ratings/entities/rating.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Track, Rating])],
  providers: [RecsService],
  controllers: [RecsController],
})
export class RecsModule {}
