/* eslint-disable prettier/prettier */
import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, SignupDto } from '../dto';
import * as argon from 'argon2';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Observable,of } from 'rxjs';
interface SignupResponse {
  success: boolean;
 
}

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
    private jwt: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (!user || !(await argon.verify(user.hash, dto.password))) {
      throw new ForbiddenException('Invalid credentials');
    }
    const token = await this.signToken(user.id.toString(), user.email);
    return {
      id: user.id,
      accessToken: token,
    };
  }
  

  async signup(dto: SignupDto): Promise<Observable<any>> {
    const hash = await argon.hash(dto.password);

    
    const dummyData = await this.prisma.dummy_data.findUnique({
      where: { cus_reg: dto.cusReg },
    });

    if (dummyData && dummyData.cus_reg === dto.cusReg) {
  
      await this.prisma.user.create({
        data: {
          email: dto.email,
          hash,
          student: {
            create: {
              email: dto.email,
              mobile_number: dto.mobileNumber,
              full_name: dto.fullName,
              parentage: dto.parentage,
              gender: dto.gender,
              address: dto.address,
              cus_reg: dto.cusReg,
              roll_number: dto.rollNumber,
              course: dto.course,
              dob: dto.dob,
              batch: dto.batch,
            },
          },
        },
      });
      return of({ success: true });
    } else {
      return of({ success: false });
     
    }
  }


  async checkUniqueEmail(email: string) {
    return !(await this.prisma.user.findUnique({
      where: { email },
    }));
  }

  async isAuthenticated(id: string, accessToken: string) {
    try {
      accessToken = accessToken?.replace('Bearer', '').trim();
      const user = await this.prisma.user.findUnique({
        where: { id: Number(id) },
      });
      const decodedToken = await this.jwt.verifyAsync(accessToken, {
        secret: this.config.get('AT_SECRET'),
      });
      return !!user && !!decodedToken;
    } catch (error) {
      return false;
    }
  }

  async signToken(id: string, email: string) {
    const payload = { sub: id, email };
    return this.jwt.signAsync(payload, {
      secret: this.config.get('AT_SECRET'),
      expiresIn: '15m',
    });
  }
}
