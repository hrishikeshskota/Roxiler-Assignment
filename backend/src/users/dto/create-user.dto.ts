import { IsEmail, IsEnum, IsNotEmpty, MaxLength } from 'class-validator';
import { Role } from '../../common/role.enum';
import { IsPersonName, IsStrongPassword } from '../../common/validators';

export class CreateUserDto {
  @IsPersonName()
  name: string;

  @IsEmail()
  email: string;

  @IsStrongPassword()
  password: string;

  @IsNotEmpty()
  @MaxLength(400)
  address: string;

  @IsEnum(Role)
  role: Role;
}
