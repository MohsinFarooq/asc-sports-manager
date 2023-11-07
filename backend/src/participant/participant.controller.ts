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
    await this.participantService.deleteParticipant(userEmail); 
  } catch (error) {
    if (error instanceof BadRequestException) {
      throw new BadRequestException(error.message);
    }

    throw error;
  }
}
@Delete('/delete/:sports') 
async deleteParticipantsports(@Param('sports') sports: string) {
  try {
    await this.participantService.deleteParticipantsports(sports); 
  } catch (error) {
    if (error instanceof BadRequestException) {
      throw new BadRequestException(error.message);
    }

    throw error;
  }
}

  
}

