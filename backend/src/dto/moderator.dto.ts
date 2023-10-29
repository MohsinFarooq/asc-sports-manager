import { IsNotEmpty, IsString } from 'class-validator';

export class ModeratorDto {
  @IsNotEmpty()
  @IsString()
  userName: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}
