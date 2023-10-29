import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { ItemDto } from '../dto';

@Controller('inventory')
export class InventoryController {
  constructor(private service: InventoryService) {}

  @Post()
  addItem(@Body() dto: ItemDto) {
    return this.service.addItem(dto);
  }

  @Patch()
  updateItem(@Body() dto: ItemDto) {
    return this.service.updateItem(dto);
  }

  @Get()
  getInventory() {
    return this.service.getInventory();
  }

  @Delete()
  deleteItem(@Body() dto: ItemDto) {
    return this.service.deleteItem(dto);
  }
}
