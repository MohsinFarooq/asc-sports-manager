import { Body, Controller, Delete, Get, Post } from '@nestjs/common';
import { StudentService } from './student.service';
import { HandleRequestDto } from '../dto';

@Controller('student')
export class StudentController {
  constructor(private service: StudentService) {}

  @Post()
  handleRequest(@Body() dto: HandleRequestDto) {
    return this.service.handleRequest(dto);
  }

  @Get()
  getStudents() {
    return this.service.getStudents();
  }

  @Delete()
  deleteStudent(@Body('email') email: string) {
    return this.service.deleteStudent(email);
  }

  @Get('requests')
  getRequests() {
    return this.service.getRequests();
  }
}
