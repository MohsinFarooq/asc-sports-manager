/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ParticipantDto } from './partticipant.dto';


@Injectable()
export class ParticipantService {
  constructor(private prisma: PrismaService) {}

  async createParticipant(dto: ParticipantDto) {
    
    const student = await this.prisma.student.findUnique({
      where: {  email: dto.email  },
    });

    if (!student) {
      throw new Error(`Student with email ${dto.email} not found.`);
    }
    const event = await this.prisma.event.findUnique({
        where: { title:dto.title},
      });
      
      if (!event) {
        throw new Error('Event not found.');
      }
     const eventId = event.id;

    const newParticipant = await this.prisma.participant.create({
      data: { 
        student: { connect: { id: student.id } },
        dob: dto.dob,
        sport: dto.sport,
        position: dto.position,
        age: dto.age,
        event: { connect: { id :eventId} },
      },
    });

    return newParticipant;
  }
}