/* eslint-disable prettier/prettier */
import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { StudentService } from './student.service';
import { HandleRequestDto } from '../dto';
import { Student } from '@prisma/client';
import { UpdateProfileDto } from 'src/dto/updateProfileData.dto';

@Controller('student')
export class StudentController {
  constructor(private service: StudentService) {}

  @Post()
  handleRequest(@Body() dto: HandleRequestDto) {
    return this.service.handleRequest(dto);
  }

  @Post()
  updateData(@Body() dto: UpdateProfileDto) {
    return this.service.updateProfileData(dto);
  }

  @Get()
  getStudents() {
    return this.service.getStudents();
  }
  @Get('requests')
  getRequests() {
    return this.service.getRequests();
  }
  @Get(':email')
  async findOne(@Param('email') email: string): Promise<Student | null> {
    return this.service.findOneByid(email);
  }

  @Delete()
  deleteStudent(@Body('email') email: string) {
    return this.service.deleteStudent(email);
  }
}
