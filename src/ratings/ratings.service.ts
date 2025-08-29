import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './entities/rating.entity';
import { RateTrackDto } from './dto/rate-track.dto';
import { UsersService } from '../users/users.service';
import { TracksService } from '../tracks/tracks.service';

@Injectable()
export class RatingsService {
  constructor(
    @InjectRepository(Rating) private repo: Repository<Rating>,
    private users: UsersService,
    private tracks: TracksService,
  ) {}

  async rate(dto: RateTrackDto) {
    const user = await this.users.findOne(dto.userId);
    const track = await this.tracks.findOne(dto.trackId);
    if (!user) throw new NotFoundException('User not found');
    if (!track) throw new NotFoundException('Track not found');

    const existing = await this.repo.findOne({ where: { user: { id: user.id }, track: { id: track.id } } });
    const rating = existing ?? this.repo.create({ user, track, score: dto.score });
    rating.score = dto.score;
    return this.repo.save(rating);
  }

  byUser(userId: number) {
    return this.repo.find({ where: { user: { id: userId } } });
  }
}
