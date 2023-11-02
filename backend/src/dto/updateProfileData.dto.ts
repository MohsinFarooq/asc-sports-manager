import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class UpdateProfileDto {
  @IsString()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsNotEmpty()
  mobile: string;
}
