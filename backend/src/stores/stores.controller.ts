import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../common/role.enum';
import { ListQueryDto } from '../common/list-query.dto';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';

@Controller('stores')
@UseGuards(JwtAuthGuard, RolesGuard)
export class StoresController {
  constructor(private storesService: StoresService) {}

  @Roles(Role.ADMIN)
  @Post()
  create(@Body() dto: CreateStoreDto) {
    return this.storesService.create(dto);
  }

  @Roles(Role.ADMIN)
  @Get('admin')
  listAdmin(@Query() query: ListQueryDto) {
    return this.storesService.listForAdmin(query);
  }

  @Roles(Role.USER)
  @Get()
  listForUser(
    @Req() req: { user: { id: number } },
    @Query('name') name?: string,
    @Query('address') address?: string,
  ) {
    return this.storesService.listForUser(req.user.id, { name, address });
  }

  @Roles(Role.STORE_OWNER)
  @Get('owner/dashboard')
  ownerDashboard(@Req() req: { user: { id: number } }) {
    return this.storesService.getOwnerDashboard(req.user.id);
  }
}
