import { Body, Controller, Post, Put, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../common/role.enum';
import { RatingsService } from './ratings.service';
import { SubmitRatingDto } from './dto/submit-rating.dto';

@Controller('ratings')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.USER)
export class RatingsController {
  constructor(private ratingsService: RatingsService) {}

  @Post()
  submit(@Req() req: { user: { id: number } }, @Body() dto: SubmitRatingDto) {
    return this.ratingsService.submit(req.user.id, dto);
  }

  @Put()
  update(@Req() req: { user: { id: number } }, @Body() dto: SubmitRatingDto) {
    return this.ratingsService.submit(req.user.id, dto);
  }
}
