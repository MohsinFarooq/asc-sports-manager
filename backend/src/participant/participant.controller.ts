/* eslint-disable prettier/prettier */
import { Body, Controller, Post,Get, Param, BadRequestException } from '@nestjs/common';
import { ParticipantDto } from '../dto/participant.dto';
import { ParticipantService } from './participant.service';

@Controller('participants')
export class ParticipantController {
  

  constructor(private readonly participantService: ParticipantService) {}

  @Post()
  async create(@Body() createParticipantDto: ParticipantDto) {
    try {
      return await this.participantService.createParticipant(createParticipantDto);
    } catch (error) {
      if (error instanceof BadRequestException) {
        
        throw new BadRequestException(error.message);
      }
      
      throw error;
    }
  }
  @Get('/event/:eventId')
  async getParticipantsByEventId(@Param('eventId') eventId: string) {
    const participants = await this.participantService.getParticipantsByEventId(parseInt(eventId, 10));
    return participants;
  }
}
 