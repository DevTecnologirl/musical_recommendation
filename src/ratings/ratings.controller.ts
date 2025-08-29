import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { RatingsService } from './ratings.service';
import { RateTrackDto } from './dto/rate-track.dto';

@ApiTags('ratings')
@Controller('ratings')
export class RatingsController {
  constructor(private readonly service: RatingsService) {}

  @Post() rate(@Body() dto: RateTrackDto) { return this.service.rate(dto); }

  @Get('user/:userId') byUser(@Param('userId') userId: string) {
    return this.service.byUser(+userId);
  }
}
