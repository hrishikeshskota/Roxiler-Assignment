import { IsEmail, IsNotEmpty, MaxLength } from 'class-validator';
import { IsPersonName, IsStrongPassword } from '../../common/validators';

export class RegisterDto {
  @IsPersonName()
  name: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MaxLength(400)
  address: string;

  @IsStrongPassword()
  password: string;
}
