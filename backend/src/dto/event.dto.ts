import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class EventDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsNotEmpty()
  @IsString()
  lastDate: string;
}
