/* eslint-disable prettier/prettier */
import { Body, Controller, Post } from '@nestjs/common';
import { ParticipantDto } from './partticipant.dto';
import { ParticipantService } from './participant.service';
import { Participant } from '@prisma/client';

@Controller('participants')
export class ParticipantController {
  constructor(private participantService: ParticipantService) {}

  @Post()
  async createParticipant(@Body() dto: ParticipantDto) {
    return this.participantService.createParticipant(dto);
  }
}