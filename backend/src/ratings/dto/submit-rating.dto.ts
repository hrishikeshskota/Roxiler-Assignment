import { IsInt } from 'class-validator';
import { IsRatingValue } from '../../common/validators';

export class SubmitRatingDto {
  @IsInt()
  storeId: number;

  @IsRatingValue()
  value: number;
}
