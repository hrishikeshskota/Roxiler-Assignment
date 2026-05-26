import { IsNotEmpty } from 'class-validator';
import { IsStrongPassword } from '../../common/validators';

export class ChangePasswordDto {
  @IsNotEmpty()
  currentPassword: string;

  @IsStrongPassword()
  newPassword: string;
}
