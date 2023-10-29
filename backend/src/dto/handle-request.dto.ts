import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class HandleRequestDto {
  @IsString()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  @IsBoolean()
  approve: boolean;
}
