import { Injectable } from '@nestjs/common';
import { EventDto } from '../dto';
import { PrismaService } from '../prisma/prisma.service';
import { Utils } from '../utils';

@Injectable()
export class EventService {
  constructor(private prisma: PrismaService) {}

  async createEvent(dto: EventDto) {
    if (Utils.isFutureDate(dto.lastDate)) {
      await this.prisma.event.create({
        data: {
          title: dto.title,
          description: dto.description,
          last_date: dto.lastDate,
        },
      });
    }
  }

  async getEvents() {
    return this.prisma.event.findMany({
      select: { id: true, title: true, description: true, last_date: true },
    });
  }

  async updateEvent(dto: EventDto) {
    if (Utils.isFutureDate(dto.lastDate)) {
      await this.prisma.event.update({
        where: { id: dto.id },
        data: {
          title: dto.title,
          description: dto.description,
          last_date: dto.lastDate,
        },
      });
    }
  }

  async deleteEvent(id: number) {
    await this.prisma.event.delete({ where: { id } });
  }
}
