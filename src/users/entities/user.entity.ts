import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Rating } from '../../ratings/entities/rating.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class User {
    @ApiProperty() @PrimaryGeneratedColumn() id: number;

    @ApiProperty() @Column({ unique: true }) email: string;

    @ApiProperty() @Column() name: string;

    @ApiProperty() @OneToMany(() => Rating, r => r.user) ratings: Rating[];
}
