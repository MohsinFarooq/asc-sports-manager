/* eslint-disable prettier/prettier */
import {
  Body,
  Controller,
  Post,
  Get,
  Delete,
  BadRequestException,
  Param,
} from '@nestjs/common';
import { ParticipantDto } from '../dto/participant.dto';
import { ParticipantService } from './participant.service';

@Controller('participants')
export class ParticipantController {
  constructor(private readonly participantService: ParticipantService) {}

  @Post()
  async create(@Body() createParticipantDto: ParticipantDto) {
    try {
      return await this.participantService.createParticipant(
        createParticipantDto,
      );
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw new BadRequestException(error.message);
      }

      throw error;
    }
  }
  @Get('/participant')
  async getParticipants() {
    const participants = await this.participantService.getParticipants();
    return participants;
  }
  @Delete(':userEmail') 
async deleteParticipant(@Param('userEmail') userEmail: string) {
  try {
    await this.participantService.deleteParticipant(userEmail); // Use 'userEmail' (without capital U) as the argument
  } catch (error) {
    if (error instanceof BadRequestException) {
      throw new BadRequestException(error.message);
    }

    throw error;
  }
}
  
}

