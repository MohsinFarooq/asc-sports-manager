/* eslint-disable prettier/prettier */

import { IsString, IsInt, IsNotEmpty, IsBoolean } from 'class-validator';

export class ParticipantDto {
  @IsNotEmpty()
  @IsInt()
  eventId: number;


  @IsNotEmpty()
  @IsInt()
  userId: number;


  @IsNotEmpty()
  @IsString()
  fullname:string;
  @IsNotEmpty()
  @IsBoolean()
  hasplayed:boolean;





 


  @IsNotEmpty()
  @IsString()
  position: string;

  
  @IsNotEmpty()
  @IsInt()
  agegroup: number;
  
}