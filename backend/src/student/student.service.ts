/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { HandleRequestDto } from '../dto';
import { Student } from '@prisma/client';
import { UpdateProfileDto } from 'src/dto/updateProfileData.dto';
class CustomError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CustomError';
  }
}


@Injectable()
export class StudentService {
  constructor(private prisma: PrismaService) {}

  async handleRequest(dto: HandleRequestDto) {
    const request = await this.prisma.request.findUnique({
      where: { email: dto.email },
    });
    if (request) {
      const dummyData = await this.prisma.dummy_data.findUnique({
        where: { cus_reg: request.cus_reg },
      });
      if(dummyData){
        if (dummyData.cus_reg === request.cus_reg) {
      if (dto.approve) {
        await this.prisma.user.create({
          data: {
            email: request.email,
            hash: request.hash,
            student: {
              create: {
                email: request.email,
                mobile_number: request.mobile_number,
                full_name: request.full_name,
                parentage: request.parentage,
                gender: request.gender,
                address: request.address,
                cus_reg: request.cus_reg,
                roll_number: request.roll_number,
                course: request.course,
                dob: request.dob,
                batch: request.batch,
              },
            },
          },
        });
      }
      await this.prisma.request.delete({ where: { email: dto.email } });
    } else {
      await this.prisma.request.delete({ where: { email: dto.email } });

  }
}else{
  await this.prisma.request.delete({ where: { email: dto.email } });
 

}
}
}
    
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

  async getRequests() {
    return this.prisma.request.findMany({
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
