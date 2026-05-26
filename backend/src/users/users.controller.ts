import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../common/role.enum';
import { ListQueryDto } from '../common/list-query.dto';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Roles(Role.ADMIN)
  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.createByAdmin(dto);
  }

  @Roles(Role.ADMIN)
  @Get()
  list(@Query() query: ListQueryDto) {
    return this.usersService.listForAdmin(query);
  }

  @Roles(Role.ADMIN)
  @Get('admins')
  listAdmins(@Query() query: ListQueryDto) {
    return this.usersService.listForAdmin(query, [Role.ADMIN]);
  }

  @Roles(Role.ADMIN)
  @Get('normal')
  listNormal(@Query() query: ListQueryDto) {
    return this.usersService.listForAdmin(query, [Role.USER]);
  }

  @Roles(Role.ADMIN)
  @Get(':id')
  details(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getDetails(id);
  }
}
