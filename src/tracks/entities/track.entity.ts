import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Rating } from '../../ratings/entities/rating.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Track {
  @ApiProperty() @PrimaryGeneratedColumn() id: number;

  @ApiProperty() @Column() title: string;

  @ApiProperty() @Column() artist: string;

  @ApiProperty({ description: 'Lista de gêneros separados por vírgula' })
  @Column({ default: '' })
  genres: string;

  @OneToMany(() => Rating, r => r.track) ratings: Rating[];
}
