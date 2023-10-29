import { Injectable } from '@nestjs/common';
import { ExpensesDto, ItemDto } from '../dto';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';
import { Utils } from '../utils';

@Injectable()
export class ExpenseService {
  constructor(private prisma: PrismaService) {}

  async getExpenses(dto: ExpensesDto) {
    return this.prisma.expense
      .findUnique({
        where: {
          month_year: {
            month: dto.month,
            year: +dto.year,
          },
        },
        select: {
          expenses: {
            select: {
              item: true,
              game: true,
              quantity: true,
              price: true,
            },
          },
        },
      })
      .then((result) => result?.expenses);
  }

  async getTotalExpenses(year: number) {
    return this.prisma.expense.findMany({
      where: { year: +year },
      select: { year: true, month: true, total_expenses: true },
    });
  }

  @Cron(CronExpression.EVERY_1ST_DAY_OF_MONTH_AT_MIDNIGHT)
  // @Cron(CronExpression.EVERY_5_SECONDS)
  async createExpense() {
    const date = Utils.getDate();
    await this.prisma.expense.create({
      data: {
        month: date.month.toLowerCase(),
        year: date.year,
        total_expenses: 0,
      },
    });
  }

  async addExpenses(dto: ItemDto) {
    const date = Utils.getDate();
    await this.prisma.expense.update({
      where: {
        month_year: {
          month: date.month,
          year: date.year,
        },
      },
      data: {
        total_expenses: { increment: dto.price },
        expenses: {
          create: {
            item: dto.item,
            game: dto.game,
            quantity: dto.quantity,
            price: dto.price,
          },
        },
      },
    });
  }
}
