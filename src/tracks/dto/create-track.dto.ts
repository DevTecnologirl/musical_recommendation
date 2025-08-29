import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTrackDto {
  @ApiProperty() @IsNotEmpty() title: string;
  @ApiProperty() @IsNotEmpty() artist: string;

  @ApiProperty({ required: false, description: 'Ex.: rock,pop,indie' })
  @IsOptional() @IsString() genres?: string;
}
