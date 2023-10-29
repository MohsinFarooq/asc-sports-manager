import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { EventDto } from '../dto';
import { EventService } from './event.service';

@Controller('event')
export class EventController {
  constructor(private service: EventService) {}

  @Post()
  createEvent(@Body() dto: EventDto) {
    return this.service.createEvent(dto);
  }

  @Get()
  getEvents() {
    return this.service.getEvents();
  }

  @Patch()
  updateEvent(@Body() dto: EventDto) {
    return this.service.updateEvent(dto);
  }

  @Delete()
  deleteEvent(@Body('id') id: number) {
    return this.service.deleteEvent(id);
  }
}
