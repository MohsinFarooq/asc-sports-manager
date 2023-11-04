/* eslint-disable prettier/prettier */

import { IsString, IsInt, IsNotEmpty } from 'class-validator';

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
  @IsString()
  dob: string;


  @IsNotEmpty()
  @IsString()
  sport: string;


  @IsNotEmpty()
  @IsString()
  position: string;

  
  @IsNotEmpty()
  @IsInt()
  age: number;
  
}