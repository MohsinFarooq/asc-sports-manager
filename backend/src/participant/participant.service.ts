/* eslint-disable prettier/prettier */
import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ParticipantDto } from './partticipant.dto';
import { Participant, Prisma } from '@prisma/client';


@Injectable()
export class ParticipantService {
  constructor(private prisma: PrismaService) {}

  async createParticipant(dto: ParticipantDto) {
    const { eventId, userId } = dto;

   
    const existingParticipant = await this.prisma.participant.findFirst({
      where: {
        event_id: eventId,
        user_id: userId,
      },
    });

    if (existingParticipant) {
      throw new BadRequestException(`User with ID ${userId} is already registered for this event.`);
    }

    return this.prisma.participant.create({
      data: {
     
        event: {connect: { id:eventId } },
        student: { connect: { id:userId } },
   
        position: dto.position,
        agegroup: dto.agegroup,
        fullname:dto.fullname,
        hasplayed:dto.hasplayed
      
      },
    });
  }
  async getParticipantsByEventId(eventId: number): Promise<Participant[]> {
   
    return this.prisma.participant.findMany({
      where: {
        event_id: eventId,
      },
    });
  }
}