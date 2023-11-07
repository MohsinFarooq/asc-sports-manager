/* eslint-disable prettier/prettier */
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ParticipantDto } from '../dto/participant.dto';
import { Participant } from '@prisma/client';

@Injectable()
export class ParticipantService {
  constructor(private prisma: PrismaService) {}

  async createParticipant(dto: ParticipantDto) {
    const { eventId, userEmail } = dto;

    const existingParticipant = await this.prisma.participant.findFirst({
      where: {
        event_id: eventId,
        userEmail: userEmail,
      },
    });

    if (existingParticipant) {
      throw new BadRequestException(
        `User with ID ${userEmail} is already registered for this event.`,
      );
    }

    return this.prisma.participant.create({
      data: {
        event: { connect: { id: eventId } },
        student: { connect: { email: userEmail } },

        position: dto.position,
        agegroup: dto.agegroup,
        fullname: dto.fullname,
        hasplayed: dto.hasplayed,
        sports: dto.sports
      },
    });
  }
  async getParticipants(): Promise<Participant[]> {
    return this.prisma.participant.findMany();
  }
  async deleteParticipant(userEmail: string): Promise<void> {
    const participant = await this.prisma.participant.findFirst({
      where: {
        userEmail: userEmail,
      },
    });
  
    if (!participant) {
      throw new NotFoundException(`Participant with userEmail ${userEmail} not found.`);
    }
  
    await this.prisma.participant.delete({
      where: {
        id: participant.id,
      },
    });
  }
  async deleteParticipantsports(sports: string): Promise<void> {
    const participant = await this.prisma.participant.findFirst({
      where: {
        sports: sports,
      },
    });
  
    if (!participant) {
      throw new NotFoundException(`Participant with userEmail ${sports} not found.`);
    }
  
    await this.prisma.participant.delete({
      where: {
        id: participant.id,
      },
    });
  }
}
