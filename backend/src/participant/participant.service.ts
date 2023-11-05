/* eslint-disable prettier/prettier */
import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ParticipantDto } from '../dto/participant.dto';
import { Participant} from '@prisma/client';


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
      throw new BadRequestException(`User with ID ${userEmail} is already registered for this event.`);
    }

    return this.prisma.participant.create({
      data: {
     
        event: {connect: { id:eventId } },
        student: { connect: { email:userEmail } },
   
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