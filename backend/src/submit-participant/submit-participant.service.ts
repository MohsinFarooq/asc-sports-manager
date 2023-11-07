/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { SubmitParticipantDto } from 'src/dto/submit-participant.dto';
import { teams } from '.prisma/client';

@Injectable()
export class SubmitParticipantService {
  constructor(private prisma: PrismaService) {}

  async createTeam(submitParticipantDto: SubmitParticipantDto): Promise<teams> {
    return this.prisma.teams.create({ data: submitParticipantDto });
  }
  async getTeams() {
    return this.prisma.teams.findMany({
      select: {
      userEmail: true,
      fullname: true,
       agegroup:true,
       sports:true,
       position:true,
       hasplayed:true,
       
      },
    });
  }
 
    async deleteteams(fullname: string): Promise<void> {
      const team = await this.prisma.teams.findFirst({
        where: {
          fullname: fullname,
        },
      });
    
      if (!team) {
        throw new NotFoundException(`Participant with this fullname ${fullname} not found.`);
      }
    
      await this.prisma.teams.delete({
        where: {
          id: team.id,
        },
      });
    }
  
}
