/* eslint-disable prettier/prettier */
import { Controller, Post, Get, Body } from '@nestjs/common';
import { SubmitParticipantDto } from 'src/dto/submit-participant.dto';
import { SubmitParticipantService } from './submit-participant.service';

@Controller('submit-participant')
export class SubmitParticipantController {
  constructor(private service: SubmitParticipantService) {}

  @Post()
  async createTeam(@Body() dto: SubmitParticipantDto) {
    return await this.service.createTeam(dto);
  }
  @Get('/teams')
  getTeams() {
    return this.service.getTeams();
  }
}
