import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Track } from '../../tracks/entities/track.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
@Unique(['user', 'track'])
export class Rating {
  @ApiProperty() @PrimaryGeneratedColumn() id: number;

  @ManyToOne(() => User, u => u.ratings, { eager: true })
  user: User;

  @ManyToOne(() => Track, t => t.ratings, { eager: true })
  track: Track;

  @ApiProperty({ minimum: 1, maximum: 5 })
  @Column('int')
  score: number;
}
