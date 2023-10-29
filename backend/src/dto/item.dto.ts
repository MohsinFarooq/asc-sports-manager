import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class ItemDto {
  @IsString()
  @IsNotEmpty()
  item: string;

  @IsNotEmpty()
  @IsString()
  game: string;

  @IsOptional()
  @IsNumber()
  quantity?: number = 0;

  @IsOptional()
  @IsNumber()
  price?: number = 0;
}
