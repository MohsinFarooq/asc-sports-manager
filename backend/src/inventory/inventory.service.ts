import { ForbiddenException, Injectable } from '@nestjs/common';
import { ItemDto } from '../dto';
import { PrismaService } from '../prisma/prisma.service';
import { ExpenseService } from '../expense/expense.service';

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService, private expense: ExpenseService) {}

  async addItem(dto: ItemDto) {
    if (await this.itemExists(dto.item, dto.game))
      throw new ForbiddenException('Item already exists');
    await this.prisma.inventory.create({
      data: { item: dto.item, game: dto.game, quantity: dto.quantity },
    });
    if (dto.price) {
      await this.expense.addExpenses(dto);
    }
  }

  async updateItem(dto: ItemDto) {
    const item = await this.itemExists(dto.item, dto.game);
    if (!item) throw new ForbiddenException('Item does not exists');
    await this.prisma.inventory.update({
      where: {
        item_game: {
          item: dto.item,
          game: dto.game,
        },
      },
      data: { quantity: dto.quantity },
    });
    if (dto.price) {
      dto.quantity = dto.quantity - item.quantity;
      await this.expense.addExpenses(dto);
    }
  }

  async getInventory() {
    return this.prisma.inventory.findMany({
      select: { id: true, item: true, game: true, quantity: true },
    });
  }

  async deleteItem(dto: ItemDto) {
    if (await this.itemExists(dto.item, dto.game)) {
      await this.prisma.inventory.delete({
        where: {
          item_game: {
            item: dto.item,
            game: dto.game,
          },
        },
      });
    }
  }

  async itemExists(item: string, game: string) {
    return this.prisma.inventory.findUnique({
      where: {
        item_game: {
          item,
          game,
        },
      },
    });
  }
}
