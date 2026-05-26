import { IsEmail, IsNotEmpty, MaxLength } from 'class-validator';
import { IsPersonName, IsStrongPassword } from '../../common/validators';

export class CreateStoreDto {
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MaxLength(400)
  address: string;

  @IsPersonName()
  ownerName: string;

  @IsEmail()
  ownerEmail: string;

  @IsNotEmpty()
  @MaxLength(400)
  ownerAddress: string;

  @IsStrongPassword()
  ownerPassword: string;
}
