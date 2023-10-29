import { Controller, Get, Query } from '@nestjs/common';
import { ExpenseService } from './expense.service';

@Controller('expense')
export class ExpenseController {
  constructor(private service: ExpenseService) {}

  @Get()
  getTotalExpenses(@Query('year') year: number) {
    return this.service.getTotalExpenses(year);
  }

  @Get('expenses')
  getExpenses(@Query('month') month: string, @Query('year') year: number) {
    return this.service.getExpenses({ month, year });
  }
}
