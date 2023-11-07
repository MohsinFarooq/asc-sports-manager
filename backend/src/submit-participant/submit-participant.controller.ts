/* eslint-disable prettier/prettier */
import { Controller, Post, Get, Body, Delete, Param, BadRequestException } from '@nestjs/common';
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
  @Delete('/delete/:fullname') 
async deleteteam(@Param('fullname') fullname: string) {
  try {
    await this.service.deleteteams(fullname); 
  } catch (error) {
    if (error instanceof BadRequestException) {
      throw new BadRequestException(error.message);
    }

    throw error;
  }
}
}
