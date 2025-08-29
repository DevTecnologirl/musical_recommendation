import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { RecsService } from './recs.service';

@ApiTags('recommendations')
@Controller('recs')
export class RecsController {
  constructor(private readonly service: RecsService) {}

  @Get('user/:userId')
  @ApiQuery({ name: 'limit', required: false, type: Number })
  getForUser(@Param('userId') userId: string, @Query('limit') limit?: string) {
    return this.service.forUser(+userId, limit ? +limit : 10);
  }
}
