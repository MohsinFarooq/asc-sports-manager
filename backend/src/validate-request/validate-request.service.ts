import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ValidateRequestService {
  constructor(private prisma: PrismaService) {}
  async ifCusRegExists(cus_reg: string): Promise<boolean> {
    const profile = await this.prisma.dummy_data.findFirst({
      where: { cus_reg: cus_reg },
    });
    return !!profile;
  }
}
