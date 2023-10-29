import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class ExpensesDto {
  @IsNotEmpty()
  @IsString()
  month: string;

  @IsNotEmpty()
  @IsNumber()
  year: number;
}
