import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Max, Min } from 'class-validator';

export class RateTrackDto {
  @ApiProperty() @IsInt() userId: number;
  @ApiProperty() @IsInt() trackId: number;
  @ApiProperty({ minimum: 1, maximum: 5 }) @IsInt() @Min(1) @Max(5) score: number;
}
