import { IsIn, IsOptional, IsString } from 'class-validator';
import { Role } from './role.enum';

export class ListQueryDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsIn([Role.ADMIN, Role.USER, Role.STORE_OWNER])
  role?: Role;

  @IsOptional()
  @IsString()
  sortBy?: string;

  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  sortDir?: 'ASC' | 'DESC' = 'ASC';
}
