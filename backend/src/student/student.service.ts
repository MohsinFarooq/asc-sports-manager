/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { HandleRequestDto } from '../dto';
import { Student } from '@prisma/client';
import { UpdateProfileDto } from 'src/dto/updateProfileData.dto';
/* class CustomError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CustomError';
  }
} */


@Injectable()
export class StudentService {
  constructor(private prisma: PrismaService) {}


    
  async findOneByid(email: string): Promise<Student | null> {
    return this.prisma.student.findUnique({
      where: { email: email },
    });
  }
  async getStudents() {
    return this.prisma.student.findMany({
      select: {
        full_name: true,
        course: true,
        batch: true,
        gender: true,
        dob: true,
        email: true,
        mobile_number: true,
        parentage: true,
        cus_reg: true,
        roll_number: true,
        address: true,
      },
    });
  }

  async deleteStudent(email: string) {
    const student = await this.prisma.student.findUnique({
      where: { email },
    });
    if (student) {
      await this.prisma.student.delete({ where: { email: student.email } });
      await this.prisma.user.delete({ where: { email: student.email } });
    }
  }

 

  async updateProfileData(dto: UpdateProfileDto) {
    const request = await this.prisma.student.findUnique({
      where: { email: dto.email },
    });
    if (request) {
      await this.prisma.student.update({
        where: { email: dto.email },
        data: {
          email: dto.email,
          address: dto.address,
          mobile_number: dto.mobile,
        },
      });
    }
  }
}
