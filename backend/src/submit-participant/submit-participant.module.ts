import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { SubmitParticipantController } from './submit-participant.controller';
import { SubmitParticipantService } from './submit-participant.service';

@Module({
  imports: [],
  controllers: [SubmitParticipantController],
  providers: [PrismaService, SubmitParticipantService],
})
export class SubmitParticipantModule {}
