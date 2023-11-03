/* eslint-disable prettier/prettier */
import { IsBoolean, IsInt, IsNotEmpty, IsString } from 'class-validator';
export class ParticipantDto {
  @IsString()
  @IsNotEmpty()
    fullName: string;
    @IsString()
    @IsNotEmpty()
    dob: string;
    @IsString()
    @IsNotEmpty()
    sport: string;
    @IsString()
    @IsNotEmpty()
    position: string;
    @IsInt()
    @IsNotEmpty()
    age: number;
    @IsString()
    @IsNotEmpty()
    email: string;
    @IsString()
    @IsNotEmpty()
    title: string;
  }