import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { ModeratorDto } from '../dto';
import * as argon from 'argon2';

@Injectable()
export class AdminService {
  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
    private jwt: JwtService,
  ) {}

  async createModerator(dto: ModeratorDto) {
    if (
      !(await this.prisma.user.findUnique({
        where: { user_name: dto.userName },
      }))
    ) {
      await this.prisma.user.create({
        data: {
          user_name: dto.userName,
          hash: await argon.hash(dto.password),
          role: 'moderator',
        },
      });
    } else {
      throw new ForbiddenException('Username already exists');
    }
  }

  async getModerators() {
    return this.prisma.user.findMany({
      where: { role: 'moderator' },
      select: { user_name: true },
    });
  }

  async removeModerator(userName: string) {
    if (await this.prisma.user.findUnique({ where: { user_name: userName } })) {
      await this.prisma.user.delete({ where: { user_name: userName } });
    }
  }

  async login(dto: ModeratorDto) {
    const user = await this.prisma.user.findUnique({
      where: { user_name: dto.userName },
    });
    if (!user || !(await argon.verify(user.hash, dto.password))) {
      throw new ForbiddenException('Invalid credentials');
    }
    return {
      adminId: user.id,
      adminToken: await this.jwt.signAsync(
        { sub: user.id, email: user.email },
        {
          secret: "Uu$Z9I*pdrMjDc0j0+w",
          expiresIn: '30m',
        },
      ),
    };
  }

  async isAuthenticated(id: string, adminToken: string) {
    try {
      adminToken = adminToken?.replace('Bearer', '').trim();
      const user = await this.prisma.user.findUnique({
        where: { id: Number(id) },
      });
      const decodedToken = await this.jwt.verifyAsync(adminToken, {
        secret: "Uu$Z9I*pdrMjDc0j0+w",
      });
      return !!user && !!decodedToken;
    } catch (error) {
      return false;
    }
  }

  async isAdmin(id: string, adminToken: string) {
    try {
      adminToken = adminToken?.replace('Bearer', '').trim();
      const user = await this.prisma.user.findUnique({
        where: { id: Number(id) },
      });
      const decodedToken = await this.jwt.verifyAsync(adminToken, {
        secret: this.config.get('ADMIN_SECRET'),
      });
      return !!user && !!decodedToken && user.role === 'admin';
    } catch (error) {
      return false;
    }
  }
}
