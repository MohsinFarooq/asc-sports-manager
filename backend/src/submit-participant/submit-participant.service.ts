import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { SubmitParticipantDto } from 'src/dto/submit-participant.dto';
import { Teams } from '.prisma/client';

@Injectable()
export class SubmitParticipantService {
  constructor(private prisma: PrismaService) {}

  async createTeam(submitParticipantDto: SubmitParticipantDto): Promise<Teams> {
    return this.prisma.teams.create({ data: submitParticipantDto });
  }
}
