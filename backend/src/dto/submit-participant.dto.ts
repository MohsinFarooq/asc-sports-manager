import { IsString, IsInt, IsBoolean, IsNotEmpty } from 'class-validator';

export class SubmitParticipantDto {
  @IsString()
  @IsNotEmpty()
  fullname: string;

  @IsNotEmpty()
  @IsString()
  userEmail: string;

  @IsNotEmpty()
  @IsInt()
  agegroup: number;

  @IsNotEmpty()
  @IsString()
  sports: string;

  @IsNotEmpty()
  @IsString()
  position: string;

  @IsNotEmpty()
  @IsBoolean()
  hasplayed: boolean;
}
